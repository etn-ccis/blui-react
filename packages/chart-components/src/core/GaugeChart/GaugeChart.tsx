import React from 'react';
import { Cell, PieChart, Pie, ResponsiveContainer } from 'recharts';
import { Box, Tooltip, Typography } from '@mui/material';
import { useTheme, useColorScheme } from '@mui/material/styles';
import generateUtilityClass from '@mui/material/generateUtilityClass';
import composeClasses from '@mui/utils/composeClasses';
import clsx from 'clsx';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import * as Colors from '@brightlayer-ui/colors';
import { dataVisLightPalette, dataVisDarkPalette } from '../../tokens/colors';
import { chartMotion } from '../../tokens/motion';
import { useCountUp } from '../shared/hooks';
import { GaugeChartProps } from './types';
import { GaugeChartClasses, GaugeChartClassKey } from './GaugeChartClasses';
import { EmptyState } from '@brightlayer-ui/react-components';
import { Description } from '@mui/icons-material';

const useUtilityClasses = (ownerState: { classes?: GaugeChartClasses }): Record<GaugeChartClassKey, string> => {
    const { classes } = ownerState;
    const slots = {
        root: ['root'],
        value: ['value'],
        unit: ['unit'],
        aboveValue: ['aboveValue'],
        belowValue: ['belowValue'],
        scaleLabel: ['scaleLabel'],
    };
    return composeClasses(slots, (slot: any) => generateUtilityClass('BluiGaugeChart', slot), classes);
};

