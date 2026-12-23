import React, { JSX } from 'react';
import Box from '@mui/material/Box';
import { CodeBlock, CodeBlockActionButtonRow } from '../../../shared';
import { SimpleBarChartExample } from './SimpleBarChartExample';
import SimpleBarChartDescription from './SimpleBarChartDescription.mdx';

const codeSnippet = `<BarChart
  data={data}
  xAxisKey="name"
  yAxisUnit="W"
  size="large"
  bars={[{ dataKey: "Battery" }]}
  tooltip
/>`;

export const SimpleBarChart = (): JSX.Element => (
    <Box>
        <SimpleBarChartExample />
        <Box sx={{ pb: 2 }}>
            <SimpleBarChartDescription />
        </Box>
        <CodeBlock code={codeSnippet} language="jsx" dataLine="2-7" />
        <CodeBlockActionButtonRow
            copyText={codeSnippet}
            url="chartComponentDocs/BarCharts/examples/SimpleBarChartExample.tsx"
        />
    </Box>
);
