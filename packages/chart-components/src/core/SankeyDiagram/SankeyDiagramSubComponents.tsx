import React, { JSX } from 'react';
import ReactDOM from 'react-dom';
import { Box, useTheme, unstable_composeClasses as composeClasses, ThemeProvider } from '@mui/material';
import { SankeyNodeShapeProps, SankeyFlowShapeProps, SankeyTooltipProps } from './types';
import { getSankeyDiagramUtilityClass, type SankeyDiagramClasses } from './SankeyDiagramClasses';

// ---------------------------------------------------------------------------
// Utility classes hook
// ---------------------------------------------------------------------------

type OwnerState = { classes?: Partial<SankeyDiagramClasses> };

export const useUtilityClasses = (ownerState: OwnerState): SankeyDiagramClasses => {
    const { classes } = ownerState;
    const slots = {
        root: ['root'],
        node: ['node'],
        flow: ['flow'],
        tooltip: ['tooltip'],
        emptyState: ['emptyState'],
    };
    return composeClasses(slots, getSankeyDiagramUtilityClass, classes) as SankeyDiagramClasses;
};

// ---------------------------------------------------------------------------
// Tooltip
// ---------------------------------------------------------------------------

export const SankeyTooltip = ({
    hoveredNode,
    hoveredFlow,
    x,
    y,
    primaryValueLabel = '',
    primaryValueUnit = '',
    secondaryValueLabel = '',
    secondaryValueUnit = '',
    primaryValueUnitType = 'suffix',
    secondaryValueUnitType = 'suffix',
    className,
    tooltipContent,
}: SankeyTooltipProps): JSX.Element | null => {
    const base = useTheme();
    const theme = base;
    const isDark = base.palette.mode === 'dark';
    const fontFamily = theme.typography.fontFamily ?? 'Open Sans';

    if (!hoveredNode && !hoveredFlow) return null;

    const OFFSET = 12;
    const TOOLTIP_WIDTH = 300;
    const TOOLTIP_HEIGHT_EST = 150;

    const viewportWidth = typeof window !== 'undefined' ? window.innerWidth : Infinity;
    const viewportHeight = typeof window !== 'undefined' ? window.innerHeight : Infinity;

    const safeLeft = x + OFFSET + TOOLTIP_WIDTH > viewportWidth ? x - OFFSET - TOOLTIP_WIDTH : x + OFFSET;
    const safeTop = y + OFFSET + TOOLTIP_HEIGHT_EST > viewportHeight ? y - OFFSET - TOOLTIP_HEIGHT_EST : y + OFFSET;

    // Build the context for the render prop (includes computed safe position)
    const context: import('./types').SankeyTooltipContext = hoveredNode
        ? { type: 'node', node: hoveredNode, position: { left: safeLeft, top: safeTop } }
        : { type: 'flow', flow: hoveredFlow!, position: { left: safeLeft, top: safeTop } };

    // When the adopter supplies tooltipContent they own the full rendering —
    // no wrapper is applied, giving them complete control over dimensions and style.
    if (tooltipContent) {
        // Cast to any to bridge the dual @types/react version present in the monorepo
        // (package-local React 19 vs root workspace React).
        return <>{ReactDOM.createPortal(tooltipContent(context) as any, document.body)}</>;
    }

    const boxShadow = isDark
        ? '0 0 2px 0 rgba(0,0,0,0.48), 0 8px 16px 0 rgba(0,0,0,0.48)'
        : '0 0 2px 0 rgba(0,0,0,0.12), 0 8px 16px 0 rgba(0,0,0,0.12)';

    const unitSpanSx = {
        fontFamily,
        fontWeight: 300,
        fontSize: '16px',
        lineHeight: '100%',
        letterSpacing: 0,
        color: 'text.primary',
    };
    const renderRow = (
        label: string,
        value: number,
        unit: string,
        unitType: 'prefix' | 'suffix' = 'suffix'
    ): JSX.Element => {
        const unitEl = unit ? (
            <Box component="span" sx={unitSpanSx}>
                {unit}
            </Box>
        ) : null;
        return (
            <Box sx={{ display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box
                    sx={{
                        fontFamily,
                        fontWeight: 400,
                        fontSize: '16px',
                        lineHeight: '100%',
                        letterSpacing: 0,
                        color: 'text.primary',
                    }}
                >
                    {label}
                </Box>
                <Box sx={{ display: 'flex', flexDirection: 'row', alignItems: 'baseline', gap: '4px' }}>
                    {unitType === 'prefix' && unitEl}
                    <Box
                        component="span"
                        sx={{
                            fontFamily,
                            fontWeight: 600,
                            fontSize: '16px',
                            lineHeight: '100%',
                            letterSpacing: 0,
                            color: 'text.primary',
                        }}
                    >
                        {value.toLocaleString()}
                    </Box>
                    {unitType === 'suffix' && unitEl}
                </Box>
            </Box>
        );
    };

    let heading = '';
    let primaryValue = 0;
    let secondaryValue: number | undefined;

    if (hoveredNode) {
        heading = hoveredNode.label;
        primaryValue = hoveredNode.value;
        secondaryValue = hoveredNode.secondaryValue;
    } else if (hoveredFlow) {
        heading = `${hoveredFlow.source.label} to ${hoveredFlow.target.label}`;
        primaryValue = hoveredFlow.value;
        secondaryValue = hoveredFlow.secondaryValue;
    }

    return (
        <>
            {ReactDOM.createPortal(
                // Re-provide the current theme for the portal content so `sx` palette tokens
                // (e.g. "text.primary", "background.paper") resolve against the active theme.
                <ThemeProvider theme={base}>
                    <Box
                        className={className}
                        sx={{
                            position: 'fixed',
                            left: safeLeft,
                            top: safeTop,
                            pointerEvents: 'none',
                            zIndex: 9999,
                            display: 'flex',
                            flexDirection: 'column',
                            padding: '16px 24px',
                            gap: '12px',
                            bgcolor: 'background.paper',
                            border: `1px solid rgba(77, 92, 106, 0.12)`,
                            boxShadow,
                            borderRadius: '8px',
                            fontFamily,
                            minWidth: '180px',
                            width: '300px',
                        }}
                    >
                        <>
                            <Box
                                sx={{
                                    fontFamily,
                                    fontWeight: 600,
                                    fontSize: '16px',
                                    lineHeight: '100%',
                                    letterSpacing: 0,
                                    color: 'text.primary',
                                }}
                            >
                                {heading}
                            </Box>
                            {renderRow(primaryValueLabel, primaryValue, primaryValueUnit, primaryValueUnitType)}
                            {secondaryValue !== undefined &&
                                secondaryValueLabel &&
                                renderRow(
                                    secondaryValueLabel,
                                    secondaryValue,
                                    secondaryValueUnit,
                                    secondaryValueUnitType
                                )}
                        </>
                    </Box>
                </ThemeProvider>,
                document.body
            )}
        </>
    );
};

// ---------------------------------------------------------------------------
// Node and flow shapes
// ---------------------------------------------------------------------------

export const SankeyNodeShape = ({
    node,
    showLabels,
    showNodeValues,
    primaryValueUnit = '',
    primaryValueUnitType = 'suffix',
    nodeWidth,
    labelColor,
    fontFamily,
    nodeOpacity,
    className,
    onMouseEnter,
    onMouseLeave,
    labelStyle,
}: SankeyNodeShapeProps & { labelStyle?: React.CSSProperties }): JSX.Element => (
    <g
        className={className}
        opacity={nodeOpacity}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
        style={{ cursor: 'pointer', transition: 'opacity 0.15s ease' }}
    >
        <rect x={node.x} y={node.y} width={node.width} height={node.height} fill={node.color} rx={0} ry={0} />
        {showLabels && (
            <g style={labelStyle}>
                <text
                    x={node.x + nodeWidth + 8}
                    y={node.y + node.height / 2 + (showNodeValues ? -10 : 0)}
                    dominantBaseline="middle"
                    style={{
                        fontFamily,
                        fontWeight: 400,
                        fontSize: '16px',
                        lineHeight: '100%',
                        letterSpacing: 0,
                        fill: labelColor,
                        userSelect: 'none',
                    }}
                >
                    {node.label}
                </text>
                {showNodeValues && (
                    <text
                        x={node.x + nodeWidth + 8}
                        y={node.y + node.height / 2 + 10}
                        dominantBaseline="middle"
                        style={{
                            fontFamily,
                            fontSize: '16px',
                            fill: labelColor,
                            userSelect: 'none',
                            lineHeight: '100%',
                            letterSpacing: 0,
                        }}
                    >
                        {primaryValueUnitType === 'prefix' && primaryValueUnit && (
                            <tspan
                                style={{
                                    fontFamily,
                                    fontWeight: 300,
                                    fontSize: '16px',
                                    lineHeight: '100%',
                                    letterSpacing: 0,
                                }}
                            >
                                {`${primaryValueUnit} `}
                            </tspan>
                        )}
                        <tspan
                            style={{
                                fontFamily,
                                fontWeight: 600,
                                fontSize: '16px',
                                lineHeight: '100%',
                                letterSpacing: 0,
                            }}
                        >
                            {node.value.toLocaleString()}
                        </tspan>
                        {primaryValueUnitType === 'suffix' && primaryValueUnit && (
                            <tspan
                                style={{
                                    fontFamily,
                                    fontWeight: 300,
                                    fontSize: '16px',
                                    lineHeight: '100%',
                                    letterSpacing: 0,
                                }}
                            >
                                {` ${primaryValueUnit}`}
                            </tspan>
                        )}
                    </text>
                )}
            </g>
        )}
    </g>
);

export const SankeyFlowShape = ({
    flow,
    gradientId,
    groupOpacity,
    className,
    onMouseEnter,
    onMouseLeave,
}: SankeyFlowShapeProps): JSX.Element => {
    const { source, target, sy, ty, thickness } = flow;
    const x0 = source.x + source.width;
    const x1 = target.x;
    const cpX = (x0 + x1) / 2;

    const d = [
        `M ${x0},${sy - thickness / 2}`,
        `C ${cpX},${sy - thickness / 2} ${cpX},${ty - thickness / 2} ${x1},${ty - thickness / 2}`,
        `L ${x1},${ty + thickness / 2}`,
        `C ${cpX},${ty + thickness / 2} ${cpX},${sy + thickness / 2} ${x0},${sy + thickness / 2}`,
        'Z',
    ].join(' ');

    return (
        <g
            className={className}
            opacity={groupOpacity}
            onMouseEnter={onMouseEnter}
            onMouseLeave={onMouseLeave}
            style={{ transition: 'opacity 0.15s ease' }}
        >
            <path d={d} fill={`url(#${gradientId})`} stroke="none" style={{ cursor: 'pointer' }} />
        </g>
    );
};
