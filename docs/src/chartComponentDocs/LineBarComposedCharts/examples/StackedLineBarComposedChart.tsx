import React, { JSX } from 'react';
import Box from '@mui/material/Box';
import { CodeBlock, CodeBlockActionButtonRow } from '../../../shared';
import { StackedLineBarComposedChartExample } from './StackedLineBarComposedChartExample';

const codeSnippet = `<LineBarComposedChart
    data={data}
    xAxisKey="name"
    bars={[
      { dataKey: "Legend1", stackId: "stack1", unit: "kWh" },
      { dataKey: "Legend2", stackId: "stack1", unit: "kWh" },
    ]}
    lines={[{ dataKey: "Legend3", unit: "W", yAxisId: "right8" }]}
    tooltip={true}
    legendType="standard"
    size="large"
    yAxisUnit="W"
/>`;

export const StackedLineBarComposedChart = (): JSX.Element => (
    <Box>
        <StackedLineBarComposedChartExample />
        <CodeBlock code={codeSnippet} language="jsx" dataLine="5-7" />
        <CodeBlockActionButtonRow
            copyText={codeSnippet}
            url="chartComponentDocs/LineBarComposedCharts/examples/StackedLineBarComposedChartExample.tsx"
        />
    </Box>
);
