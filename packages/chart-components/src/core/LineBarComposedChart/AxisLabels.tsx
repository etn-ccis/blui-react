import React, { JSX } from 'react';
import { ChannelValue } from '@brightlayer-ui/react-components';
import { Box, Typography } from '@mui/material';

type XChannelValueLabelProps = {
    x: number;
    y: number;
    payload: { value: string | number };
    channelFont: number;
};

export const XChannelValueLabel = ({ x, y, payload, channelFont }: XChannelValueLabelProps): JSX.Element => (
    <foreignObject x={x - 12} y={y} width="100px" height="417px">
        <ChannelValue
            value={payload.value}
            fontSize={channelFont}
            unitSpace="show"
            placeholder={undefined}
            onPointerEnterCapture={undefined}
            onPointerLeaveCapture={undefined}
        />
    </foreignObject>
);

type YChannelValueLabelProps = {
    y: number;
    payload: { value: string | number };
    yAxisUnit?: string;
    yAxisUnitPrefix?: boolean;
    channelFont: number;
};

export const YChannelValueLabel = ({
    y,
    payload,
    yAxisUnit,
    yAxisUnitPrefix,
    channelFont,
}: YChannelValueLabelProps): JSX.Element => {
    const numY = typeof y === 'number' ? y : Number(y);
    const labelHeight = 20;
    const ypos = numY - labelHeight / 2;

    return (
        <foreignObject x="0" y={ypos} width="80px" height={`${labelHeight}px`}>
            <Box
                sx={{
                    display: 'flex',
                    justifyContent: 'flex-end',
                    alignItems: 'center',
                    width: '100%',
                    height: '100%',
                }}
            >
                <ChannelValue
                    value={payload.value}
                    units={yAxisUnit}
                    prefix={yAxisUnitPrefix}
                    fontSize={channelFont}
                    unitSpace="auto"
                    placeholder={undefined}
                    onPointerEnterCapture={undefined}
                    onPointerLeaveCapture={undefined}
                />
            </Box>
        </foreignObject>
    );
};

type YChannelValueLabelRightProps = {
    x: number;
    y: number;
    payload: { value: string | number };
    yAxisUnit?: string;
    yAxisUnitPrefix?: boolean;
    unitPrefix?: string;
    unitSuffix?: string;
    channelFont: number;
};

export const YChannelValueLabelRight = ({
    x,
    y,
    payload,
    yAxisUnit,
    yAxisUnitPrefix,
    unitPrefix,
    unitSuffix,
    channelFont,
}: YChannelValueLabelRightProps): JSX.Element => {
    const numX = typeof x === 'number' ? x : Number(x);
    const numY = typeof y === 'number' ? y : Number(y);
    const labelHeight = 20;
    const ypos = numY - labelHeight / 2;
    const prefix = unitPrefix || '';
    const suffix = unitSuffix || '';
    const unitText = yAxisUnit || '';
    const valueText = `${prefix}${payload.value}${suffix}`;
    const formattedLabel = yAxisUnitPrefix
        ? `${unitText ? `${unitText} ` : ''}${valueText}`
        : `${valueText}${unitText ? ` ${unitText}` : ''}`;

    return (
        <foreignObject x={numX + 5} y={ypos} width="60px" height={`${labelHeight}px`}>
            <Box
                sx={{
                    display: 'flex',
                    justifyContent: 'flex-start',
                    alignItems: 'center',
                    width: '100%',
                    height: '100%',
                }}
            >
                {unitPrefix || unitSuffix ? (
                    <Typography
                        sx={{
                            fontSize: channelFont,
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                        }}
                    >
                        {formattedLabel}
                    </Typography>
                ) : (
                    <ChannelValue
                        value={payload.value}
                        units={yAxisUnit}
                        prefix={yAxisUnitPrefix}
                        fontSize={channelFont}
                        unitSpace="auto"
                        placeholder={undefined}
                        onPointerEnterCapture={undefined}
                        onPointerLeaveCapture={undefined}
                    />
                )}
            </Box>
        </foreignObject>
    );
};

type HorizontalXValueLabelProps = {
    x: number;
    y: number;
    payload: { value: string | number };
    yAxisUnit?: string;
    yAxisUnitPrefix?: boolean;
    channelFont: number;
};

export const HorizontalXValueLabel = ({
    x,
    y,
    payload,
    yAxisUnit,
    yAxisUnitPrefix,
    channelFont,
}: HorizontalXValueLabelProps): JSX.Element => {
    const numX = typeof x === 'number' ? x : Number(x);
    const numY = typeof y === 'number' ? y : Number(y);

    return (
        <foreignObject x={numX - 30} y={numY} width="80px" height="30px">
            <ChannelValue
                value={payload.value}
                units={yAxisUnit}
                prefix={yAxisUnitPrefix}
                fontSize={channelFont}
                unitSpace="auto"
                placeholder={undefined}
                onPointerEnterCapture={undefined}
                onPointerLeaveCapture={undefined}
            />
        </foreignObject>
    );
};

type HorizontalYCategoryLabelProps = {
    x: number;
    y: number;
    payload: { value: string | number };
    channelFont: number;
};

export const HorizontalYCategoryLabel = ({
    x,
    y,
    payload,
    channelFont,
}: HorizontalYCategoryLabelProps): JSX.Element => (
    <foreignObject x={x - 140} y={y - 10} width="140px" height="30px">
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
