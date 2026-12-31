import React, { JSX } from 'react';
import Box from '@mui/material/Box';
import { CodeBlock, CodeBlockActionButtonRow } from '../../../shared';
import { DynamicDataSelectorExample } from './DynamicDataSelectorExample';

const codeSnippet = `<DataManipulation
    data={data}
    lines={[{ dataKey: 'avg',  stroke: '#0088f2' }]}
    xAxisKey='timestamp'
    graphWidth={900}
    graphHeight={500}
    dots={false}
/>`;

export const DynamicDataSelector = (): JSX.Element => (
    <Box>
        <DynamicDataSelectorExample />
        <CodeBlock code={codeSnippet} language="jsx" />
        <CodeBlockActionButtonRow
            copyText={codeSnippet}
            url="chartComponentDocs/DataGranularity/examples/DataManipulationExample.tsx"
        />
    </Box>
);
