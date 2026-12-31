import React, { JSX } from 'react';
import Box from '@mui/material/Box';
import { CodeBlock, CodeBlockActionButtonRow } from '../../../shared';
import { LineChartWithThreshold3Example } from './LineChartWithThreshold3Example';

const codeSnippet = `<LineChart
  type="standard"
  data={powerData}
  xAxisKey="name"
  xAxisInterval={5}
  legendType="none"
  tooltipType="single"
  yAxisUnit="kW"
  lines={[{ dataKey: "Power" }]}
  underlay={
    <ChartUnderlay
      orientation="horizontal"
      thresholds={[
        {
          value: 130,
          color: "rgba(57, 182, 32, 0.10)",
          icon: <CheckCircle fontSize="small" />,
          iconColor: "rgba(57, 182, 32, 1)",
        },
        {
          value: 195,
          color: "rgba(240, 203, 47, 0.10)",
          icon: <Warning fontSize="small" />,
          iconColor: "rgba(240, 203, 47, 1)",
        },
        {
          value: 260,
          color: "rgba(202, 60, 61, 0.10)",
          icon: <NotificationImportant fontSize="small" />,
          iconColor: "rgba(202, 60, 61, 1)",
        },
      ]}
    />
  }
/>`;

export const LineChartWithThreshold3 = (): JSX.Element => (
    <Box>
        <LineChartWithThreshold3Example />
        <CodeBlock code={codeSnippet} language="jsx" dataLine="9,10,11,12,13" />
        <CodeBlockActionButtonRow
            copyText={codeSnippet}
            url="chartComponentDocs/LineCharts/examples/LineChartWithThreshold3Example.tsx"
        />
    </Box>
);
