import React, { JSX } from 'react';
import { ExampleShowcase } from '../../../shared';
import { TimeSelector } from '@brightlayer-ui/chart-components';

export const TimeSelectorExample = (): JSX.Element => {
    const [searchCurrent, setSearchCurrent] = React.useState(false);
    const [granularity, setGranularity] = React.useState<'day' | 'week' | 'month' | 'year'>('day');
    return (
        <ExampleShowcase sx={{ justifyContent: 'center' }}>
            <TimeSelector
                searchCurrent={searchCurrent}
                setSearchCurrent={setSearchCurrent}
                granularity={granularity}
                setGranularity={setGranularity}
            />
        </ExampleShowcase>
    );
};
