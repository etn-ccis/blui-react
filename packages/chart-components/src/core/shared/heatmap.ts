import type { CustomSeriesRenderItemReturn, VisualMapComponentOption } from 'echarts';
import { dataVisDarkPalette, dataVisLightPalette } from '../../tokens';

/**
 * Shared heatmap utilities.
 *
 * These helpers are intentionally chart-agnostic so they can be reused by both
 * `BarColumnHeatmapChart` and the upcoming Calendar Heatmap. They cover the two
 * pieces every heatmap variant shares: the color scale derived from a single
 * base color, and the ECharts `visualMap` configuration for the two legend
 * styles — a discrete "row" legend and a continuous "gradient" bar.
 */

/** Base cell color per color scheme (Figma "Data vis / Primary Blue"). */
export const heatmapBaseColor = {
    light: dataVisLightPalette.primaryBlue,
    dark: dataVisDarkPalette.primaryBlue,
} as const;

export const CELL_HOVER_OUTLINE_WIDTH = 2;

/**
 * Group the cell fill with a separate, hover-only 2px outer outline.
 * Explicit emphasis colors prevent ECharts from lightening the fill on hover;
 * `focus: 'none'` avoids dimming other cells, leaving opacity control to legend interactions.
 */
export const renderHeatmapCell = (
    shape: { x: number; y: number; width: number; height: number; r: number },
    fill: string,
    opacity: number,
    borderColor: string
): CustomSeriesRenderItemReturn => ({
    type: 'group',
    focus: 'none',
    children: [
        {
            type: 'rect',
            name: 'cell',
            shape,
            style: { fill, opacity },
            emphasis: { style: { fill } },
        },
        {
            type: 'rect',
            name: 'outline',
            silent: true,
            z2: 1,
            // ECharts centers strokes on the path; expand by half the 2px stroke to keep it outside the cell.
            shape: { x: shape.x - 1, y: shape.y - 1, width: shape.width + 2, height: shape.height + 2, r: shape.r + 1 },
            style: { fill: 'none', stroke: borderColor, lineWidth: 2, opacity: 0 },
            emphasis: { style: { fill: 'none', stroke: borderColor, lineWidth: 2, opacity: 1 } },
        },
    ],
});

/** Legend presentation for a heatmap. */
export type HeatmapLegendStyle = 'row' | 'gradient';

/** Lowest opacity used at the light end of the continuous gradient scale. */
export const HEATMAP_GRADIENT_MIN_ALPHA = 0.25;

/** Convert a `#RRGGBB` (or `#RGB`) hex string to an rgb triple. */
const hexToRgb = (hex: string): { r: number; g: number; b: number } => {
    const normalized = hex.replace('#', '');
    const value =
        normalized.length === 3
            ? normalized
                  .split('')
                  .map((char) => char + char)
                  .join('')
            : normalized;
    const int = parseInt(value, 16);
    return { r: (int >> 16) & 255, g: (int >> 8) & 255, b: int & 255 };
};

/** Return whether a color is a supported three- or six-digit hex value. */
export const isHexColor = (color: string): boolean => /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i.test(color.trim());

/** Return an `rgba()` string for the given hex color at the provided alpha. */
export const withAlpha = (hex: string, alpha: number): string => {
    const { r, g, b } = hexToRgb(hex);
    const clamped = Math.min(1, Math.max(0, alpha));
    return `rgba(${r}, ${g}, ${b}, ${clamped})`;
};

/** Parse a hex or `rgba()`/`rgb()` string into its channels. Falls back to opaque black. */
const parseColor = (color: string): { r: number; g: number; b: number; a: number } => {
    const trimmed = color.trim();
    if (isHexColor(trimmed)) return { ...hexToRgb(trimmed), a: 1 };
    const match = /^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*(?:,\s*([\d.]+)\s*)?\)$/i.exec(trimmed);
    if (!match) return { r: 0, g: 0, b: 0, a: 1 };
    return {
        r: Number(match[1]),
        g: Number(match[2]),
        b: Number(match[3]),
        a: match[4] === undefined ? 1 : Number(match[4]),
    };
};

