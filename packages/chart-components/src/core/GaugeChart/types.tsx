import { BoxProps } from '@mui/material/Box';
import { GaugeChartClasses } from './GaugeChartClasses';
import { EmptyStateProps } from '@brightlayer-ui/react-components';

export type GaugeChartProps = Omit<BoxProps, 'color' | 'width' | 'height'> & {
    /** The current value to display on the gauge */
    value: number;
    /** Custom content rendered above the value (e.g., a status tag, icon, or text) */
    aboveValue?: React.ReactNode;
    /** Custom content rendered below the value (e.g., a subtitle, icon, or text) */
    belowValue?: React.ReactNode;
    /** The minimum value of the gauge (default: 0) */
    min?: number;
    /** The maximum value of the gauge (default: 100) */
    max?: number;
    /** The unit to display alongside the value (e.g., '%', 'kW', '$') */
    unit?: string;
    /**
     * When `true`, the `unit` is rendered before the value (`$ 8,452`) instead of after it (`3,452 kW`).
     * Long values wrap the unit to the next line automatically. Default: `false`.
     */
    unitPrefix?: boolean;
    /**
     * When `true`, the `unit` is also applied to the scale boundary labels (`0 / 60 / 100`) in the
     * `'scale'` threshold variant, honoring `unitPrefix`. Default: `false`.
     */
    showUnitInScaleLabels?: boolean;
    /** Width of the gauge chart in pixels. Drives the arc size; the height is derived automatically from the arc. */
    width?: number;
    /** The color of the gauge fill */
    color?: string;
    /** The color of the gauge background track */
    arcBackgroundColor?: string;
    /** Whether to show the value text in the center */
    showValue?: boolean;
    /** Font size for the value. A number is treated as pixels. Sized automatically from the value length and whether a `unit` is shown. */
    valueFontSize?: string | number;
    /** Font size for the unit. A number is treated as pixels. */
    unitFontSize?: string | number;
    /** Thickness of the gauge arc in pixels (default: 18) */
    arcThickness?: number;
    /**
     * Start angle of the arc in degrees. The arc is always symmetric: the end angle is derived
     * automatically as `180 - startAngle` (mirrored about the vertical axis). The value is clamped
     * between `180` (semicircle - the smallest arc) and `215` (the widest supported arc). The gauge
     * automatically sizes its height and centers the arc to fit, so no manual height/center is needed.
     * Default: 180.
     */
    startAngle?: number;
    /** Tooltip content shown when hovering the info icon (info variant). */
    tooltipText?: React.ReactNode;
    /**
     * Threshold zones that color the arc based on the value. Each entry colors values below its
     * `ifBelow` boundary. The final entry (omit `ifBelow`) is the catch-all for the remaining range.
     * The order you provide determines which value ranges get which colors, so the "danger" color can
     * sit at either the low or high end. When omitted, the gauge renders as a plain gauge using `color`.
     */
    thresholds?: GaugeThreshold[];
    /** Display mode for threshold gauges: 'scale' shows boundary value labels around the arc, 'info' shows an info icon with tooltip (default: 'scale') */
    thresholdLabelVariant?: 'scale' | 'info';
    // Empty state message to display when there is no data
    emptyStateProps?: EmptyStateProps;
    /** Custom classes for default style overrides */
    classes?: GaugeChartClasses;
};

export type GaugeThreshold = {
    /** Upper boundary for this zone. The color applies to values below this number. Omit on the final (catch-all) entry. */
    ifBelow?: number;
    /** The color applied to values that fall within this zone. */
    color: string;
};
