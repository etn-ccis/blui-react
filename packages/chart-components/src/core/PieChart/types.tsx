import { BoxProps } from '@mui/material/Box';
import { EmptyStateProps } from '@brightlayer-ui/react-components';
import { PieChartClasses } from './PieChartClasses';

export type PieChartData = {
    name: string;
    value: number;
    color?: string;
    unit?: string;
};

/** Context passed to per-item legend render/format callbacks. */
export type PieChartLegendItemContext = {
    item: PieChartData & { fill: string };
    index: number;
    total: number;
};

export type PieChartProps = {
    /** Custom classes for default style overrides */
    classes?: PieChartClasses;
    /** Override styles using the MUI `sx` prop on the root element. */
    sx?: BoxProps['sx'];
    /** CSS class name applied to the root element. */
    className?: string;
    data: PieChartData[];
    /** Empty state content to display when there is no data. */
    emptyStateProps?: EmptyStateProps;
    size?: 'small' | 'medium' | 'large';
    legendPosition?: 'none' | 'left' | 'right';
    /** Controls the chart shape. `'pie'` renders a solid filled circle; `'ring'` renders a hollow donut/ring shape with a central value. */
    variant?: 'pie' | 'ring';
    /** Controls how legend value / percentage metadata is arranged. Use `null` (or omit) for simple label-only legend. */
    legendValueOrientation?: 'horizontal' | 'vertical' | null;
    /** Show legend value next to each legend label. */
    showLegendValue?: boolean;
    /** Show legend percentage next to each legend label. */
    showLegendPercentage?: boolean;
    tooltip?: boolean;
    /** Hide the total value and unit shown in the center of the ring. Only applies when `variant='ring'`. */
    hideCentralValue?: boolean;

    // ── Legend overrides ──────────────────────────────────────────────────────
    /** Maximum number of legend items to display. Extra items are hidden. */
    maxLegendItems?: number;
    /**
     * Custom renderer for a legend item's label. Receives the enriched item,
     * its index, and the total. Return a ReactNode to replace the default
     * `item.name` text. Return `undefined` to fall back to the default.
     */
    formatLegendLabel?: (ctx: PieChartLegendItemContext) => React.ReactNode;
    /**
     * Custom formatter for the actual value shown in the legend when `showLegendValue` is true.
     * Return a string to replace the default `item.value.toLocaleString()`.
     * Return `null` to hide the value for that item.
     */
    formatLegendValue?: (ctx: PieChartLegendItemContext) => string | null;
    /**
     * Custom formatter for the percentage shown in the legend when `showLegendPercentage` is true.
     * Return a string (e.g. `'42%'`) to replace the default rounded percentage.
     * Return `null` to hide the percentage for that item.
     */
    formatLegendPercentage?: (ctx: PieChartLegendItemContext) => string | null;

    // ── Slice overrides ───────────────────────────────────────────────────────
    /** Maximum number of slices to render. Slices beyond this index are hidden. */
    maxSlices?: number;
    /**
     * Custom value accessor for slice arc size. Defaults to `item.value`.
     * Useful when you want the arc driven by a derived or transformed value.
     */
    sliceValueAccessor?: (item: PieChartData, index: number) => number;

    // ── Ring center overrides (only when variant='ring') ──────────────────────
    /**
     * Override the value displayed in the ring center.
     * Pass a string or number to replace the auto-computed total.
     * Pass `null` to hide the center value entirely (same as `hideCentralValue`).
     */
    centralValue?: string | number | null;
    /** When `true`, render the unit string before the center value instead of below it. Defaults to `false`. Only applies when `variant='ring'`. */
    centralUnitPrefix?: boolean;
    /** Override the unit string shown in the ring center. Defaults to `data[0].unit`. */
    centralUnit?: string;
};

export type HighlightPieChartSegmentProps = {
    cx: number;
    cy: number;
    innerRadius: number;
    outerRadius: number;
    startAngle: number;
    endAngle: number;
    color: string;
};

export type SinglePointTooltipNoHeadingProps = {
    active?: boolean;
    payload?: any[];
};
