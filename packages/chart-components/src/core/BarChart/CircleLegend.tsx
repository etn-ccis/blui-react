import React, { JSX } from 'react';
import { Box, Typography } from '@mui/material';
import { chartMotion } from '../../tokens';
import { BarChartClassKey } from './BarChartClasses';
import { CircleLegendProps } from './types';

export const CircleLegend = ({
    payload,
    hoveredLegendKey,
    generatedClasses,
    onLegendHover,
    onLegendLeave,
}: CircleLegendProps & {
    generatedClasses: Record<BarChartClassKey, string>;
    onLegendHover?: (dataKey: string) => void;
    onLegendLeave?: () => void;
}): JSX.Element => (
    <Box
        sx={{ display: 'flex', flexDirection: 'row', alignItems: 'center', paddingBottom: '16px', gap: '24px' }}
        className={generatedClasses.legend}
    >
        {payload.map((entry, index) => {
            const { dataKey, color } = entry;
            // Bar hover dims by category (all paired/stacked series stay visible), so only
            // dim legend items in response to hovering the legend itself.
            const activeLegendKey = hoveredLegendKey ?? null;
            const isDimmed = activeLegendKey !== null && activeLegendKey !== dataKey;
            return (
                <Box
                    key={dataKey}
                    data-bar-legend-series={index}
                    sx={{
                        display: 'flex',
                        flexDirection: 'row',
                        alignItems: 'center',
                        gap: '8px',
                        cursor: onLegendHover ? 'pointer' : undefined,
                        opacity: isDimmed ? chartMotion.hover.legend.unselectedOpacity : 1,
                    }}
                    className={generatedClasses.legendItem}
                    onMouseEnter={() => onLegendHover?.(dataKey)}
                    onMouseLeave={() => onLegendLeave?.()}
                >
                    <Box
                        sx={{
                            width: '12px',
                            height: '12px',
                            borderRadius: '50%',
                            backgroundColor: color,
                        }}
                    />
                    <Typography sx={{ fontWeight: 400, fontSize: '16px' }} className={generatedClasses.legendLabel}>
                        {dataKey}
                    </Typography>
                </Box>
            );
        })}
    </Box>
);