const GaugeChart = React.forwardRef<HTMLDivElement, GaugeChartProps>((props, ref) => {
    const {
        value,
        aboveValue,
        belowValue,
        min = 0,
        max = 100,
        unit = '',
        unitPrefix = false,
        showUnitInScaleLabels = false,
        width = 240,
        color,
        arcBackgroundColor,
        showValue = true,
        valueFontSize,
        unitFontSize = '20px',
        arcThickness = 18,
        startAngle = 180,
        tooltipText,
        thresholds,
        thresholdLabelVariant = 'scale',
        emptyStateProps,
        classes = {},
        sx,
        className,
        ...otherProps
    } = props;
    const defaultClasses = useUtilityClasses({ classes });
    const base = useTheme();
    // `theme.vars.palette` resolves colors to the active scheme via `var(--mui-palette-*)`;
    // `theme.palette` is always the default (light) scheme on a CSS-variables theme.
    const theme = { ...base, palette: base.vars?.palette ?? base.palette };
    const { mode, systemMode } = useColorScheme();
    const isDarkMode = ((mode === 'system' ? systemMode : mode) ?? base.palette.mode) === 'dark';
    // arcBackgroundColor defaults to a theme-appropriate gray when not provided (light: #E0E0E0, dark: #30363F).
    const resolvedArcBackgroundColor = arcBackgroundColor ?? (isDarkMode ? '#30363F' : '#E0E0E0');
    const resolvedColor = color ?? (isDarkMode ? dataVisDarkPalette.primaryBlue : dataVisLightPalette.primaryBlue);
    const valueTextColor = isDarkMode ? Colors.white[500] : Colors.black[500];
    const thresholdScaleLabelColor = isDarkMode ? Colors.black[50] : '#353C44';
    const thresholdIntervalColor = isDarkMode ? '#11171D' : theme.palette.background.paper;
    const tooltipBgColor = isDarkMode ? '#1B2028' : Colors.white[50];
    const tooltipTextColor = isDarkMode ? Colors.black[50] : '#353C44';
    const tooltipBorderColor = isDarkMode ? 'rgba(245, 250, 255, 0.1)' : 'rgba(77, 92, 106, 0.12)';
    const tooltipBoxShadow = isDarkMode
        ? '0px 0px 2px rgba(0, 0, 0, 0.48), 0px 8px 16px rgba(0, 0, 0, 0.48), 0px 10px 32px rgba(0, 0, 0, 0.48)'
        : '0px 0px 1px rgba(0, 0, 0, 0.12), 0px 8px 8px rgba(0, 0, 0, 0.12), 0px 10px 16px rgba(0, 0, 0, 0.12)';

    // Enforce a symmetric arc clamped between a semicircle (180 -> 0) and the widest supported
    // arc (215 -> -35). The end angle always mirrors the start about the vertical axis, and the
    // start angle is clamped so adopters cannot create asymmetric or out-of-range arcs.
    const MIN_START_ANGLE = 180;
    const MAX_START_ANGLE = 215;
    const resolvedStartAngle = Math.min(Math.max(startAngle, MIN_START_ANGLE), MAX_START_ANGLE);
    const resolvedEndAngle = 180 - resolvedStartAngle;
    const arcSpan = Math.abs(resolvedStartAngle - resolvedEndAngle);
    const isLargerThanSemiCircle = arcSpan > 180;
    const hasThresholds = Array.isArray(thresholds) && thresholds.length > 0;
    const shouldShowThresholdLabels = hasThresholds && thresholdLabelVariant === 'scale';

    // Auto-size the gauge from the arc geometry so adopters never have to hand-tune the height or
    // center. The radius is driven by `width`; the arc is always horizontally centered because it is
    // symmetric. As the arc widens past a semicircle, its endpoints dip below the center by
    // `R * sin(startAngle - 180)`, so the height grows (and the center is placed) to fit the arc,
    // its scale labels, and the center value exactly - no extra-tall SVGs and no clipping.
    const arcOuterRadius = width / 2;
    const arcInnerRadius = width / 2 - arcThickness;
    const containerWidth = width;
    const labelRadius = arcOuterRadius + 14;
    const sinDip = Math.sin(((resolvedStartAngle - 180) * Math.PI) / 180);
    const topPad = shouldShowThresholdLabels ? 22 : 10;
    const bottomPad = 8;
    const arcCenterY = topPad + arcOuterRadius;
    const arcBottomBelowCenter = arcOuterRadius * sinDip;
    const scaleLabelBelowCenter = shouldShowThresholdLabels ? labelRadius * sinDip + 18 : 0;
    const contentBelowCenter = (isLargerThanSemiCircle && showValue ? 24 : 0) + (belowValue ? 30 : 0);
    const belowCenter = Math.max(arcBottomBelowCenter, scaleLabelBelowCenter, contentBelowCenter);
    const resolvedHeight = Math.ceil(arcCenterY + belowCenter + bottomPad);

    // Normalize value between min and max. Guard against non-finite input (NaN/Infinity from a
    // failed API parse) by falling back to `min`, so the gauge renders empty instead of silently
    // propagating NaN through every percentage calculation.
    const safeValue = Number.isFinite(value) ? value : min;
    const normalizedValue = Math.min(Math.max(safeValue, min), max);
    const { displayValue: animatedDisplayValue, rawValue: animatedRawValue } = useCountUp({
        target: normalizedValue,
        duration: chartMotion.duration.dataEntry,
    });
    const percentage = ((normalizedValue - min) / (max - min)) * 100;
    // Keep arc sweep and center value in lockstep by deriving the sweep from the count-up progress.
    const animationProgress = normalizedValue === 0 ? 0 : Math.min(Math.max(animatedRawValue / normalizedValue, 0), 1);
    const animatedPercentage = percentage * animationProgress;

    const safeRange = max - min || 1;
    const toPercent = (v: number): number => ((Math.min(Math.max(v, min), max) - min) / safeRange) * 100;

    // Build ordered zones from the thresholds list. Each zone spans [startPct, endPct] of the arc and
    // carries its color. The final entry (typically without `ifBelow`) is the catch-all up to `max`.
    const zones: Array<{ startPct: number; endPct: number; color: string }> = [];
    if (hasThresholds) {
        let lowerPct = 0;
        thresholds.forEach((threshold, index) => {
            const isLast = index === thresholds.length - 1;
            const upperPct = isLast || threshold.ifBelow === undefined ? 100 : toPercent(threshold.ifBelow);
            const endPct = Math.min(Math.max(upperPct, lowerPct), 100);
            zones.push({ startPct: lowerPct, endPct, color: threshold.color });
            lowerPct = endPct;
        });
        zones[zones.length - 1].endPct = 100;
    }

    // The active color is the color of the zone the value falls into.
    const activeZone = hasThresholds
        ? (zones.find((zone) => percentage < zone.endPct) ?? zones[zones.length - 1])
        : undefined;
    const arcColor = activeZone ? activeZone.color : resolvedColor;

    const shouldShowInfoIcon = hasThresholds && thresholdLabelVariant === 'info' && !!tooltipText;
    // Size the value text by how much content it has to fit, not by threshold mode:
    // a short value with no unit can be large, but many digits or a unit need a smaller font.
    const valueDigitCount = (normalizedValue.toLocaleString().match(/\d/g) || []).length;
    const useLargeValueFont = !unit && valueDigitCount <= 3;
    // A bare number for a font size is treated as pixels, so adopters don't have to type `'px'`.
    const toCssSize = (size: string | number | undefined): string | undefined =>
        typeof size === 'number' ? `${size}px` : size;
    const resolvedValueFontSize = toCssSize(valueFontSize) ?? (useLargeValueFont ? '64px' : '34px');
    const resolvedUnitFontSize = toCssSize(unitFontSize);
    const resolvedValueLineHeight = useLargeValueFont ? 'normal' : '40px';
    // The tag (aboveValue) sits above the value. The large value font has a tall line box that
    // naturally leaves room above the digits, but the compact (unit/multi-digit) font has a tight
    // line box, so the tag would sit right on top of the value. Add extra margin in the compact
    // case to keep a consistent visual gap above the value.
    // `aboveValueGap` is for threshold mode, where the tag is absolutely positioned (bottom: 100%).
    // `aboveValueGapInline` is for the non-threshold mode, where the tag flows above the value box
    // (which itself has an 8px top margin), so the compensation is smaller.
    const aboveValueGap = useLargeValueFont ? 0.5 : 2.5;
    const aboveValueGapInline = useLargeValueFont ? -0.5 : 0.75;

    // Combine a piece of text with the unit, honoring `unitPrefix`. Used for the scale labels so
    // they stay consistent with how the center value places its unit.
    const withUnit = (text: string): string => {
        if (!unit) return text;
        return unitPrefix ? `${unit} ${text}` : `${text} ${unit}`;
    };

    // Data for the gauge. Each segment carries a `baseColor`/`baseOpacity` (the static, opaque
    // background/track layer) and a `fillColor` (the colored value layer). Only the value layer
    // animates on load; non-filled portions use a transparent fillColor so the base stays static.
    const data: Array<{ value: number; baseColor: string; baseOpacity: number; fillColor: string }> = [];
    if (hasThresholds) {
        const gapSize = 0.5; // 0.5% divider between zones
        zones.forEach((zone, index) => {
            const isLast = index === zones.length - 1;
            const drawGap = !isLast && zone.endPct > 0 && zone.endPct < 100;
            const gapAfter = drawGap ? gapSize : 0;
            const zoneEnd = Math.max(zone.endPct - gapAfter, zone.startPct);
            const zoneWidth = zoneEnd - zone.startPct;
            const filledInZone = Math.min(Math.max(animatedPercentage - zone.startPct, 0), zoneWidth);
            const trackInZone = zoneWidth - filledInZone;
            if (filledInZone > 0) {
                data.push({ value: filledInZone, baseColor: zone.color, baseOpacity: 0.15, fillColor: arcColor });
            }
            if (trackInZone > 0) {
                data.push({ value: trackInZone, baseColor: zone.color, baseOpacity: 0.15, fillColor: 'transparent' });
            }
            if (gapAfter > 0) {
                data.push({
                    value: gapAfter,
                    baseColor: thresholdIntervalColor,
                    baseOpacity: 1,
                    fillColor: 'transparent',
                });
            }
        });
    } else {
        data.push({
            value: animatedPercentage,
            baseColor: resolvedArcBackgroundColor,
            baseOpacity: 1,
            fillColor: arcColor,
        });
        data.push({
            value: 100 - animatedPercentage,
            baseColor: resolvedArcBackgroundColor,
            baseOpacity: 1,
            fillColor: 'transparent',
        });
    }

    // Boundary value labels (scale variant): min, each threshold boundary, then max.
    const boundaryValues = hasThresholds
        ? Array.from(
              new Set([
                  min,
                  ...thresholds
                      .map((threshold) => threshold.ifBelow)
                      .filter((v): v is number => v !== undefined)
                      .map((v) => Math.min(Math.max(v, min), max)),
                  max,
              ])
          )
        : [];
    const getThresholdLabelPosition = (thresholdPercent: number): { x: number; y: number; cos: number } => {
        const totalAngle = resolvedStartAngle - resolvedEndAngle;
        const angle = resolvedStartAngle - (totalAngle * thresholdPercent) / 100;
        const angleRad = (angle * Math.PI) / 180;
        const radius = labelRadius;

        // The arc is horizontally centered; the vertical center is derived from the arc geometry.
        const cx = containerWidth / 2;

        return {
            x: cx + radius * Math.cos(angleRad),
            y: arcCenterY - radius * Math.sin(angleRad),
            cos: Math.cos(angleRad),
        };
    };

    // Empty state: when no finite value is available (undefined/null/NaN/Infinity)
    if (!Number.isFinite(value)) {
        return (
            <EmptyState
                title={'No Data Available'}
                description="There is no data to display for this chart."
                icon={<Description />}
                {...emptyStateProps}
            />
        );
    }

    return (
        <Box
            ref={ref}
            className={clsx(defaultClasses.root, classes.root, className)}
            data-testid="blui-gauge-chart-root"
            role="meter"
            aria-valuenow={normalizedValue}
            aria-valuemin={min}
            aria-valuemax={max}
            aria-valuetext={unit ? withUnit(normalizedValue.toLocaleString()) : undefined}
            sx={[
                {
                    position: 'relative',
                    width,
                    height: resolvedHeight,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    '& .recharts-sector:focus, & .recharts-sector:focus-visible': {
                        outline: 'none',
                    },
                },
                ...(Array.isArray(sx) ? sx : [sx]),
            ]}
            {...otherProps}
        >
            <ResponsiveContainer width={width} height="100%">
                <PieChart>
                    {/* Opaque base layer (track/zones/gaps) - static, does not animate on load */}
                    <Pie
                        data={data}
                        cx="50%"
                        cy={arcCenterY}
                        startAngle={resolvedStartAngle}
                        endAngle={resolvedEndAngle}
                        innerRadius={arcInnerRadius}
                        outerRadius={arcOuterRadius}
                        dataKey="value"
                        stroke="none"
                        paddingAngle={0}
                        cornerRadius={1}
                        isAnimationActive={false}
                    >
                        {data.map((entry, index) => (
                            <Cell key={`base-${index}`} fill={entry.baseColor} fillOpacity={entry.baseOpacity} />
                        ))}
                    </Pie>
                    {/* Colored value layer - the only part that animates on load */}
                    <Pie
                        data={data}
                        cx="50%"
                        cy={arcCenterY}
                        startAngle={resolvedStartAngle}
                        endAngle={resolvedEndAngle}
                        innerRadius={arcInnerRadius}
                        outerRadius={arcOuterRadius}
                        dataKey="value"
                        stroke="none"
                        paddingAngle={0}
                        cornerRadius={1}
                        isAnimationActive={false}
                    >
                        {data.map((entry, index) => (
                            <Cell key={`fill-${index}`} fill={entry.fillColor} />
                        ))}
                    </Pie>
                </PieChart>
            </ResponsiveContainer>
            {shouldShowThresholdLabels && (
                <>
                    {boundaryValues.map((boundaryValue) => {
                        const position = getThresholdLabelPosition(toPercent(boundaryValue));
                        return (
                            <Typography
                                key={boundaryValue}
                                className={clsx(defaultClasses.scaleLabel, classes.scaleLabel)}
                                sx={{
                                    position: 'absolute',
                                    left: `calc(50% - ${arcOuterRadius}px + ${position.x}px)`,
                                    top: `${position.y}px`,
                                    // Anchor labels radially so they grow away from the arc: right-side
                                    // labels extend rightward, left-side leftward, top ones stay centered.
                                    // This keeps wider labels (e.g. with a unit) from overlapping the arc.
                                    transform: `translate(${-50 + 50 * position.cos}%, -50%)`,
                                    fontSize: '14px',
                                    fontWeight: 400,
                                    color: thresholdScaleLabelColor,
                                    whiteSpace: 'nowrap',
                                }}
                            >
                                {showUnitInScaleLabels
                                    ? withUnit(boundaryValue.toLocaleString())
                                    : boundaryValue.toLocaleString()}
                            </Typography>
                        );
                    })}
                </>
            )}
            {(showValue || aboveValue || shouldShowInfoIcon || belowValue) && (
                <Box
                    sx={{
                        position: 'absolute',
                        ...(isLargerThanSemiCircle
                            ? {
                                  top: `${arcCenterY}px`,
                                  left: '50%',
                                  transform: 'translate(-50%, -50%)',
                              }
                            : {
                                  bottom: `${resolvedHeight - arcCenterY}px`,
                                  left: '50%',
                                  transform: 'translateX(-50%)',
                              }),
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        textAlign: 'center',
                    }}
                >
                    {(aboveValue || shouldShowInfoIcon) && (
                        <Box
                            className={clsx(defaultClasses.aboveValue, classes.aboveValue)}
                            sx={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                ...(hasThresholds
                                    ? {
                                          position: 'absolute',
                                          bottom: '100%',
                                          left: '50%',
                                          transform: 'translateX(-50%)',
                                          mb: aboveValueGap,
                                      }
                                    : {
                                          position: 'relative',
                                          mb: aboveValueGapInline,
                                      }),
                            }}
                        >
                            <Box
                                sx={{
                                    position: 'relative',
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                }}
                            >
                                {aboveValue}
                                {shouldShowInfoIcon ? (
                                    <Tooltip
                                        title={tooltipText}
                                        arrow
                                        slotProps={{
                                            tooltip: {
                                                sx: {
                                                    bgcolor: tooltipBgColor,
                                                    color: tooltipTextColor,
                                                    border: `1px solid ${tooltipBorderColor}`,
                                                    boxShadow: tooltipBoxShadow,
                                                    fontFamily: theme.typography.fontFamily,
                                                    fontWeight: 400,
                                                    lineHeight: '24px',
                                                    p: '12px',
                                                    '&&': {
                                                        fontSize: '16px',
                                                    },
                                                },
                                            },
                                            arrow: {
                                                sx: {
                                                    color: tooltipBgColor,
                                                    '&:before': {
                                                        border: `1px solid ${tooltipBorderColor}`,
                                                        boxSizing: 'border-box',
                                                    },
                                                },
                                            },
                                        }}
                                    >
                                        <InfoOutlinedIcon
                                            sx={{
                                                fontSize: '16px',
                                                color: Colors.gray[500],
                                                cursor: 'pointer',
                                                ...(aboveValue
                                                    ? {
                                                          position: 'absolute',
                                                          left: '100%',
                                                          top: '50%',
                                                          transform: 'translateY(-50%)',
                                                          ml: 0.5,
                                                      }
                                                    : {}),
                                            }}
                                        />
                                    </Tooltip>
                                ) : null}
                            </Box>
                        </Box>
                    )}
                    {showValue && (
                        <Box
                            sx={{
                                display: 'flex',
                                flexWrap: 'wrap',
                                alignItems: 'baseline',
                                justifyContent: 'center',
                                columnGap: 0.5,
                                mt: hasThresholds ? 0 : 1,
                                ...(hasThresholds ? { transform: 'translateY(-6px)' } : {}),
                            }}
                        >
                            {unit && unitPrefix && (
                                <Typography
                                    className={clsx(defaultClasses.unit, classes.unit)}
                                    sx={{
                                        fontWeight: 300,
                                        fontSize: resolvedUnitFontSize,
                                        color: valueTextColor,
                                    }}
                                >
                                    {unit}
                                </Typography>
                            )}
                            <Typography
                                className={clsx(defaultClasses.value, classes.value)}
                                sx={{
                                    fontWeight: 600,
                                    fontSize: resolvedValueFontSize,
                                    lineHeight: resolvedValueLineHeight,
                                    fontStyle: 'normal',
                                    color: valueTextColor,
                                    textAlign: 'center',
                                }}
                            >
                                {animatedDisplayValue}
                            </Typography>
                            {unit && !unitPrefix && (
                                <Typography
                                    className={clsx(defaultClasses.unit, classes.unit)}
                                    sx={{
                                        fontWeight: 300,
                                        fontSize: resolvedUnitFontSize,
                                        color: valueTextColor,
                                    }}
                                >
                                    {unit}
                                </Typography>
                            )}
                        </Box>
                    )}
                    {belowValue ? (
                        <Typography
                            className={clsx(defaultClasses.belowValue, classes.belowValue)}
                            sx={{
                                fontWeight: 400,
                                fontSize: '16px',
                                lineHeight: 'normal',
                                color: valueTextColor,
                                textAlign: 'center',
                                whiteSpace: 'nowrap',
                                ...(hasThresholds
                                    ? {
                                          position: 'absolute',
                                          top: '100%',
                                          left: '50%',
                                          transform: 'translateX(-50%)',
                                          mt: 1.5,
                                      }
                                    : {
                                          mt: showValue ? 1.5 : 0,
                                          transform: 'translateY(12px)',
                                      }),
                            }}
                        >
                            {belowValue}
                        </Typography>
                    ) : null}
                </Box>
            )}
        </Box>
    );
});

GaugeChart.displayName = 'GaugeChart';

export default GaugeChart;
