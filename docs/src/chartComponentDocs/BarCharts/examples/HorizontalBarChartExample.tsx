import React, { JSX } from 'react';
import { ExampleShowcase } from '../../../shared';
import { data } from '../../data/data';
import { BarChart } from '@brightlayer-ui/chart-components';

export const HorizontalBarChartExample = (): JSX.Element => (
    <ExampleShowcase sx={{ justifyContent: 'center' }}>
        <BarChart
            data={data}
            xAxisKey="name"
            yAxisUnit="W"
            size="large"
            orientation="horizontal"
            bars={[{ dataKey: 'Battery' }]}
            tooltip
        />
    </ExampleShowcase>
);
