import { SankeyNode, SankeyFlow, LayoutNode, LayoutFlow } from './types';

/**
 * Assigns each node to a column using longest-path BFS from source nodes.
 * Source nodes (no incoming flows) start at column 0.
 * A guard on the iteration count prevents infinite loops for cyclic data.
 */
export const computeNodeColumns = (nodes: SankeyNode[], flows: SankeyFlow[]): Map<string, number> => {
    const columnMap = new Map<string, number>();
    nodes.forEach((n) => columnMap.set(n.id, 0));

    let changed = true;
    let iterations = 0;
    const maxIterations = nodes.length * flows.length + 1;

    while (changed && iterations < maxIterations) {
        changed = false;
        iterations++;
        flows.forEach((link) => {
            const srcCol = columnMap.get(link.source) ?? 0;
            const tgtCol = columnMap.get(link.target) ?? 0;
            if (tgtCol <= srcCol) {
                columnMap.set(link.target, srcCol + 1);
                changed = true;
            }
        });
    }

    if (changed) {
        // The iteration guard fired — cyclic flow data detected. Column placement is approximate.
        // eslint-disable-next-line no-console
        console.warn(
            '[SankeyDiagram] Cyclic flow data detected. The diagram may not render correctly. ' +
                'Sankey diagrams require a directed acyclic graph (DAG).'
        );
    }

    return columnMap;
};

/**
 * Computes the flow value for each node:
 * - Target nodes  → sum of all incoming flow values.
 * - Source nodes (no incoming flows) → sum of all outgoing flow values.
 */
export const computeNodeValues = (nodes: SankeyNode[], flows: SankeyFlow[]): Map<string, number> => {
    const valueMap = new Map<string, number>();
    nodes.forEach((n) => valueMap.set(n.id, 0));

    const hasIncoming = new Set<string>();
    flows.forEach((link) => hasIncoming.add(link.target));

    flows.forEach((link) => {
        // Accumulate incoming value at the target
        valueMap.set(link.target, (valueMap.get(link.target) ?? 0) + link.value);
        // Accumulate outgoing value at a source node (no incoming)
        if (!hasIncoming.has(link.source)) {
            valueMap.set(link.source, (valueMap.get(link.source) ?? 0) + link.value);
        }
    });

    return valueMap;
};

/**
 * Computes the full layout for the Sankey diagram:
 *   1. Assigns column positions via longest-path BFS.
 *   2. Derives a single global scale (px / flow-unit) from the most-constrained
 *      column (the one with the most nodes and therefore the most padding).
 *      Using one scale across all columns guarantees that a node's bar height
 *      exactly equals the combined thickness of all its attached flows — no
 *      "empty bar" overhang when all flow is distributed.
 *   3. Sizes every node height as  value × globalScale.
 *   4. Sizes every flow thickness as  value × globalScale.
 *   5. Places flow attachment points (ports) sequentially on each node.
 */
