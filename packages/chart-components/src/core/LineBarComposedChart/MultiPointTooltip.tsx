import React, { JSX } from 'react';
import { Box, useColorScheme, useTheme } from '@mui/material';
import type { TooltipPayloadEntry } from 'recharts';
import { LineBarComposedChartBar, LineBarComposedChartLine } from './types';
import { ChannelValue } from '@brightlayer-ui/react-components';
import { ThresholdIcon } from '../../components';

type MultiPointTooltipPayload = Omit<TooltipPayloadEntry, 'dataKey' | 'payload'> & {
    dataKey: string;
    payload?: Record<string, number | string | undefined>;
};

type MultiPointTooltipProps = {
    active?: boolean;
    payload?: MultiPointTooltipPayload[];
    xAxisKey: string;
    yAxisUnit: string;
    yAxisUnitPrefix?: boolean;
    showRightYAxis?: boolean;
    lines?: LineBarComposedChartLine[];
    bars?: LineBarComposedChartBar[];
};

export const MultiPointTooltip = ({
    active,
    payload,
    xAxisKey,
    yAxisUnit,
    yAxisUnitPrefix,
    lines = [],
    bars = [],
}: MultiPointTooltipProps): JSX.Element | null => {
    const base = useTheme();
    const theme = { ...base, palette: base.vars?.palette ?? base.palette };
    const { mode, systemMode } = useColorScheme();
    const isDarkMode = ((mode === 'system' ? systemMode : mode) ?? base.palette.mode) === 'dark';

    if (active && payload && payload.length > 0) {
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
                    fontFamily: 'Open Sans',
                    fontStyle: 'normal',
                    fontWeight: 400,
                    fontSize: '16px',
                    lineHeight: '20px',
                    color: theme.palette.text.primary,
                }}
            >
                <Box sx={{ fontWeight: 600, fontSize: '16px' }}>{payload[0]?.payload?.[xAxisKey]}</Box>
                {payload.map((line) => {
                    // Find which series (bar or line) this payload belongs to
                    const barMatch = bars.find((b) => b.dataKey === line.dataKey);
                    const lineMatch = lines.find((l) => l.dataKey === line.dataKey);

                    // Determine unit and prefix/suffix: use per-line/bar values if available, otherwise use axis values
                    let unitForItem = yAxisUnit;
                    let unitPrefixForItem = '';
                    let suffixForItem = '';
                    const isRightAxis =
                        barMatch?.yAxisId?.toString().startsWith('right') ||
                        lineMatch?.yAxisId?.toString().startsWith('right');

                    if (isRightAxis) {
                        unitForItem = lineMatch?.unit || barMatch?.unit || yAxisUnit;
                        unitPrefixForItem = lineMatch?.unitPrefix || barMatch?.unitPrefix || '';
                        suffixForItem = lineMatch?.unitSuffix || barMatch?.unitSuffix || '';
                    } else if (lineMatch?.unit) {
                        unitForItem = lineMatch.unit;
                        unitPrefixForItem = lineMatch.unitPrefix || '';
                        suffixForItem = lineMatch.unitSuffix || '';
                    } else if (barMatch?.unit) {
                        unitForItem = barMatch.unit;
                        unitPrefixForItem = barMatch.unitPrefix || '';
                        suffixForItem = barMatch.unitSuffix || '';
                    }

                    const formattedUnit = `${unitPrefixForItem}${unitForItem || ''}${suffixForItem}`;
                    const usePrefixForItem = !unitPrefixForItem && Boolean(yAxisUnitPrefix);

                    return (
                        <Box key={line.dataKey} sx={{ display: 'flex', flexDirection: 'row', padding: '5px 0px' }}>
                            {lineMatch ? (
                                <ThresholdIcon color={line.color || theme.palette.text.primary} />
                            ) : (
                                <Box
                                    sx={{
                                        display: 'flex',
                                        width: '14px',
                                        height: '14px',
                                        backgroundColor: line.color || theme.palette.text.primary,
                                        borderRadius: '50%',
                                    }}
                                />
                            )}
                            <Box
                                sx={{
                                    left: '10px',
                                    bottom: '3px',
                                    position: 'relative',
                                }}
                            >
                                {line.name}
                            </Box>
                            <Box
                                sx={{
                                    paddingLeft: '50px',
                                    bottom: '3px',
                                    position: 'relative',
                                    float: 'right',
                                    marginLeft: 'auto',
                                    marginRight: 0,
                                }}
                            >
                                <ChannelValue
                                    value={payload[0]?.payload?.[line.dataKey] ?? ''}
                                    prefix={usePrefixForItem}
                                    units={formattedUnit || undefined}
                                    unitSpace="show"
                                    color={theme.palette.text.primary}
                                    placeholder={undefined}
                                    onPointerEnterCapture={undefined}
                                    onPointerLeaveCapture={undefined}
                                />
                            </Box>
                        </Box>
                    );
                })}
            </Box>
        );
    }
    return null;
};
