import React, { JSX } from 'react';
import { ExampleShowcase } from '../../../shared';
import { PieChart } from '@brightlayer-ui/chart-components';
import { data } from '../../data/PieChartData';

export const PieChartVerticalLegendValuesExample = (): JSX.Element => (
    <ExampleShowcase sx={{ justifyContent: 'center' }}>
        <PieChart data={data} size="large" legendValueOrientation="vertical" showLegendValue />
    </ExampleShowcase>
);
