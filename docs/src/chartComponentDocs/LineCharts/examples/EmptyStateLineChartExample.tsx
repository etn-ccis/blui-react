import React, { JSX } from 'react';
import { ExampleShowcase } from '../../../shared';
import { LineChart } from '@brightlayer-ui/chart-components';

export const EmptyStateLineChartExample = (): JSX.Element => (
    <ExampleShowcase sx={{ justifyContent: 'center' }}>
        <LineChart
            type="standard"
            data={[]}
            xAxisKey="name"
            yAxisUnit="kW"
            lines={[{ dataKey: 'Legend 1' }, { dataKey: 'Legend 2' }, { dataKey: 'Legend 3' }]}
        />
    </ExampleShowcase>
);
