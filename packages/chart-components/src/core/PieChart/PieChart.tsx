import React, { JSX, useRef } from 'react';
import { Box, unstable_composeClasses as composeClasses } from '@mui/material';
import { useTheme, useColorScheme } from '@mui/material/styles';
import { Description } from '@mui/icons-material';
import { EmptyState } from '@brightlayer-ui/react-components';
import { PieChart as RechartsPieChart, Pie, Tooltip, Cell, ResponsiveContainer } from 'recharts';
import { PieChartProps, SinglePointTooltipNoHeadingProps } from './types';
import { dataVisLightColors, dataVisDarkColors } from '../../tokens/colors';
import { chartMotion } from '../../tokens/motion';
import { cx } from '@emotion/css';
import pieChartClasses, { PieChartClassKey, getPieChartUtilityClass } from './PieChartClasses';
import { useCountUp } from '../shared/hooks';
import { LeftSideLegend } from './LeftSideLegend';
import { RightSideLegend } from './RightSideLegend';

const useUtilityClasses = (ownerState: PieChartProps): Record<PieChartClassKey, string> => {
    const { classes } = ownerState;

    const slots = {
        root: ['root'],
        chart: ['chart'],
        legend: ['legend'],
        legendItem: ['legendItem'],
        legendIcon: ['legendIcon'],
        legendLabel: ['legendLabel'],
        legendValue: ['legendValue'],
        legendUnits: ['legendUnits'],
        centralLabel: ['centralLabel'],
        centralUnit: ['centralUnit'],
    };

    return composeClasses(slots, getPieChartUtilityClass, classes);
};
const SinglePointTooltipNoHeading = ({ active, payload }: SinglePointTooltipNoHeadingProps): JSX.Element | null => {
    const base = useTheme();
    const theme = { ...base, palette: base.vars?.palette ?? base.palette };
    const { mode, systemMode } = useColorScheme();
    const isDarkMode = ((mode === 'system' ? systemMode : mode) ?? base.palette.mode) === 'dark';
    if (active && payload?.length) {
        const item = payload[0];
        const tooltipLabelStyle: React.CSSProperties = {
            color: theme.palette.text.primary,
            fontFeatureSettings: "'liga' off, 'clig' off",
            fontFamily: 'Open Sans',
            fontSize: '16px',
            fontStyle: 'normal',
            lineHeight: 'normal',
        };
        return (
            <Box
                sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-start',
                    width: '260px',
                    minWidth: '180px',
                    padding: '16px 24px',
                    gap: '12px',
                    borderRadius: '8px',
                    border: '1px solid rgba(77, 92, 106, 0.12)',
                    background: theme.palette.background.paper,
                    boxShadow: isDarkMode
                        ? '0 0 2px 0 rgba(0, 0, 0, 0.48), 0 8px 16px 0 rgba(0, 0, 0, 0.48), 0 10px 32px 0 rgba(0, 0, 0, 0.48)'
                        : '0 0 2px 0 rgba(0, 0, 0, 0.12), 0 8px 16px 0 rgba(0, 0, 0, 0.12), 0 10px 32px 0 rgba(0, 0, 0, 0.12)',
                }}
            >
                <Box
                    sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        alignSelf: 'stretch',
                    }}
                >
                    {/* Left: dot + label */}
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Box
                            sx={{
                                width: '12px',
                                height: '12px',
                                borderRadius: '50%',
                                backgroundColor: item.payload?.fill,
                                flexShrink: 0,
                            }}
                        />
                        <span style={{ ...tooltipLabelStyle, fontWeight: 400, maxWidth: '160px' }}>{item.name}</span>
                    </Box>
                    {/* Right: value + unit */}
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <span style={{ ...tooltipLabelStyle, fontWeight: 600 }}>
                            {typeof item.value === 'number' ? item.value.toLocaleString() : item.value}
                        </span>
                        {item.payload?.unit && (
                            <>
                                <Box sx={{ width: '4px', height: '4px', flexShrink: 0 }} />
                                <span style={{ ...tooltipLabelStyle, fontWeight: 300 }}>{item.payload.unit}</span>
                            </>
                        )}
                    </Box>
                </Box>
            </Box>
        );
    }
    return null;
};

