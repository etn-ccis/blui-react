import React, { JSX } from 'react';
import Box from '@mui/material/Box';
import { CodeBlock, CodeBlockActionButtonRow } from '../../../shared';
import { EmptyStateGaugeChartExample } from './EmptyStateGaugeChartExample';

const codeSnippet = `<GaugeChart
    value={NaN}
    max={115000}
    unit="kW"
/>`;

export const EmptyStateGaugeChart = (): JSX.Element => (
    <Box>
        <EmptyStateGaugeChartExample />
        <CodeBlock code={codeSnippet} language="jsx" dataLine="6-8" />
        <CodeBlockActionButtonRow
            copyText={codeSnippet}
            url="chartComponentDocs/GaugeCharts/examples/EmptyStateGaugeChartExample.tsx"
        />
    </Box>
);
