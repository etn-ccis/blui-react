import React, { JSX } from 'react';
import { ExampleShowcase } from '../../../shared';
import { data } from '../../data/data';
import { BarChart } from '@brightlayer-ui/chart-components';

export const RefLineBarChartExample = (): JSX.Element => (
    <ExampleShowcase sx={{ justifyContent: 'center' }}>
        <BarChart
            data={data}
            bars={[{ dataKey: 'Battery' }]}
            xAxisKey="name"
            yAxisUnit="W"
            size="large"
            xReferenceLines={[{ value: 'Fri', label: 'XrefLine', style: 'text' }]}
            yReferenceLines={[{ value: 500, label: 'YrefLine', style: 'text' }]}
            tooltip
        />
    </ExampleShowcase>
);
