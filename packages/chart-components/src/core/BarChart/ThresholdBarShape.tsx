import React, { JSX } from 'react';
import { ThresholdBarShapeProps } from './types';
import { createBarGrowKeyframes, BarEntryMotion } from '../shared';
import { ThresholdBarSegments } from './ThresholdBarSegments';

const {
    verticalKeyframe: BAR_GROW_VERTICAL,
    horizontalKeyframe: BAR_GROW_HORIZONTAL,
    keyframesElement,
} = createBarGrowKeyframes('blui-bar-grow');

export { BAR_GROW_VERTICAL, BAR_GROW_HORIZONTAL };
export const barEntryKeyframes = keyframesElement;

/**
 * Wraps a bar shape in its own entry animation so each bar grows from the axis
 * baseline after the configured stagger delay.
 */
export const ThresholdBarShape = (props: ThresholdBarShapeProps): JSX.Element => (
    <BarEntryMotion {...props} verticalKeyframe={BAR_GROW_VERTICAL} horizontalKeyframe={BAR_GROW_HORIZONTAL}>
        <ThresholdBarSegments {...props} />
    </BarEntryMotion>
);
