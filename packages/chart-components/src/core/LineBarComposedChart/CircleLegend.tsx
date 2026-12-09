import React, { JSX } from 'react';
import { LineBarComposedChartClassKey } from './LineBarComposedChartClasses';
import { Box, Typography } from '@mui/material';
import { LegendPayloadItem } from './types';

type CircleLegendProps = {
    payload: LegendPayloadItem[];
    onLegendHover?: (dataKey: string) => void;
    onLegendLeave?: () => void;
};

export const CircleLegend = ({
    payload,
    generatedClasses,
    onLegendHover,
    onLegendLeave,
}: CircleLegendProps & {
    generatedClasses: Record<LineBarComposedChartClassKey, string>;
}): JSX.Element => (
    <Box
        sx={{ display: 'flex', flexDirection: 'row', alignItems: 'center', paddingBottom: '16px', gap: '24px' }}
        className={generatedClasses.legend}
    >
        {payload.map((entry, index) => {
            const { dataKey, color, icon } = entry;
            return (
                <Box
                    key={dataKey}
                    data-composed-legend-series={index}
                    sx={{
                        display: 'flex',
                        flexDirection: 'row',
                        alignItems: 'center',
                        gap: '8px',
                        cursor: onLegendHover ? 'pointer' : undefined,
                    }}
                    className={generatedClasses.legendItem}
                    onMouseEnter={() => onLegendHover?.(dataKey)}
                    onMouseLeave={() => onLegendLeave?.()}
                >
                    {icon ? (
                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{icon}</Box>
                    ) : (
                        <Box
                            sx={{
                                width: '12px',
                                height: '12px',
                                borderRadius: '50%',
                                backgroundColor: color,
                            }}
                        />
                    )}
                    <Typography sx={{ fontWeight: 400, fontSize: '16px' }} className={generatedClasses.legendLabel}>
                        {dataKey}
                    </Typography>
                </Box>
            );
        })}
    </Box>
);
