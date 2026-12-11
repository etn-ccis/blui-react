import React, { JSX } from 'react';
import { Box } from '@mui/material';
import { LineChartClassKey } from './LineChartClasses';
import { LineChartYChannelValueLabelProps } from './types';
import { ChannelValue } from '@brightlayer-ui/react-components';

// Create custom y axis tick with units.  Uses the BLUI channel value style
export const YChannelValueLabel = ({
    y,
    payload,
    yAxisUnit,
    yAxisUnitPrefix,
    channelFont,
    generatedClasses,
}: LineChartYChannelValueLabelProps & {
    generatedClasses: Record<LineChartClassKey, string>;
}): JSX.Element => {
    const labelHeight = 20;
    const ypos = y - labelHeight / 2;

    return (
        <foreignObject x="0" y={ypos} width={'60px'} height={`${labelHeight}px`}>
            <Box
                sx={{
                    display: 'flex',
                    justifyContent: 'flex-end',
                    alignItems: 'center',
                    width: '100%',
                    height: '100%',
                }}
                className={generatedClasses.yAxisLabel}
            >
                <ChannelValue
                    value={payload.value}
                    units={yAxisUnit}
                    prefix={yAxisUnitPrefix}
                    fontSize={channelFont}
                    unitSpace="auto"
                />
            </Box>
        </foreignObject>
    );
};
