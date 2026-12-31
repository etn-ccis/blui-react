import React, { JSX } from 'react';
import Box from '@mui/material/Box';
import { CodeBlock, CodeBlockActionButtonRow } from '../../../shared';
import { VerticalUnderlayExample } from './VerticalUnderlayExample';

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
      orientation="vertical"
      thresholds={[
        {
          value: "04:00",
          color: "rgba(85, 144, 239, 0.10)",
          icon: <NightlightRound fontSize="small" />,
          iconColor: "rgba(0, 94, 184, 1)",
        },
        {
          value: "10:00",
          color: "rgba(242, 183, 65, 0.10)",
          icon: <WbSunny fontSize="small" />,
          iconColor: "#F0A920",
        },
        {
          value: "15:00",
          color: "rgba(85, 144, 239, 0.10)",
          icon: <NightlightRound fontSize="small" />,
          iconColor: "rgba(0, 94, 184, 1)",
        },
      ]}
    />
  }
/>`;

export const VerticalUnderlay = (): JSX.Element => (
    <Box>
        <VerticalUnderlayExample />
        <CodeBlock code={codeSnippet} language="jsx" />
        <CodeBlockActionButtonRow
            copyText={codeSnippet}
            url="chartComponentDocs/DataGranularity/examples/VerticalUnderlayExample.tsx"
        />
    </Box>
);