/** Blend two colors (including their alpha channels) at position `t` (0–1). */
const mixColors = (from: string, to: string, t: number): string => {
    const a = parseColor(from);
    const b = parseColor(to);
    const ratio = Math.min(1, Math.max(0, t));
    const channel = (start: number, end: number): number => Math.round(start + (end - start) * ratio);
    const alpha = Math.round((a.a + (b.a - a.a) * ratio) * 1000) / 1000;
    return `rgba(${channel(a.r, b.r)}, ${channel(a.g, b.g)}, ${channel(a.b, b.b)}, ${alpha})`;
};

/** Sample an evenly-spaced list of color stops at position `t` (0–1). */
const sampleStops = (stops: string[], t: number): string => {
    if (stops.length === 0) return 'rgba(0, 0, 0, 1)';
    if (stops.length === 1) return stops[0];
    const scaled = Math.min(1, Math.max(0, t)) * (stops.length - 1);
    const lower = Math.floor(scaled);
    const upper = Math.min(stops.length - 1, lower + 1);
    return mixColors(stops[lower], stops[upper], scaled - lower);
};

/** Normalize invalid bucket counts to one bucket (no intensity levels). */
export const normalizeHeatmapBucketCount = (count?: number): number =>
    typeof count === 'number' && Number.isFinite(count) && count >= 1 ? Math.floor(count) : 1;

/** A per-bucket color and/or opacity override. */
export type HeatmapBucketColor = {
    /** Bucket color as a three- or six-digit hex value. Defaults to the chart's base color. */
    color?: string;
    /** Bucket opacity between `0` and `1`. */
    opacity?: number;
};

/**
 * Sparse per-bucket color overrides, ordered highest → lowest bucket.
 *
 * Each entry may be a hex string (shorthand for `{ color }`) or a
 * `{ color, opacity }` object. Use `null`/`undefined` to leave a bucket at its
 * default so a single bucket can be recolored without restating the others.
 */
export type HeatmapBucketColors = Array<HeatmapBucketColor | string | null | undefined>;

/** Public alias for per-legend color overrides. */
export type HeatmapLegendColors = HeatmapBucketColors;

/** Return whether any bucket override is actually set. */
export const hasHeatmapBucketColors = (bucketColors?: HeatmapBucketColors): boolean =>
    Boolean(bucketColors?.some((entry) => entry !== null && entry !== undefined));

/**
 * Ordered bucket colors (lightest → darkest) for a discrete color scale.
 * Each bucket is the base color at an evenly-spaced opacity, matching the Figma
 * spec where the four legend swatches are the base blue at 25/50/75/100%.
 *
 * When `bucketColors` overrides are supplied, each listed bucket uses its own
 * color and opacity instead. A bucket given an explicit color defaults to full
 * opacity (so the authored color reads as-is), while an override that only sets
 * `opacity` keeps the base color at that opacity.
 */
export const getHeatmapBucketColors = (
    baseColor: string,
    count: number,
    bucketColors?: HeatmapBucketColors
): string[] => {
    const safeCount = normalizeHeatmapBucketCount(count);
    return Array.from({ length: safeCount }, (_, index) => {
        const defaultOpacity = (index + 1) / safeCount;
        const override = bucketColors?.[safeCount - 1 - index];
        if (override === null || override === undefined) return withAlpha(baseColor, defaultOpacity);
        const { color, opacity } = typeof override === 'string' ? { color: override, opacity: undefined } : override;
        const resolvedColor = color && isHexColor(color) ? color : baseColor;
        const fallbackOpacity = color ? 1 : defaultOpacity;
        const resolvedOpacity = typeof opacity === 'number' && Number.isFinite(opacity) ? opacity : fallbackOpacity;
        return withAlpha(resolvedColor, resolvedOpacity);
    });
};

/** Options for {@link getHeatmapGradientColors}. */
export type HeatmapGradientColorOptions = {
    /** Per-bucket color overrides that the gradient should run through. */
    bucketColors?: HeatmapBucketColors;
    /** Number of buckets the overrides are indexed against. Invalid or omitted values resolve to one bucket. */
    bucketCount?: number;
};

/**
 * Gradient color stops (lightest → darkest) for a continuous color scale.
 *
 * By default the stops are the base color ramped from
 * {@link HEATMAP_GRADIENT_MIN_ALPHA} to full opacity. When per-bucket overrides
 * are supplied the stops become the resolved bucket colors, so the gradient bar
 * blends through each bucket's custom color and opacity.
 */
