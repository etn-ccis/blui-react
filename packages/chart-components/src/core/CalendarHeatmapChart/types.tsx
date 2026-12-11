import type { BoxProps } from '@mui/material';
import type { EmptyStateProps } from '@brightlayer-ui/react-components';
import type { HeatmapLegendColors, HeatmapLegendStyle } from '../shared/heatmap';
import type { CalendarHeatmapChartClasses } from './CalendarHeatmapChartClasses';

/** A dated value rendered in the calendar heatmap. */
export type CalendarHeatmapDataPoint = {
    /** Date represented by this cell. ISO `YYYY-MM-DD` strings are interpreted as local calendar dates. */
    date: Date | string | number;
    /** Numeric value that determines the cell color. */
    value: number;
};

/** Context passed to the custom tooltip renderer. */
export type CalendarHeatmapTooltipContext = {
    date: Date;
    dayLabel: string;
    dateLabel: string;
    value: number;
    formattedValue: string;
    color: string;
};

type CalendarHeatmapChartBaseProps = Omit<BoxProps, 'color'> & {
    /** Dated values to render. */
    data: CalendarHeatmapDataPoint[];
    /** Animate cells once on first populated render. Reduced-motion preferences take precedence. Default: `true`. */
    animate?: boolean;
    /** Calendar year to display. Defaults to the year of the first valid data point. */
    year?: number;
    /** Legend presentation. Gradient hover dims nonmatching cells, or all cells if no value matches. Default: `'row'`. */
    legendStyle?: HeatmapLegendStyle;
    /** Custom row-legend labels, ordered highest to lowest. */
    legendLabels?: string[];
    /** Per-bucket colors, ordered highest to lowest. */
    legendColors?: HeatmapLegendColors;
    /** Base cell color. Defaults to the theme's data-visualization blue. */
    color?: string;
    /** Cell corner radius in px. Default: `1`. */
    cornerRadius?: number;
    /** Gap between cells in px. Default: `2`. */
    cellGap?: number;
    /** Additional gap between month groups in px. A blank week-column is added only when the next month starts on Monday. Default: `2`. */
    columnGap?: number;
    /** Custom formatter for visible month x-axis labels. */
    xAxisLabelFormatter?: (label: string, index: number) => string;
    /** Custom formatter for visible weekday y-axis labels. */
    yAxisLabelFormatter?: (label: string, index: number) => string;
    /** Unit shown with legend and tooltip values. */
    unit?: string;
    /** Place the unit before the value. Default: `false`. */
    unitPrefix?: boolean;
    /** Gradient bar side. Default: `'right'`. */
    gradientPosition?: 'left' | 'right';
    /** Gradient bar width, clamped to 8-24px in multiples of four. Default: `8`. */
    gradientBarWidth?: number;
    /** Gap between the heatmap plot and gradient legend in px. Values below `0` resolve to `0`. Reducing the gap widens endpoint labels. Default: `40`. */
    gradientGap?: number;
    /** Replace the default tooltip body with an HTML string. */
    tooltipFormatter?: (context: CalendarHeatmapTooltipContext) => string;
    /** Chart height in px. Default: `236`. */
    height?: number;
    /** Chart width. Default: `'100%'`. */
    width?: number | string;
    /** Accessible chart label. Default: `'Calendar heatmap'`. */
    ariaLabel?: string;
    /** Override or extend inner-element classes. */
    classes?: Partial<CalendarHeatmapChartClasses>;
    /** Props used to customize the empty state. */
    emptyStateProps?: EmptyStateProps;
};

/** At least one scale configuration prop must be provided. */
type CalendarHeatmapScaleProps =
    | {
          /** Number of legend buckets. Ignored when `legendBoundaries` are provided. */
          legendCount: number;
          /** Explicit interior bucket boundaries. Takes precedence over `legendCount`. */
          legendBoundaries?: number[];
      }
    | {
          /** Number of legend buckets. Ignored when `legendBoundaries` are provided. */
          legendCount?: number;
          /** Explicit interior bucket boundaries. Takes precedence over `legendCount`. */
          legendBoundaries: number[];
      };

type CalendarHeatmapTooltipProps =
    | {
          /** Show the hover/focus tooltip. Default: `true`. */
          tooltip?: true;
          /** Label shown next to the tooltip value. */
          tooltipValueLabel: string;
      }
    | {
          /** Disable the hover/focus tooltip. */
          tooltip: false;
          /** Optional because the tooltip is disabled. */
          tooltipValueLabel?: string;
      };

export type CalendarHeatmapChartProps = CalendarHeatmapChartBaseProps &
    CalendarHeatmapScaleProps &
    CalendarHeatmapTooltipProps;
