import React, { JSX } from 'react';
import { ExampleShowcase } from '../../../shared';
import { BarChart, ChartUnderlay } from '@brightlayer-ui/chart-components';
import { CheckCircle, NotificationImportant, Warning } from '@mui/icons-material';

const data = [
    { name: '00:00', Battery: 3490 },
    { name: '04:00', Battery: 3000 },
    { name: '08:00', Battery: 2780 },
    { name: '12:00', Battery: 2390 },
    { name: '16:00', Battery: 4000 },
    { name: '20:00', Battery: 2000 },
    { name: '24:00', Battery: 1890 },
];

export const BarChartWithUnderlayExample = (): JSX.Element => (
    <ExampleShowcase sx={{ justifyContent: 'center' }}>
        <BarChart
            size="large"
            data={data}
            xAxisKey="name"
            yAxisUnit="W"
            bars={[{ dataKey: 'Battery' }]}
            underlay={
                <ChartUnderlay
                    orientation="horizontal"
                    thresholds={[
                        {
                            value: 2000,
                            color: 'rgba(57, 182, 32, 0.10)',
                            icon: <CheckCircle fontSize="small" />,
                            iconColor: 'rgba(57, 182, 32, 1)',
                        },
                        {
                            value: 3000,
                            color: 'rgba(240, 203, 47, 0.10)',
                            icon: <Warning fontSize="small" />,
                            iconColor: 'rgba(240, 203, 47, 1)',
                        },
                        {
                            value: 4000,
                            color: 'rgba(202, 60, 61, 0.10)',
                            icon: <NotificationImportant fontSize="small" />,
                            iconColor: 'rgba(202, 60, 61, 1)',
                        },
                    ]}
                />
            }
            tooltip
        />
    </ExampleShowcase>
);
