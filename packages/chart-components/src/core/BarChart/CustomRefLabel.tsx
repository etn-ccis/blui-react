import React, { JSX, useEffect, useRef, useState } from 'react';
import { useTheme } from '@mui/material';
import { CustomRefLabelProps } from './types';

export const CustomRefLabel = ({
    refLineStyle,
    pos,
    viewBox,
    yRefLabelText,
    xRefLabelText,
    isOutside,
    labelStyle,
    backgroundStyle,
}: CustomRefLabelProps): JSX.Element => {
    const base = useTheme();
    // `theme.vars.palette` exposes colors as `var(--mui-palette-*)` references that
    // resolve to the active color scheme in CSS/SVG; `theme.palette` is always the
    // default (light) scheme on a CSS-variables theme. Falls back to `theme.palette`
    // for consumers not using a CSS-variables theme.
    const theme = { ...base, palette: base.vars?.palette ?? base.palette };

    const textRef = useRef<SVGTextElement | null>(null);
    const [textBox, setTextBox] = useState<{ x: number; y: number; width: number; height: number } | null>(null);

    // Default viewBox values if not provided
    const vb = viewBox ?? { x: 0, y: 0, width: 0, height: 0 };

    const isHorizontalXRefLabel = pos === 'y' && !yRefLabelText && !!xRefLabelText;
    const rightOffset = (isOutside ? 60 : 30) + (isHorizontalXRefLabel ? 100 : 0);

    // Calculate yLabelX position based on viewBox width and isOutside flag
    const yLabelX = vb.width + rightOffset;

    const positionRef = (): number => vb.width + rightOffset;

    // Calculate dynamic chip width based on text length
    const labelText = pos === 'y' ? (yRefLabelText ?? xRefLabelText) : xRefLabelText;
    const textLength = labelText?.length || 0;
    // Max characters before truncation (approximately 100 chars fits in ~612px)
    const maxChars = 100;
    // Truncate text with ellipsis if too long
    const displayText = labelText && textLength > maxChars ? `${labelText.slice(0, maxChars - 1)}…` : labelText;

    // Measure text bounding box for chip variant (matching LineChart behavior)
    useEffect(() => {
        const node = textRef.current as unknown as {
            getBBox?: () => { x: number; y: number; width: number; height: number };
        } | null;
        if (node?.getBBox) {
            const box = node.getBBox();
            setTextBox({ x: box.x, y: box.y, width: box.width, height: box.height });
        }
    }, [labelText, vb.x, vb.y, vb.width, vb.height, refLineStyle]);

    // Tag/chip style label: Open Sans Bold 10px, uppercase, 1px letter-spacing (Figma "Label tag").
    // The label sits on an inverted pill (background = text.primary), so its text uses the surface
    // color (background.paper) to stay legible and theme-aware in both light and dark modes.
    const chipTextStyle: React.CSSProperties = {
        fontFamily: 'Open Sans',
        fontStyle: 'normal',
        fontWeight: 700,
        fontSize: '10px',
        lineHeight: '16px',
        letterSpacing: '1px',
        fill: theme.palette.background.paper,
    };

    // Chip padding values (matching LineChart)
    const chipPadX = 6;
    const chipPadY = 3;

    return !refLineStyle || refLineStyle === 'text' ? (
        <g>
            {backgroundStyle && (
                <rect
                    x={pos === 'y' ? positionRef() - (backgroundStyle.width ?? 60) : vb.x - 30}
                    y={pos === 'y' ? vb.y - 8 : vb.y + 20}
                    width={backgroundStyle.width ?? 60}
                    height={backgroundStyle.height ?? 20}
                    fill={backgroundStyle.fill ?? '#ffffff'}
                    fillOpacity={backgroundStyle.fillOpacity ?? 1}
                    stroke={backgroundStyle.stroke}
                    strokeWidth={backgroundStyle.strokeWidth}
                    strokeOpacity={backgroundStyle.strokeOpacity}
                    rx={backgroundStyle.rx}
                    ry={backgroundStyle.ry}
                />
            )}
            <text
                x={pos === 'y' ? yLabelX : vb.x}
                y={pos === 'y' ? vb.y : vb.y + 20}
                dy={pos === 'y' ? 3 : 0}
                dx={pos === 'y' ? 0 : 0}
                textAnchor={pos === 'y' ? 'end' : 'middle'}
                fill={theme.palette.text.primary}
                stroke={theme.palette.background.paper}
                strokeWidth={3}
                strokeLinejoin="round"
                strokeLinecap="round"
                paintOrder="stroke fill"
                style={{
                    fontFamily: theme.typography.fontFamily as string,
                    fontSize: '14px',
                    fontStyle: 'normal',
                    fontWeight: 700,
                    lineHeight: '16px',
                    letterSpacing: '0.2px',
                    ...labelStyle,
                }}
            >
                {displayText}
            </text>
        </g>
    ) : (
        // Chip/tag style: a dark rounded tag with a white uppercase label (matching LineChart).
        ((): JSX.Element => {
            const chipText = (displayText ?? '').toUpperCase();
            const chipTextX = pos === 'y' ? yLabelX - 6 : vb.x;
            const chipTextY = pos === 'y' ? vb.y : vb.y + 12;
            const chipAnchor = pos === 'y' ? 'end' : 'middle';
            const rectX = textBox ? textBox.x - chipPadX : 0;
            const rectY = textBox ? textBox.y - chipPadY : 0;
            const rectW = textBox ? textBox.width + chipPadX * 2 : 0;
            const rectH = textBox ? textBox.height + chipPadY * 2 : 0;

            return (
                <g>
                    {textBox && (
                        <rect
                            x={
                                backgroundStyle?.width
                                    ? pos === 'y'
                                        ? chipTextX - backgroundStyle.width
                                        : vb.x - backgroundStyle.width / 2
                                    : rectX
                            }
                            y={
                                backgroundStyle?.height
                                    ? pos === 'y'
                                        ? vb.y - backgroundStyle.height / 2
                                        : vb.y + 12 - backgroundStyle.height / 2
                                    : rectY
                            }
                            width={backgroundStyle?.width ?? rectW}
                            height={backgroundStyle?.height ?? rectH}
                            rx={backgroundStyle?.rx ?? 2}
                            fill={backgroundStyle?.fill ?? theme.palette.text.primary}
                            fillOpacity={backgroundStyle?.fillOpacity ?? 1}
                            stroke={backgroundStyle?.stroke}
                            strokeWidth={backgroundStyle?.strokeWidth}
                            strokeOpacity={backgroundStyle?.strokeOpacity}
                        />
                    )}
                    <text
                        ref={textRef}
                        x={chipTextX}
                        y={chipTextY}
                        dy={pos === 'y' ? 4 : 0}
                        textAnchor={chipAnchor}
                        style={{
                            ...chipTextStyle,
                            ...labelStyle,
                        }}
                    >
                        {chipText}
                    </text>
                </g>
            );
        })()
    );
};
