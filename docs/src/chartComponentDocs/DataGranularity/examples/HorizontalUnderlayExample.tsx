import React, { JSX } from 'react';
import { CheckCircle, NotificationImportant, Warning } from '@mui/icons-material';
import { ExampleShowcase } from '../../../shared';
import { ChartUnderlay, LineChart } from '@brightlayer-ui/chart-components';

const monthlyData = [
    { name: 'Jan', 'Legend 1': 115, 'Legend 2': 150, 'Legend 3': 30 },
    { name: 'Feb', 'Legend 1': 160, 'Legend 2': 65, 'Legend 3': 80 },
    { name: 'Mar', 'Legend 1': 150, 'Legend 2': 70, 'Legend 3': 25 },
    { name: 'Apr', 'Legend 1': 170, 'Legend 2': 90, 'Legend 3': 45 },
    { name: 'May', 'Legend 1': 135, 'Legend 2': 105, 'Legend 3': 50 },
    { name: 'Jun', 'Legend 1': 155, 'Legend 2': 80, 'Legend 3': 76 },
];

export const HorizontalUnderlayExample = (): JSX.Element => (
    <ExampleShowcase sx={{ justifyContent: 'center' }}>
        <LineChart
            type="standard"
            data={monthlyData}
            xAxisKey="name"
            tooltipType="multiple"
            yAxisUnit="kW"
            gridLineCount={7}
            lineWidth={2}
            yAxisUnitPrefix={false}
            yAxisDomain={[0, 180]}
            lines={[{ dataKey: 'Legend 1' }, { dataKey: 'Legend 2' }, { dataKey: 'Legend 3' }]}
            underlay={
                <ChartUnderlay
                    orientation={'horizontal'}
                    thresholds={[
                        {
                            value: 60,
                            color: 'rgba(57, 182, 32, 0.10)',
                            icon: <CheckCircle fontSize="small" />,
                            iconColor: 'rgba(57, 182, 32, 1)',
                        },
                        {
                            value: 120,
                            color: 'rgba(240, 203, 47, 0.10)',
                            icon: <Warning fontSize="small" />,
                            iconColor: 'rgba(240, 203, 47, 1)',
                        },
                        {
                            value: 180,
                            color: 'rgba(202, 60, 61, 0.10)',
                            icon: <NotificationImportant fontSize="small" />,
                            iconColor: 'rgba(202, 60, 61, 1)',
                        },
                    ]}
                />
            }
        />
    </ExampleShowcase>
);
