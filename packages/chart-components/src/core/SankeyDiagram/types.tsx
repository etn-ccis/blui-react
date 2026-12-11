import type React from 'react';
import type { EmptyStateProps } from '@brightlayer-ui/react-components';

/** A node (box) in the Sankey diagram. */
export type SankeyNode = {
    /** Unique identifier for the node */
    id: string;
    /** Display label shown next to the node. Defaults to the id when not provided */
    label?: string;
    /** Override the auto-assigned palette color for this node */
    color?: string;
};

/** A directional flow between two nodes. */
export type SankeyFlow = {
    /** ID of the source node */
    source: string;
    /** ID of the target node */
    target: string;
    /** Primary flow value — determines the visual thickness of the flow band */
    value: number;
    /** Optional secondary value shown in the tooltip (e.g. CO₂ footprint) */
    secondaryValue?: number;
};

export type SankeyDiagramProps = {
    /** Array of nodes to render */
    nodes: SankeyNode[];
    /** Array of flow objects defining the directional flows between nodes */
    flow: SankeyFlow[];
    /** Maximum height of the diagram in pixels. Default: 520 */
    height?: number;
    /** Maximum width of the diagram in pixels. Default: 960 */
    width?: number;
    /** Render text labels next to each node */
    showLabels?: boolean;
    /** Render each node's primary value below its label */
    showNodeValues?: boolean;
    /** Fill opacity of flow band paths. Accepted range: `0.10`–`0.30`; values outside this range are clamped and a `console.warn` is emitted. Default: `0.15` */
    flowOpacity?: number;
    /** Width of node rectangles in pixels. Floored to the nearest lower multiple of 4, clamped to 16–40. Default: 24 */
    nodeWidth?: number;
    /** Vertical padding between nodes within the same column in pixels. Default: 20 */
    nodePadding?: number;
    /**
     * Per-level (column) color overrides. Index 0 = level 1, index 1 = level 2, etc.
     * When provided, all nodes in that level use the specified color.
     * When fewer colors are supplied than there are columns the array wraps cyclically —
     * e.g. two colors for a 5-level diagram assigns color 0 to levels 1 and 3, color 1 to levels 2 and 4.
     * A per-node `color` prop always takes precedence over this.
     */
    levelColors?: string[];
    /** Show a tooltip on hover. Default: true */
    tooltip?: boolean;
    /** Label for the primary (flow) value shown in the tooltip. Default: '' */
    primaryValueLabel?: string;
    /** Unit string appended to the primary value. Default: '' */
    primaryValueUnit?: string;
    /** Label for the optional secondary value shown in the tooltip. Default: '' */
    secondaryValueLabel?: string;
    /** Unit string appended to the secondary value. Default: '' */
    secondaryValueUnit?: string;
    /** When true, the primary value unit is shown before the value (prefix). Default: false (suffix) */
    primaryValuePrefix?: boolean;
    /** When true, the secondary value unit is shown before the value (prefix). Default: false (suffix) */
    secondaryValuePrefix?: boolean;
    /** Accessible label for the SVG, read by screen readers. Default: 'Sankey diagram' */
    ariaLabel?: string;
    /**
     * Render prop — replaces the default tooltip body content while keeping cursor-following positioning.
     * Receives a `SankeyTooltipContext` discriminated union:
     * - `{ type: 'node'; node: LayoutNode }` when hovering a node
     * - `{ type: 'flow'; flow: LayoutFlow }` when hovering a flow band
     *
     * When omitted the built-in label/value/unit layout is used.
     */
    tooltipContent?: (context: SankeyTooltipContext) => React.ReactNode;
    /** Empty state content to display when there are no nodes. */
    emptyStateProps?: EmptyStateProps;
    /**
     * Override or extend the style applied to inner elements.
     * Keys correspond to the `BluiSankeyDiagram-*` CSS classes.
     * @see {@link SankeyDiagramClasses}
     */
    classes?: Partial<import('./SankeyDiagramClasses').SankeyDiagramClasses>;
};

/**
 * Internal — a node after layout computation.
 * Exported so that custom shape overrides can be typed correctly,
 * following the same convention as ThresholdBarShapeProps in BarChart.
 */
