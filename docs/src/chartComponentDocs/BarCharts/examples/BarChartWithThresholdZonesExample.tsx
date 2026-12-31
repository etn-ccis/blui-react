import React, { JSX } from 'react';
import { ExampleShowcase } from '../../../shared';
import { data } from '../../data/data';
import { BarChart } from '@brightlayer-ui/chart-components';

export const BarChartWithThresholdZonesExample = (): JSX.Element => (
    <ExampleShowcase sx={{ justifyContent: 'center' }}>
        <BarChart
            size="large"
            data={data}
            xAxisKey="name"
            yAxisUnit="W"
            bars={[{ dataKey: 'Battery' }]}
            thresholds={[{ ifAbove: 2000 }, { ifAbove: 3000 }]}
            tooltip
        />
    </ExampleShowcase>
);
