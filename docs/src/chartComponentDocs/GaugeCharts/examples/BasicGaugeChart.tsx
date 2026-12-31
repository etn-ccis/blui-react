import React, { JSX } from 'react';
import Box from '@mui/material/Box';
import { CodeBlock, CodeBlockActionButtonRow } from '../../../shared';
import { BasicGaugeChartExample } from './BasicGaugeChartExample';

const codeSnippet = `<GaugeChart value={83452} max={115000} />`;

export const BasicGaugeChart = (): JSX.Element => (
    <Box>
        <BasicGaugeChartExample />
        <CodeBlock code={codeSnippet} language="jsx" dataLine="2-5" />
        <CodeBlockActionButtonRow
            copyText={codeSnippet}
            url="chartComponentDocs/GaugeCharts/examples/BasicGaugeChartExample.tsx"
        />
    </Box>
);
