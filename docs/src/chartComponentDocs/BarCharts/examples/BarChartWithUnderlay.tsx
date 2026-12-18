import React, { JSX } from 'react';
import Box from '@mui/material/Box';
import { CodeBlock, CodeBlockActionButtonRow } from '../../../shared';
import { BarChartWithUnderlayExample } from './BarChartWithUnderlayExample';

const codeSnippet = `<BarChart
    size="large"
    data={data}
    xAxisKey="name"
    yAxisUnit="W"
    bars={[{ dataKey: "Battery" }]}
    underlay={
      <ChartUnderlay
        orientation="horizontal"
        thresholds={[2000, 3000]}
        lowerIcon={<CheckCircleIcon fontSize="small" />}
        middleIcon={<WarningIcon fontSize="small" />}
        upperIcon={<NotificationImportantIcon fontSize="small" />}
      />
    }
    tooltip
/>`;

export const BarChartWithUnderlay = (): JSX.Element => (
    <Box>
        <BarChartWithUnderlayExample />
        <CodeBlock code={codeSnippet} language="jsx" dataLine="7-15" />
        <CodeBlockActionButtonRow
            copyText={codeSnippet}
            url="componentDocs/BarCharts/examples/BarChartWithUnderlayExample.tsx"
        />
    </Box>
);
