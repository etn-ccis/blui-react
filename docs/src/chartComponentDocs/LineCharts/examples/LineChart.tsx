import React, { JSX } from 'react';
import Box from '@mui/material/Box';
import { CodeBlock, CodeBlockActionButtonRow } from '../../../shared';
import { LineChartExample } from './LineChartExample';

const codeSnippet = `<LineChart
  type="standard"
  data={monthlyData}
  xAxisKey="name"
  legendType="standard"
  tooltipType="multiple"
  yAxisUnit="kW"
  gridLineCount={7}
  lineWidth={2}
  yAxisUnitPrefix={false}
  yAxisDomain={[0, 180]}
  lines={[
    { dataKey: "Legend 1", stroke: "#005EB8" },
    { dataKey: "Legend 2", stroke: "#A5B51C" },
    { dataKey: "Legend 3", stroke: "#E2721A" },
  ]}
/>`;

export const LineChart = (): JSX.Element => (
    <Box>
        <LineChartExample />
        <CodeBlock code={codeSnippet} language="jsx" dataLine="3,4,5" />
        <CodeBlockActionButtonRow
            copyText={codeSnippet}
            url="chartComponentDocs/LineCharts/examples/LineChartExample.tsx"
        />
    </Box>
);
