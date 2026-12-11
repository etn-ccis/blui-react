import React, { useEffect, useRef, useState } from 'react';
import { useTheme } from '@mui/material/styles';
import { LineChartClassKey } from './LineChartClasses';
import { LineChartCustomRefLabelProps } from './types';

export const CustomReferenceLineLabel = ({
    refLineStyle,
    pos,
    viewBox,
    yRefLabelText,
    xRefLabelText,
    isOutside,
    surfaceColor,
    generatedClasses,
}: LineChartCustomRefLabelProps & {
    generatedClasses: Record<LineChartClassKey, string>;
}): React.ReactElement | null => {
    const base = useTheme();
    // `theme.vars.palette` exposes colors as `var(--mui-palette-*)` references that
    // resolve to the active color scheme in CSS/SVG; `theme.palette` is always the
    // default (light) scheme on a CSS-variables theme.
    const theme = { ...base, palette: base.vars?.palette ?? base.palette };
    const textRef = useRef<SVGTextElement | null>(null);
    const [textBox, setTextBox] = useState<{ x: number; y: number; width: number; height: number } | null>(null);

    const isHorizontal = pos === 'y';
    const labelText = isHorizontal ? yRefLabelText : xRefLabelText;
    const lineColor = theme.palette.text.primary;

    useEffect(() => {
        const node = textRef.current as unknown as {
            getBBox?: () => { x: number; y: number; width: number; height: number };
        } | null;
        if (node?.getBBox) {
            const box = node.getBBox();
            setTextBox({ x: box.x, y: box.y, width: box.width, height: box.height });
        }
    }, [labelText, viewBox?.x, viewBox?.y, viewBox?.width, viewBox?.height, refLineStyle]);

    if (!viewBox) {
        return null;
    }

    const lineStart = viewBox.x;
    const lineEndX = viewBox.x + viewBox.width;
    const lineTopY = viewBox.y;
    const lineBottomY = viewBox.y + viewBox.height;
    // Color used to mask (paint over) the reference line and the data line directly behind the label
    // so the label always has clear breathing space. It matches the chart's actual surface color
    // (detected from the container, falling back to the theme surface), so the label reads as a real
    // gap in the lines on any background — matching the Figma design.
    const maskColor = surfaceColor ?? theme.palette.background.paper;

    // Text style label: Open Sans SemiBold 14px (Figma "Subtitle 2"), uses the theme text color.
    const textStyle: React.CSSProperties = {
        fontFamily: 'Open Sans',
        fontStyle: 'normal',
        fontWeight: 600,
        fontSize: '14px',
        lineHeight: 'normal',
        fill: lineColor,
    };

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

    if (refLineStyle === 'text') {
        // Reference line label sits on the line. The line is drawn fully across and then a mask
        // rectangle (chart surface color) is painted over the label's bounding box so both the
        // reference line and the underlying data line are hidden behind the label, leaving a clean
        // gap around the text. This matches the Figma design where nothing crosses the label.
        const textX = isHorizontal ? (isOutside ? lineEndX + 60 : lineEndX - 24) : viewBox.x;
        const textAnchor = isHorizontal ? (isOutside ? 'start' : 'end') : 'middle';
        const verticalTextY = lineTopY + 40;
        const maskPadX = 4;
        const maskPadY = 2;
        const maskX = textBox ? textBox.x - maskPadX : 0;
        const maskY = textBox ? textBox.y - maskPadY : 0;
        const maskW = textBox ? textBox.width + maskPadX * 2 : 0;
        const maskH = textBox ? textBox.height + maskPadY * 2 : 0;

        return (
            <g>
                {isHorizontal ? (
                    <line x1={lineStart} y1={lineTopY} x2={lineEndX} y2={lineTopY} stroke={lineColor} />
                ) : (
                    <line x1={lineStart} y1={lineTopY} x2={lineStart} y2={lineBottomY} stroke={lineColor} />
                )}
                {textBox && <rect x={maskX} y={maskY} width={maskW} height={maskH} rx={8} fill={maskColor} />}
                <text
                    ref={textRef}
                    x={textX}
                    y={isHorizontal ? lineTopY : verticalTextY}
                    dy={isHorizontal ? 4 : 0}
                    textAnchor={textAnchor}
                    style={textStyle}
                    className={generatedClasses.referenceLabel}
                >
                    {labelText}
                </text>
            </g>
        );
    }

    // Chip/tag style: a dark rounded tag with a white uppercase label. The line keeps a real
    // transparent gap behind the tag (matching Figma) instead of drawing through it.
    const chipText = (labelText ?? '').toUpperCase();
    const chipPadX = 6;
    const chipPadY = 3;
    const chipTextX = isHorizontal ? lineEndX - 6 : lineStart;
    const chipTextY = isHorizontal ? lineTopY : lineTopY + 12;
    const chipAnchor = isHorizontal ? 'end' : 'middle';
    const rectX = textBox ? textBox.x - chipPadX : 0;
    const rectY = textBox ? textBox.y - chipPadY : 0;
    const rectW = textBox ? textBox.width + chipPadX * 2 : 0;
    const rectH = textBox ? textBox.height + chipPadY * 2 : 0;

    return (
        <g>
            {isHorizontal ? (
                textBox ? (
                    <>
                        <line x1={lineStart} y1={lineTopY} x2={rectX} y2={lineTopY} stroke={lineColor} />
                        <line x1={rectX + rectW} y1={lineTopY} x2={lineEndX} y2={lineTopY} stroke={lineColor} />
                    </>
                ) : (
                    <line x1={lineStart} y1={lineTopY} x2={lineEndX} y2={lineTopY} stroke={lineColor} />
                )
            ) : textBox ? (
                <>
                    <line x1={lineStart} y1={lineTopY} x2={lineStart} y2={rectY} stroke={lineColor} />
                    <line x1={lineStart} y1={rectY + rectH} x2={lineStart} y2={lineBottomY} stroke={lineColor} />
                </>
            ) : (
                <line x1={lineStart} y1={lineTopY} x2={lineStart} y2={lineBottomY} stroke={lineColor} />
            )}
            {textBox && (
                <rect x={rectX} y={rectY} width={rectW} height={rectH} rx={2} fill={theme.palette.text.primary} />
            )}
            <text
                ref={textRef}
                x={chipTextX}
                y={chipTextY}
                dy={isHorizontal ? 4 : 0}
                textAnchor={chipAnchor}
                style={chipTextStyle}
                className={generatedClasses.referenceLabel}
            >
                {chipText}
            </text>
        </g>
    );
};
