import React from 'react';
import { Box, Typography } from '@mui/material';
import { LineChartClassKey } from '../../core';
import { chartMotion } from '../../tokens';

type DotLegendProps = {
    payload: Array<{ dataKey: string; color: string; value: string }>;
    disable: string[];
    generatedClasses: Record<LineChartClassKey, string>;
    onLegendHover?: (dataKey: string) => void;
    onLegendLeave?: () => void;
};

export const DotLegend: React.FC<DotLegendProps> = ({
    payload,
    disable,
    generatedClasses,
    onLegendHover,
    onLegendLeave,
}) => (
    <Box
        sx={{ display: 'flex', flexDirection: 'row', alignItems: 'center', paddingBottom: '16px', gap: '24px' }}
        className={generatedClasses.legend}
    >
        {payload.map((entry, index) => {
            const { dataKey, color, value } = entry;
            const isDimmed = disable.includes(dataKey);
            return (
                <Box
                    key={dataKey}
                    data-line-legend-index={index}
                    sx={{
                        display: 'flex',
                        flexDirection: 'row',
                        alignItems: 'center',
                        gap: '8px',
                        cursor: onLegendHover ? 'pointer' : undefined,
                        opacity: isDimmed ? chartMotion.hover.legend.unselectedOpacity : 1,
                    }}
                    onMouseEnter={() => {
                        onLegendHover?.(dataKey);
                    }}
                    onMouseLeave={() => {
                        onLegendLeave?.();
                    }}
                    className={generatedClasses.legendItem}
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
                        {value}
                    </Typography>
                </Box>
            );
        })}
    </Box>
);
