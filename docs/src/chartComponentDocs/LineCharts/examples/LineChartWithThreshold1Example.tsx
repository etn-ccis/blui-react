import React, { JSX } from 'react';
import { ExampleShowcase } from '../../../shared';
import { LineChart } from '@brightlayer-ui/chart-components';

const monthlyData = [
    { name: 'Jan', 'Legend 1': 115, 'Legend 2': 150, 'Legend 3': 30 },
    { name: 'Feb', 'Legend 1': 160, 'Legend 2': 65, 'Legend 3': 80 },
    { name: 'Mar', 'Legend 1': 150, 'Legend 2': 70, 'Legend 3': 25 },
    { name: 'Apr', 'Legend 1': 170, 'Legend 2': 90, 'Legend 3': 45 },
    { name: 'May', 'Legend 1': 135, 'Legend 2': 105, 'Legend 3': 50 },
    { name: 'Jun', 'Legend 1': 155, 'Legend 2': 80, 'Legend 3': 76 },
];

export const LineChartWithThreshold1Example = (): JSX.Element => (
    <ExampleShowcase sx={{ justifyContent: 'center' }}>
        <LineChart
            type="standard"
            data={monthlyData}
            xAxisKey="name"
            legendType="standard"
            tooltipType="multiple"
            yAxisUnit="kW"
            lines={[{ dataKey: 'Legend 1' }, { dataKey: 'Legend 2' }, { dataKey: 'Legend 3' }]}
            yReferenceLines={[
                { value: 100, label: '50%', style: 'text' },
                { value: 155, label: '80%', style: 'text' },
            ]}
        />
    </ExampleShowcase>
);
