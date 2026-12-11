import React, { JSX } from 'react';
import { Box, SxProps, Theme } from '@mui/material';
import { ChannelValue } from '@brightlayer-ui/react-components';
import { chartMotion, chartUILight, dataVisLightPalette } from '../../tokens';

const GRADIENT_SNAP_RADIUS_PX = 4;

export type HeatmapLegendProps = {
    variant: 'row' | 'gradient';
    colors: string[];
    labels?: string[];
    textColor: string;
    className?: string;
    sx?: SxProps<Theme>;
    min?: number;
    max?: number;
    unit?: string;
    unitPrefix?: boolean;
    barWidth?: number;
    labelPosition?: 'before' | 'after';
    showBar?: boolean;
    indicatorColor?: string;
    indicatorBorderColor?: string;
    indicatorValue?: number | null;
    valuePrecision?: number;
    plottedValues?: ReadonlySet<number>;
    onBucketHover?: (index: number | null) => void;
    onGradientHover?: (value: number | null) => void;
};

export const HeatmapLegend = ({
    variant,
    colors,
    labels = [],
    textColor,
    className,
    sx,
    min = 0,
    max = 0,
    unit = '',
    unitPrefix = false,
    barWidth = 8,
    labelPosition = 'after',
    showBar = true,
    indicatorColor = dataVisLightPalette.primaryBlue,
    indicatorBorderColor = chartUILight.tooltipBg,
    indicatorValue,
    valuePrecision = 0,
    plottedValues,
    onBucketHover,
    onGradientHover,
}: HeatmapLegendProps): JSX.Element => {
    const [hoveredBucketIndex, setHoveredBucketIndex] = React.useState<number | null>(null);
    const [gradientPosition, setGradientPosition] = React.useState<number | null>(null);
    const pointerTypeRef = React.useRef<string>('mouse');

    const handleBucketHover = (index: number | null): void => {
        setHoveredBucketIndex(index);
        onBucketHover?.(index);
    };

    const roundValue = (value: number): number =>
        valuePrecision <= 100 ? Number(value.toFixed(valuePrecision)) : value;

    const valueAtPosition = (position: number): number => {
        if (position === 0) return max;
        if (position === 1) return min;
        return max - position * (max - min);
    };

    const handleGradientPointer = (event: React.PointerEvent<HTMLDivElement>): void => {
        const bounds = event.currentTarget.getBoundingClientRect();
        const offset = Math.max(0, Math.min(bounds.height, event.clientY - bounds.top));
        const position = bounds.height > 0 ? offset / bounds.height : 0;
        setGradientPosition(position);
        const pointerValue = valueAtPosition(position);
        const span = max - min;
        if (!plottedValues || bounds.height <= 0 || span <= 0 || plottedValues.has(pointerValue)) {
            onGradientHover?.(plottedValues ? pointerValue : roundValue(pointerValue));
            return;
        }

        // Compare in pixels so the hit area stays the same as the data range or legend height changes.
        let closestValue = pointerValue;
        let closestDistance = Infinity;
        for (const value of plottedValues) {
            const distance = Math.abs(((max - value) / span) * bounds.height - offset);
            if (distance <= GRADIENT_SNAP_RADIUS_PX && distance < closestDistance) {
                closestValue = value;
                closestDistance = distance;
            }
        }
        // Keep unmatched values unrounded so a rounded label cannot trigger a false cell match.
        onGradientHover?.(closestValue);
    };

    const handleGradientKeyDown = (event: React.KeyboardEvent<HTMLDivElement>): void => {
        if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;
        event.preventDefault();
        const step = 0.05;
        const position = Math.min(
            1,
            Math.max(0, (gradientPosition ?? 0.5) + (event.key === 'ArrowDown' ? step : -step))
        );
        setGradientPosition(position);
        onGradientHover?.(roundValue(valueAtPosition(position)));
    };

    if (variant === 'row') {
        return (
            <Box
                className={className}
                sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-start', gap: '20px', pb: '8px', ...sx }}
            >
                {[...colors].reverse().map((legendColor, index) => (
                    <Box
                        key={`${legendColor}-${index}`}
                        component="button"
                        type="button"
                        aria-label={labels[index] ?? `Legend category ${index + 1}`}
                        data-legend-bucket={index}
                        onPointerEnter={(event) => {
                            pointerTypeRef.current = event.pointerType;
                            if (event.pointerType !== 'touch') handleBucketHover(index);
                        }}
                        onPointerDown={(event) => {
                            pointerTypeRef.current = event.pointerType;
                        }}
                        onPointerLeave={(event) => {
                            if (event.pointerType !== 'touch') handleBucketHover(null);
                        }}
                        onFocus={() => {
                            if (pointerTypeRef.current !== 'touch') handleBucketHover(index);
                        }}
                        onBlur={() => handleBucketHover(null)}
                        sx={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 0.5,
                            border: 0,
                            p: 0,
                            bgcolor: 'transparent',
                            color: 'inherit',
                            font: 'inherit',
                            textAlign: 'left',
                            cursor: 'pointer',
                            opacity:
                                hoveredBucketIndex !== null && hoveredBucketIndex !== index
                                    ? chartMotion.hover.legend.unselectedOpacity
                                    : 1,
                            '&:focus-visible': { outline: '2px solid currentColor', outlineOffset: 2 },
                        }}
                    >
                        <Box
                            sx={{
                                width: 24,
                                height: 24,
                                flex: '0 0 24px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                            }}
                        >
                            <Box sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: legendColor }} />
                        </Box>
                        <Box
                            component="span"
                            sx={{
                                maxWidth: 160,
                                color: textColor,
                                fontSize: 16,
                                fontWeight: 400,
                                lineHeight: 'normal',
                                whiteSpace: 'nowrap',
                            }}
                        >
                            {labels[index] ?? ''}
                        </Box>
                    </Box>
                ))}
            </Box>
        );
    }

    const highlightedValue = roundValue(indicatorValue ?? valueAtPosition(gradientPosition ?? 0));
    const formatValue = (value: number): string =>
        valuePrecision <= 100
            ? value.toLocaleString('en-US', { maximumFractionDigits: Math.max(3, valuePrecision) })
            : String(value);
    const bar = (
        <Box
            component="div"
            role="slider"
            aria-label="Highlight heatmap values"
            aria-orientation="vertical"
            aria-valuemin={min}
            aria-valuemax={max}
            aria-valuenow={gradientPosition === null ? max : highlightedValue}
            tabIndex={0}
            onPointerEnter={handleGradientPointer}
            onPointerMove={handleGradientPointer}
            onPointerDown={(event) => {
                handleGradientPointer(event);
                event.currentTarget.setPointerCapture?.(event.pointerId);
            }}
            onPointerLeave={(event) => {
                if (event.pointerType === 'touch') return;
                setGradientPosition(null);
                onGradientHover?.(null);
            }}
            onKeyDown={handleGradientKeyDown}
            onBlur={() => {
                setGradientPosition(null);
                onGradientHover?.(null);
            }}
            sx={{
                position: 'relative',
                width: barWidth,
                flexShrink: 0,
                height: '100%',
                borderRadius: `${barWidth / 2}px`,
                background: `linear-gradient(to bottom, ${[...colors].reverse().join(', ')})`,
                cursor: 'pointer',
                touchAction: 'none',
                '&:focus-visible': { outline: '2px solid currentColor', outlineOffset: 2 },
            }}
        >
            {gradientPosition !== null && (
                <>
                    <Box
                        aria-hidden="true"
                        sx={{
                            position: 'absolute',
                            zIndex: 1,
                            left: '50%',
                            top: `${gradientPosition * 100}%`,
                            width: 10,
                            height: 10,
                            boxSizing: 'content-box',
                            borderRadius: '50%',
                            bgcolor: indicatorBorderColor,
                            backgroundImage: `linear-gradient(${indicatorColor}, ${indicatorColor})`,
                            border: `2px solid ${indicatorBorderColor}`,
                            transform: 'translate(-50%, -50%)',
                            pointerEvents: 'none',
                        }}
                    />
                    <Box
                        data-heatmap-hover-value
                        sx={{
                            position: 'absolute',
                            zIndex: 2,
                            top: `${gradientPosition * 100}%`,
                            ...(labelPosition === 'after'
                                ? { left: 'calc(100% + 6px)' }
                                : { right: 'calc(100% + 6px)' }),
                            transform: 'translateY(-50%)',
                            bgcolor: indicatorBorderColor,
                            color: textColor,
                            whiteSpace: 'nowrap',
                            width: 'max-content',
                            pointerEvents: 'none',
                            lineHeight: 'normal',
                        }}
                    >
                        <ChannelValue
                            value={formatValue(highlightedValue)}
                            units={unit}
                            prefix={unitPrefix}
                            unitSpace="show"
                            fontSize={14}
                        />
                    </Box>
                </>
            )}
        </Box>
    );
    const valueLabels = (
        <Box
            sx={{
                display: 'flex',
                width: 59.5,
                minWidth: 0,
                flexGrow: 1,
                flexDirection: 'column',
                justifyContent: 'space-between',
                color: textColor,
                textAlign: labelPosition === 'before' ? 'right' : 'left',
            }}
        >
            {[max, min].map((value, index) => (
                <Box
                    component="span"
                    key={`${index}-${value}`}
                    sx={{
                        display: 'block',
                        width: '100%',
                        minWidth: 0,
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                        color: textColor,
                        fontSize: 14,
                        lineHeight: 1.5,
                    }}
                >
                    <ChannelValue
                        value={formatValue(value)}
                        units={unit}
                        prefix={unitPrefix}
                        unitSpace="show"
                        fontSize={14}
                        sx={{
                            display: 'inline',
                            '& .BluiChannelValue-text': { display: 'inline' },
                        }}
                    />
                </Box>
            ))}
        </Box>
    );

    return (
        <Box className={className} sx={{ display: 'flex', gap: showBar ? 0.75 : 0, ...sx }}>
            {showBar && labelPosition === 'after' ? bar : null}
            {valueLabels}
            {showBar && labelPosition === 'before' ? bar : null}
        </Box>
    );
};
