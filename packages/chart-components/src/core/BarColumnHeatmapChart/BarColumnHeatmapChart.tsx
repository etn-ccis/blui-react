import React from 'react';
import { Box, useTheme, unstable_composeClasses as composeClasses } from '@mui/material';
import { useColorScheme } from '@mui/material/styles';
import type { CustomSeriesRenderItemAPI, CustomSeriesRenderItemParams, CustomSeriesRenderItemReturn } from 'echarts';
import { chartMotion, chartUILight, chartUIDark } from '../../tokens';
import {
    buildHeatmapVisualMap,
    clampGradientBarWidth,
    formatHeatmapValue,
    getHeatmapBucketColors,
    getHeatmapBucketIndex,
    getHeatmapColorForValue,
    getHeatmapGradientColors,
    getHeatmapLegendLabels,
    getHeatmapValuePrecision,
    heatmapBaseColor,
    isHexColor,
    renderHeatmapCell,
} from '../shared/heatmap';
import { HeatmapLegend } from '../../components/HeatmapLegend';
import { buildHeatmapTooltipHtml } from '../../components/HeatmapTooltip';
import { BarColumnHeatmapChartProps, BarColumnHeatmapTooltipContext } from './types';
import {
    BarColumnHeatmapChartClasses,
    BarColumnHeatmapChartClassKey,
    getBarColumnHeatmapChartUtilityClass,
} from './BarColumnHeatmapChartClasses';
import { EmptyState } from '@brightlayer-ui/react-components';
import { Description } from '@mui/icons-material';
import { BLUIColors } from '@brightlayer-ui/colors';
import { HeatmapPlot, HeatmapPlotOption } from '../shared/HeatmapPlot';

const useUtilityClasses = (ownerState: {
    classes?: Partial<BarColumnHeatmapChartClasses>;
}): Record<BarColumnHeatmapChartClassKey, string> => {
    const { classes } = ownerState;
    const slots = {
        root: ['root'],
        chartContainer: ['chartContainer'],
        emptyState: ['emptyState'],
    };
    return composeClasses(slots, getBarColumnHeatmapChartUtilityClass, classes);
};

/** Unique values from `data[key]`, preserving first-seen order. */
const uniqueInOrder = (data: Array<Record<string, string | number>>, key: string): Array<string | number> => {
    const seen = new Set<string | number>();
    const result: Array<string | number> = [];
    data.forEach((item) => {
        const value = item[key];
        if (!seen.has(value)) {
            seen.add(value);
            result.push(value);
        }
    });
    return result;
};

/**
 * BarColumnHeatmapChart
 *
 * A grid heatmap that compares value intensity across two categorical
 * dimensions (e.g. day-of-week × time-of-day). Each cell is a rounded bar whose
 * color encodes its value. Two legend styles are supported — a discrete `row`
 * legend and a continuous `gradient` bar — and both light and dark color
 * schemes are handled automatically.
 *
 * Built on ECharts; the color scale and legend logic live in `../shared/heatmap`
 * so they can be reused by the upcoming Calendar Heatmap.
 */
export const BarColumnHeatmapChart: React.ForwardRefExoticComponent<
    React.PropsWithoutRef<BarColumnHeatmapChartProps> & React.RefAttributes<HTMLDivElement>
