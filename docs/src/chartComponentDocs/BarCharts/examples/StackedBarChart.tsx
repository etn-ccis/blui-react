import React, { JSX } from 'react';
import Box from '@mui/material/Box';
import { CodeBlock, CodeBlockActionButtonRow } from '../../../shared';
import { StackedBarChartExample } from './StackedBarChartExample';
import StackedBarChartDescription from './StackedBarChartDescription.mdx';

const codeSnippet = `<BarChart
  data={data}
  bars={[
  { dataKey: "Battery", stackId: "a" },
  { dataKey: "EV Charger", stackId: "a" },
  ]}
  size="large"
  xAxisKey="name"
  yAxisUnit="W"
  tooltip
/>`;

export const StackedBarChart = (): JSX.Element => (
    <Box>
        <StackedBarChartExample />
        <Box sx={{ pb: 2 }}>
            <StackedBarChartDescription />
        </Box>
        <CodeBlock code={codeSnippet} language="jsx" dataLine="6-9" />
        <CodeBlockActionButtonRow
            copyText={codeSnippet}
            url="chartComponentDocs/BarCharts/examples/StackedBarChartExample.tsx"
        />
    </Box>
);
