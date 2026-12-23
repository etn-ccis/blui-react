import React, { JSX } from 'react';
import { ExampleShowcase } from '../../../shared';
import { BarChart } from '@brightlayer-ui/chart-components';
import { data } from '../../data/data';

export const StackedBarChartExample = (): JSX.Element => (
    <ExampleShowcase sx={{ justifyContent: 'center' }}>
        <BarChart
            data={data}
            bars={[
                { dataKey: 'Battery', stackId: 'a' },
                { dataKey: 'EV Charger', stackId: 'a' },
            ]}
            size="large"
            xAxisKey="name"
            yAxisUnit="W"
            tooltip
        />
    </ExampleShowcase>
);