export type LayoutNode = {
    id: string;
    label: string;
    color: string;
    column: number;
    x: number;
    y: number;
    width: number;
    height: number;
    /** Total flow value for this node (sum of incoming, or outgoing for source nodes) */
    value: number;
    /** Sum of secondaryValue from all incoming flows (or outgoing for source nodes) */
    secondaryValue?: number;
    /** Tracks the next outgoing-flow attachment Y (incremented as flows are placed) */
    outY: number;
    /** Tracks the next incoming-flow attachment Y (incremented as flows are placed) */
    inY: number;
};

/**
 * Internal — a flow after layout computation.
 * Exported following the same convention as BarChart internal shape types.
 */
export type LayoutFlow = {
    source: LayoutNode;
    target: LayoutNode;
    value: number;
    secondaryValue?: number;
    /** Visual thickness of the flow band in pixels */
    thickness: number;
    /** Y midpoint where the flow band leaves the source node's right edge */
    sy: number;
    /** Y midpoint where the flow band enters the target node's left edge */
    ty: number;
};

/**
 * Context passed to the `tooltipContent` render prop.
 * A discriminated union so adopters can handle node hover and flow hover separately.
 * `position` contains the already-viewport-safe `left`/`top` values so adopters
 * can anchor their own root element — or ignore them and use their own placement.
 */
export type SankeyTooltipContext =
    | { type: 'node'; node: LayoutNode; position: { left: number; top: number } }
    | { type: 'flow'; flow: LayoutFlow; position: { left: number; top: number } };

export type SankeyTooltipProps = {
    /** The hovered node (null when hovering a flow) */
    hoveredNode: LayoutNode | null;
    /** The hovered flow (null when hovering a node) */
    hoveredFlow: LayoutFlow | null;
    /** X pixel position for the tooltip (mouse X) */
    x: number;
    /** Y pixel position for the tooltip (mouse Y) */
    y: number;
    primaryValueLabel?: string;
    primaryValueUnit?: string;
    secondaryValueLabel?: string;
    secondaryValueUnit?: string;
    primaryValueUnitType?: 'prefix' | 'suffix';
    secondaryValueUnitType?: 'prefix' | 'suffix';
    /** Extra CSS class applied to the tooltip container */
    className?: string;
    /**
     * Render prop — replaces the default tooltip body content.
     * Receives a discriminated context so you can handle node and flow hovers separately.
     * The positioning wrapper (cursor-following fixed div) is always provided.
     */
    tooltipContent?: (context: SankeyTooltipContext) => React.ReactNode;
};

export type SankeyNodeShapeProps = {
    node: LayoutNode;
    showLabels: boolean;
    showNodeValues: boolean;
    primaryValueUnit?: string;
    primaryValueUnitType?: 'prefix' | 'suffix';
    nodeWidth: 16 | 20 | 24 | 28 | 32 | 36 | 40;
    labelColor: string;
    fontFamily: string;
    nodeOpacity: number;
    /** Extra CSS class applied to the node `<g>` element */
    className?: string;
    onMouseEnter: () => void;
    onMouseLeave: () => void;
};

export type SankeyFlowShapeProps = {
    flow: LayoutFlow;
    gradientId: string;
    groupOpacity: number;
    /** Extra CSS class applied to the flow `<g>` element */
    className?: string;
    onMouseEnter: () => void;
    onMouseLeave: () => void;
};

export type SankeyDiagramInnerProps = {
    /** Passed automatically by ResponsiveContainer */
    width?: number;
    /** Passed automatically by ResponsiveContainer */
    height?: number;
    nodes: SankeyNode[];
    flow: SankeyFlow[];
    showLabels: boolean;
    showNodeValues: boolean;
    tooltip: boolean;
    flowOpacity: number;
    nodeWidth: 16 | 20 | 24 | 28 | 32 | 36 | 40;
    nodePadding: number;
    colorPalette: readonly string[];
    levelColors?: string[];
    primaryValueLabel?: string;
    primaryValueUnit?: string;
    secondaryValueLabel?: string;
    secondaryValueUnit?: string;
    primaryValueUnitType?: 'prefix' | 'suffix';
    secondaryValueUnitType?: 'prefix' | 'suffix';
    margin: { top: number; right: number; bottom: number; left: number };
    labelColor: string;
    fontFamily: string;
    ariaLabel?: string;
    classes?: Partial<import('./SankeyDiagramClasses').SankeyDiagramClasses>;
    tooltipContent?: (context: SankeyTooltipContext) => React.ReactNode;
};
