import { SxProps, Theme } from '@mui/material';
import { BarChartClasses } from './BarChartClasses';
import type { ChartUnderlayProps } from '../../components/ChartUnderlay/ChartUnderlay';
import { EmptyStateProps } from '@brightlayer-ui/react-components';
import type { ChartReferenceLine } from '../shared/referenceLines';

/**
 * Base type for bar chart data items.
 * Extend this type to get IntelliSense support for your data shape.
 * @example
 * interface MyDataItem extends BarChartDataItem {
 *   name: string;
 *   Battery: number;
 *   'EV Charger': number;
 * }
 */
export type BarChartDataItem = Record<string, string | number>;

/**
 * Configuration for a bar series.
 * @template T - The data item type for type-safe dataKey inference
 */
export type BarConfig<T extends BarChartDataItem = BarChartDataItem> = {
    /** The key to access data from the data array. Must match a key in your data items. */
    dataKey: Extract<keyof T, string>;
    /** Optional identifier for stacking bars together. Bars with the same stackId will be stacked. */
    stackId?: string;
    /** Stroke color for the bar */
    stroke?: string;
    /** Fill color for the bar */
    fill?: string;
    /** Custom label text for the legend. If not provided, dataKey is used. */
    label?: string;
};

export type CustomRefLabelProps = {
    refLineStyle: string;
    pos?: string;
    viewBox?: { x: number; y: number; width: number; height: number };
    yRefLabelText?: string;
    xRefLabelText?: string;
    width?: string;
    isOutside?: boolean;
    size?: string;
    /** Custom styles for the label text */
    labelStyle?: React.CSSProperties;
    /** Custom styles for the background rectangle (fill, fillOpacity, stroke, etc.) */
    backgroundStyle?: {
        fill?: string;
        fillOpacity?: number;
        stroke?: string;
        strokeWidth?: number;
        strokeOpacity?: number;
        rx?: number;
        ry?: number;
        width?: number;
        height?: number;
    };
};

export type MultiPointTooltipWithHeadingProps = {
    active: boolean;
    payload: TooltipPayloadItem[];
    xAxisKey: string;
    yAxisUnit: string;
    /** When true, displays the unit before the value in tooltip channel values. */
    yAxisUnitPrefix?: boolean;
    /** Thresholds used for bar coloring. */
    thresholds?: BarChartThreshold[];
    /** Custom formatter for tooltip values */
    tooltipFormatter?: (value: number, dataKey: string, payload: Record<string, unknown>) => string;
};

export type BarChartThreshold = {
    /** Apply this color when the value is at or above the threshold */
    ifAbove: number | string;
    /** Color for the threshold band/value range */
    color?: string;
};

export type YChannelValueLabelProps = {
    y: number | string;
    payload: any;
    yAxisUnit?: string;
    channelFont: number;
    /** When true, displays the unit before the value (e.g., `kWh 100`). */
    yAxisUnitPrefix?: boolean;
    /** Custom formatter function for Y-axis values */
    yAxisValueFormatter?: (value: number) => string;
    /** Use native SVG text instead of foreignObject for PDF export compatibility */
    useSvgText?: boolean;
    /** Allow additional Recharts tick props */
    [key: string]: unknown;
};

export type XChannelValueLabelProps = {
    x: number | string;
    y: number | string;
    payload: any;
    channelFont: number;
    /** Custom formatter function for X-axis labels */
    xAxisValueFormatter?: (value: string | number) => string;
    /** Use native SVG text instead of foreignObject for PDF export compatibility */
    useSvgText?: boolean;
    /** Allow additional Recharts tick props */
    [key: string]: unknown;
};

export type HorizontalXValueLabelProps = {
    x: number | string;
    y: number | string;
    payload: any;
    yAxisUnit?: string;
    channelFont: number;
    /** When true, displays the unit before the value (e.g., `kWh 100`). */
    yAxisUnitPrefix?: boolean;
    /** Custom formatter function for Y-axis values */
    yAxisValueFormatter?: (value: number) => string;
    /** Use native SVG text instead of foreignObject for PDF export compatibility */
    useSvgText?: boolean;
    /** Allow additional Recharts tick props */
    [key: string]: unknown;
};

export type HorizontalYCategoryLabelProps = {
    x: number | string;
    y: number | string;
    payload: any;
    channelFont: number;
    /** Use native SVG text instead of foreignObject for PDF export compatibility */
    useSvgText?: boolean;
    /** Allow additional Recharts tick props */
    [key: string]: unknown;
};

export type CheckboxLegendProps = {
    payload: Array<{ dataKey: string; color: string; value: string }>;
    disable: string[];
    setDisable: React.Dispatch<React.SetStateAction<string[]>>;
    checked?: boolean[];
    setChecked?: React.Dispatch<React.SetStateAction<boolean[]>>;
    handleLegendChange?: (index: number) => void;
};

export type CircleLegendProps = {
    payload: Array<{ dataKey: string; color: string; value: string }>;
    hoveredBarKey?: string | null;
    hoveredLegendKey?: string | null;
};

/**
 * Payload item passed to tooltip callbacks
 */
export type TooltipPayloadItem = {
    /** The data key for this bar */
    dataKey: string;
    /** The display name (label or dataKey) */
    name: string;
    /** The value for this data point */
    value: number;
    /** The fill/stroke color for this bar */
    color: string;
    /** The full data object for this point */
    payload: BarChartDataItem;
};

/**
 * Props passed to custom tooltip content component
 */
