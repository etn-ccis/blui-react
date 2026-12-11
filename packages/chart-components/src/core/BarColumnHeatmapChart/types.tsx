import { BoxProps } from '@mui/material';
import type { HeatmapLegendColors, HeatmapLegendStyle } from '../shared/heatmap';
import type { BarColumnHeatmapChartClasses } from './BarColumnHeatmapChartClasses';
import { EmptyStateProps } from '@brightlayer-ui/react-components';

/**
 * A single cell in the bar column heatmap.
 * @example
 * { x: 'Mon', y: '4 AM', value: 1820 }
 */
export type BarColumnHeatmapDataPoint = {
    /** Column category (x-axis). Must match an entry in `xAxisLabels`. */
    x: string | number;
    /** Row category (y-axis). Must match an entry in `yAxisLabels`. */
    y: string | number;
    /** Numeric value that determines the cell's color. */
    value: number;
};

/** Context passed to the `tooltipFormatter` render/format callback. */
export type BarColumnHeatmapTooltipContext = {
    /** The x-axis category label for the hovered cell. */
    xLabel: string;
    /** The y-axis category label for the hovered cell. */
    yLabel: string;
    /** The raw numeric value of the hovered cell. */
    value: number;
    /** The value formatted with the configured unit. */
    formattedValue: string;
    /** The color the hovered cell is painted (bucket or gradient color). */
    color: string;
};

/**
 * Props for {@link BarColumnHeatmapChart}.
 *
 * The color scale and legend logic are shared with the upcoming Calendar
 * Heatmap; props that map onto that shared logic (colors, legend, value
 * formatting) are named generically so the two charts stay consistent.
 */
type BarColumnHeatmapChartBaseProps = {
    /** Cells to render. Each references an `x`/`y` category and a `value`. */
    data: BarColumnHeatmapDataPoint[];
    /** Animate cells once on first populated render. Reduced-motion preferences take precedence. Default: `true`. */
    animate?: boolean;
    /**
     * Ordered x-axis category labels (left → right). These are the unique cell
     * identities referenced by `data.x` and the default tooltip title.
     * When omitted, the unique `x` values from `data` are used in first-seen order.
     */
    xAxisLabels?: Array<string | number>;
    /**
     * Ordered y-axis category labels (top → bottom). These are the unique cell
     * identities referenced by `data.y`.
     * When omitted, the unique `y` values from `data` are used in first-seen order.
     */
    yAxisLabels?: Array<string | number>;
    /**
     * Full x-axis labels shown only in the tooltip title (e.g. `Tuesday` when the
     * axis shows `T`). Defaults to `xAxisLabels`.
     */
    xAxisTooltipLabels?: Array<string | number>;
    /** Custom formatter function for x-axis labels. */
    xAxisLabelFormatter?: (label: string, index: number) => string;
    /** Custom formatter function for y-axis labels. */
    yAxisLabelFormatter?: (label: string, index: number) => string;
    /** Legend presentation. Gradient hover dims nonmatching cells, or all cells if no value matches. Default: `'row'`. */
    legendStyle?: HeatmapLegendStyle;
    /** Custom text for each `row` legend segment, ordered highest → lowest. */
    legendLabels?: string[];
    /** Base cell color. Defaults to the theme's data-visualization blue. */
    color?: string;
    /**
     * Per-segment color and opacity overrides, ordered highest → lowest legend segment.
     *
     * Each entry is either a hex string (`'#C2130E'`) or a `{ color, opacity }`
     * object; use `null` to leave a segment at its default so a single segment can
     * be recolored on its own. Cells whose value falls in a segment are painted
     * with that segment's color, and the `gradient` legend blends through the
     * same colors instead of ramping the base color's opacity.
     */
    legendColors?: HeatmapLegendColors;
    /** Cell corner radius in px. Default: `1`. */
    cornerRadius?: number;
    /** Cell height in px. Default: `8.75` (Figma cell specification). */
    cellHeight?: number;
    /** Horizontal gap between day columns in px. Default: `24`. */
    columnGap?: number;
    /** Minimum vertical gap between cells within a column in px. Default: `12`. */
    cellGap?: number;
    /** Unit appended to values (tooltip, legend, gradient bar), e.g. `kW`. */
    unit?: string;
    /** When true, the unit is placed before the value. Default: `false`. */
    unitPrefix?: boolean;
    /** Gradient bar thickness in px (clamped 8–24, multiple of 4). Default: `8`. */
    gradientBarWidth?: number;
    /** Which side the gradient bar is anchored to. Default: `'right'`. */
    gradientPosition?: 'left' | 'right';
    /**
     * Gap between the heatmap plot and active gradient legend in px. Values below
     * zero resolve to `0`; larger values intentionally allow the legend to extend
     * beyond the chart container. Reducing the gap widens endpoint labels. Default: `40`.
     */
    gradientGap?: number;
    /**
     * Replace the default tooltip body. Return an HTML string (ECharts renders
     * tooltip content as HTML).
     */
    tooltipFormatter?: (context: BarColumnHeatmapTooltipContext) => string;
    /** Chart height in px. When omitted, grows with the number of y-axis rows. */
    height?: number;
    /** Chart width. Defaults to `100%` of the container. */
    width?: number | string;
    /** Accessible label for the chart. Default: `'Bar column heatmap'`. */
    ariaLabel?: string;
    /** Override or extend the styles applied to inner elements. */
    classes?: Partial<BarColumnHeatmapChartClasses>;
    /** Props to customize the empty state. Overrides default title, description, and icon. */
    emptyStateProps?: EmptyStateProps;
};

/** At least one scale configuration prop must be provided. */
type BarColumnHeatmapScaleProps =
    | {
          /** Number of discrete legend segments. Ignored when `legendBoundaries` are provided. */
          legendCount: number;
          /**
           * Explicit interior boundaries for the `row` legend segments. When provided,
           * these define the number of legend segments (`legendBoundaries.length + 1`).
           */
          legendBoundaries?: number[];
      }
    | {
          /** Number of discrete legend segments. Ignored when `legendBoundaries` are provided. */
          legendCount?: number;
          /**
           * Explicit interior boundaries for the `row` legend segments. When provided,
           * these define the number of legend segments (`legendBoundaries.length + 1`).
           */
          legendBoundaries: number[];
      };

/**
 * Props for the chart tooltip. A descriptor is required whenever the tooltip
 * can be shown, but is unnecessary when tooltip rendering is explicitly disabled.
 */
export type BarColumnHeatmapChartProps = BarColumnHeatmapChartBaseProps &
    BarColumnHeatmapScaleProps &
    BoxProps &
    (
        | {
              /** Show a tooltip on hover. Default: `true`. */
              tooltip?: true;
              /** Label shown next to the value in the tooltip. */
              tooltipValueLabel: string;
          }
        | {
              /** Disable the hover tooltip. */
              tooltip: false;
              /** Optional because the tooltip is disabled. */
              tooltipValueLabel?: string;
          }
    );
