import React, { JSX } from 'react';
import { ExampleShowcase } from '../../../shared';
import { TimeSelector } from '@brightlayer-ui/chart-components';

export const TimeSelectorExample = (): JSX.Element => (
    <ExampleShowcase sx={{ justifyContent: 'center' }}>
        <TimeSelector />
    </ExampleShowcase>
);
