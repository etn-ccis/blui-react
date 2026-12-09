import React, { useMemo, useState, useCallback, useEffect, useRef, useId, JSX } from 'react';
import { Box, useTheme } from '@mui/material';
import { useColorScheme } from '@mui/material/styles';
import { Description } from '@mui/icons-material';
import { EmptyState } from '@brightlayer-ui/react-components';
import { SankeyDiagramProps, SankeyDiagramInnerProps } from './types';
import { dataVisLightColors, dataVisDarkColors, chartMotion } from '../../tokens';
import { useUtilityClasses, SankeyTooltip, SankeyNodeShape, SankeyFlowShape } from './SankeyDiagramSubComponents';
import { computeSankeyLayout } from './SankeyDiagramUtils';

type SankeyTooltipProps = React.ComponentProps<typeof SankeyTooltip>;
type SankeyHoverHandle = {
    select: (node: SankeyTooltipProps['hoveredNode'], flow: SankeyTooltipProps['hoveredFlow']) => void;
    move: (x: number, y: number) => void;
};
const HoverSankeyTooltip = React.forwardRef<
    SankeyHoverHandle,
    Omit<SankeyTooltipProps, 'hoveredNode' | 'hoveredFlow' | 'x' | 'y'>
>((props, ref) => {
    const [selection, setSelection] = useState<{
        node: SankeyTooltipProps['hoveredNode'];
        flow: SankeyTooltipProps['hoveredFlow'];
    }>({ node: null, flow: null });
    const [position, setPosition] = useState({ x: 0, y: 0 });
    React.useImperativeHandle(
        ref,
        () => ({
            select: (node, flow): void => setSelection({ node, flow }),
            move: (x, y): void => setPosition({ x, y }),
        }),
        []
    );
    return <SankeyTooltip {...props} hoveredNode={selection.node} hoveredFlow={selection.flow} {...position} />;
});
HoverSankeyTooltip.displayName = 'HoverSankeyTooltip';

// ---------------------------------------------------------------------------
// SankeyDiagramInner
// ---------------------------------------------------------------------------

/**
 * Inner SVG component.
 * Receives the measured `width` and `height` from the parent `SankeyDiagram`.
 */
