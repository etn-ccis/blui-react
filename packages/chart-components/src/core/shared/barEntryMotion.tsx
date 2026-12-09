import React, { JSX } from 'react';
import { GlobalStyles } from '@mui/material';
import { chartMotion } from '../../tokens';

export type BarEntryMotionProps = {
    x: number;
    y: number;
    width: number;
    height: number;
    value: number;
    isHorizontal?: boolean;
    animationDelay?: number;
    animationDuration?: number;
    animationEasing?: string;
    animate?: boolean;
    onAnimationComplete?: () => void;
    opacity?: number;
};

/**
 * Builds the `@keyframes` names and the `<GlobalStyles>` element for a bar-grow entry
 * animation. `keyframePrefix` namespaces the keyframe names per chart (e.g. 'blui-bar-grow')
 * so multiple bar charts rendered on the same page don't share/override each other's animation.
 */
export const createBarGrowKeyframes = (
    keyframePrefix: string
): { verticalKeyframe: string; horizontalKeyframe: string; keyframesElement: JSX.Element } => {
    const verticalKeyframe = `${keyframePrefix}-vertical`;
    const horizontalKeyframe = `${keyframePrefix}-horizontal`;

    const keyframesElement = (
        <GlobalStyles
            styles={{
                [`@keyframes ${verticalKeyframe}`]: {
                    from: { transform: 'scaleY(0)' },
                    to: { transform: 'scaleY(1)' },
                },
                [`@keyframes ${horizontalKeyframe}`]: {
                    from: { transform: 'scaleX(0)' },
                    to: { transform: 'scaleX(1)' },
                },
            }}
        />
    );
    return { verticalKeyframe, horizontalKeyframe, keyframesElement };
};

/**
 * Wraps bar content in a scale-in entry animation, anchored to the bar's baseline edge
 * so growth reads as "rising from zero" regardless of sign or orientation.
 */
export const BarEntryMotion = ({
    x,
    y,
    width,
    height,
    value,
    isHorizontal,
    animationDelay = 0,
    animationDuration = chartMotion.duration.barEntry,
    animationEasing = chartMotion.easing.dataEntry,
    animate = true,
    onAnimationComplete,
    opacity = 1,
    verticalKeyframe,
    horizontalKeyframe,
    children,
}: BarEntryMotionProps & {
    verticalKeyframe: string;
    horizontalKeyframe: string;
    children: React.ReactNode;
}): JSX.Element => {
    if (!animate) {
        return <g opacity={opacity}>{children}</g>;
    }

    const normalizedX = width < 0 ? x + width : x;
    const normalizedY = height < 0 ? y + height : y;
    const isNegativeValue = Number(value) < 0;
    const originX = isHorizontal && isNegativeValue ? normalizedX + Math.abs(width) : normalizedX;
    const originY = !isHorizontal && !isNegativeValue ? normalizedY + Math.abs(height) : normalizedY;

    return (
        <g
            opacity={opacity}
            onAnimationEnd={onAnimationComplete}
            style={{
                transformOrigin: `${originX}px ${originY}px`,
                animation: `${isHorizontal ? horizontalKeyframe : verticalKeyframe} ${animationDuration}ms ${animationEasing} ${animationDelay}ms both`,
            }}
        >
            {children}
        </g>
    );
};
