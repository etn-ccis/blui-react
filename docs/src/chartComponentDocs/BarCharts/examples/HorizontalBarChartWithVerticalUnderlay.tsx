import React, { JSX } from 'react';
import Box from '@mui/material/Box';
import { CodeBlock, CodeBlockActionButtonRow } from '../../../shared';
import { HorizontalBarChartWithVerticalUnderlayExample } from './HorizontalBarChartWithVerticalUnderlayExample';

const codeSnippet = `<BarChart
    size="large"
    data={data}
    xAxisKey="name"
    yAxisUnit="W"
    orientation="horizontal"
    bars={[{ dataKey: "Battery" }]}
    underlay={
      <ChartUnderlay orientation="vertical" thresholds={[2000, 3000]} />
    }
    tooltip
/>`;

export const HorizontalBarChartWithVerticalUnderlay = (): JSX.Element => (
    <Box>
        <HorizontalBarChartWithVerticalUnderlayExample />
        <CodeBlock code={codeSnippet} language="jsx" dataLine="8-11" />
        <CodeBlockActionButtonRow
            copyText={codeSnippet}
            url="componentDocs/BarCharts/examples/HorizontalBarChartWithVerticalUnderlayExample.tsx"
        />
    </Box>
);
