import React, { JSX } from 'react';
import Box from '@mui/material/Box';
import { CodeBlock, CodeBlockActionButtonRow } from '../../../shared';
import { RingChartHorizontalLegendPercentageExample } from './RingChartHorizontalLegendPercentageExample';

const codeSnippet = `const data = [
  { name: 'Electric Grid', value: 5520, unit: 'kWh' },
  { name: 'Solar Panels', value: 3000, unit: 'kWh' },
  { name: 'xStorage', value: 1920, unit: 'kWh' },
  { name: 'EV Chargers', value: 1200, unit: 'kWh' },
  { name: 'Other Loads', value: 360, unit: 'kWh' },
];

<PieChart
    data={data}
    variant="ring"
    legendValueOrientation="horizontal"
    showLegendValue
    showLegendPercentage
/>`;

export const RingChartHorizontalLegendPercentage = (): JSX.Element => (
    <Box>
        <RingChartHorizontalLegendPercentageExample />
        <CodeBlock code={codeSnippet} language="jsx" dataLine="13,14,15" />
        <CodeBlockActionButtonRow copyText={codeSnippet} />
    </Box>
);