const SankeyDiagramInner = ({
    width = 600,
    height = 400,
    nodes,
    flow,
    showLabels,
    showNodeValues,
    tooltip,
    flowOpacity,
    nodeWidth,
    nodePadding,
    colorPalette,
    levelColors,
    primaryValueLabel,
    primaryValueUnit,
    secondaryValueLabel,
    secondaryValueUnit,
    primaryValueUnitType,
    secondaryValueUnitType,
    margin,
    labelColor,
    fontFamily,
    ariaLabel = 'Sankey diagram',
    classes: classesProp,
    tooltipContent,
}: SankeyDiagramInnerProps): JSX.Element => {
    const composedClasses = useUtilityClasses({ classes: classesProp });
    const innerWidth = Math.max(0, width - margin.left - margin.right);
    const innerHeight = Math.max(0, height - margin.top - margin.bottom);

    const { processedNodes, processedFlows } = useMemo(
        () =>
            computeSankeyLayout(
                nodes,
                flow,
                innerWidth,
                innerHeight,
                nodeWidth,
                nodePadding,
                colorPalette,
                levelColors
            ),
        [nodes, flow, innerWidth, innerHeight, nodeWidth, nodePadding, colorPalette, levelColors]
    );

    const instanceId = useId();
    const [mounted, setMounted] = useState(false);
    const svgRef = useRef<SVGSVGElement | null>(null);
    const tooltipRef = useRef<SankeyHoverHandle>(null);

    useEffect(() => {
        setMounted(true);
    }, []);

    const NODE_DIM = chartMotion.hover.node.unselectedOpacity;
    const FLOW_DIM = chartMotion.hover.flow.unselectedOpacity;
    const selectHover = (nodeIndex: number | null, flowIndex: number | null): void => {
        const node = nodeIndex !== null ? processedNodes[nodeIndex] : null;
        const link = flowIndex !== null ? processedFlows[flowIndex] : null;
        const connectedNodes = new Set<string>();
        const connectedFlows = new Set<number>();
        processedFlows.forEach((entry, index) => {
            if (node ? entry.source.id === node.id || entry.target.id === node.id : index === flowIndex) {
                connectedNodes.add(entry.source.id);
                connectedNodes.add(entry.target.id);
                connectedFlows.add(index);
            }
        });
        svgRef.current?.setAttribute('data-sankey-hover', node ? 'node' : 'flow');
        svgRef.current?.querySelectorAll('[data-sankey-node]').forEach((element) => {
            const index = Number(element.getAttribute('data-sankey-node'));
            element.setAttribute('data-dimmed', String(!connectedNodes.has(processedNodes[index].id)));
        });
        svgRef.current?.querySelectorAll('[data-sankey-flow]').forEach((element) => {
            const index = Number(element.getAttribute('data-sankey-flow'));
            element.setAttribute('data-dimmed', String(!connectedFlows.has(index)));
        });
        tooltipRef.current?.select(node ?? null, link ?? null);
    };

    const handleMouseLeave = useCallback((): void => {
        svgRef.current?.removeAttribute('data-sankey-hover');
        tooltipRef.current?.select(null, null);
    }, []);

    const handleMouseMove = useCallback((e: React.MouseEvent): void => {
        tooltipRef.current?.move(e.clientX, e.clientY);
    }, []);

    const numColumns = processedNodes.length > 0 ? Math.max(...processedNodes.map((n) => n.column)) + 1 : 1;
    const getEntryDelay = (col: number): number => (col / Math.max(1, numColumns - 1)) * chartMotion.duration.dataEntry;
    // Labels must wait for the last staggered column to finish before fading in
    const labelDelay = getEntryDelay(numColumns - 1) + chartMotion.duration.dataEntry;

    return (
        <>
            {/* overflow="visible" ensures labels in the last column are not clipped */}
            <Box
                component="svg"
                ref={svgRef}
                sx={{
                    '&[data-sankey-hover] [data-sankey-node][data-dimmed="true"]': { opacity: NODE_DIM },
                    '&[data-sankey-hover] [data-sankey-flow][data-dimmed="true"]': { opacity: FLOW_DIM },
                }}
                width={width}
                height={height}
                overflow="visible"
                role="img"
                aria-label={ariaLabel}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
            >
                <g transform={`translate(${margin.left},${margin.top})`}>
                    {/* All gradient definitions hoisted into a single <defs> block */}
                    <defs>
                        {processedFlows.map((link, index) => {
                            const gId = `sankey-flow-grad-${instanceId}-${link.source.id}-${link.target.id}-${index}`;
                            const x0 = link.source.x + link.source.width;
                            const x1 = link.target.x;
                            return (
                                <linearGradient
                                    key={gId}
                                    id={gId}
                                    x1={x0}
                                    y1={0}
                                    x2={x1}
                                    y2={0}
                                    gradientUnits="userSpaceOnUse"
                                >
                                    <stop offset="0%" stopColor={link.source.color} stopOpacity={flowOpacity} />
                                    <stop offset="100%" stopColor={link.target.color} stopOpacity={flowOpacity} />
                                </linearGradient>
                            );
                        })}
                    </defs>
                    {/* Flows are rendered first so nodes appear on top */}
                    {processedFlows.map((link, index) => {
                        const gId = `sankey-flow-grad-${instanceId}-${link.source.id}-${link.target.id}-${index}`;
                        const flowCol = Math.min(link.source.column, link.target.column);
                        return (
                            <g
                                key={`flow-${link.source.id}-${link.target.id}-${index}`}
                                style={{
                                    opacity: mounted ? 1 : 0,
                                    transition: `opacity ${chartMotion.duration.dataEntry}ms ${chartMotion.easing.dataEntry} ${getEntryDelay(flowCol)}ms`,
                                }}
                            >
                                <g data-sankey-flow={index}>
                                    <SankeyFlowShape
                                        flow={link}
                                        gradientId={gId}
                                        groupOpacity={1}
                                        className={composedClasses.flow}
                                        onMouseEnter={() => selectHover(null, index)}
                                        onMouseLeave={handleMouseLeave}
                                    />
                                </g>
                            </g>
                        );
                    })}
                    {processedNodes.map((node, index) => (
                        <g
                            key={node.id}
                            style={{
                                opacity: mounted ? 1 : 0,
                                transition: `opacity ${chartMotion.duration.dataEntry}ms ${chartMotion.easing.dataEntry} ${getEntryDelay(node.column)}ms`,
                            }}
                        >
                            <g data-sankey-node={index}>
                                <SankeyNodeShape
                                    node={node}
                                    showLabels={showLabels}
                                    showNodeValues={showNodeValues}
                                    primaryValueUnit={primaryValueUnit}
                                    primaryValueUnitType={primaryValueUnitType}
                                    nodeWidth={nodeWidth}
                                    labelColor={labelColor}
                                    fontFamily={fontFamily}
                                    nodeOpacity={1}
                                    className={composedClasses.node}
                                    onMouseEnter={() => selectHover(index, null)}
                                    onMouseLeave={handleMouseLeave}
                                    labelStyle={{
                                        opacity: mounted ? 1 : 0,
                                        transition: `opacity ${chartMotion.duration.labelEntry}ms ${chartMotion.easing.labelEntry} ${labelDelay}ms`,
                                    }}
                                />
                            </g>
                        </g>
                    ))}
                </g>
            </Box>
            {tooltip && (
                <HoverSankeyTooltip
                    ref={tooltipRef}
                    primaryValueLabel={primaryValueLabel}
                    primaryValueUnit={primaryValueUnit}
                    secondaryValueLabel={secondaryValueLabel}
                    secondaryValueUnit={secondaryValueUnit}
                    primaryValueUnitType={primaryValueUnitType}
                    secondaryValueUnitType={secondaryValueUnitType}
                    className={composedClasses.tooltip}
                    tooltipContent={tooltipContent}
                />
            )}
        </>
    );
};