> = React.forwardRef<HTMLDivElement, BarColumnHeatmapChartProps>((props, ref) => {
    const {
        data,
        xAxisLabels,
        yAxisLabels,
        xAxisTooltipLabels,
        xAxisLabelFormatter,
        yAxisLabelFormatter,
        legendStyle = 'row',
        legendCount,
        legendColors,
        legendBoundaries,
        legendLabels,
        color,
        cornerRadius = 1,
        cellHeight = 8.75,
        columnGap = 24,
        cellGap = 12,
        unit = '',
        unitPrefix = false,
        gradientBarWidth = 8,
        gradientPosition = 'right',
        gradientGap: gradientGapProp = 40,
        tooltip = true,
        tooltipValueLabel,
        tooltipFormatter,
        animate = true,
        height,
        width = '100%',
        ariaLabel = 'Bar column heatmap',
        classes: classesProp,
        emptyStateProps,
        className,
        sx,
        ...otherProps
    } = props;

    const composedClasses = useUtilityClasses({ classes: classesProp });
    const theme = useTheme();
    const { mode: schemeMode } = useColorScheme();
    // `useColorScheme` reports `undefined`/`'system'` before hydration; fall back
    // to the theme's palette mode so the first paint still picks correct colors.
    const isDark = (schemeMode === 'system' || schemeMode === undefined ? theme.palette.mode : schemeMode) === 'dark';

    const requestedColor = color?.trim();
    const baseColor =
        requestedColor && isHexColor(requestedColor)
            ? requestedColor
            : isDark
              ? heatmapBaseColor.dark
              : heatmapBaseColor.light;
    const chartUIColors = isDark ? chartUIDark : chartUILight;
    const labelColor = chartUIColors.labelColor;
    const legendTextColor = chartUIColors.legendTextColor;
    const tooltipBg = chartUIColors.tooltipBg;
    const tooltipTextColor = chartUIColors.tooltipText;
    const tooltipBorder = chartUIColors.tooltipBorder;
    const fontFamily = theme.typography.fontFamily ?? 'Open Sans, sans-serif';

    const isEmpty = !data || data.length === 0;
    const [hoveredLegendIndex, setHoveredLegendIndex] = React.useState<number | null>(null);
    const [hoveredValue, setHoveredValue] = React.useState<number | null>(null);
    const entryPlayedRef = React.useRef(false);

    const xLabels = xAxisLabels ?? uniqueInOrder(data ?? [], 'x');
    const yLabels = yAxisLabels ?? uniqueInOrder(data ?? [], 'y');
    const xTooltipLabels = xAxisTooltipLabels ?? xLabels;

    const xIndex = new Map(xLabels.map((label, index) => [label, index]));
    const yIndex = new Map(yLabels.map((label, index) => [label, index]));

    const valueFormat = { unit, unitPrefix };

    const seriesData = (data ?? [])
        .map((point) => {
            const cx = xIndex.get(point.x);
            const cy = yIndex.get(point.y);
            if (cx === undefined || cy === undefined) return null;
            return [cx, cy, point.value];
        })
        .filter((entry): entry is number[] => entry !== null);

    const values = seriesData.map((entry) => entry[2]);
    const plottedValues = new Set(values);
    const dataMin = values.length ? Math.min(...values) : 0;
    const dataMax = values.length ? Math.max(...values) : 1;
    const min = dataMin;
    const max = dataMax;
    const rowLabels = getHeatmapLegendLabels(min, max, legendCount, legendBoundaries, valueFormat, legendLabels);

    const cellHoverBorderColor = isDark ? chartUILight.tooltipBg : BLUIColors.darkBlack[900];
    const getCellOpacity = (value: number): number => {
        if (hoveredValue !== null) {
            return value === hoveredValue ? 1 : chartMotion.hover.heatmap.unselectedOpacity;
        }
        if (hoveredLegendIndex !== null) {
            const bucketIndex = getHeatmapBucketIndex(value, {
                min,
                max,
                bucketCount: legendCount,
                bucketBoundaries: legendBoundaries,
            });
            return bucketIndex === rowLabels.length - 1 - hoveredLegendIndex
                ? 1
                : chartMotion.hover.heatmap.unselectedOpacity;
        }
        return 1;
    };

    const renderItem = (
        _params: CustomSeriesRenderItemParams,
        api: CustomSeriesRenderItemAPI
    ): CustomSeriesRenderItemReturn => {
        const coord = api.coord([api.value(0), api.value(1)]);
        const size = api.size?.([1, 1]) as number[];
        const cellWidth = Math.max(0, size[0] - columnGap);
        const renderedCellHeight = Math.max(0, Math.min(cellHeight, size[1] - cellGap));
        const visualColor = api.visual('color');
        return renderHeatmapCell(
            {
                x: coord[0] - cellWidth / 2,
                y: coord[1] - renderedCellHeight / 2,
                width: cellWidth,
                height: renderedCellHeight,
                r: cornerRadius,
            },
            typeof visualColor === 'string' ? visualColor : baseColor,
            getCellOpacity(Number(api.value(2))),
            cellHoverBorderColor
        );
    };

    const handleLegendHover = (index: number | null): void => {
        setHoveredLegendIndex(index);
        setHoveredValue(null);
    };

    const handleGradientHover = (value: number | null): void => {
        setHoveredLegendIndex(null);
        setHoveredValue(value);
    };

    // Reserve side space only for the active gradient legend; row mode uses the full plot width.
    const hasGradientLegend = legendStyle === 'gradient';
    const reserveGradientLeft = gradientPosition === 'left';
    const gradientWidth = clampGradientBarWidth(gradientBarWidth);
    const defaultGradientGap = 40;
    const gradientGap = Math.max(0, gradientGapProp);
    const gradientLabelGap = 6;
    const defaultGradientLabelWidth = reserveGradientLeft ? 60 : 56;
    // Keep the plot in a fixed Figma-sized lane. A smaller gap gives its released
    // space to endpoint labels; a larger gap intentionally lets the legend overflow.
    const gradientSideReserve = defaultGradientGap + gradientWidth + gradientLabelGap + defaultGradientLabelWidth;
    // Category centers sit half a `columnGap` in from each grid edge. Include
    // that outer margin in the legend offset so gradientGap measures from the
    // visible cell edge while the heatmap grid remains stationary.
    const outerCellMargin = columnGap / 2;
    const gradientBarOffset =
        gradientSideReserve - gradientGap - gradientWidth + (reserveGradientLeft ? 0 : outerCellMargin);
    const gradientLabelWidth = Math.max(0, gradientBarOffset - gradientLabelGap);
    const gridLeft = hasGradientLegend && reserveGradientLeft ? gradientSideReserve : 8;
    const gridRight = hasGradientLegend && !reserveGradientLeft ? gradientSideReserve : 16;
    const gridTop = 44;
    const gridBottom = 8;
    const xAxisLabelHeight = 20;
    const plotHeight = yLabels.length * (cellHeight + cellGap);
    const gridHeight = plotHeight + xAxisLabelHeight;
    const chartHeight = height ?? gridTop + gridHeight + gridBottom;
    // The visible gap between a y-axis label and the first cell is
    // `axisLabel.margin + columnGap / 2`; offset the margin so it stays 8px (Figma).
    const yAxisLabelMargin = 8 - columnGap / 2;
    // Nudge the legend right so the first swatch sits above the y-axis label's
    // second digit (e.g. above the `2` of `12 AM`), matching the Figma layout.
    const legendLeft = gridLeft + 8;

    const visualMap = buildHeatmapVisualMap({
        legendStyle,
        min,
        max,
        baseColor,
        bucketCount: legendCount,
        bucketBoundaries: legendBoundaries,
        bucketColors: legendColors,
        legendLabels,
        textColor: legendTextColor,
        fontFamily,
        valueFormat,
        gradientBarWidth,
        gradientBarHeight: Math.max(80, chartHeight - gridTop - gridBottom - 32),
        gradientPosition,
        legendLeft,
    });
    visualMap.show = false;

    const gradientLegendCount = legendBoundaries?.filter(Number.isFinite).length
        ? legendBoundaries.filter(Number.isFinite).length + 1
        : legendCount;
    const gradientColors = getHeatmapGradientColors(baseColor, 5, {
        bucketColors: legendColors,
        bucketCount: gradientLegendCount,
    });
    const rowLegend =
        legendStyle === 'row' ? (
            <HeatmapLegend
                variant="row"
                colors={getHeatmapBucketColors(baseColor, rowLabels.length, legendColors)}
                labels={rowLabels}
                textColor={legendTextColor}
                onBucketHover={handleLegendHover}
                sx={{ position: 'absolute', top: 0, left: legendLeft, zIndex: 1 }}
            />
        ) : null;
    const gradientLegend =
        legendStyle === 'gradient' ? (
            <HeatmapLegend
                variant="gradient"
                colors={gradientColors}
                textColor={labelColor}
                min={min}
                max={max}
                unit={unit}
                unitPrefix={unitPrefix}
                barWidth={gradientWidth}
                labelPosition={gradientPosition === 'left' ? 'before' : 'after'}
                onGradientHover={handleGradientHover}
                valuePrecision={getHeatmapValuePrecision(plottedValues)}
                plottedValues={plottedValues}
                indicatorValue={hoveredValue}
                indicatorColor={getHeatmapColorForValue(hoveredValue ?? max, {
                    legendStyle: 'gradient',
                    min,
                    max,
                    baseColor,
                    bucketCount: legendCount,
                    bucketBoundaries: legendBoundaries,
                    bucketColors: legendColors,
                })}
                indicatorBorderColor={chartUIColors.tooltipBg}
                sx={{
                    position: 'absolute',
                    top: gridTop,
                    width: gradientWidth + gradientLabelGap + gradientLabelWidth,
                    height: plotHeight,
                    overflow: 'visible',
                    ...(gradientPosition === 'right'
                        ? { left: `calc(100% - ${gradientBarOffset + gradientWidth}px)` }
                        : { left: gradientBarOffset - gradientLabelGap - gradientLabelWidth }),
                }}
            />
        ) : null;

    const buildTooltipHtml = (context: BarColumnHeatmapTooltipContext): string => {
        if (tooltipFormatter) return tooltipFormatter(context);
        return buildHeatmapTooltipHtml(
            {
                title: context.xLabel,
                subtitle: context.yLabel,
                value: context.value,
                color: context.color,
                valueLabel: tooltipValueLabel,
            },
            valueFormat,
            { fontFamily }
        );
    };

    const option: HeatmapPlotOption = {
        animation: false,
        backgroundColor: 'transparent',
        aria: { enabled: true, label: { description: ariaLabel } },
        grid: {
            left: gridLeft,
            right: gridRight,
            top: gridTop,
            bottom: gridBottom,
            height: gridHeight,
            containLabel: true,
        },
        tooltip: {
            show: tooltip,
            trigger: 'item',
            backgroundColor: tooltipBg,
            borderColor: tooltipBorder,
            borderWidth: 1,
            padding: [16, 24],
            textStyle: { color: tooltipTextColor, fontFamily },
            extraCssText:
                'border-radius:8px;box-shadow:0 3px 5px -1px rgba(0,0,0,0.2),0 6px 10px rgba(0,0,0,0.14),0 1px 18px rgba(0,0,0,0.12);',
            formatter: (params: unknown): string => {
                const value = (params as { value: number[] }).value;
                const rawValue = value[2];
                return buildTooltipHtml({
                    xLabel: String(xTooltipLabels[value[0]] ?? xLabels[value[0]] ?? ''),
                    yLabel: String(yLabels[value[1]] ?? ''),
                    value: rawValue,
                    formattedValue: formatHeatmapValue(rawValue, valueFormat),
                    color: getHeatmapColorForValue(rawValue, {
                        legendStyle,
                        min,
                        max,
                        baseColor,
                        bucketCount: legendCount,
                        bucketColors: legendColors,
                        bucketBoundaries: legendBoundaries,
                    }),
                });
            },
        },
        visualMap,
        xAxis: {
            type: 'category',
            data: xLabels.map(String),
            axisLine: { show: false },
            axisTick: { show: false },
            splitLine: { show: false },
            axisLabel: {
                color: labelColor,
                fontFamily,
                fontSize: 14,
                fontWeight: 600,
                formatter: xAxisLabelFormatter
                    ? (label: string, index: number): string => xAxisLabelFormatter(label, index)
                    : undefined,
                interval: 0,
            },
        },
        yAxis: {
            type: 'category',
            data: yLabels.map(String),
            inverse: true,
            axisLine: { show: false },
            axisTick: { show: false },
            splitLine: { show: false },
            axisLabel: {
                color: labelColor,
                fontFamily,
                fontSize: 14,
                fontWeight: 600,
                margin: yAxisLabelMargin,
                formatter: (label: string, index: number): string => {
                    if (yAxisLabelFormatter) return yAxisLabelFormatter(label, index);
                    const spaceIndex = label.indexOf(' ');
                    if (spaceIndex < 0) return label;
                    return `{head|${label.slice(0, spaceIndex)}} {tail|${label.slice(spaceIndex + 1)}}`;
                },
                rich: {
                    head: { color: labelColor, fontFamily, fontSize: 14, fontWeight: 600 },
                    tail: { color: labelColor, fontFamily, fontSize: 14, fontWeight: 300 },
                },
            },
        },
        series: [
            {
                type: 'custom',
                cursor: 'pointer',
                coordinateSystem: 'cartesian2d',
                renderItem,
                encode: { x: 0, y: 1, tooltip: 2 },
                data: seriesData,
            },
        ],
    };

    if (isEmpty) {
        return (
            <Box
                ref={ref}
                className={[composedClasses.root, className].filter(Boolean).join(' ')}
                data-testid="blui-bar-column-heatmap-chart-root"
                sx={[
                    {
                        width,
                        height: chartHeight,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                    },
                    ...(Array.isArray(sx) ? sx : [sx]),
                ]}
                {...otherProps}
            >
                <EmptyState
                    title={'No Data Available'}
                    description="There is no data to display for this chart."
                    icon={<Description />}
                    {...emptyStateProps}
                />
            </Box>
        );
    }

    return (
        <Box
            ref={ref}
            className={[composedClasses.root, className].filter(Boolean).join(' ')}
            data-testid="blui-bar-column-heatmap-chart-root"
            sx={[{ position: 'relative', width, height: chartHeight }, ...(Array.isArray(sx) ? sx : [sx])]}
            {...otherProps}
        >
            <HeatmapPlot
                className={composedClasses.chartContainer}
                option={option}
                ariaLabel={ariaLabel}
                animate={animate}
                entryPlayedRef={entryPlayedRef}
            />
            {rowLegend}
            {gradientLegend}
        </Box>
    );
});

BarColumnHeatmapChart.displayName = 'BarColumnHeatmapChart';
