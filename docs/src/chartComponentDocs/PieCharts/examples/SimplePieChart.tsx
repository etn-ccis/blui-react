import React, { JSX } from 'react';
import Box from '@mui/material/Box';
import { CodeBlock, CodeBlockActionButtonRow } from '../../../shared';
import { SimplePieChartExample } from './SimplePieChartExample';

const codeSnippet = `const data = [
  { name: 'Electric Grid', value: 5520, unit: 'kWh' },
  { name: 'Solar Panels', value: 3000, unit: 'kWh' },
  { name: 'xStorage', value: 1920, unit: 'kWh' },
  { name: 'EV Chargers', value: 1200, unit: 'kWh' },
  { name: 'Other Loads', value: 360, unit: 'kWh' },
];

<PieChart
    data={data}
/>`;

export const SimplePieChart = (): JSX.Element => (
    <Box>
        <SimplePieChartExample />
        <Box sx={{ pb: 2 }}>
            The Simple Pie Chart has all the basic functionalities as well as a Ring variant that is configurable
            through the function props.
        </Box>
        <CodeBlock code={codeSnippet} language="jsx" dataLine="11" />
        <CodeBlockActionButtonRow copyText={codeSnippet} url="chartComponentDocs/PieCharts/chartCode/Piechart.jsx" />
    </Box>
);
