import React, { JSX } from 'react';
import { ExampleShowcase } from '../../../shared';
import { GaugeChart } from '@brightlayer-ui/chart-components';

export const ExtendedGaugeExample = (): JSX.Element => (
    <ExampleShowcase
        sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 4,
            pt: 0,
        }}
    >
        <GaugeChart value={83452} max={115000} unit="kW" startAngle={200} />
    </ExampleShowcase>
);
