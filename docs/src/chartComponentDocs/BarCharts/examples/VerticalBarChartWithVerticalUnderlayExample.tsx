import React, { JSX } from 'react';
import { NightlightRound, WbSunny } from '@mui/icons-material';
import { ExampleShowcase } from '../../../shared';
import { BarChart, ChartUnderlay } from '@brightlayer-ui/chart-components';

const data = [
    { name: '00:00', Battery: 3490 },
    { name: '04:00', Battery: 3000 },
    { name: '08:00', Battery: 2780 },
    { name: '12:00', Battery: 2390 },
    { name: '16:00', Battery: 3850 },
    { name: '20:00', Battery: 2000 },
    { name: '24:00', Battery: 1890 },
];

export const VerticalBarChartWithVerticalUnderlayExample = (): JSX.Element => (
    <ExampleShowcase sx={{ justifyContent: 'center' }}>
        <BarChart
            size="large"
            data={data}
            xAxisKey="name"
            yAxisUnit="W"
            orientation="vertical"
            bars={[{ dataKey: 'Battery' }]}
            underlay={
                <ChartUnderlay
                    orientation="vertical"
                    thresholds={[
                        {
                            value: '08:00',
                            color: 'rgba(85, 144, 239, 0.10)',
                            icon: <NightlightRound fontSize="small" />,
                            iconColor: 'rgba(0, 94, 184, 1)',
                        },
                        {
                            value: '16:00',
                            color: 'rgba(242, 183, 65, 0.10)',
                            icon: <WbSunny fontSize="small" />,
                            iconColor: '#F0A920',
                        },
                        {
                            value: '24:00',
                            color: 'rgba(85, 144, 239, 0.10)',
                            icon: <NightlightRound fontSize="small" />,
                            iconColor: 'rgba(0, 94, 184, 1)',
                        },
                    ]}
                />
            }
            tooltip
        />
    </ExampleShowcase>
);
