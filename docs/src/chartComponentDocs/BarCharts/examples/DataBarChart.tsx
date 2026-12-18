import React, { JSX } from 'react';
import Box from '@mui/material/Box';
import { CodeBlock } from '../../../shared';

const codeSnippet = `export const data = [
  {
    name: 'Sun',
    Battery: 4000,
    'EV Charger': 2400,
    Battery1: 2400,
    'EV Charger1': -1000,
  },
  {
    name: 'Mon',
    Battery: 3000,
    'EV Charger': 1398,
    Battery1: 2210,
    'EV Charger1': -2000,
  },
  // ...
]`;

export const DataBarChart = (): JSX.Element => (
    <Box>
        <CodeBlock code={codeSnippet} language="jsx" />
        {/* <CodeBlock code={codeSnippet} language="jsx" /> */}
    </Box>
);
