import React, { JSX } from 'react';
import { ChannelValue } from '@brightlayer-ui/react-components';
import {
    HorizontalXValueLabelProps,
    HorizontalYCategoryLabelProps,
    XChannelValueLabelProps,
    YChannelValueLabelProps,
} from './types';
import { Box, Typography } from '@mui/material';

export const XChannelValueLabel = ({
    x,
    y,
    payload,
    xAxisValueFormatter,
    channelFont,
    useSvgText,
}: XChannelValueLabelProps): JSX.Element => {
    const numX = typeof x === 'number' ? x : Number(x);
    const numY = typeof y === 'number' ? y : Number(y);
    const displayValue = xAxisValueFormatter ? xAxisValueFormatter(payload.value) : payload.value;

    if (useSvgText) {
        return (
            <text x={numX} y={numY + 12} textAnchor="middle" fontSize={channelFont} fill="currentColor">
                {displayValue}
            </text>
        );
    }

    return (
        <foreignObject x={numX - 50} y={numY} width="100px" height="417px">
            <Box sx={{ display: 'flex', justifyContent: 'center', width: '100%' }}>
                <ChannelValue
                    value={displayValue}
                    fontSize={channelFont}
                    unitSpace="show"
                    placeholder={undefined}
                    onPointerEnterCapture={undefined}
                    onPointerLeaveCapture={undefined}
                />
            </Box>
        </foreignObject>
    );
};

export const YChannelValueLabel = ({
    y,
    payload,
    yAxisUnit,
    yAxisUnitPrefix,
    yAxisValueFormatter,
    channelFont,
    useSvgText,
}: YChannelValueLabelProps): JSX.Element => {
    const numY = typeof y === 'number' ? y : Number(y);
    const labelHeight = 20;
    const ypos = numY - labelHeight / 2;
    const displayValue = yAxisValueFormatter ? yAxisValueFormatter(payload.value) : payload.value;
    const withPrefixedUnit = (value: string | number): string => {
        if (!yAxisUnit) return `${value}`;
        return yAxisUnitPrefix ? `${yAxisUnit} ${value}` : `${value} ${yAxisUnit}`;
    };

    if (useSvgText) {
        const formattedText =
            yAxisValueFormatter || yAxisUnitPrefix ? withPrefixedUnit(displayValue) : withPrefixedUnit(payload.value);
        return (
            <text x={55} y={numY + 4} textAnchor="end" fontSize={channelFont} fill="currentColor">
                {formattedText}
            </text>
        );
    }

    return (
        <foreignObject x="0" y={ypos} width="65px" height={`${labelHeight}px`}>
            <Box
                sx={{
                    display: 'flex',
                    justifyContent: 'flex-end',
                    alignItems: 'center',
                    width: '100%',
                    height: '100%',
                }}
            >
                {yAxisValueFormatter ? (
                    <Typography
                        sx={{
                            fontSize: channelFont,
                            whiteSpace: 'nowrap',
                        }}
                    >
                        {withPrefixedUnit(displayValue)}
                    </Typography>
                ) : (
                    <ChannelValue
                        value={payload.value}
                        units={yAxisUnit}
                        prefix={yAxisUnitPrefix}
                        fontSize={channelFont}
                        unitSpace="auto"
                        sx={{ '& .BluiChannelValue-units': { fontWeight: 300 } }}
                        placeholder={undefined}
                        onPointerEnterCapture={undefined}
                        onPointerLeaveCapture={undefined}
                    />
                )}
            </Box>
        </foreignObject>
    );
};

export const HorizontalXValueLabel = ({
    x,
    y,
    payload,
    yAxisUnit,
    yAxisUnitPrefix,
    yAxisValueFormatter,
    channelFont,
    useSvgText,
}: HorizontalXValueLabelProps): JSX.Element => {
    const numX = typeof x === 'number' ? x : Number(x);
    const numY = typeof y === 'number' ? y : Number(y);
    const displayValue = yAxisValueFormatter ? yAxisValueFormatter(payload.value) : payload.value;
    const withPrefixedUnit = (value: string | number): string => {
        if (!yAxisUnit) return `${value}`;
        return yAxisUnitPrefix ? `${yAxisUnit} ${value}` : `${value} ${yAxisUnit}`;
    };

    if (useSvgText) {
        const formattedText =
            yAxisValueFormatter || yAxisUnitPrefix ? withPrefixedUnit(displayValue) : withPrefixedUnit(payload.value);
        return (
            <text x={numX} y={numY + 15} textAnchor="middle" fontSize={channelFont} fill="currentColor">
                {formattedText}
            </text>
        );
    }

    return (
        <foreignObject x={numX - 40} y={numY} width="80px" height="30px">
            <Box
                sx={{
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'flex-start',
                    width: '100%',
                    height: '100%',
                }}
            >
                {yAxisValueFormatter ? (
                    <Typography
                        sx={{
                            fontSize: channelFont,
                            whiteSpace: 'nowrap',
                            textAlign: 'center',
                        }}
                    >
                        {withPrefixedUnit(displayValue)}
                    </Typography>
                ) : (
                    <ChannelValue
                        value={payload.value}
                        units={yAxisUnit}
                        prefix={yAxisUnitPrefix}
                        fontSize={channelFont}
                        unitSpace="auto"
                        sx={{ '& .BluiChannelValue-units': { fontWeight: 300 } }}
                        placeholder={undefined}
                        onPointerEnterCapture={undefined}
                        onPointerLeaveCapture={undefined}
                    />
                )}
            </Box>
        </foreignObject>
    );
};

export const HorizontalYCategoryLabel = ({
    x,
    y,
    payload,
    channelFont,
    useSvgText,
}: HorizontalYCategoryLabelProps): JSX.Element => {
    const numX = typeof x === 'number' ? x : Number(x);
    const numY = typeof y === 'number' ? y : Number(y);

    if (useSvgText) {
        return (
            <text x={numX - 16} y={numY + 4} textAnchor="end" fontSize={channelFont} fill="currentColor">
                {payload.value}
            </text>
        );
    }

    return (
        <foreignObject x={numX - 140} y={numY - 10} width="140px" height="30px">
            <Box
                sx={{
                    display: 'flex',
                    justifyContent: 'flex-end',
                    alignItems: 'center',
                    width: '100%',
                    height: '100%',
                    paddingRight: '16px',
                }}
            >
                <ChannelValue
                    value={payload.value}
                    fontSize={channelFont}
                    unitSpace="show"
                    placeholder={undefined}
                    onPointerEnterCapture={undefined}
                    onPointerLeaveCapture={undefined}
                />
            </Box>
        </foreignObject>
    );
};
