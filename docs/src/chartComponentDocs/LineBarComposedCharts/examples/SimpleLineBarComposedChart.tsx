import React, { JSX } from 'react';
import Box from '@mui/material/Box';
import { CodeBlock, CodeBlockActionButtonRow } from '../../../shared';
import { SimpleLineBarComposedChartExample } from './SimpleLineBarComposedChartExample';
import SimpleLineBarComposedChartDescription from './SimpleLineBarComposedChartDescription.mdx';

const codeSnippet = `<LineBarComposedChart
    data={lineBarData}
    xAxisKey="name"
    bars={[
      { dataKey: "Consumption", unit: "kWh" }
    ]}
    lines={[
      { dataKey: "Temperature", unit: "℃", yAxisId: "right" },
      { dataKey: "Humidity", unit: "%", yAxisId: "right2" }
    ]}
    yAxisUnit="kWh"
    showRightYAxis={true}
    tooltip={true}
    size="large"
/>`;

export const SimpleLineBarComposedChart = (): JSX.Element => (
    <Box>
        <SimpleLineBarComposedChartExample />
        <SimpleLineBarComposedChartDescription />
        <CodeBlock code={codeSnippet} language="jsx" dataLine="4-11" />
        <CodeBlockActionButtonRow
            copyText={codeSnippet}
            url="chartComponentDocs/LineBarComposedCharts/examples/SimpleLineBarComposedChartExample.tsx"
        />
    </Box>
);