export const computeSankeyLayout = (
    nodes: SankeyNode[],
    flows: SankeyFlow[],
    innerWidth: number,
    innerHeight: number,
    nodeWidth: number,
    nodePadding: number,
    colorPalette: readonly string[],
    levelColors?: string[]
): { processedNodes: LayoutNode[]; processedFlows: LayoutFlow[] } => {
    if (nodes.length === 0 || innerWidth <= 0 || innerHeight <= 0) {
        return { processedNodes: [], processedFlows: [] };
    }

    const columnMap = computeNodeColumns(nodes, flows);
    const valueMap = computeNodeValues(nodes, flows);

    const numColumns = Math.max(...Array.from(columnMap.values())) + 1;

    // Evenly distribute columns across the available width
    const columnX = (col: number): number =>
        numColumns === 1 ? 0 : (col / (numColumns - 1)) * (innerWidth - nodeWidth);

    // Group nodes by column in original order
    const columnNodes = new Map<number, SankeyNode[]>();
    nodes.forEach((n) => {
        const col = columnMap.get(n.id) ?? 0;
        const colList = columnNodes.get(col) ?? [];
        colList.push(n);
        columnNodes.set(col, colList);
    });

    // --- Global scale ---
    // For each column compute: availableHeight / columnTotal (px per flow-unit).
    // The most-constrained column (smallest ratio) dictates the global scale so
    // that no column overflows innerHeight. Using this single scale everywhere
    // ensures nodeHeight === sum-of-attached-flow-thicknesses for every node.
    let globalScale = Infinity;
    columnNodes.forEach((colNodes) => {
        const colTotal = colNodes.reduce((sum, n) => sum + Math.max(1, valueMap.get(n.id) ?? 1), 0);
        const padding = nodePadding * Math.max(0, colNodes.length - 1);
        const available = Math.max(1, innerHeight - padding);
        const scale = available / colTotal;
        if (scale < globalScale) globalScale = scale;
    });
    if (!isFinite(globalScale) || globalScale <= 0) globalScale = 1;

    // Build LayoutNode objects using the global scale
    const processedNodes: LayoutNode[] = [];

    columnNodes.forEach((colNodes, col) => {
        // Default color = palette slot keyed by column, so every node in the
        // same level shares one color. levelColors[col] overrides the palette,
        // and a per-node color prop overrides everything.
        // levelColors is always populated (defaults to palette in main export).
        // Wrap around with modulo so diagrams with more columns than entries
        // cycle back to the first color rather than falling back to undefined.
        const levelDefaultColor =
            levelColors && levelColors.length > 0
                ? levelColors[col % levelColors.length]
                : colorPalette[col % colorPalette.length];

        let yOffset = 0;
        colNodes.forEach((n) => {
            const value = Math.max(1, valueMap.get(n.id) ?? 1);
            const nodeHeight = Math.max(1, value * globalScale);
            const resolvedColor = n.color ?? levelDefaultColor;

            processedNodes.push({
                id: n.id,
                label: n.label ?? n.id,
                color: resolvedColor,
                column: col,
                x: columnX(col),
                y: yOffset,
                width: nodeWidth,
                height: nodeHeight,
                value,
                outY: yOffset,
                inY: yOffset,
            });

            yOffset += nodeHeight + nodePadding;
        });
    });

    // Build LayoutFlow objects — thickness = value × globalScale, consistent
    // with the node heights on both ends so flows fill the bars exactly.
    const hasIncomingFlows = new Set<string>(flows.map((l) => l.target));
    const processedFlows: LayoutFlow[] = [];
    flows.forEach((link) => {
        const sourceNode = processedNodes.find((n) => n.id === link.source);
        const targetNode = processedNodes.find((n) => n.id === link.target);
        if (!sourceNode || !targetNode) {
            // eslint-disable-next-line no-console
            console.warn(
                `[SankeyDiagram] Flow references unknown node id(s): ` +
                    `source="${link.source}" target="${link.target}". This flow will be skipped.`
            );
            return;
        }

        const thickness = Math.max(1, link.value * globalScale);
        const sy = sourceNode.outY + thickness / 2;
        const ty = targetNode.inY + thickness / 2;

        sourceNode.outY += thickness;
        targetNode.inY += thickness;

        processedFlows.push({
            source: sourceNode,
            target: targetNode,
            value: link.value,
            secondaryValue: link.secondaryValue,
            thickness,
            sy,
            ty,
        });

        // Accumulate secondaryValue on nodes (mirrors how `value` is computed)
        if (link.secondaryValue !== undefined) {
            targetNode.secondaryValue = (targetNode.secondaryValue ?? 0) + link.secondaryValue;
            if (!hasIncomingFlows.has(link.source)) {
                sourceNode.secondaryValue = (sourceNode.secondaryValue ?? 0) + link.secondaryValue;
            }
        }
    });

    return { processedNodes, processedFlows };
};
