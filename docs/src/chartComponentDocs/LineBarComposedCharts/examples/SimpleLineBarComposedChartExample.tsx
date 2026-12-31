import React, { JSX } from 'react';
import { ExampleShowcase } from '../../../shared';
import { LineBarComposedChart } from '@brightlayer-ui/chart-components';

// Local data demonstrating dual Y-axis with different units per series
const lineBarData = [
    { name: 'Sun', Consumption: 3490, Temperature: 22, Humidity: 78 },
    { name: 'Mon', Consumption: 4000, Temperature: 22, Humidity: 65 },
    { name: 'Tue', Consumption: 3000, Temperature: 24, Humidity: 72 },
    { name: 'Wed', Consumption: 2000, Temperature: 23, Humidity: 68 },
    { name: 'Thu', Consumption: 2780, Temperature: 25, Humidity: 70 },
    { name: 'Fri', Consumption: 1890, Temperature: 26, Humidity: 75 },
    { name: 'Sat', Consumption: 2390, Temperature: 24, Humidity: 80 },
];

export const SimpleLineBarComposedChartExample = (): JSX.Element => (
    <ExampleShowcase sx={{ justifyContent: 'center' }}>
        <LineBarComposedChart
            data={lineBarData}
            xAxisKey="name"
            bars={[
                {
                    dataKey: 'Consumption',
                    unit: 'kWh',
                },
            ]}
            lines={[
                {
                    dataKey: 'Temperature',
                    unit: '℃',
                    yAxisId: 'right',
                },
                {
                    dataKey: 'Humidity',
                    unit: '%',
                    yAxisId: 'right2',
                },
            ]}
            yAxisUnit="kWh"
            showRightYAxis={true}
            tooltip={true}
            size="large"
        />
    </ExampleShowcase>
);
