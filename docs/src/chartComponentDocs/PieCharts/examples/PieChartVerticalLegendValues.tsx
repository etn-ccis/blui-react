import React, { JSX } from 'react';
import Box from '@mui/material/Box';
import { CodeBlock, CodeBlockActionButtonRow } from '../../../shared';
import { PieChartVerticalLegendValuesExample } from './PieChartVerticalLegendValuesExample';

const codeSnippet = `const data = [
  { name: 'Electric Grid', value: 5520, unit: 'kWh' },
  { name: 'Solar Panels', value: 3000, unit: 'kWh' },
  { name: 'xStorage', value: 1920, unit: 'kWh' },
  { name: 'EV Chargers', value: 1200, unit: 'kWh' },
  { name: 'Other Loads', value: 360, unit: 'kWh' },
];

<PieChart
    data={data}
    legendValueOrientation="vertical"
    showLegendValue
/>`;

export const PieChartVerticalLegendValues = (): JSX.Element => (
    <Box>
        <PieChartVerticalLegendValuesExample />
        <CodeBlock code={codeSnippet} language="jsx" dataLine="11" />
        <CodeBlockActionButtonRow copyText={codeSnippet} />
    </Box>
);
