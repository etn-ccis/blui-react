import React, { JSX } from 'react';
import Box from '@mui/material/Box';
import { CodeBlock, CodeBlockActionButtonRow } from '../../../shared';
import { HorizontalBarChartExample } from './HorizontalBarChartExample';
import HorizontalBarChartDescription from './HorizontalBarChartDescription.mdx';

const codeSnippet = `<BarChart
  data={data}
  xAxisKey="name"
  yAxisUnit="W"
  size="large"
  orientation="horizontal"
  bars={[{ dataKey: "Battery" }]}
  tooltip
/>`;

export const HorizontalBarChart = (): JSX.Element => (
    <Box>
        <HorizontalBarChartExample />
        <Box sx={{ pb: 2 }}>
            <HorizontalBarChartDescription />
        </Box>
        <CodeBlock code={codeSnippet} language="jsx" dataLine="6" />
        <CodeBlockActionButtonRow
            copyText={codeSnippet}
            url="chartComponentDocs/BarCharts/examples/HorizontalBarChartExample.tsx"
        />
    </Box>
);