export type TooltipContentProps = {
    /** Whether the tooltip is active/visible */
    active: boolean;
    /** Array of data items for the hovered point */
    payload: TooltipPayloadItem[];
    /** The X-axis category label (e.g., "Mon", "Tue") */
    label: string;
    /** The X-axis key used in the data */
    xAxisKey: string;
    /** The Y-axis unit */
    yAxisUnit: string;
    /** Thresholds used for bar coloring */
    thresholds?: BarChartThreshold[];
    /** @deprecated Use thresholds instead */
    threshold?: number;
    /** @deprecated Use thresholds instead */
    thresholdColor?: string;
};

/**
 * Props for the BarChart component.
 * @template T - The data item type. Defaults to BarChartDataItem for backward compatibility.
 *              Provide your data type for IntelliSense on xAxisKey and bars.dataKey.
 * @example
 * // With type inference:
 * interface MyData {
 *   name: string;
 *   Battery: number;
 *   Solar: number;
 * }
 * const data: MyData[] = [...];
 * <BarChart<MyData>
 *   data={data}
 *   xAxisKey="name"        // autocomplete: "name" | "Battery" | "Solar"
 *   bars={[{ dataKey: "Battery" }]}  // autocomplete on dataKey
 * />
 */
export type BarChartProps<T extends BarChartDataItem = BarChartDataItem> = {
    /** Configuration for each bar series. Use dataKey to reference keys in your data. */
    bars: Array<BarConfig<T>>;
    /** The key in the data objects to use for X-axis labels (required). Must match a key in your data items. */
    xAxisKey: Extract<keyof T, string>;
    /** Array of data objects. Each object should have keys matching xAxisKey and bars[].dataKey. */
    data: T[];
    yAxisUnit?: string;
    /** When true, displays the unit before the value (e.g., `kWh 100`). */
    yAxisUnitPrefix?: boolean;
    /** Custom formatter function for Y-axis values */
    yAxisValueFormatter?: (value: number) => string;
    /** Domain for Y-axis [min, max]. Use 'auto', 'dataMin', 'dataMax', or number values */
    yAxisDomain?: [number | 'auto' | 'dataMin' | 'dataMax', number | 'auto' | 'dataMin' | 'dataMax'];
    /** Custom formatter function for X-axis labels (e.g., format dates, numbers, or custom text) */
    xAxisValueFormatter?: (value: string | number) => string;
    /** Number of grid lines (and Y-axis ticks) to display. Recharts may adjust this for nice intervals. */
    gridLineCount?: number;
    /** Whether to show tooltips on hover. Note: Tooltip only appears when directly hovering over a bar, not in gaps between bars. */
    tooltip?: boolean;
    /** Custom tooltip content component. Receives TooltipContentProps. */
    tooltipContent?: React.ComponentType<TooltipContentProps>;
    /** Custom formatter for tooltip values. Receives (value, dataKey, payload) and returns formatted string. */
    tooltipFormatter?: (value: number, dataKey: string, payload: Record<string, unknown>) => string;
    /** Type of legend to display. Legend appears only when there are 2 or more bars. */
    legendType?: 'standard' | 'interactive' | 'none';
    size?: 'small' | 'medium' | 'large';
    /** Custom chart height in pixels. Overrides the default height based on size. */
    chartHeight?: number;
    /** Custom chart width in pixels. Overrides the default max width based on size. */
    chartWidth?: number;
    /**
     * Use native SVG text elements instead of foreignObject for axis labels.
     * Enable this when exporting charts to PDF or SVG, as foreignObject is not
     * supported by many PDF renderers (e.g., wkhtmltopdf, Puppeteer PDF mode).
     * @default false
     */
    useSvgText?: boolean;
    negative?: boolean;
    orientation?: 'vertical' | 'horizontal';
    /** Thresholds for bar coloring, matching LineChart behavior. */
    thresholds?: BarChartThreshold[];
    /** @deprecated Use thresholds instead */
    threshold?: number;
    /** @deprecated Use thresholds instead */
    thresholdColor?: string;
    /** Custom underlay element rendered behind chart data (BarChart-specific API). */
    underlay?: React.ReactElement<ChartUnderlayProps>;
    /** Gap between bars in a paired/grouped bar chart (default: 4) */
    barGap?: number;
    /** Width of each bar in pixels (default: 24) */
    barSize?: number;
    /** X-axis reference lines (LineChart-compatible API). */
    xReferenceLines?: ChartReferenceLine[];
    /** Y-axis reference lines (LineChart-compatible API). */
    yReferenceLines?: ChartReferenceLine[];
    /** MUI sx prop for custom styling of the root element */
    sx?: SxProps<Theme>;
    /** CSS class name for the root element */
    className?: string;
    /** Override or extend the styles applied to the component */
    classes?: BarChartClasses;
    /** Inline styles for the root element */
    style?: React.CSSProperties;
    /** Accessible label for screen readers (used with role="img") */
    ariaLabel?: string;

    // Empty state message to display when there is no data
    emptyStateProps?: EmptyStateProps;
};

export type ThresholdBarShapeProps = {
    x: number;
    y: number;
    width: number;
    height: number;
    fill: string;
    thresholds?: BarChartThreshold[];
    value: number;
    stackStartValue?: number;
    stackEndValue?: number;
    background?: { x: number; y: number; width: number; height: number };
    radius?: [number, number, number, number];
    isHorizontal?: boolean;
    /** Gap size between stacked bar segments */
    strokeWidth?: number;
    /** Delay in ms before this individual bar starts its entry animation */
    animationDelay?: number;
    /** Duration in ms of this individual bar's entry animation */
    animationDuration?: number;
    /** CSS easing function used for this individual bar's entry animation */
    animationEasing?: string;
    /** When false, the bar renders in its final state without replaying the entry animation */
    animate?: boolean;
    /** Called once this bar's entry animation finishes */
    onAnimationComplete?: () => void;
    /** Opacity applied to this individual bar (used to dim non-hovered bars) */
    opacity?: number;
};
