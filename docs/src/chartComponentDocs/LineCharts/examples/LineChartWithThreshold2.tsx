import React, { JSX } from 'react';
import Box from '@mui/material/Box';
import { CodeBlock, CodeBlockActionButtonRow } from '../../../shared';
import { LineChartWithThreshold2Example } from './LineChartWithThreshold2Example';

const codeSnippet = `<LineChart
  type="standard"
  data={powerData}
  xAxisKey="name"
  xAxisInterval={5}
  legendType="none"
  tooltipType="single"
  yAxisUnit="kW"
  lines={[{ dataKey: "Power", stroke: "#005EB8" }]}
  thresholds={[
    { ifAbove: 110, color: "#F0CB2F" },
    { ifAbove: 215, color: "#CA3C3D" },
  ]}
  yReferenceLines={[
    { value: 110, label: "50%", style: "text" },
    { value: 215, label: "80%", style: "text" },
  ]}
/>`;

export const LineChartWithThreshold2 = (): JSX.Element => (
    <Box>
        <LineChartWithThreshold2Example />
        <CodeBlock code={codeSnippet} language="jsx" dataLine="9,10,11,12,13" />
        <CodeBlockActionButtonRow
            copyText={codeSnippet}
            url="chartComponentDocs/LineCharts/examples/LineChartWithThreshold2Example.tsx"
        />
    </Box>
);
