import React, { JSX } from 'react';
import Box from '@mui/material/Box';
import { CodeBlock, CodeBlockActionButtonRow } from '../../../shared';
import { RefLineBarChartExample } from './RefLineBarChartExample';
import RefLineBarChartDescription from './RefLineBarChartDescription.mdx';

const codeSnippet = `<BarChart
  data={data}
  bars={[{ dataKey: "Battery" }]}
  xAxisKey="name"
  yAxisUnit="W"
  size="large"
  xReferenceLines={[{ value: "Fri", label: "XrefLine", style: "text" }]}
  yReferenceLines={[{ value: 500, label: "YrefLine", style: "text" }]}
  tooltip
/>`;

export const RefLineBarChart = (): JSX.Element => (
    <Box>
        <RefLineBarChartExample />
        <Box sx={{ pb: 2 }}>
            <RefLineBarChartDescription />
        </Box>
        <CodeBlock code={codeSnippet} language="jsx" dataLine="7-10" />
        <CodeBlockActionButtonRow
            copyText={codeSnippet}
            url="chartComponentDocs/BarCharts/examples/RefLineBarChartExample.tsx"
        />
    </Box>
);
