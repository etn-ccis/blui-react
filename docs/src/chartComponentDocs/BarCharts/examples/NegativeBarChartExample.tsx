import React, { JSX } from 'react';
import { ExampleShowcase } from '../../../shared';
import { BarChart } from '@brightlayer-ui/chart-components';

const data = [
    { name: 'Sun', 'EV Charger': 1000 },
    { name: 'Mon', 'EV Charger': -900 },
    { name: 'Tue', 'EV Charger': -1200 },
    { name: 'Wed', 'EV Charger': -800 },
    { name: 'Thu', 'EV Charger': -1500 },
    { name: 'Fri', 'EV Charger': -1100 },
    { name: 'Sat', 'EV Charger': -70 },
];

export const NegativeBarChartExample = (): JSX.Element => (
    <ExampleShowcase sx={{ justifyContent: 'center' }}>
        <BarChart data={data} xAxisKey="name" yAxisUnit="W" size="large" bars={[{ dataKey: 'EV Charger' }]} tooltip />
    </ExampleShowcase>
);
