import React, { JSX } from 'react';
import { Box, Typography, useTheme } from '@mui/material';
import { useColorScheme } from '@mui/material/styles';
import { ChannelValue } from '@brightlayer-ui/react-components';
import type { TooltipPayloadEntry } from 'recharts';
import { LineChartClassKey } from '../../core';
import { dataVisDarkColors, dataVisLightColors } from '../../tokens';

type SinglePointTooltipPayload = Omit<TooltipPayloadEntry, 'dataKey' | 'payload' | 'value'> & {
    dataKey?: string;
    payload: Record<string, string | number | undefined>;
    value: string | number;
};

type SinglePointTooltipWithHeadingProps = {
    active?: boolean;
    payload?: SinglePointTooltipPayload[];
    xAxisKey: string;
    yAxisUnit: string;
    yAxisUnitPrefix?: boolean;
    lines: Array<{ dataKey?: string; name?: string; stroke?: string }>;
    generatedClasses: Record<LineChartClassKey, string>;
};

// Tooltip with a colored dot for the color of the line or bar, the name and the value.
export const SinglePointTooltipWithHeading = ({
    active,
    payload,
    xAxisKey,
    yAxisUnit,
    yAxisUnitPrefix,
    lines,
    generatedClasses,
}: SinglePointTooltipWithHeadingProps): JSX.Element | null => {
    const base = useTheme();
    const theme = { ...base, palette: base.vars?.palette ?? base.palette };
    const { mode, systemMode } = useColorScheme();
    const isDarkMode = ((mode === 'system' ? systemMode : mode) ?? base.palette.mode) === 'dark';
    const colorPalette = isDarkMode ? dataVisDarkColors : dataVisLightColors;

    if (active && (payload?.length ?? 0) > 0 && lines?.length > 0) {
        // Match the hovered series by its `name` first, falling back to `dataKey`. Predictive charts
        // render every <Line> with the same dataKey (yAxisKey), so only the Line `name` (dataLabel)
        // distinguishes the series; matching on dataKey alone would never resolve the hovered line.
        const matchesLine = (p: any, line: { dataKey?: string; name?: string }): boolean =>
            (line.name !== null && p.name === line.name) || (line.dataKey !== null && p.dataKey === line.dataKey);
        const hoveredLine = lines.find((line) => (payload ?? []).some((p) => matchesLine(p, line)));
        if (!hoveredLine) return null;
        const hoveredPayload = (payload ?? []).find((p) => matchesLine(p, hoveredLine));
        if (!hoveredPayload) return null;
        // Use the line's solid stroke for the dot color and fall back to the payload stroke otherwise.
        const hoveredLineIndex = lines.findIndex((line) => line === hoveredLine);
        const dotColor =
            hoveredLine.stroke ??
            (hoveredLineIndex >= 0 ? colorPalette[hoveredLineIndex % colorPalette.length] : undefined) ??
            hoveredPayload.stroke;
        return (
            <Box
                sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    padding: '16px',
                    gap: '12px',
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
                    minWidth: '180px',
                    width: 'fit-content',
                }}
                className={generatedClasses.tooltip}
            >
                <Typography
                    sx={{
                        fontFamily: 'Open Sans',
                        fontWeight: 600,
                        fontSize: '16px',
                        lineHeight: 'normal',
                        color: theme.palette.text.primary,
                    }}
                    className={generatedClasses.tooltipHeading}
                >
                    {hoveredPayload.payload[xAxisKey]}
                </Typography>
                <Box
                    sx={{
                        display: 'flex',
                        flexDirection: 'row',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        width: '100%',
                        gap: '24px',
                    }}
                >
                    <Box sx={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '8px' }}>
                        <Box
                            sx={{
                                display: 'flex',
                                width: '14px',
                                height: '14px',
                                backgroundColor: dotColor,
                                borderRadius: '50%',
                            }}
                        />
                        <Typography className={generatedClasses.tooltipLabel}>{hoveredPayload.name}</Typography>
                    </Box>
                    <ChannelValue
                        value={hoveredPayload.value}
                        units={yAxisUnit}
                        prefix={yAxisUnitPrefix}
                        unitSpace="show"
                        color={theme.palette.text.primary}
                        className={generatedClasses.tooltipValue}
                    />
                </Box>
            </Box>
        );
    }
    return null;
};
