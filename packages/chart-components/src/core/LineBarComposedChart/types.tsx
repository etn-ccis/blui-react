import { SxProps, Theme } from '@mui/material/styles';
import { EmptyStateProps } from '@brightlayer-ui/react-components';
import { LineBarComposedChartClasses } from './LineBarComposedChartClasses';
import { ChartUnderlayProps } from '../../components';
import type { ChartReferenceLine } from '../shared/referenceLines';

/**
 * Configuration for a bar series in the LineBarComposedChart
 */
export type LineBarComposedChartBar = {
    dataKey: string;
    stackId?: string;
    stroke?: string;
    fill?: string;
    /** Which Y axis this bar series should use (e.g., 'left', 'right', 'right2', 'right3', etc.) */
    yAxisId?: string;
    /** Unit label for this specific bar (overrides axis unit in tooltip) */
    unit?: string;
    /** Prefix to display before the unit (e.g., '$' for currency) */
    unitPrefix?: string;
    /** Suffix to display after the unit */
    unitSuffix?: string;
};

/**
 * Configuration for a line series in the LineBarComposedChart
 */
export type LineBarComposedChartLine = {
    dataKey: string;
    stroke?: string;
    dataLabel?: string;
    dot?: boolean;
    /** Which Y axis this line series should use (e.g., 'left', 'right', 'right2', 'right3', etc.) */
    yAxisId?: string;
    /** Unit label for this specific line (overrides axis unit in tooltip) */
    unit?: string;
    /** Prefix to display before the unit (e.g., '$' for currency) */
    unitPrefix?: string;
    /** Suffix to display after the unit */
    unitSuffix?: string;
};

export type LineBarComposedChartThreshold = {
    /** Apply this color when the value is at or above the threshold */
    ifAbove: number | string;
    /** Color for the threshold band/value range */
    color?: string;
};

/**
 * Props for the LineBarComposedChart component which combines bars and lines
 */
export type LineBarComposedChartProps = {
    /** Array of bar series configurations */
    bars: LineBarComposedChartBar[];
    /** Array of line series configurations */
    lines: LineBarComposedChartLine[];
    /** The key to use for x-axis data */
    xAxisKey?: string;
    /** The data for the chart */
    data: any[];
    /** Empty state content to display when there is no data. */
    emptyStateProps?: EmptyStateProps;
    /** Unit for y-axis values */
    yAxisUnit?: string;
    /** When true, displays the left-axis unit before the value (e.g., `kWh 100`). */
    yAxisUnitPrefix?: boolean;
    /** Whether to display tooltip on hover */
    tooltip?: boolean;
    /** Type of legend to display */
    legendType?: 'standard' | 'interactive' | 'none';
    /** Size of the chart */
    size?: 'small' | 'medium' | 'large';
    /** X-axis reference lines (BarChart-compatible API). */
    xReferenceLines?: ChartReferenceLine[];
    /** Y-axis reference lines (BarChart-compatible API). */
    yReferenceLines?: ChartReferenceLine[];
    /** Thresholds for bar coloring, matching BarChart and LineChart behavior. */
    thresholds?: LineBarComposedChartThreshold[];
    /** @deprecated Use thresholds instead */
    isThreshold?: boolean;
    /** @deprecated Use thresholds instead */
    threshold?: number;
    /** @deprecated Use thresholds instead */
    thresholdColor?: string;
    /** Custom underlay element rendered behind chart data (LineChart-compatible API). */
    underlay?: React.ReactElement<ChartUnderlayProps>;
    /** Gap between bars in grouped bar chart */
    barGap?: number;
    /** Size (width for vertical, height for horizontal) of each bar in pixels */
    barSize?: number;
    /** Whether to show a secondary Y axis on the right side */
    showRightYAxis?: boolean;
    /** The system prop that allows defining system overrides as well as additional CSS styles */
    sx?: SxProps<Theme>;
    /** Inline styles applied to the root element */
    style?: React.CSSProperties;
    /** Override or extend the styles applied to the component */
    classes?: LineBarComposedChartClasses;
};

export type LegendPayloadItem = {
    dataKey: string;
    color: string;
    value: string;
    icon?: React.ReactNode;
};
