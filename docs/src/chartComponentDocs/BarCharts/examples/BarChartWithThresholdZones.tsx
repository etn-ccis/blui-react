import React, { JSX } from 'react';
import Box from '@mui/material/Box';
import { CodeBlock, CodeBlockActionButtonRow } from '../../../shared';
import { BarChartWithThresholdZonesExample } from './BarChartWithThresholdZonesExample';

const codeSnippet = `<BarChart
  size="large"
  data={data}
  xAxisKey="name"
  yAxisUnit="W"
  bars={[{ dataKey: "Battery" }]}
  thresholds={[{ ifAbove: 2000 }, { ifAbove: 3000 }]}
  tooltip
/>`;

export const BarChartWithThresholdZones = (): JSX.Element => (
    <Box>
        <BarChartWithThresholdZonesExample />
        <CodeBlock code={codeSnippet} language="jsx" dataLine="7" />
        <CodeBlockActionButtonRow
            copyText={codeSnippet}
            url="chartComponentDocs/BarCharts/examples/BarChartWithThresholdZonesExample.tsx"
        />
    </Box>
);
