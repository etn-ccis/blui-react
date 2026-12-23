import React, { JSX } from 'react';
import Box from '@mui/material/Box';
import { CodeBlock } from '../../../shared';

const codeSnippet = `export const data = [
  { name: 'Electric Grid', value: 5520, unit: 'kWh' },
  { name: 'Solar Panels', value: 3000, unit: 'kWh' },
  { name: 'xStorage', value: 1920, unit: 'kWh' },
  { name: 'EV Chargers', value: 1200, unit: 'kWh' },
  { name: 'Other Loads', value: 360, unit: 'kWh' },
];`;

export const DataPieChart = (): JSX.Element => (
    <Box>
        <CodeBlock code={codeSnippet} language="jsx" sx={{ width: '80%' }} />
    </Box>
);
