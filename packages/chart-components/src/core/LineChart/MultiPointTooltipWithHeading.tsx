import React, { JSX } from 'react';
import { useTheme, Box, Typography } from '@mui/material';
import { useColorScheme } from '@mui/material/styles';
import { ChannelValue } from '@brightlayer-ui/react-components';
import type { TooltipPayloadEntry } from 'recharts';
import { LineChartClassKey } from '..';
import { dataVisDarkColors, dataVisLightColors } from '../../tokens';

type MultiPointTooltipPayload = Omit<TooltipPayloadEntry, 'color' | 'dataKey' | 'name' | 'payload' | 'value'> & {
    dataKey: string;
    name: string;
    value: string | number;
    color?: string;
    payload: Record<string, string | number | undefined>;
};

type MultiPointTooltipWithHeadingProps = {
    active?: boolean;
    payload?: MultiPointTooltipPayload[];
    xAxisKey: string;
    yAxisUnit: string;
    yAxisUnitPrefix?: boolean;
    lines?: Array<{ dataKey: string; stroke?: string; dataLabel1?: string; dataLabel2?: string }>;
    generatedClasses: Record<LineChartClassKey, string>;
};

// Tooltip with a colored dot for the color of the line or bar, the name and the value.
// The heading is the x-axis value.
export const MultiPointTooltipWithHeading = ({
    active,
    payload,
    xAxisKey,
    yAxisUnit,
    yAxisUnitPrefix,
    lines,
    generatedClasses,
}: MultiPointTooltipWithHeadingProps): JSX.Element | null => {
    const base = useTheme();
    const theme = { ...base, palette: base.vars?.palette ?? base.palette };
    const { mode, systemMode } = useColorScheme();
    const isDarkMode = ((mode === 'system' ? systemMode : mode) ?? base.palette.mode) === 'dark';
    const colorPalette = isDarkMode ? dataVisDarkColors : dataVisLightColors;

    // Resolve dot color from the matching line definition; otherwise fall back to the tooltip payload color.
    const getDotColor = (dataKey: string | number, fallback?: string): string | undefined => {
        const lineIndex = lines?.findIndex((line) => line.dataKey === dataKey) ?? -1;
        if (lineIndex >= 0) {
            return lines?.[lineIndex]?.stroke ?? colorPalette[lineIndex % colorPalette.length] ?? fallback;
        }
        return fallback;
    };

    // For predictive charts the measured series ends and the forecast series starts at the same
    // x value (e.g. "18:00"), so recharts reports both points in the tooltip payload for that x.
    // At that shared point the measured reading is the real value, so hide the forecast entry to
    // avoid a duplicate row and show only the measured data.
    const forecastLabelsToHide = new Set<string>();
    (lines as Array<{ dataLabel1?: string; dataLabel2?: string }> | undefined)?.forEach((line) => {
        const measuredLabel = line?.dataLabel1;
        const forecastLabel = line?.dataLabel2;
        if (measuredLabel && forecastLabel) {
            const hasMeasured = payload?.some((p) => p.name === measuredLabel);
            const hasForecast = payload?.some((p) => p.name === forecastLabel);
            if (hasMeasured && hasForecast) {
                forecastLabelsToHide.add(forecastLabel);
            }
        }
    });
    const visiblePayload = (payload ?? []).filter((p) => !forecastLabelsToHide.has(p.name));

    if (active && visiblePayload.length > 0) {
        return (
            <Box
                sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    padding: '16px 24px',
                    gap: '12px',
                    background: isDarkMode ? '#13181B' : '#FFFFFF',
                    border: `1px solid rgba(77, 92, 106, 0.12)`,
                    boxShadow: isDarkMode
                        ? '0 0 2px 0 rgba(0, 0, 0, 0.48), 0 8px 16px 0 rgba(0, 0, 0, 0.48), 0 10px 32px 0 rgba(0, 0, 0, 0.48)'
                        : '0 0 2px 0 rgba(0, 0, 0, 0.12), 0 8px 16px 0 rgba(0, 0, 0, 0.12), 0 10px 32px 0 rgba(0, 0, 0, 0.12)',
                    borderRadius: '8px',
                    fontFamily: 'Open Sans',
                    fontStyle: 'normal',
                    fontSize: '16px',
                    lineHeight: 'normal',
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
                    {visiblePayload[0]?.payload[xAxisKey]}
                </Typography>
                {visiblePayload.map((line, index) => (
                    <Box
                        key={`${line.dataKey}-${index}`}
                        sx={{
                            display: 'flex',
                            flexDirection: 'row',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            width: '100%',
                            gap: '32px',
                        }}
                    >
                        <Box sx={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '8px' }}>
                            <Box
                                sx={{
                                    width: '12px',
                                    height: '12px',
                                    backgroundColor: getDotColor(line.dataKey, line.color),
                                    borderRadius: '50%',
                                    flexShrink: 0,
                                }}
                            />
                            <Typography
                                sx={{
                                    fontFamily: 'Open Sans',
                                    fontWeight: 400,
                                    fontSize: '16px',
                                    lineHeight: 'normal',
                                    maxWidth: '160px',
                                    color: theme.palette.text.primary,
                                }}
                                className={generatedClasses.tooltipLabel}
                            >
                                {line.name}
                            </Typography>
                        </Box>
                        <ChannelValue
                            value={line.value}
                            units={yAxisUnit}
                            prefix={yAxisUnitPrefix}
                            unitSpace="show"
                            color={theme.palette.text.primary}
                            className={generatedClasses.tooltipValue}
                        />
                    </Box>
                ))}
            </Box>
        );
    }
    return null;
};
