import React, { JSX } from 'react';
import Box from '@mui/material/Box';
import { CodeBlock, CodeBlockActionButtonRow } from '../../../shared';
import { LineChartWithThreshold1Example } from './LineChartWithThreshold1Example';

const codeSnippet = `<LineChart
  type="standard"
  data={monthlyData}
  xAxisKey="name"
  legendType="standard"
  tooltipType="multiple"
  yAxisUnit="kW"
  lines={[
    { dataKey: "Legend 1", stroke: "#005EB8" },
    { dataKey: "Legend 2", stroke: "#A5B51C" },
    { dataKey: "Legend 3", stroke: "#E2721A" },
  ]}
  yReferenceLines={[
    { value: 100, label: "50%", style: "text" },
    { value: 155, label: "80%", style: "text" },
  ]}
/>`;

export const LineChartWithThreshold1 = (): JSX.Element => (
    <Box>
        <LineChartWithThreshold1Example />
        <CodeBlock code={codeSnippet} language="jsx" dataLine="3,4,5" />
        <CodeBlockActionButtonRow
            copyText={codeSnippet}
            url="chartComponentDocs/LineCharts/examples/LineChartWithThreshold1Example.tsx"
        />
    </Box>
);
