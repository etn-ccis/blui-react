import React, { JSX } from 'react';
import { ExampleShowcase } from '../../../shared';
import { GaugeChart } from '@brightlayer-ui/chart-components';

export const EmptyStateGaugeChartExample = (): JSX.Element => (
    <ExampleShowcase sx={{ justifyContent: 'center' }}>
        <GaugeChart value={NaN} max={115000} unit="kW" />
    </ExampleShowcase>
);