// ---------------------------------------------------------------------------
// Main export
// ---------------------------------------------------------------------------

export const SankeyDiagram: React.FC<SankeyDiagramProps> = (props) => {
    const {
        nodes,
        flow,
        height = 520,
        width = 960,
        showLabels = true,
        showNodeValues = false,
        tooltip = true,
        flowOpacity = 0.15,
        nodeWidth = 24,
        nodePadding = 20,
        levelColors,
        ariaLabel = 'Sankey diagram',
        primaryValueLabel = '',
        primaryValueUnit = '',
        secondaryValueLabel = '',
        secondaryValueUnit = '',
        primaryValuePrefix = false,
        secondaryValuePrefix = false,
        tooltipContent,
        emptyStateProps,
        classes,
    } = props;

    const composedClasses = useUtilityClasses({ classes });
    const base = useTheme();
    // On a CSS-variables theme, `base.palette` always reflects the light color scheme.
    // `base.vars.palette` exposes `var(--mui-palette-*)` references that resolve to the
    // active (light/dark) scheme in CSS/SVG — this is what makes the SVG label `fill`
    // follow the theme. `useColorScheme` reports the active mode so we can select the
    // correct data-vis color palette for the nodes/flows.
    const theme = { ...base, palette: base.vars?.palette ?? base.palette };
    const { mode, systemMode } = useColorScheme();
    const isDarkMode = ((mode === 'system' ? systemMode : mode) ?? base.palette.mode) === 'dark';
    const colorPalette = isDarkMode ? dataVisDarkColors : dataVisLightColors;
    // Clamp props to valid ranges at runtime to guard against JS callers passing invalid values
    const clampedFlowOpacity = Math.min(0.3, Math.max(0.1, flowOpacity));
    if (flowOpacity < 0.1 || flowOpacity > 0.3) {
        // eslint-disable-next-line no-console
        console.warn(
            `[SankeyDiagram] flowOpacity=${flowOpacity} is outside the accepted range 0.10–0.30 and has been clamped to ${clampedFlowOpacity}.`
        );
    }
    const clampedNodePadding = Math.min(40, Math.max(4, nodePadding));
    // Floor to the nearest lower multiple of 4, then clamp to [16, 40].
    // e.g. 23 → 20, 17 → 16, 41 → 40, 15 → 16
    const clampedNodeWidth = Math.max(16, Math.min(40, Math.floor(nodeWidth / 4) * 4)) as
        16 | 20 | 24 | 28 | 32 | 36 | 40;
    // If the user doesn't supply levelColors, default to the palette so the
    // color logic is always expressed through a single levelColors array.
    const resolvedLevelColors = levelColors ?? [...colorPalette];
    const labelColor = theme.palette.text.primary;
    const fontFamily = theme.typography.fontFamily ?? 'Open Sans';
    // Convert boolean prefix flags to the internal 'prefix' | 'suffix' union
    const primaryValueUnitType = primaryValuePrefix ? ('prefix' as const) : ('suffix' as const);
    const secondaryValueUnitType = secondaryValuePrefix ? ('prefix' as const) : ('suffix' as const);

    // Extra right margin gives labels on the last column room to breathe
    const margin = { top: 18, right: showLabels ? 100 : 18, bottom: 18, left: 18 };

    // recharts 3's ResponsiveContainer no longer injects width/height into a custom
    // (non-recharts) child, so we measure the container ourselves and pass the
    // dimensions to the SVG directly. Starts at the `width` prop and clamps to the
    // observed container width so the diagram stays responsive.
    const containerRef = useRef<HTMLDivElement | null>(null);
    const [measuredWidth, setMeasuredWidth] = useState<number>(width);

    useEffect(() => {
        const el = containerRef.current;
        const measure = (): void => {
            const observedWidth = el?.getBoundingClientRect().width ?? 0;
            setMeasuredWidth(observedWidth > 0 ? Math.min(width, observedWidth) : width);
        };
        measure();
        if (!el || typeof ResizeObserver === 'undefined') return undefined;
        const observer = new ResizeObserver(measure);
        observer.observe(el);
        return (): void => observer.disconnect();
    }, [width]);

    if (!nodes || nodes.length === 0) {
        return (
            <EmptyState
                title="No Data Available"
                description="There is no data to display for this chart."
                icon={<Description />}
                {...emptyStateProps}
            />
        );
    }

    return (
        <Box className={composedClasses.root} data-testid="sankey-diagram">
            <Box ref={containerRef} sx={{ maxWidth: width }}>
                <SankeyDiagramInner
                    width={measuredWidth}
                    height={height}
                    nodes={nodes}
                    flow={flow}
                    showLabels={showLabels}
                    showNodeValues={showNodeValues}
                    tooltip={tooltip}
                    flowOpacity={clampedFlowOpacity}
                    nodeWidth={clampedNodeWidth}
                    nodePadding={clampedNodePadding}
                    colorPalette={colorPalette}
                    levelColors={resolvedLevelColors}
                    primaryValueLabel={primaryValueLabel}
                    primaryValueUnit={primaryValueUnit}
                    secondaryValueLabel={secondaryValueLabel}
                    secondaryValueUnit={secondaryValueUnit}
                    primaryValueUnitType={primaryValueUnitType}
                    secondaryValueUnitType={secondaryValueUnitType}
                    margin={margin}
                    labelColor={labelColor}
                    fontFamily={fontFamily}
                    ariaLabel={ariaLabel}
                    classes={classes}
                    tooltipContent={tooltipContent}
                />
            </Box>
        </Box>
    );
};