export const getHeatmapGradientColors = (
    baseColor: string,
    stops = 5,
    { bucketColors, bucketCount }: HeatmapGradientColorOptions = {}
): string[] => {
    const safeCount = normalizeHeatmapBucketCount(bucketCount);
    if (hasHeatmapBucketColors(bucketColors)) {
        const colors = getHeatmapBucketColors(baseColor, safeCount, bucketColors);
        return colors.length === 1 ? [colors[0], colors[0]] : colors;
    }
    if (safeCount === 1) {
        return [withAlpha(baseColor, 1), withAlpha(baseColor, 1)];
    }
    const safeStops = Math.max(2, Math.floor(stops));
    return Array.from({ length: safeStops }, (_, index) => {
        const t = index / (safeStops - 1);
        return withAlpha(baseColor, HEATMAP_GRADIENT_MIN_ALPHA + (1 - HEATMAP_GRADIENT_MIN_ALPHA) * t);
    });
};

/** Options controlling how a numeric heatmap value is rendered as text. */
export type HeatmapValueFormatOptions = {
    /** Unit appended to (or prefixed before) the value, e.g. `kW`. */
    unit?: string;
    /** When true, the unit is placed before the value (`kW 1,820`). */
    unitPrefix?: boolean;
};

const defaultNumberFormat = (value: number): string =>
    Number.isFinite(value) ? value.toLocaleString('en-US') : String(value);

/** Format a numeric value with an optional prefixed/suffixed unit. */
export const formatHeatmapValue = (
    value: number,
    { unit = '', unitPrefix = false }: HeatmapValueFormatOptions = {}
): string => {
    const formatted = defaultNumberFormat(value);
    if (!unit) return formatted;
    return unitPrefix ? `${unit} ${formatted}` : `${formatted} ${unit}`;
};

/**
 * Compute the bucket count and interior boundaries for a value range.
 * Explicit bucket boundaries define the bucket count; otherwise bucketCount is used.
 */
const resolveBucketScale = (
    min: number,
    max: number,
    bucketCount?: number,
    bucketBoundaries?: number[]
): { count: number; boundaries: number[] } => {
    const boundaries = bucketBoundaries?.filter(Number.isFinite).sort((a, b) => a - b) ?? [];
    if (boundaries.length > 0) {
        return { count: boundaries.length + 1, boundaries };
    }
    const count = normalizeHeatmapBucketCount(bucketCount);
    const step = (max - min) / count;
    return {
        count,
        boundaries: Array.from({ length: count - 1 }, (_, index) => min + step * (index + 1)),
    };
};

/** Configuration for {@link getHeatmapColorForValue}. */
export type HeatmapColorConfig = {
    /** Which color scale the value is mapped through. */
    legendStyle: HeatmapLegendStyle;
    /** Lower bound of the color scale. */
    min: number;
    /** Upper bound of the color scale. */
    max: number;
    /** Base color the scale is derived from. */
    baseColor: string;
    /** Number of discrete buckets for the `row` scale. Ignored when `bucketBoundaries` are provided. */
    bucketCount?: number;
    /** Explicit interior bucket boundaries; when provided these define the bucket count. */
    bucketBoundaries?: number[];
    /** Per-bucket color/opacity overrides, ordered highest → lowest. */
    bucketColors?: HeatmapBucketColors;
};

/**
 * Map a value to a lowest-to-highest bucket index using the shared scale boundaries.
 * A value equal to a boundary belongs to the higher bucket; values outside the scale
 * use the first or last bucket. Reverse the index when matching highest-first legend items.
 */
export const getHeatmapBucketIndex = (
    value: number,
    {
        min,
        max,
        bucketCount,
        bucketBoundaries,
    }: Pick<HeatmapColorConfig, 'min' | 'max' | 'bucketCount' | 'bucketBoundaries'>
): number => {
    const { count, boundaries } = resolveBucketScale(min, max, bucketCount, bucketBoundaries);
    for (let index = 1; index < count; index += 1) {
        if (value < boundaries[index - 1]) return index - 1;
    }
    return count - 1;
};

/**
 * Find the finest decimal place used by the plotted values, including scientific notation.
 */
