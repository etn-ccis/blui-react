import React from 'react';
import { Box, unstable_composeClasses as composeClasses, useTheme } from '@mui/material';
import { useColorScheme } from '@mui/material/styles';
import type { CustomSeriesRenderItemAPI, CustomSeriesRenderItemParams, CustomSeriesRenderItemReturn } from 'echarts';
import { EmptyState } from '@brightlayer-ui/react-components';
import { Description } from '@mui/icons-material';
import { chartMotion, chartUIDark, chartUILight } from '../../tokens';
import {
    CELL_HOVER_OUTLINE_WIDTH,
    clampGradientBarWidth,
    formatHeatmapValue,
    getHeatmapBucketIndex,
    getHeatmapBucketColors,
    getHeatmapColorForValue,
    getHeatmapGradientColors,
    getHeatmapValuePrecision,
    heatmapBaseColor,
    isHexColor,
    renderHeatmapCell,
} from '../shared/heatmap';
import { HeatmapLegend } from '../../components/HeatmapLegend';
import { buildHeatmapTooltipHtml } from '../../components/HeatmapTooltip';
import type { CalendarHeatmapChartProps, CalendarHeatmapTooltipContext } from './types';
import {
    CalendarHeatmapChartClasses,
    CalendarHeatmapChartClassKey,
    getCalendarHeatmapChartUtilityClass,
} from './CalendarHeatmapChartClasses';
import {
    CalendarCell,
    CartesianCoordinateSystem,
    getCalendarLegendLabels,
    getCalendarScale,
    getMonthGeometry,
    getMonthWeekCounts,
    getOrdinalDay,
    normalizeCalendarData,
    NormalizedCalendarPoint,
} from './calendarUtils';
import { BLUIColors } from '@brightlayer-ui/colors';
import { HeatmapPlot, HeatmapPlotOption } from '../shared/HeatmapPlot';

const DEFAULT_WEEKDAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const DEFAULT_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const ROOT_HORIZONTAL_PADDING = 24;
const ROOT_VERTICAL_PADDING = 16;
const MONTH_LABEL_LANE_HEIGHT = 23;
const DEFAULT_GRADIENT_GAP = 40;
const GRADIENT_LANE_WIDTH = 73.5;
const DEFAULT_GRADIENT_BAR_WIDTH = 8;

const useUtilityClasses = (
    classes?: Partial<CalendarHeatmapChartClasses>
): Record<CalendarHeatmapChartClassKey, string> =>
    composeClasses(
        {
            root: ['root'],
            chartContainer: ['chartContainer'],
            legend: ['legend'],
            emptyState: ['emptyState'],
        },
        getCalendarHeatmapChartUtilityClass,
        classes
    );

