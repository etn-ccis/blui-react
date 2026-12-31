import React, { JSX } from 'react';
import { ExampleShowcase } from '../../../shared';
import { data } from '../../data/data';
import { BarChart, dataVisLightPalette } from '@brightlayer-ui/chart-components';

export const PairedBarChartExample = (): JSX.Element => (
    <ExampleShowcase sx={{ justifyContent: 'center' }}>
        <BarChart
            data={data}
            bars={[
                { dataKey: 'Battery', stackId: 'a' },
                {
                    dataKey: 'EV Charger',
                    stroke: dataVisLightPalette.citron,
                    stackId: 'b',
                },
            ]}
            size="large"
            xAxisKey="name"
            yAxisUnit="W"
            barGap={4}
            tooltip
        />
    </ExampleShowcase>
);