export const getHeatmapValuePrecision = (values: Iterable<number>): number => {
    let precision = 0;
    for (const value of values) {
        const [mantissa, exponent = '0'] = String(value).split('e');
        const fractionLength = mantissa.split('.')[1]?.length ?? 0;
        precision = Math.max(precision, fractionLength - Number(exponent));
    }
    return precision;
};

/**
 * Resolve the exact color a value maps to — the same color the cell is painted.
 * Mirrors the `visualMap`: a discrete bucket color for the `row` scale, or the
 * interpolated opacity for the continuous `gradient` scale.
 */
export const getHeatmapColorForValue = (value: number, config: HeatmapColorConfig): string => {
    const { legendStyle, min, max, baseColor, bucketCount, bucketBoundaries, bucketColors } = config;
    const { count } = resolveBucketScale(min, max, bucketCount, bucketBoundaries);

    if (legendStyle === 'gradient') {
        const span = max - min;
        const t = span <= 0 ? 1 : Math.min(1, Math.max(0, (value - min) / span));
        if (hasHeatmapBucketColors(bucketColors)) {
            return sampleStops(getHeatmapBucketColors(baseColor, count, bucketColors), t);
        }
        if (count === 1) return withAlpha(baseColor, 1);
        return withAlpha(baseColor, HEATMAP_GRADIENT_MIN_ALPHA + (1 - HEATMAP_GRADIENT_MIN_ALPHA) * t);
    }

    const colors = getHeatmapBucketColors(baseColor, count, bucketColors);
    const index = getHeatmapBucketIndex(value, { min, max, bucketCount, bucketBoundaries });
    return colors[index];
};

/** Configuration for {@link buildHeatmapVisualMap}. */
export type HeatmapVisualMapConfig = {
    /** Which legend to render. */
    legendStyle: HeatmapLegendStyle;
    /** Lower bound of the color scale. */
    min: number;
    /** Upper bound of the color scale. */
    max: number;
    /** Base color the scale is derived from. */
    baseColor: string;
    /** Number of discrete buckets for the `row` legend. Ignored when `bucketBoundaries` are provided. */
    bucketCount?: number;
    /** Explicit interior bucket boundaries; when provided these define the bucket count. */
    bucketBoundaries?: number[];
    /** Per-bucket color/opacity overrides, ordered highest → lowest. */
    bucketColors?: HeatmapBucketColors;
    /** Custom text for each `row` legend bucket, ordered highest → lowest. */
    legendLabels?: string[];
    /** Text color for legend labels. */
    textColor: string;
    /** Font family for legend labels. */
    fontFamily: string;
    /** How legend values are formatted (unit and prefix). */
    valueFormat?: HeatmapValueFormatOptions;
    /** Gradient bar thickness in px (clamped 8–24, multiple of 4). */
    gradientBarWidth?: number;
    /** Gradient bar length in px. */
    gradientBarHeight?: number;
    /** Which side the gradient bar is anchored to. */
    gradientPosition?: 'left' | 'right';
    /** Left offset (px) for the `row` legend, to align it with the y-axis labels. */
    legendLeft?: number;
    /** Top offset (px) for the `row` legend. */
    legendTop?: number;
    /** Series the visualMap applies to. Defaults to `0`. */
    seriesIndex?: number;
    /** Data dimension the visualMap reads. Defaults to `2` (the value). */
    dimension?: number;
};

/** Clamp the gradient bar width to the Figma-allowed 8–24px range (multiple of 4). */
export const clampGradientBarWidth = (width: number): number => {
    const rounded = Math.round(width / 4) * 4;
    return Math.min(24, Math.max(8, rounded));
};

/** Build a boundary label such as `>1200kW`, `800-1200kW`, or `<400kW`. */
const buildBucketLabel = (
    index: number,
    count: number,
    bounds: number[],
    format: HeatmapValueFormatOptions
): string => {
    const unit = format.unit ?? '';
    const num = (value: number): string => String(Math.round(value));
    if (count === 1) {
        return `${num(bounds[0])}-${num(bounds[1])}${unit}`;
    }
    const lower = num(bounds[index]);
    const upper = num(bounds[index + 1]);
    if (index === 0) return format.unitPrefix ? `<${unit}${upper}` : `<${upper}${unit}`;
    if (index === count - 1) return format.unitPrefix ? `>${unit}${lower}` : `>${lower}${unit}`;
    return format.unitPrefix ? `${unit}${lower}-${upper}` : `${lower}-${upper}${unit}`;
};

