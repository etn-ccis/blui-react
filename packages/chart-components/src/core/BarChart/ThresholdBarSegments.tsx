import React, { JSX } from 'react';
import { getRoundedRectPath } from './BarChartUtils';
import { ThresholdBarShapeProps } from './types';

/**
 * Custom bar shape that renders a two-tone bar when threshold is exceeded.
 * The portion below threshold uses the normal fill color, and the portion
 * above threshold uses the thresholdColor.
 */
export const ThresholdBarSegments = (props: ThresholdBarShapeProps): JSX.Element => {
    const {
        x,
        y,
        width,
        height,
        fill,
        thresholds,
        value,
        stackStartValue,
        stackEndValue,
        radius,
        isHorizontal,
        strokeWidth,
    } = props;

    const numericValue = Number(value);
    const isNegativeValue = numericValue < 0;

    // Recharts can provide negative width/height for bars below/left of baseline.
    // Normalize geometry so SVG shapes always receive non-negative dimensions.
    const normalizedX = width < 0 ? x + width : x;
    const normalizedY = height < 0 ? y + height : y;
    const normalizedWidth = Math.abs(width);
    const normalizedHeight = Math.abs(height);

    // Round the exposed terminal edge for both positive and negative bars.
    const terminalRadius = isHorizontal ? (radius?.[1] ?? 0) : (radius?.[0] ?? 0);

    // Apply gap for stacked bars by adjusting dimensions
    const gap = strokeWidth || 0;
    const adjustedHeight = isHorizontal ? normalizedHeight : Math.max(0, normalizedHeight - gap);
    const adjustedWidth = isHorizontal ? Math.max(0, normalizedWidth - gap) : normalizedWidth;
    const adjustedY = isHorizontal ? normalizedY : normalizedY + (isNegativeValue ? 0 : gap);

    const sortedThresholds = [...(thresholds ?? [])]
        .filter((item) => !Number.isNaN(Number(item.ifAbove)))
        .sort((a, b) => Number(a.ifAbove) - Number(b.ifAbove));

    // If no threshold defined, render normal bar with top-only rounded corners
    if (sortedThresholds.length === 0 || Number.isNaN(numericValue)) {
        if (terminalRadius === 0) {
            return (
                <rect
                    x={normalizedX}
                    y={adjustedY}
                    width={adjustedWidth}
                    height={adjustedHeight}
                    fill={fill}
                    style={{ cursor: 'pointer' }}
                />
            );
        }
        return (
            <path
                d={getRoundedRectPath(
                    normalizedX,
                    adjustedY,
                    adjustedWidth,
                    adjustedHeight,
                    terminalRadius,
                    isHorizontal,
                    isNegativeValue
                )}
                fill={fill}
                style={{ cursor: 'pointer' }}
            />
        );
    }

    const getColorAtValue = (numericPoint: number): string => {
        let currentColor = fill;
        sortedThresholds.forEach((item) => {
            if (numericPoint >= Number(item.ifAbove)) {
                currentColor = item.color ?? currentColor;
            }
        });
        return currentColor;
    };

    const segmentStartValue = stackStartValue ?? (numericValue >= 0 ? 0 : numericValue);
    const segmentEndValue = stackEndValue ?? (numericValue >= 0 ? numericValue : 0);
    const barStart = Math.min(segmentStartValue, segmentEndValue);
    const barEnd = Math.max(segmentStartValue, segmentEndValue);
    const totalSpan = barEnd - barStart;

    if (totalSpan <= 0) {
        return (
            <rect
                x={normalizedX}
                y={adjustedY}
                width={adjustedWidth}
                height={adjustedHeight}
                fill={fill}
                style={{ cursor: 'pointer' }}
            />
        );
    }

    const boundaries = [
        barStart,
        ...sortedThresholds
            .map((item) => Number(item.ifAbove))
            .filter((numericThreshold) => numericThreshold > barStart && numericThreshold < barEnd),
        barEnd,
    ];

    const mergedSegments = boundaries
        .slice(0, -1)
        .map((segmentStart, index) => {
            const segmentEnd = boundaries[index + 1];
            const sampleValue = (segmentStart + segmentEnd) / 2;
            return {
                start: segmentStart,
                end: segmentEnd,
                color: getColorAtValue(sampleValue),
            };
        })
        .filter((segment) => segment.end > segment.start)
        .reduce<Array<{ start: number; end: number; color: string }>>((acc, segment) => {
            const last = acc[acc.length - 1];
            if (last?.color === segment.color) {
                last.end = segment.end;
                return acc;
            }
            acc.push(segment);
            return acc;
        }, []);

    if (mergedSegments.length === 1 && mergedSegments[0].color === fill) {
        if (terminalRadius === 0) {
            return (
                <rect
                    x={normalizedX}
                    y={adjustedY}
                    width={adjustedWidth}
                    height={adjustedHeight}
                    fill={fill}
                    style={{ cursor: 'pointer' }}
                />
            );
        }
        return (
            <path
                d={getRoundedRectPath(
                    normalizedX,
                    adjustedY,
                    adjustedWidth,
                    adjustedHeight,
                    terminalRadius,
                    isHorizontal,
                    isNegativeValue
                )}
                fill={fill}
                style={{ cursor: 'pointer' }}
            />
        );
    }

    if (isHorizontal) {
        return (
            <g style={{ cursor: 'pointer' }}>
                {mergedSegments.map((segment, index) => {
                    const segmentX = normalizedX + ((segment.start - barStart) / totalSpan) * adjustedWidth;
                    const segmentWidth = ((segment.end - segment.start) / totalSpan) * adjustedWidth;
                    const isTerminalSegment = index === mergedSegments.length - 1;

                    if (isTerminalSegment && terminalRadius !== 0) {
                        return (
                            <path
                                key={`segment-${index}`}
                                d={getRoundedRectPath(
                                    segmentX,
                                    normalizedY,
                                    segmentWidth,
                                    adjustedHeight,
                                    terminalRadius,
                                    true,
                                    isNegativeValue
                                )}
                                fill={segment.color}
                            />
                        );
                    }

                    return (
                        <rect
                            key={`segment-${index}`}
                            x={segmentX}
                            y={normalizedY}
                            width={segmentWidth}
                            height={adjustedHeight}
                            fill={segment.color}
                        />
                    );
                })}
            </g>
        );
    }

    return (
        <g style={{ cursor: 'pointer' }}>
            {mergedSegments.map((segment, index) => {
                const segmentY = adjustedY + ((barEnd - segment.end) / totalSpan) * adjustedHeight;
                const segmentHeight = ((segment.end - segment.start) / totalSpan) * adjustedHeight;
                const isTerminalSegment = index === mergedSegments.length - 1;

                if (isTerminalSegment && terminalRadius !== 0) {
                    return (
                        <path
                            key={`segment-${index}`}
                            d={getRoundedRectPath(
                                normalizedX,
                                segmentY,
                                adjustedWidth,
                                segmentHeight,
                                terminalRadius,
                                false,
                                isNegativeValue
                            )}
                            fill={segment.color}
                        />
                    );
                }

                return (
                    <rect
                        key={`segment-${index}`}
                        x={normalizedX}
                        y={segmentY}
                        width={adjustedWidth}
                        height={segmentHeight}
                        fill={segment.color}
                    />
                );
            })}
        </g>
    );
};
