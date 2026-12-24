import React, { useRef, useState } from 'react';
import { Box, useTheme, unstable_composeClasses as composeClasses } from '@mui/material';
import { useColorScheme } from '@mui/material/styles';
import { Description } from '@mui/icons-material';
import { EmptyState } from '@brightlayer-ui/react-components';
import {
    ComposedChart,
    Bar,
    Line,
    Cell,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ReferenceLine,
    ResponsiveContainer,
} from 'recharts';
import { LineBarComposedChartProps, LineBarComposedChartLine, LineBarComposedChartBar } from './types';
import {
    LineBarComposedChartClassKey,
    LineBarComposedChartClasses,
    getLineBarComposedChartUtilityClass,
} from './LineBarComposedChartClasses';
import { chartMotion, dataVisLightColors, dataVisDarkColors, dataVisUnderlay } from '../../tokens';
import { ThresholdIcon } from '../../components/ThresholdIcon/ThresholdIcon';
import { renderChartUnderlay } from '../../components';
import {
    HorizontalXValueLabel,
    HorizontalYCategoryLabel,
    XChannelValueLabel,
    YChannelValueLabel,
    YChannelValueLabelRight,
} from './AxisLabels';
import { MultiPointTooltip } from './MultiPointTooltip';
import { CircleLegend } from './CircleLegend';
import { CustomRefLabel } from './CustomRefLabel';
import { barEntryKeyframes, ThresholdBarShape } from './ThresholdBarShape';
import { CheckboxLegend } from './CheckboxLegend';
import { normalizeReferenceLines } from '../shared/referenceLines';

const useUtilityClasses = (ownerState: {
    classes?: LineBarComposedChartClasses;
}): Record<LineBarComposedChartClassKey, string> => {
    const { classes } = ownerState;
    const slots = {
        root: ['root'],
        chartContainer: ['chartContainer'],
        legend: ['legend'],
        legendItem: ['legendItem'],
        legendLabel: ['legendLabel'],
    };
    return composeClasses(slots, getLineBarComposedChartUtilityClass, classes);
};

