import React, { JSX } from 'react';
import Box from '@mui/material/Box';
import { CodeBlock, CodeBlockActionButtonRow } from '../../../shared';
import { EmptyStateBarChartExample } from './EmptyStateBarChartExample';

const codeSnippet = `<BarChart
  data={[]}
  xAxisKey="name"
  yAxisUnit="W"
  size="large"
  bars={[{ dataKey: "Battery" }]}
/>`;

export const EmptyStateBarChart = (): JSX.Element => (
    <Box>
        <EmptyStateBarChartExample />
        <CodeBlock code={codeSnippet} language="jsx" dataLine="5-14" />
        <CodeBlockActionButtonRow
            copyText={codeSnippet}
            url="chartComponentDocs/BarCharts/examples/EmptyStateBarChartExample.tsx"
        />
    </Box>
);