/**
 * Build highest-to-lowest row-legend labels from the same scale used for cell colors.
 * Custom labels override each position; missing entries fall back to formatted bucket ranges.
 */
export const getHeatmapLegendLabels = (
    min: number,
    max: number,
    bucketCount: number | undefined,
    bucketBoundaries: number[] | undefined,
    valueFormat: HeatmapValueFormatOptions = {},
    legendLabels?: string[]
): string[] => {
    const { count, boundaries } = resolveBucketScale(min, max, bucketCount, bucketBoundaries);
    const bounds = [min, ...boundaries, max];
    return Array.from(
        { length: count },
        (_, index) => legendLabels?.[index] ?? buildBucketLabel(count - 1 - index, count, bounds, valueFormat)
    );
};

/**
 * Build the ECharts `visualMap` option for a heatmap.
 *
 * Returns a `piecewise` visualMap (circular swatches in a horizontal row) for
 * the `row` legend style, or a `continuous` visualMap (vertical gradient bar)
 * for the `gradient` style. Both map the same underlying color scale, so a chart
 * can switch between them without changing its data.
 */
export const buildHeatmapVisualMap = (config: HeatmapVisualMapConfig): VisualMapComponentOption => {
    const {
        legendStyle,
        min,
        max,
        baseColor,
        bucketCount,
        bucketBoundaries,
        bucketColors,
        legendLabels,
        textColor,
        fontFamily,
        valueFormat = {},
        gradientBarWidth = 8,
        gradientBarHeight = 220,
        gradientPosition = 'right',
        legendLeft = 0,
        legendTop = 0,
        seriesIndex = 0,
        dimension = 2,
    } = config;

    const textStyle = { color: textColor, fontFamily, fontSize: 14 };

    const { count, boundaries } = resolveBucketScale(min, max, bucketCount, bucketBoundaries);

    if (legendStyle === 'gradient') {
        return {
            type: 'continuous',
            show: true,
            seriesIndex,
            dimension,
            min,
            max,
            calculable: false,
            hoverLink: false,
            orient: 'vertical',
            [gradientPosition]: 0,
            top: 'middle',
            itemWidth: clampGradientBarWidth(gradientBarWidth),
            itemHeight: gradientBarHeight,
            inRange: { color: getHeatmapGradientColors(baseColor, 5, { bucketColors, bucketCount: count }) },
            text: [formatHeatmapValue(max, valueFormat), formatHeatmapValue(min, valueFormat)],
            textGap: 8,
            textStyle,
        } as VisualMapComponentOption;
    }

    const bounds = [min, ...boundaries, max];
    const colors = getHeatmapBucketColors(baseColor, count, bucketColors);

    // Pieces are built low → high; `inverse: true` renders them high → low so the
    // darkest (highest) bucket appears first in the row, matching the Figma legend.
    const pieces = colors.map((color, index) => {
        const label = legendLabels ? undefined : buildBucketLabel(index, count, bounds, valueFormat);
        const piece: Record<string, unknown> = { color };
        if (count === 1) {
            piece.gte = min;
            piece.lte = max;
        } else if (index === 0) {
            piece.lt = bounds[1];
        } else if (index === count - 1) {
            piece.gte = bounds[count - 1];
        } else {
            piece.gte = bounds[index];
            piece.lt = bounds[index + 1];
        }
        if (label !== undefined) piece.label = label;
        return piece;
    });

    if (legendLabels) {
        // `legendLabels` are ordered highest → lowest; map them onto the
        // low → high `pieces` array so the darkest bucket gets the first label.
        legendLabels.forEach((label, index) => {
            const target = pieces[count - 1 - index];
            if (target) target.label = label;
        });
    }

    return {
        type: 'piecewise',
        show: true,
        seriesIndex,
        dimension,
        hoverLink: false,
        inverse: true,
        orient: 'horizontal',
        left: legendLeft,
        top: legendTop,
        itemSymbol: 'circle',
        itemWidth: 12,
        itemHeight: 12,
        itemGap: 20,
        padding: 0,
        pieces,
        textStyle: { ...textStyle, fontSize: 16 },
    } as VisualMapComponentOption;
};
