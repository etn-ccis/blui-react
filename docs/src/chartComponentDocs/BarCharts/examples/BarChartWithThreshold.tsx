import Box from '@mui/material/Box';
import { CodeBlock, CodeBlockActionButtonRow } from '../../../shared';
import { BarChartWithThresholdExample } from './BarChartWithThresholdExample';
import BarChartWithThresholdDescription from './BarChartWithThresholdDescription.mdx';
import { JSX } from 'react/jsx-runtime';

const codeSnippet = `<BarChart
  data={data}
  xAxisKey="name"
  yAxisUnit="W"
  size="large"
  bars={[{ dataKey: "Battery" }]}
  thresholds={[{ ifAbove: 3000 }]}
  tooltip
/>`;

export const BarChartWithThreshold = (): JSX.Element => (
    <Box>
        <BarChartWithThresholdExample />
        <BarChartWithThresholdDescription />
        <CodeBlock code={codeSnippet} language="jsx" dataLine="7" />
        <CodeBlockActionButtonRow
            copyText={codeSnippet}
            url="chartComponentDocs/BarCharts/examples/BarChartWithThresholdExample.tsx"
        />
    </Box>
);