/** Calendar heatmap grouped by month, with Monday-through-Sunday rows. */
export const CalendarHeatmapChart = React.forwardRef<HTMLDivElement, CalendarHeatmapChartProps>((props, ref) => {
    const {
        data,
        year: yearProp,
        legendStyle = 'row',
        legendCount,
        legendBoundaries,
        legendLabels,
        legendColors,
        color,
        cornerRadius = 1,
        cellGap = 2,
        columnGap = 2,
        xAxisLabelFormatter,
        yAxisLabelFormatter,
        unit = '',
        unitPrefix = false,
        gradientPosition = 'right',
        gradientBarWidth = 8,
        gradientGap: gradientGapProp = DEFAULT_GRADIENT_GAP,
        tooltip = true,
        tooltipValueLabel,
        tooltipFormatter,
        animate = true,
        height = 236,
        width = '100%',
        ariaLabel = 'Calendar heatmap',
        className,
        classes: classesProp,
        emptyStateProps,
        sx,
        ...boxProps
    } = props;
    const theme = useTheme();
    const { mode: schemeMode } = useColorScheme();
    const isDark = (schemeMode === 'system' || schemeMode === undefined ? theme.palette.mode : schemeMode) === 'dark';
    const uiColors = isDark ? chartUIDark : chartUILight;
    const classes = useUtilityClasses(classesProp);

    const normalizedData = normalizeCalendarData(data);
    const year = yearProp ?? normalizedData[0]?.date.getFullYear() ?? new Date().getFullYear();
    const yearData = normalizedData.filter((point) => point.date.getFullYear() === year);
    const [hoveredLegendIndex, setHoveredLegendIndex] = React.useState<number | null>(null);
    const [hoveredValue, setHoveredValue] = React.useState<number | null>(null);
    const entryPlayedRef = React.useRef(false);
    const values = yearData.map((point) => point.value);
    const plottedValues = new Set(values);
    const requestedColor = color?.trim();
    const baseColor =
        requestedColor && isHexColor(requestedColor)
            ? requestedColor
            : isDark
              ? heatmapBaseColor.dark
              : heatmapBaseColor.light;
    const { min, max, count, boundaries } = getCalendarScale(values, legendCount, legendBoundaries);
    const valueFormat = { unit, unitPrefix };
    const bucketColors = getHeatmapBucketColors(baseColor, count, legendColors);
    const gradientColors = getHeatmapGradientColors(baseColor, 5, { bucketColors: legendColors, bucketCount: count });
    const rowLabels = legendLabels ?? getCalendarLegendLabels(min, max, count, boundaries, unit, unitPrefix);
    const cellHoverBorderColor = isDark ? chartUILight.tooltipBg : BLUIColors.darkBlack[900];
    const getCellOpacity = (value: number): number => {
        if (hoveredValue !== null) {
            return value === hoveredValue ? 1 : chartMotion.hover.heatmap.unselectedOpacity;
        }
        if (hoveredLegendIndex !== null) {
            const bucketIndex = getHeatmapBucketIndex(value, {
                min,
                max,
                bucketCount: count,
                bucketBoundaries: boundaries,
            });
            return bucketIndex === count - 1 - hoveredLegendIndex ? 1 : chartMotion.hover.heatmap.unselectedOpacity;
        }
        return 1;
    };
    const handleLegendHover = (index: number | null): void => {
        setHoveredLegendIndex(index);
        setHoveredValue(null);
    };
    const handleGradientHover = (value: number | null): void => {
        setHoveredLegendIndex(null);
        setHoveredValue(value);
    };
    const barWidth = clampGradientBarWidth(gradientBarWidth);
    const gradientGap = Math.max(0, gradientGapProp);
    const gradientLaneWidth = GRADIENT_LANE_WIDTH + barWidth - DEFAULT_GRADIENT_BAR_WIDTH;
    const gradientSideReserve = DEFAULT_GRADIENT_GAP + gradientLaneWidth;
    const gradientLegendWidth = Math.max(0, gradientSideReserve - gradientGap);
    const monthWeekCounts = getMonthWeekCounts(year);
    const calendarCells: CalendarCell[] = yearData.map((point, pointIndex) => {
        const month = point.date.getMonth();
        const firstWeekday = (new Date(year, month, 1).getDay() + 6) % 7;
        return {
            month,
            week: Math.floor((firstWeekday + point.date.getDate() - 1) / 7),
            weekday: (point.date.getDay() + 6) % 7,
            value: point.value,
            pointIndex,
        };
    });
    const calendarSeriesData = calendarCells.map((cell) => [
        cell.month,
        cell.week,
        cell.weekday,
        cell.value,
        cell.pointIndex,
    ]);
    const renderCalendarCell = (
        params: CustomSeriesRenderItemParams,
        api: CustomSeriesRenderItemAPI
    ): CustomSeriesRenderItemReturn => {
        const coordinateSystem = params.coordSys as unknown as CartesianCoordinateSystem;
        const month = Number(api.value(0));
        const week = Number(api.value(1));
        const weekday = Number(api.value(2));
        const value = Number(api.value(3));
        const monthGeometry = getMonthGeometry(month, year, coordinateSystem.width, monthWeekCounts, columnGap);
        const cellWidth = Math.max(
            0,
            (monthGeometry.width - Math.max(0, cellGap) * (monthWeekCounts[month] - 1)) / monthWeekCounts[month]
        );
        const cellHeight = Math.max(0, (coordinateSystem.height - Math.max(0, cellGap) * 6) / 7);
        return renderHeatmapCell(
            {
                x: coordinateSystem.x + monthGeometry.x + week * (cellWidth + Math.max(0, cellGap)),
                y: coordinateSystem.y + weekday * (cellHeight + Math.max(0, cellGap)),
                width: cellWidth,
                height: cellHeight,
                r: Math.max(0, cornerRadius),
            },
            getHeatmapColorForValue(value, {
                legendStyle,
                min,
                max,
                baseColor,
                bucketCount: count,
                bucketBoundaries: boundaries,
                bucketColors: legendColors,
            }),
            getCellOpacity(value),
            cellHoverBorderColor
        );
    };
    const renderMonthLabel = (
        params: CustomSeriesRenderItemParams,
        api: CustomSeriesRenderItemAPI
    ): CustomSeriesRenderItemReturn => {
        const coordinateSystem = params.coordSys as unknown as CartesianCoordinateSystem;
        const month = Number(api.value(0));
        const monthGeometry = getMonthGeometry(month, year, coordinateSystem.width, monthWeekCounts, columnGap);
        const defaultLabel = DEFAULT_MONTHS[month];
        return {
            type: 'text',
            x: coordinateSystem.x + monthGeometry.x + monthGeometry.width / 2,
            y: coordinateSystem.y + coordinateSystem.height + 4,
            style: {
                text: xAxisLabelFormatter ? xAxisLabelFormatter(defaultLabel, month) : defaultLabel,
                fill: uiColors.labelColor,
                font: `600 14px ${theme.typography.fontFamily ?? 'Open Sans, sans-serif'}`,
                align: 'center',
                verticalAlign: 'top',
            },
            silent: true,
        };
    };

    const getTooltipContext = (point: NormalizedCalendarPoint): CalendarHeatmapTooltipContext => {
        const weekday = (point.date.getDay() + 6) % 7;
        return {
            date: point.date,
            dateLabel: `${getOrdinalDay(point.date.getDate())} ${new Intl.DateTimeFormat('en-US', { month: 'long' }).format(point.date)}`,
            dayLabel: DEFAULT_WEEKDAYS[weekday],
            value: point.value,
            formattedValue: formatHeatmapValue(point.value, valueFormat),
            color: getHeatmapColorForValue(point.value, {
                legendStyle,
                min,
                max,
                baseColor,
                bucketCount: count,
                bucketBoundaries: boundaries,
                bucketColors: legendColors,
            }),
        };
    };

    const buildTooltipHtml = (context: CalendarHeatmapTooltipContext): string => {
        if (tooltipFormatter) return tooltipFormatter(context);
        return buildHeatmapTooltipHtml(
            {
                title: context.dateLabel,
                subtitle: context.dayLabel,
                value: context.value,
                color: context.color,
                valueLabel: tooltipValueLabel,
            },
            valueFormat,
            { fontFamily: theme.typography.fontFamily ?? 'Open Sans, sans-serif' }
        );
    };

    const calendarOption: HeatmapPlotOption = {
        animation: false,
        backgroundColor: 'transparent',
        aria: { enabled: true, label: { description: ariaLabel } },
        grid: {
            left: 86,
            right: 0,
            top: CELL_HOVER_OUTLINE_WIDTH,
            bottom: MONTH_LABEL_LANE_HEIGHT,
            containLabel: false,
        },
        tooltip: {
            show: tooltip,
            trigger: 'item',
            backgroundColor: uiColors.tooltipBg,
            borderColor: uiColors.tooltipBorder,
            borderWidth: 1,
            padding: [16, 20],
            textStyle: { color: uiColors.tooltipText, fontFamily: theme.typography.fontFamily },
            extraCssText:
                'border-radius:8px;box-shadow:0 3px 5px -1px rgba(0,0,0,0.2),0 6px 10px rgba(0,0,0,0.14),0 1px 18px rgba(0,0,0,0.12);',
            formatter: (params: unknown): string => {
                const value = (params as { value?: number[] }).value;
                const point = value ? yearData[value[4]] : undefined;
                return point ? buildTooltipHtml(getTooltipContext(point)) : '';
            },
        },
        xAxis: { type: 'value', min: 0, max: 1, show: false },
        yAxis: {
            type: 'category',
            data: DEFAULT_WEEKDAYS,
            inverse: true,
            axisLine: { show: false },
            axisTick: { show: false },
            splitLine: { show: false },
            axisLabel: {
                color: uiColors.labelColor,
                fontFamily: theme.typography.fontFamily,
                fontSize: 14,
                fontWeight: 600,
                margin: 8,
                formatter: yAxisLabelFormatter
                    ? (label: string, index: number): string => yAxisLabelFormatter(label, index)
                    : undefined,
            },
        },
        series: [
            {
                // replaceMerge matches by id; preserve cell elements during legend updates.
                id: 'calendar-cells',
                type: 'custom',
                cursor: 'pointer',
                coordinateSystem: 'cartesian2d',
                renderItem: renderCalendarCell,
                data: calendarSeriesData,
                encode: { tooltip: 3 },
            },
            {
                id: 'calendar-month-labels',
                type: 'custom',
                coordinateSystem: 'cartesian2d',
                renderItem: renderMonthLabel,
                data: DEFAULT_MONTHS.map((_, month) => [month]),
                silent: true,
                clip: false,
                tooltip: { show: false },
            },
        ],
    };

    const legend =
        legendStyle === 'row' ? (
            <HeatmapLegend
                variant="row"
                className={classes.legend}
                colors={bucketColors}
                labels={rowLabels}
                textColor={uiColors.legendTextColor}
                onBucketHover={handleLegendHover}
                sx={{ mb: '4px' }}
            />
        ) : null;

    if (yearData.length === 0) {
        return (
            <Box
                ref={ref}
                className={[className, classes.root].filter(Boolean).join(' ')}
                sx={{ width, height, display: 'flex', alignItems: 'center', justifyContent: 'center', ...sx }}
                {...boxProps}
            >
                <Box className={classes.emptyState}>
                    <EmptyState
                        title="No Data Available"
                        description="There is no data to display for this chart."
                        icon={<Description />}
                        {...emptyStateProps}
                    />
                </Box>
            </Box>
        );
    }

    return (
        <Box
            ref={ref}
            className={[className, classes.root].filter(Boolean).join(' ')}
            sx={{
                position: 'relative',
                boxSizing: 'border-box',
                width,
                height,
                p: `${ROOT_VERTICAL_PADDING}px ${ROOT_HORIZONTAL_PADDING}px`,
                display: 'flex',
                flexDirection: 'column',
                fontFamily: theme.typography.fontFamily,
                ...sx,
            }}
            {...boxProps}
        >
            {legend}
            <Box
                sx={{
                    display: 'flex',
                    flex: 1,
                    minHeight: 0,
                    gap: legendStyle === 'gradient' ? 0 : 2,
                    flexDirection: gradientPosition === 'left' ? 'row-reverse' : 'row',
                }}
            >
                <HeatmapPlot
                    className={classes.chartContainer}
                    option={calendarOption}
                    ariaLabel={ariaLabel}
                    animate={animate}
                    entryPlayedRef={entryPlayedRef}
                />
                {legendStyle === 'gradient' && (
                    <Box
                        sx={{
                            position: 'relative',
                            flex: `0 0 ${gradientSideReserve}px`,
                            width: gradientSideReserve,
                        }}
                    >
                        <HeatmapLegend
                            variant="gradient"
                            className={classes.legend}
                            colors={gradientColors}
                            textColor={uiColors.labelColor}
                            min={min}
                            max={max}
                            unit={unit}
                            unitPrefix={unitPrefix}
                            barWidth={barWidth}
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
                                bucketCount: count,
                                bucketBoundaries: boundaries,
                                bucketColors: legendColors,
                            })}
                            indicatorBorderColor={uiColors.tooltipBg}
                            sx={{
                                position: 'absolute',
                                top: CELL_HOVER_OUTLINE_WIDTH,
                                width: gradientLegendWidth,
                                height: `calc(100% - ${MONTH_LABEL_LANE_HEIGHT + CELL_HOVER_OUTLINE_WIDTH}px)`,
                                overflow: 'visible',
                                ...(gradientPosition === 'right'
                                    ? { left: `${gradientGap}px` }
                                    : { right: `${gradientGap}px` }),
                            }}
                        />
                    </Box>
                )}
            </Box>
        </Box>
    );
});

CalendarHeatmapChart.displayName = 'CalendarHeatmapChart';
