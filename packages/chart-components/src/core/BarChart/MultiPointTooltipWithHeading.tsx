import React, { JSX } from 'react';
import { ChannelValue } from '@brightlayer-ui/react-components';
import { Box, Typography, useTheme } from '@mui/material';
import { useColorScheme } from '@mui/material/styles';
import { MultiPointTooltipWithHeadingProps } from './types';

export const MultiPointTooltipWithHeading = ({
    active,
    payload,
    xAxisKey,
    yAxisUnit,
    yAxisUnitPrefix,
    tooltipFormatter,
}: MultiPointTooltipWithHeadingProps): JSX.Element | null => {
    const base = useTheme();
    const theme = { ...base, palette: base.vars?.palette ?? base.palette };
    const { mode, systemMode } = useColorScheme();
    const isDarkMode = ((mode === 'system' ? systemMode : mode) ?? base.palette.mode) === 'dark';

    if (active && payload?.length > 0) {
        return (
            <Box
                sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    padding: '16px',
                    gap: '8px',
                    background: theme.palette.background.paper,
                    border: `1px solid rgba(77, 92, 106, 0.12)`,
                    boxShadow: isDarkMode
                        ? '0 0 2px 0 rgba(0, 0, 0, 0.48), 0 8px 16px 0 rgba(0, 0, 0, 0.48), 0 10px 32px 0 rgba(0, 0, 0, 0.48)'
                        : '0 0 2px 0 rgba(0, 0, 0, 0.12), 0 8px 16px 0 rgba(0, 0, 0, 0.12), 0 10px 32px 0 rgba(0, 0, 0, 0.12)',
                    borderRadius: '4px',
                    fontFamily: theme.typography.fontFamily,
                    fontStyle: 'normal',
                    fontWeight: 400,
                    fontSize: '16px',
                    lineHeight: '20px',
                    color: theme.palette.text.primary,
                }}
            >
                <Box sx={{ fontWeight: 600, fontSize: '16px' }}>{payload[0].payload[xAxisKey]}</Box>
                {payload.map((line, index) => {
                    const value = line.value;
                    const formattedValue = tooltipFormatter
                        ? tooltipFormatter(value, line.dataKey, payload[0].payload)
                        : null;
                    return (
                        <Box key={line.dataKey} sx={{ display: 'flex', flexDirection: 'row', padding: '5px 0px' }}>
                            <Box
                                sx={{
                                    display: 'flex',
                                    width: '14px',
                                    height: '14px',
                                    backgroundColor: line.color || theme.palette.text.primary,
                                    borderRadius: '50%',
                                }}
                            />
                            {formattedValue === null && (
                                <Box sx={{ left: '10px', bottom: '3px', position: 'relative' }}>
                                    {payload[index]?.name}
                                </Box>
                            )}
                            <Box
                                sx={{
                                    paddingLeft: formattedValue !== null ? '10px' : '50px',
                                    bottom: '3px',
                                    position: 'relative',
                                    ...(formattedValue === null && {
                                        float: 'right',
                                        marginLeft: 'auto',
                                        marginRight: 0,
                                    }),
                                }}
                            >
                                {formattedValue !== null ? (
                                    <Typography
                                        sx={{
                                            color: theme.palette.text.primary,
                                            fontSize: '16px',
                                        }}
                                    >
                                        {formattedValue}
                                    </Typography>
                                ) : (
                                    <ChannelValue
                                        key={line.dataKey}
                                        value={value}
                                        prefix={yAxisUnitPrefix}
                                        units={yAxisUnit}
                                        unitSpace="show"
                                        color={theme.palette.text.primary}
                                        placeholder={undefined}
                                        onPointerEnterCapture={undefined}
                                        onPointerLeaveCapture={undefined}
                                    />
                                )}
                            </Box>
                            <br />
                        </Box>
                    );
                })}
            </Box>
        );
    }
    return null;
};
