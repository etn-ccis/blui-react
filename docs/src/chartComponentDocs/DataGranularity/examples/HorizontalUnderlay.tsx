import React, { JSX } from 'react';
import Box from '@mui/material/Box';
import { CodeBlock, CodeBlockActionButtonRow } from '../../../shared';
import { HorizontalUnderlayExample } from './HorizontalUnderlayExample';

const codeSnippet = `<LineChart
  type="standard"
  data={monthlyData}
  xAxisKey="name"
  tooltipType="multiple"
  yAxisUnit="kW"
  gridLineCount={7}
  lineWidth={2}
  yAxisUnitPrefix={false}
  yAxisDomain={[0, 180]}
  lines={[
    { dataKey: "Legend 1" },
    { dataKey: "Legend 2" },
    { dataKey: "Legend 3" },
  ]}
  underlay={
    <ChartUnderlay
      orientation={"horizontal"}
      thresholds={[
        {
          value: 60,
          color: "rgba(57, 182, 32, 0.10)",
          icon: <CheckCircle fontSize="small" />,
          iconColor: "rgba(57, 182, 32, 1)",
        },
        {
          value: 120,
          color: "rgba(240, 203, 47, 0.10)",
          icon: <Warning fontSize="small" />,
          iconColor: "rgba(240, 203, 47, 1)",
        },
        {
          value: 180,
          color: "rgba(202, 60, 61, 0.10)",
          icon: <NotificationImportant fontSize="small" />,
          iconColor: "rgba(202, 60, 61, 1)",
        },
      ]}
    />
  }
/>`;

export const HorizontalUnderlay = (): JSX.Element => (
    <Box>
        <HorizontalUnderlayExample />
        <CodeBlock code={codeSnippet} language="jsx" />
        <CodeBlockActionButtonRow
            copyText={codeSnippet}
            url="chartComponentDocs/DataGranularity/examples/HorizontalUnderlayExample.tsx"
        />
    </Box>
);