//----------------------------------------------------------------------------------------------------
//                                       Main LineBarComposedChart Component
//----------------------------------------------------------------------------------------------------
export const LineBarComposedChart: React.FC<LineBarComposedChartProps> = (props) => {
    const {
        bars,
        lines,
        xAxisKey,
        data,
        yAxisUnit,
        yAxisUnitPrefix,
        tooltip,
        size = 'medium',
        xReferenceLines: xReferenceLinesProp,
        yReferenceLines: yReferenceLinesProp,
        thresholds: thresholdsProp,
        isThreshold = false,
        legendType = 'standard',
        threshold,
        thresholdColor = dataVisUnderlay.danger,
        underlay,
        barGap = 4,
        barSize = 24,
        showRightYAxis = true,
        sx,
        style,
        classes,
        emptyStateProps,
    } = props;
    const generatedClasses = useUtilityClasses({ classes });
    const base = useTheme();
    const theme = { ...base, palette: base.vars?.palette ?? base.palette };
    const { mode, systemMode } = useColorScheme();
    const isDarkMode = ((mode === 'system' ? systemMode : mode) ?? base.palette.mode) === 'dark';
    const colorPalette = isDarkMode ? dataVisDarkColors : dataVisLightColors;
    const isHorizontal = false;
    const channelFont = size === 'large' ? 16 : 12;
    const lineStroke = Number(size === 'large' ? 3 : size === 'medium' ? 2 : 1);
    const radiusArray: [number, number, number, number] = isHorizontal
        ? size === 'small'
            ? [0, 2, 2, 0]
            : [0, 3, 3, 0]
        : size === 'small'
          ? [2, 2, 0, 0]
          : [3, 3, 0, 0];

    const totalSeriesCount = bars.length + lines.length;
    const [disable, setDisable] = useState<string[]>([]);
    const [checked, setChecked] = useState(new Array(totalSeriesCount).fill(true));
    const rootRef = useRef<HTMLDivElement | null>(null);
    const animatedBarsRef = useRef<Set<string>>(new Set());

    const clearChartHover = (): void => {
        rootRef.current?.removeAttribute('data-active-category');
        rootRef.current?.removeAttribute('data-tooltip-active');
        rootRef.current?.removeAttribute('data-hovered-series');
    };
    const clearLegendHover = (): void => {
        rootRef.current?.removeAttribute('data-hovered-series');
    };

    const xReferenceLines = normalizeReferenceLines(xReferenceLinesProp);
    const yReferenceLines = normalizeReferenceLines(yReferenceLinesProp);

    const resolvedThresholds = React.useMemo(() => {
        if (thresholdsProp && thresholdsProp.length > 0) {
            return thresholdsProp.map((thresholdItem) => ({
                ...thresholdItem,
                color: thresholdItem.color ?? thresholdColor,
            }));
        }
        if (isThreshold && threshold !== undefined) {
            return [{ ifAbove: threshold, color: thresholdColor }];
        }
        return [];
    }, [thresholdsProp, isThreshold, threshold, thresholdColor]);

    const thresholdReferenceLines = React.useMemo(
        () =>
            !underlay
                ? thresholdsProp && thresholdsProp.length > 0
                    ? resolvedThresholds.filter((thresholdItem) => !Number.isNaN(Number(thresholdItem.ifAbove)))
                    : threshold !== undefined
                      ? [{ ifAbove: threshold, color: thresholdColor }]
                      : []
                : [],
        [resolvedThresholds, thresholdsProp, threshold, thresholdColor, underlay]
    );

    const handleLegendChange = (index: number): void => {
        setChecked((prevChecked) => {
            const newStateCheck = [...prevChecked];
            newStateCheck[index] = !prevChecked[index];
            return newStateCheck;
        });
    };

    const tooltipComponent = tooltip && (
        <Tooltip
            wrapperStyle={{ outline: 'none' }}
            cursor={{
                stroke: theme.palette.text.primary,
                strokeWidth: '1px',
                strokeDasharray: '2 2',
                cursor: 'pointer',
            }}
            filterNull
            content={
                <MultiPointTooltip
                    active={false}
                    payload={[]}
                    xAxisKey={xAxisKey || ''}
                    yAxisUnit={yAxisUnit || ''}
                    yAxisUnitPrefix={yAxisUnitPrefix}
                    showRightYAxis={showRightYAxis}
                    lines={lines}
                    bars={bars}
                />
            }
        />
    );

    const tickInterval = Number(size === 'large' ? 0 : size === 'medium' ? 1 : 2);
    const getColorBySeriesIndex = (seriesIndex: number): string => colorPalette[seriesIndex % colorPalette.length];
    const getBarColor = (bar: LineBarComposedChartBar, barIndex: number): string =>
        bar.fill || bar.stroke || getColorBySeriesIndex(barIndex);
    const getLineColor = (line: LineBarComposedChartLine, lineIndex: number): string =>
        line.stroke || getColorBySeriesIndex(bars.length + lineIndex);
    const isRightAxisId = (axisId?: string): boolean => Boolean(axisId?.startsWith('right'));

    const resolveBarYAxisId = (axisId?: string): string => {
        if (isHorizontal) {
            return 'left';
        }
        return axisId ?? 'left';
    };

    const resolveLineYAxisId = (axisId?: string): string => {
        if (isHorizontal) {
            return 'left';
        }
        return axisId ?? 'right';
    };

    // Build legend payload from both bars and lines
    // Only include ThresholdIcon for lines when using circle legend type
    const legendPayload = [
        ...bars.map((bar, index) => ({
            dataKey: bar.dataKey,
            color: getBarColor(bar, index),
            value: bar.dataKey,
        })),
        ...lines.map((line, index) => {
            const lineColor = getLineColor(line, index);
            return {
                dataKey: line.dataKey,
                color: lineColor,
                value: line.dataKey,
                icon: legendType === 'standard' ? <ThresholdIcon color={lineColor} /> : undefined,
            };
        }),
    ];

    const setLegendHover = (dataKey: string): void => {
        const seriesIndex = legendPayload.findIndex((item) => item.dataKey === dataKey);
        rootRef.current?.setAttribute('data-hovered-series', String(seriesIndex));
    };

    const maxHeight = size === 'large' ? 480 : size === 'medium' ? 355 : 255;
    const showLegend = totalSeriesCount > 1 && legendType !== 'none';
    const hoverStyles = {
        '& .recharts-tooltip-wrapper': { visibility: 'hidden !important' },
        '&[data-tooltip-active="true"] .recharts-tooltip-wrapper': { visibility: 'visible !important' },
        ...Object.fromEntries(
            data.map((_, index) => [
                `&[data-active-category="${index}"] [data-composed-category]:not([data-composed-category="${index}"])`,
                { opacity: chartMotion.hover.bar.unselectedOpacity },
            ])
        ),
        ...Object.fromEntries(
            legendPayload.map((_, index) => [
                `&[data-hovered-series="${index}"] [data-composed-series]:not([data-composed-series="${index}"]), &[data-hovered-series="${index}"] [data-composed-legend-series]:not([data-composed-legend-series="${index}"])`,
                { opacity: chartMotion.hover.legend.unselectedOpacity },
            ])
        ),
        ...Object.fromEntries(
            lines.map((_, index) => {
                const seriesIndex = bars.length + index;
                return [
                    `&[data-hovered-series="${seriesIndex}"] .line-series-dot-${seriesIndex}, &[data-hovered-series="${seriesIndex}"] .line-series-${seriesIndex}`,
                    { opacity: 1 },
                ];
            })
        ),
        ...Object.fromEntries(
            lines.map((_, index) => {
                const seriesIndex = bars.length + index;
                return [
                    `&[data-hovered-series]:not([data-hovered-series="${seriesIndex}"]) .line-series-dot-${seriesIndex}, &[data-hovered-series]:not([data-hovered-series="${seriesIndex}"]) .line-series-${seriesIndex}`,
                    { opacity: chartMotion.hover.line.unselectedOpacity },
                ];
            })
        ),
        ...Object.fromEntries(
            data.map((_, index) => [
                `&[data-active-category="${index}"] [data-composed-category="${index}"]`,
                { opacity: 1 },
            ])
        ),
    };

    // Determine all unique right Y-axis IDs being used
    const rightAxisIds = new Set<string>();
    if (!isHorizontal) {
        bars.forEach((bar) => {
            const resolvedAxisId = resolveBarYAxisId(bar.yAxisId);
            if (isRightAxisId(resolvedAxisId)) {
                rightAxisIds.add(resolvedAxisId);
            }
        });
        lines.forEach((line) => {
            const resolvedAxisId = resolveLineYAxisId(line.yAxisId);
            if (isRightAxisId(resolvedAxisId)) {
                rightAxisIds.add(resolvedAxisId);
            }
        });
    }
    const rightAxisArray = Array.from(rightAxisIds);
    const visibleRightAxisCount = showRightYAxis ? rightAxisArray.length : 0;
    const chartRightMargin = 20 + visibleRightAxisCount * 40;
    const chartLeftMargin = isHorizontal ? 56 : 28;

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
            data-testid="line-bar-chart"
            className={['blui-LineBarComposedChart-root', generatedClasses.root].filter(Boolean).join(' ')}
            ref={rootRef}
            sx={[hoverStyles, ...(Array.isArray(sx) ? sx : sx ? [sx] : [])]}
            style={style}
            onMouseLeave={clearChartHover}
        >
            {barEntryKeyframes}
            <Box
                className={['blui-LineBarComposedChart-chartContainer', `${size}Axis`, generatedClasses.chartContainer]
                    .filter(Boolean)
                    .join(' ')}
                sx={{ maxWidth: size === 'large' ? 1000 : size === 'medium' ? 600 : 400 }}
            >
                {showLegend &&
                    (legendType === 'standard' ? (
                        <CircleLegend
                            payload={legendPayload}
                            generatedClasses={generatedClasses}
                            onLegendHover={setLegendHover}
                            onLegendLeave={clearLegendHover}
                        />
                    ) : (
                        <CheckboxLegend
                            payload={legendPayload}
                            disable={disable}
                            setDisable={setDisable}
                            checked={checked}
                            handleLegendChange={handleLegendChange}
                            generatedClasses={generatedClasses}
                        />
                    ))}
                <ResponsiveContainer height={maxHeight}>
                    <ComposedChart
                        layout={isHorizontal ? 'vertical' : 'horizontal'}
                        stackOffset="sign"
                        barCategoryGap="20%"
                        barGap={barGap}
                        barSize={barSize}
                        height={size === 'large' ? 540 : size === 'medium' ? 355 : 255}
                        data={data}
                        style={{ cursor: 'pointer' }}
                        margin={{
                            right: chartRightMargin,
                            top: 18,
                            left: chartLeftMargin,
                        }}
                        onMouseMove={(state) => {
                            if (state?.isTooltipActive) {
                                rootRef.current?.setAttribute('data-tooltip-active', 'true');
                                if (state.activeTooltipIndex !== null && state.activeTooltipIndex !== undefined) {
                                    rootRef.current?.setAttribute(
                                        'data-active-category',
                                        String(Number(state.activeTooltipIndex))
                                    );
                                }
                            } else {
                                rootRef.current?.removeAttribute('data-tooltip-active');
                                rootRef.current?.removeAttribute('data-active-category');
                            }
                        }}
                        onMouseLeave={clearChartHover}
                    >
                        {underlay && renderChartUnderlay(underlay.props)}

                        <CartesianGrid
                            yAxisId="left"
                            strokeDasharray="3 3"
                            stroke={theme.palette.divider}
                            vertical={isHorizontal}
                            horizontal={!isHorizontal}
                        />

                        {isHorizontal ? (
                            <>
                                <XAxis
                                    type="number"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={(tickProps: any) => (
                                        <HorizontalXValueLabel
                                            {...tickProps}
                                            yAxisUnit={yAxisUnit}
                                            yAxisUnitPrefix={yAxisUnitPrefix}
                                            channelFont={channelFont}
                                        />
                                    )}
                                    interval="preserveStartEnd"
                                />
                                <YAxis
                                    yAxisId="left"
                                    type="category"
                                    dataKey={xAxisKey}
                                    axisLine={false}
                                    tickLine={false}
                                    interval={0}
                                    tick={(tickProps: any) => (
                                        <HorizontalYCategoryLabel {...tickProps} channelFont={channelFont} />
                                    )}
                                    width={100}
                                    tickMargin={10}
                                />
                            </>
                        ) : (
                            <>
                                <XAxis
                                    axisLine={false}
                                    interval={tickInterval}
                                    dataKey={xAxisKey}
                                    tickLine={false}
                                    padding={{ left: 12, right: 12 }}
                                    tick={(tickProps: any) => (
                                        <XChannelValueLabel {...tickProps} channelFont={channelFont} />
                                    )}
                                />
                                <YAxis
                                    yAxisId="left"
                                    width={80}
                                    tickLine={false}
                                    tick={(tickProps: any) => {
                                        const leftSeriesForAxis = [
                                            ...bars.filter((b) => resolveBarYAxisId(b.yAxisId) === 'left'),
                                            ...lines.filter((l) => resolveLineYAxisId(l.yAxisId) === 'left'),
                                        ];
                                        const leftUnitForAxis = yAxisUnit ?? leftSeriesForAxis[0]?.unit;
                                        const leftPrefixForAxis = leftSeriesForAxis[0]?.unitPrefix;
                                        return (
                                            <YChannelValueLabel
                                                {...tickProps}
                                                yAxisUnit={leftUnitForAxis}
                                                yAxisUnitPrefix={yAxisUnitPrefix ?? Boolean(leftPrefixForAxis)}
                                                channelFont={channelFont}
                                            />
                                        );
                                    }}
                                    axisLine={false}
                                />
                                {rightAxisArray.map((axisId) => {
                                    // Get unit for this axis from first line/bar that uses it
                                    const seriesForAxis = [
                                        ...bars.filter((b) => resolveBarYAxisId(b.yAxisId) === axisId),
                                        ...lines.filter((l) => resolveLineYAxisId(l.yAxisId) === axisId),
                                    ];
                                    const unitForAxis = seriesForAxis[0]?.unit;
                                    const prefixForAxis = seriesForAxis[0]?.unitPrefix;
                                    const suffixForAxis = seriesForAxis[0]?.unitSuffix;

                                    return (
                                        <YAxis
                                            key={`${axisId}-axis`}
                                            yAxisId={axisId}
                                            orientation="right"
                                            hide={!showRightYAxis}
                                            tickLine={false}
                                            tick={(tickProps: any) => (
                                                <YChannelValueLabelRight
                                                    {...tickProps}
                                                    yAxisUnit={unitForAxis}
                                                    yAxisUnitPrefix={yAxisUnitPrefix}
                                                    unitPrefix={prefixForAxis}
                                                    unitSuffix={suffixForAxis}
                                                    channelFont={channelFont}
                                                />
                                            )}
                                            axisLine={false}
                                        />
                                    );
                                })}
                            </>
                        )}
                        {/* Render bars */}
                        {bars
                            ?.filter((bar) => !disable.includes(bar.dataKey))
                            .map((bar, barIndex, filteredBars) => {
                                const originalIndex = bars.findIndex((b) => b.dataKey === bar.dataKey);
                                const isTopOfStack = bar.stackId
                                    ? filteredBars.filter((b) => b.stackId === bar.stackId).pop()?.dataKey ===
                                      bar.dataKey
                                    : true;
                                const barRadius = isTopOfStack
                                    ? radiusArray
                                    : ([0, 0, 0, 0] as [number, number, number, number]);
                                const barFill = getBarColor(bar, originalIndex);

                                const getStackOffsets = (
                                    payload: Record<string, unknown> | undefined
                                ): {
                                    stackStartValue: number;
                                    stackEndValue: number;
                                } => {
                                    const resolvedBarValue = Number(payload?.[bar.dataKey] ?? 0);

                                    if (!bar.stackId || Number.isNaN(resolvedBarValue)) {
                                        return {
                                            stackStartValue: resolvedBarValue >= 0 ? 0 : resolvedBarValue,
                                            stackEndValue: resolvedBarValue >= 0 ? resolvedBarValue : 0,
                                        };
                                    }

                                    const priorStackTotal = filteredBars
                                        .slice(0, barIndex)
                                        .reduce((sum, stackedBar) => {
                                            if (stackedBar.stackId !== bar.stackId) {
                                                return sum;
                                            }

                                            const stackedValue = Number(payload?.[stackedBar.dataKey] ?? 0);
                                            if (Number.isNaN(stackedValue)) {
                                                return sum;
                                            }

                                            const sameSign =
                                                resolvedBarValue >= 0 ? stackedValue >= 0 : stackedValue < 0;
                                            return sameSign ? sum + stackedValue : sum;
                                        }, 0);

                                    return {
                                        stackStartValue: priorStackTotal,
                                        stackEndValue: priorStackTotal + resolvedBarValue,
                                    };
                                };
                                return (
                                    <Bar
                                        key={bar.dataKey}
                                        type="monotone"
                                        dataKey={bar.dataKey}
                                        stackId={bar.stackId}
                                        yAxisId={resolveBarYAxisId(bar.yAxisId)}
                                        fill={barFill}
                                        radius={barRadius}
                                        style={{ cursor: 'pointer' }}
                                        isAnimationActive={false}
                                        onMouseEnter={(_data: unknown, dataIndex: number) => {
                                            rootRef.current?.setAttribute('data-tooltip-active', 'true');
                                            rootRef.current?.setAttribute('data-active-category', String(dataIndex));
                                        }}
                                        onMouseLeave={clearChartHover}
                                        shape={(shapeProps: any) => {
                                            const resolvedValue = Number(
                                                shapeProps.payload?.[bar.dataKey] ?? shapeProps.value ?? 0
                                            );
                                            const { stackStartValue, stackEndValue } = getStackOffsets(
                                                shapeProps.payload
                                            );
                                            const barOrder =
                                                Number(shapeProps.index ?? 0) * filteredBars.length + barIndex;
                                            const animationKey = `${bar.dataKey}-${String(shapeProps.index ?? 0)}`;
                                            return (
                                                <g
                                                    data-composed-category={String(shapeProps.index ?? 0)}
                                                    data-composed-series={originalIndex}
                                                >
                                                    <ThresholdBarShape
                                                        {...shapeProps}
                                                        fill={barFill}
                                                        thresholds={resolvedThresholds}
                                                        value={resolvedValue}
                                                        stackStartValue={stackStartValue}
                                                        stackEndValue={stackEndValue}
                                                        radius={barRadius}
                                                        isHorizontal={isHorizontal}
                                                        strokeWidth={bar.stackId ? 2 : 0}
                                                        animate={!animatedBarsRef.current.has(animationKey)}
                                                        onAnimationComplete={() => {
                                                            animatedBarsRef.current.add(animationKey);
                                                        }}
                                                        animationDelay={barOrder * chartMotion.duration.staggerDelay}
                                                        animationDuration={chartMotion.duration.barEntry}
                                                        animationEasing={chartMotion.easing.dataEntry}
                                                    />
                                                </g>
                                            );
                                        }}
                                    >
                                        {data.map((entry, idx) => (
                                            <Cell
                                                data-composed-category={idx}
                                                key={`${entry[xAxisKey || '']}${bar.dataKey}`}
                                            />
                                        ))}
                                    </Bar>
                                );
                            })}
                        {/* Render lines */}
                        {lines
                            ?.filter((line) => !disable.includes(line.dataKey))
                            .map((line) => {
                                const originalIndex = lines.findIndex((l) => l.dataKey === line.dataKey);
                                const lineColor = getLineColor(line, originalIndex);
                                const seriesIndex = bars.length + originalIndex;

                                return (
                                    <Line
                                        key={line.dataKey}
                                        type="linear"
                                        dataKey={line.dataKey}
                                        className={`line-series-${seriesIndex}`}
                                        yAxisId={resolveLineYAxisId(line.yAxisId)}
                                        stroke={lineColor}
                                        strokeWidth={lineStroke}
                                        dot={
                                            line.dot !== false && {
                                                r: 4,
                                                fill: theme.palette.background.paper,
                                                stroke: lineColor,
                                                strokeWidth: 2,
                                                className: `line-series-dot-${seriesIndex}`,
                                            }
                                        }
                                        isAnimationActive={true}
                                        animationDuration={chartMotion.duration.dataEntry}
                                        animationEasing={chartMotion.easing.dataEntry}
                                        style={{ cursor: 'pointer' }}
                                        activeDot={{
                                            r: 4,
                                            fill: theme.palette.background.paper,
                                            stroke: lineColor,
                                            strokeWidth: 2,
                                            className: `line-series-dot-${seriesIndex}`,
                                            onMouseEnter: () => {
                                                rootRef.current?.setAttribute('data-tooltip-active', 'true');
                                            },
                                            onMouseLeave: clearChartHover,
                                        }}
                                    />
                                );
                            })}
                        {/* Reference lines */}
                        {xReferenceLines.map((refLine, index) => (
                            <ReferenceLine
                                key={`x-ref-line-${String(refLine.value)}-${index}`}
                                x={isHorizontal ? undefined : refLine.value}
                                y={isHorizontal ? refLine.value : undefined}
                                yAxisId="left"
                                stroke={theme.palette.text.primary}
                                ifOverflow="visible"
                                label={
                                    <CustomRefLabel
                                        refLineStyle={refLine.style ?? 'text'}
                                        pos={isHorizontal ? 'y' : 'x'}
                                        yRefLabelText={refLine.label}
                                        xRefLabelText={refLine.label}
                                        isOutside={false}
                                        size={size}
                                    />
                                }
                            />
                        ))}
                        {yReferenceLines.map((refLine, index) => (
                            <ReferenceLine
                                key={`y-ref-line-${String(refLine.value)}-${index}`}
                                y={isHorizontal ? undefined : refLine.value}
                                x={isHorizontal ? refLine.value : undefined}
                                yAxisId="left"
                                stroke={theme.palette.text.primary}
                                ifOverflow="visible"
                                label={
                                    <CustomRefLabel
                                        refLineStyle={refLine.style ?? 'text'}
                                        pos={isHorizontal ? 'x' : 'y'}
                                        yRefLabelText={refLine.label}
                                        xRefLabelText={refLine.label}
                                        isOutside={false}
                                        size={size}
                                    />
                                }
                            />
                        ))}
                        {/* Threshold reference lines */}
                        {thresholdReferenceLines.map((thresholdItem, index) => {
                            const thresholdValue = Number(thresholdItem.ifAbove);
                            const thresholdLabel = `${thresholdItem.ifAbove}${yAxisUnit ? ` ${yAxisUnit}` : ''}`;
                            return (
                                <ReferenceLine
                                    key={`threshold-ref-line-${String(thresholdItem.ifAbove)}-${index}`}
                                    y={isHorizontal ? undefined : thresholdValue}
                                    x={isHorizontal ? thresholdValue : undefined}
                                    yAxisId="left"
                                    stroke={theme.palette.text.primary}
                                    strokeWidth={1}
                                    ifOverflow="visible"
                                    label={
                                        <CustomRefLabel
                                            refLineStyle="text"
                                            pos={isHorizontal ? 'x' : 'y'}
                                            isOutside={false}
                                            yRefLabelText={thresholdLabel}
                                            xRefLabelText={thresholdLabel}
                                            size={size}
                                        />
                                    }
                                />
                            );
                        })}
                        {tooltipComponent}
                    </ComposedChart>
                </ResponsiveContainer>
            </Box>
        </Box>
    );
};
