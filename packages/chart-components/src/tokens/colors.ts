/**
 * Color tokens for BL Charts Components
 * These tokens provide consistent colors across all chart components.
 * Based on Figma Data Visualization tokens.
 */

/**
 * Data Visualization - Light Theme Palette
 * Primary colors for chart series, lines, bars, and pie segments
 */
export const dataVisLightPalette = {
    primaryBlue: '#005EB8',
    citron: '#A5B51C',
    sunset: '#E2721A',
    teal: '#00998F',
    goldenrod: '#F0A920',
    emerald: '#3A8330',
    sky: '#69B1C3',
    wine: '#AB3252',
    sage: '#9CB972',
} as const;

/**
 * Data Visualization - Dark Theme Palette
 * Adjusted colors for dark backgrounds
 */
export const dataVisDarkPalette = {
    primaryBlue: '#2D71D2',
    citron: '#BCC92D',
    sunset: '#EB8F2B',
    teal: '#00B2A9',
    goldenrod: '#F5BF33',
    emerald: '#5D9C53',
    sky: '#87C6D4',
    wine: '#BA5670',
    sage: '#BACF97',
} as const;

/**
 * Data Visualization - Underlay Colors (all at 10% opacity)
 * Background colors for reference areas and zones
 */
export const dataVisUnderlay = {
    /** Danger zone background */
    danger: '#CA3C3D',
    /** Warning zone background */
    warning: '#F0CB2F',
    /** Normal/safe zone background */
    normal: '#39B620',
    /** Day/highlight zone background */
    day: '#F2B741',
    /** Night/dark zone background */
    night: '#5590EF',
} as const;

/**
 * Ordered array of light theme data visualization colors for chart series
 * Use this when you need colors in sequence (e.g., multiple lines/bars)
 */
export const dataVisLightColors = [
    dataVisLightPalette.primaryBlue,
    dataVisLightPalette.citron,
    dataVisLightPalette.sunset,
    dataVisLightPalette.teal,
    dataVisLightPalette.goldenrod,
    dataVisLightPalette.emerald,
    dataVisLightPalette.sky,
    dataVisLightPalette.wine,
    dataVisLightPalette.sage,
] as const;

/**
 * Ordered array of dark theme data visualization colors for chart series
 */
export const dataVisDarkColors = [
    dataVisDarkPalette.primaryBlue,
    dataVisDarkPalette.citron,
    dataVisDarkPalette.sunset,
    dataVisDarkPalette.teal,
    dataVisDarkPalette.goldenrod,
    dataVisDarkPalette.emerald,
    dataVisDarkPalette.sky,
    dataVisDarkPalette.wine,
    dataVisDarkPalette.sage,
] as const;

/**
 * Chart UI - Semantic Colors (Light Theme)
 * Used for chart chrome/infrastructure (axis labels, tooltips, legends, borders)
 */
export const chartUILight = {
    /** Axis and legend label text */
    labelColor: '#424E54',
    /** Legend bucket text */
    legendTextColor: '#353C44',
    /** Tooltip background */
    tooltipBg: '#FFFFFF',
    /** Tooltip text */
    tooltipText: '#424E54',
    /** Tooltip border */
    tooltipBorder: 'rgba(66, 78, 84, 0.12)',
} as const;

/**
 * Chart UI - Semantic Colors (Dark Theme)
 * Used for chart chrome/infrastructure (axis labels, tooltips, legends, borders)
 */
export const chartUIDark = {
    /** Axis and legend label text */
    labelColor: '#E8EAEA',
    /** Legend bucket text */
    legendTextColor: '#E8EAEA',
    /** Tooltip background */
    tooltipBg: '#1D2529',
    /** Tooltip text */
    tooltipText: '#F2F2F3',
    /** Tooltip border */
    tooltipBorder: 'rgba(161, 167, 170, 0.24)',
} as const;

/** Type definitions */
export type DataVisLightPalette = typeof dataVisLightPalette;
export type DataVisDarkPalette = typeof dataVisDarkPalette;
export type DataVisUnderlay = typeof dataVisUnderlay;
export type ChartUILight = typeof chartUILight;
export type ChartUIDark = typeof chartUIDark;
