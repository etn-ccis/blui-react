import React, { JSX } from 'react';
import { Box } from '@mui/material';
import { LineChartClassKey } from './LineChartClasses';
import { LineChartXChannelValueLabelProps } from './types';
import { ChannelValue } from '@brightlayer-ui/react-components';

// Create custom x axis tick with units.  Uses the BLUI channel value style
export const XChannelValueLabel = ({
    x,
    y,
    payload,
    channelFont,
    index,
    visibleTicksCount,
    generatedClasses,
}: LineChartXChannelValueLabelProps & {
    generatedClasses: Record<LineChartClassKey, string>;
}): JSX.Element => {
    const boxWidth = 100;
    // Align the first and last labels flush with the x-axis line endpoints (per the Figma design):
    // the first tick's label is left-aligned to the start of the axis, and the last tick's label is
    // right-aligned to the end of the axis so neither overflows past the chart's boundaries.
    const isFirst = index === 0;
    const isLast = typeof visibleTicksCount === 'number' && index === visibleTicksCount - 1;
    const boxX = isLast ? x - boxWidth : isFirst ? x : x - 12;

    return (
        <foreignObject x={boxX} y={y} width={`${boxWidth}px`} height="30px">
            <Box
                sx={{ display: 'flex', justifyContent: isLast ? 'flex-end' : 'flex-start', width: '100%' }}
                className={generatedClasses.xAxisLabel}
            >
                <ChannelValue
                    value={payload.value}
                    fontSize={channelFont}
                    unitSpace="show"
                    sx={{ justifyContent: isLast ? 'flex-end' : 'flex-start', flexWrap: 'wrap' }}
                />
            </Box>
        </foreignObject>
    );
};
