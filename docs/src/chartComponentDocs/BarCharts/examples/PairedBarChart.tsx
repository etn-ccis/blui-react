import React, { JSX } from 'react';
import Box from '@mui/material/Box';
import { CodeBlock, CodeBlockActionButtonRow } from '../../../shared';
import { PairedBarChartExample } from './PairedBarChartExample';
import PairedBarChartDescription from './PairedBarChartDescription.mdx';

const codeSnippet = `<BarChart
  data={data}
  bars={[
    { dataKey: "Battery", stackId: "a" },
    {
      dataKey: "EV Charger",
      stroke: dataVisLightPalette.citron,
      stackId: "b",
    },
  ]}
  size="large"
  xAxisKey="name"
  yAxisUnit="W"
  barGap={4}
  tooltip
/>`;

export const PairedBarChart = (): JSX.Element => (
    <Box>
        <PairedBarChartExample />
        <PairedBarChartDescription />
        <CodeBlock code={codeSnippet} language="jsx" dataLine="6-9" />
        <CodeBlockActionButtonRow
            copyText={codeSnippet}
            url="chartComponentDocs/BarCharts/examples/PairedBarChartExample.tsx"
        />
    </Box>
);