export const PieChart: React.FC<PieChartProps> = (props) => {
    const {
        data,
        size = 'large',
        legendPosition = 'right',
        variant = 'pie',
        legendValueOrientation = null,
        showLegendValue = false,
        showLegendPercentage = false,
        tooltip = true,
        hideCentralValue = false,
        // Legend overrides
        maxLegendItems,
        formatLegendLabel,
        formatLegendValue,
        formatLegendPercentage,
        // Slice overrides
        maxSlices,
        sliceValueAccessor,
        // Ring center overrides
        centralValue,
        centralUnitPrefix = false,
        centralUnit,
        classes,
        className,
        emptyStateProps,
        sx,
        ...OtherProps
    } = props;
    const generatedClasses = useUtilityClasses(props);
    const isRing = variant === 'ring';
    const isVerticalValues = legendValueOrientation === 'vertical';
    const shouldShowLegendValue = showLegendValue;
    const shouldShowLegendPercentage = showLegendPercentage;
    const base = useTheme();
    const theme = { ...base, palette: base.vars?.palette ?? base.palette };
    const { mode, systemMode } = useColorScheme();
    const isDarkMode = ((mode === 'system' ? systemMode : mode) ?? base.palette.mode) === 'dark';
    const colorPalette = isDarkMode ? dataVisDarkColors : dataVisLightColors;

    // Resolve each item's color upfront so it flows through to tooltip payload.
    // Apply sliceValueAccessor if provided, then cap to maxSlices.
    const allEnrichedData = (data ?? []).map((item, index) => ({
        ...item,
        value: sliceValueAccessor ? sliceValueAccessor(item, index) : item.value,
        fill: item.color ?? colorPalette[index % colorPalette.length],
    }));
    const enrichedData = maxSlices !== undefined ? allEnrichedData.slice(0, Math.max(0, maxSlices)) : allEnrichedData;

    // Legend items may be further capped independently of slices
    const legendData = maxLegendItems !== undefined ? enrichedData.slice(0, Math.max(0, maxLegendItems)) : enrichedData;

    const sizeConfig = {
        large: { pieDiameter: 260, containerW: '492px', containerH: '320px', padding: '24px 40px', gap: '40px' },
        medium: { pieDiameter: 200, containerW: '392px', containerH: '260px', padding: '20px 32px', gap: '32px' },
        small: { pieDiameter: 160, containerW: '320px', containerH: '208px', padding: '16px 24px', gap: '24px' },
    };
    const { pieDiameter, containerW, containerH, padding, gap } = sizeConfig[size];

    const legendColumnThreshold = size === 'large' ? 12 : size === 'medium' ? 10 : 8;
    const legendColumnCount = legendData.length > legendColumnThreshold ? 3 : 2;

    const pieRadius = pieDiameter / 2;
    const showLegend = legendPosition !== 'none';
    const shouldUseContentWidth = showLegend;
    const total = enrichedData.reduce((sum, item) => sum + item.value, 0);

    // ── Ring center label resolution ──────────────────────────────────────────
    const isCenterHidden = hideCentralValue || centralValue === null;
    const resolvedCenterUnit =
        isRing && !isCenterHidden ? (centralUnit ?? enrichedData[0]?.unit ?? undefined) : undefined;
    const numericCenterValue = centralValue !== undefined && centralValue !== null ? centralValue : total;
    const shouldAnimateCenterValue = isRing && !isCenterHidden && typeof numericCenterValue === 'number';
    const { rawValue: animatedCenterRawValue } = useCountUp({
        target: typeof numericCenterValue === 'number' ? numericCenterValue : 0,
        duration: chartMotion.duration.dataEntry,
        disabled: !shouldAnimateCenterValue,
    });
    // Use the user's locale (matching legend values) instead of the hook's fixed 'en-US' formatting.
    const resolvedCenterDisplayValue =
        shouldAnimateCenterValue && typeof numericCenterValue === 'number'
            ? animatedCenterRawValue.toLocaleString()
            : String(numericCenterValue);

    // Keep the ring sweep and the center count-up in lockstep by driving the end angle from the
    // count-up progress instead of using Recharts' independent entry animation.
    const shouldDriveRingSweep = shouldAnimateCenterValue;
    const ringSweepProgress =
        !shouldDriveRingSweep || numericCenterValue === 0
            ? 1
            : Math.min(Math.max(animatedCenterRawValue / numericCenterValue, 0), 1);
    const resolvedEndAngle = shouldDriveRingSweep ? 90 - 360 * ringSweepProgress : -270;

    // ── Legend helper: resolve label / value / percentage for one item ────────
    const getLegendLabel = (item: (typeof enrichedData)[number], index: number): React.ReactNode => {
        if (formatLegendLabel) {
            const custom = formatLegendLabel({ item, index, total });
            if (custom !== undefined) return custom;
        }
        return item.name;
    };

    const getLegendValue = (item: (typeof enrichedData)[number], index: number): string | null => {
        if (formatLegendValue) return formatLegendValue({ item, index, total });
        return item.value.toLocaleString();
    };

    const getLegendPercentage = (item: (typeof enrichedData)[number], index: number): string | null => {
        if (formatLegendPercentage) return formatLegendPercentage({ item, index, total });
        return String(Math.round((item.value / total) * 100));
    };

    const rootRef = useRef<HTMLDivElement | null>(null);
    const setHoveredSlice = (index: number): void => {
        rootRef.current?.setAttribute('data-hovered-slice', String(index));
    };
    const clearHoveredSlice = (): void => {
        rootRef.current?.removeAttribute('data-hovered-slice');
    };
    const onLegendHover = (name: string): void => {
        setHoveredSlice(enrichedData.findIndex((item) => item.name === name));
    };
    const hoverStyles = {
        ...Object.fromEntries(
            enrichedData.map((_, index) => [
                `&[data-hovered-slice="${index}"] .recharts-sector[data-pie-slice]:not([data-pie-slice="${index}"])`,
                { opacity: chartMotion.hover.pie.unselectedOpacity },
            ])
        ),
        ...Object.fromEntries(
            enrichedData.map((_, index) => [
                `&[data-hovered-slice="${index}"] .recharts-sector[data-pie-slice="${index}"]`,
                {
                    opacity: 1,
                    transform: 'scale(1.04)',
                    transformOrigin: 'center',
                },
            ])
        ),
        ...Object.fromEntries(
            legendData.map((_, index) => [
                `&[data-hovered-slice="${index}"] [data-pie-legend-index]:not([data-pie-legend-index="${index}"])`,
                { opacity: chartMotion.hover.legend.unselectedOpacity },
            ])
        ),
    };

    if (!data || data.length === 0) {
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
        <Box
            style={{
                fontFamily: 'Open Sans',
                display: 'flex',
                width: shouldUseContentWidth ? 'max-content' : containerW,
                minWidth: undefined,
                maxWidth: '100%',
                height: isVerticalValues ? undefined : containerH,
                minHeight: containerH,
                padding,
                justifyContent: 'center',
                alignItems: 'flex-start',
                gap,
                boxSizing: 'border-box',
            }}
            className={cx(pieChartClasses.root, generatedClasses.root, 'pieChartContainer', className)}
            data-testid="pie-chart"
            ref={rootRef}
            onMouseLeave={clearHoveredSlice}
            sx={[hoverStyles, ...(Array.isArray(sx) ? sx : sx ? [sx] : [])]}
            {...OtherProps}
        >
            {showLegend && legendPosition === 'left' && (
                <LeftSideLegend
                    data={legendData}
                    size={size}
                    height={pieDiameter}
                    legendColumnCount={legendColumnCount}
                    legendValueOrientation={legendValueOrientation}
                    showLegendValue={shouldShowLegendValue}
                    showLegendPercentage={shouldShowLegendPercentage}
                    classes={classes}
                    formatLegendLabel={getLegendLabel}
                    formatLegendValue={getLegendValue}
                    formatLegendPercentage={getLegendPercentage}
                    onLegendHover={onLegendHover}
                    onLegendLeave={clearHoveredSlice}
                />
            )}
            <Box
                className={cx(pieChartClasses.chart, generatedClasses.chart)}
                style={{
                    width: `${pieDiameter}px`,
                    height: `${pieDiameter}px`,
                    maxWidth: `${pieDiameter}px`,
                    maxHeight: `${pieDiameter}px`,
                    flexShrink: 0,
                    position: 'relative',
                }}
                sx={{
                    '& path:focus, & path:focus-visible, & g:focus, & g:focus-visible': {
                        outline: 'none',
                    },
                }}
            >
                <ResponsiveContainer width="100%" height="100%">
                    <RechartsPieChart margin={{ top: 0, right: 0, bottom: 0, left: 0 }}>
                        <Pie
                            data={enrichedData}
                            startAngle={90}
                            endAngle={resolvedEndAngle}
                            onMouseOver={(_event: unknown, index: number) => setHoveredSlice(index)}
                            onMouseLeave={clearHoveredSlice}
                            dataKey="value"
                            cx="50%"
                            cy="50%"
                            innerRadius={isRing ? pieRadius * 0.7538 : 0}
                            outerRadius={pieRadius}
                            isAnimationActive={!shouldDriveRingSweep}
                            animationDuration={chartMotion.duration.dataEntry}
                            animationEasing={chartMotion.easing.dataEntry}
                            style={{ cursor: 'pointer' }}
                        >
                            {enrichedData.map((sector, index) => (
                                <Cell
                                    key={`${sector.name}-${index}`}
                                    data-pie-slice={index}
                                    fill={sector.fill}
                                    stroke={theme.palette.background.paper}
                                    strokeWidth={2}
                                />
                            ))}
                        </Pie>
                        {tooltip && (
                            <Tooltip
                                content={(tooltipProps: any) => <SinglePointTooltipNoHeading {...tooltipProps} />}
                                wrapperStyle={{ outline: 'none', zIndex: 10 }}
                            />
                        )}
                        <style>
                            {`
                                .smallAxis {
                                    max-width: 320px;
                                }
                                .mediumAxis {
                                    max-width: 420px;
                                }
                                .largeAxis {
                                    max-width: 960px;
                                }
                                .pieChartTooltip {
                                    display: flex;
                                    flex-direction: row;
                                    padding: 16px;
                                    gap: 8px;
                                    background: #ffffff;
                                    box-shadow:
                                        0px 2px 1px -1px rgba(0, 0, 0, 0.2),
                                        0px 1px 1px rgba(0, 0, 0, 0.14),
                                        0px 1px 3px rgba(0, 0, 0, 0.12);
                                    border-radius: 4px;
                                    font-family: "Open Sans";
                                    font-style: normal;
                                    font-weight: 400;
                                    font-size: 14px;
                                    line-height: 20px;
                                    color: #424e54;
                                }
                                    .circle {
                                    display: flex;
                                    width: 20px;
                                    height: 20px;
                                    background-color: green;
                                    border-radius: 50%;
                                }
                                .recharts-sector:focus,
                                .recharts-sector:focus-visible {
                                    outline: none;
                                }
                            `}
                        </style>
                    </RechartsPieChart>
                </ResponsiveContainer>
                {isRing && !isCenterHidden && resolvedCenterDisplayValue && (
                    <Box
                        style={{
                            position: 'absolute',
                            top: '50%',
                            left: '50%',
                            transform: 'translate(-50%, -50%)',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            pointerEvents: 'none',
                            maxWidth: `${pieRadius * 0.7538 * 2 * 0.85}px`,
                            textAlign: 'center',
                            zIndex: 1,
                        }}
                    >
                        {resolvedCenterUnit && centralUnitPrefix && (
                            <span
                                className={cx(pieChartClasses.centralUnit, generatedClasses.centralUnit)}
                                style={{
                                    color: theme.palette.text.primary,
                                    fontFamily: 'Open Sans',
                                    fontSize: size === 'large' ? '20px' : size === 'medium' ? '16px' : '14px',
                                    fontWeight: 300,
                                    lineHeight: 'normal',
                                    fontFeatureSettings: "'liga' off, 'clig' off",
                                    whiteSpace: 'nowrap',
                                }}
                            >
                                {resolvedCenterUnit}
                            </span>
                        )}
                        <span
                            className={cx(pieChartClasses.centralLabel, generatedClasses.centralLabel)}
                            style={{
                                color: theme.palette.text.primary,
                                fontFamily: 'Open Sans',
                                fontSize: size === 'large' ? '34px' : size === 'medium' ? '26px' : '20px',
                                fontWeight: 600,
                                lineHeight: 'normal',
                                fontFeatureSettings: "'liga' off, 'clig' off",
                                whiteSpace: 'nowrap',
                            }}
                        >
                            {resolvedCenterDisplayValue}
                        </span>
                        {resolvedCenterUnit && !centralUnitPrefix && (
                            <span
                                className={cx(pieChartClasses.centralUnit, generatedClasses.centralUnit)}
                                style={{
                                    color: theme.palette.text.primary,
                                    fontFamily: 'Open Sans',
                                    fontSize: size === 'large' ? '20px' : size === 'medium' ? '16px' : '14px',
                                    fontWeight: 300,
                                    lineHeight: 'normal',
                                    fontFeatureSettings: "'liga' off, 'clig' off",
                                    whiteSpace: 'nowrap',
                                }}
                            >
                                {resolvedCenterUnit}
                            </span>
                        )}
                    </Box>
                )}
            </Box>
            {showLegend && legendPosition === 'right' && (
                <RightSideLegend
                    data={legendData}
                    size={size}
                    height={pieDiameter}
                    legendColumnCount={legendColumnCount}
                    legendValueOrientation={legendValueOrientation}
                    showLegendValue={shouldShowLegendValue}
                    showLegendPercentage={shouldShowLegendPercentage}
                    classes={classes}
                    formatLegendLabel={getLegendLabel}
                    formatLegendValue={getLegendValue}
                    formatLegendPercentage={getLegendPercentage}
                    onLegendHover={onLegendHover}
                    onLegendLeave={clearHoveredSlice}
                />
            )}
        </Box>
    );
};
