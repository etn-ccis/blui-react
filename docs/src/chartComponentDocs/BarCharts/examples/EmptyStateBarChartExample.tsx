import React, { JSX } from 'react';
import { ExampleShowcase } from '../../../shared';
import { BarChart } from '@brightlayer-ui/chart-components';

export const EmptyStateBarChartExample = (): JSX.Element => (
    <ExampleShowcase sx={{ justifyContent: 'center' }}>
        <BarChart data={[]} xAxisKey="name" yAxisUnit="W" size="large" bars={[{ dataKey: 'Battery' }]} />
    </ExampleShowcase>
);
