import React, { JSX } from 'react';
import Box from '@mui/material/Box';
import { CodeBlock } from '../../../shared';

const codeSnippet = `export const data = [
  partial: {
    day: [
      {
        timestamp: 1660086000000,
        humanReadable: 'Wednesday, August 10th, 2022 4:30:00 AM',
        ev: '6550.28',
        pv: '2445.79',
        amt: '2045.99',
        avg: '7601.98',
      },
      {
        timestamp: 1660086300000,
        humanReadable: 'Wednesday, August 10th, 2022 4:35:00 AM',
        ev: '6418.88',
        pv: '4560.24',
        amt: '2955.62',
        avg: '2172.01',
      },
      // ... More timestamps
    ]
  }
]`;

export const DataDynamicSelector = (): JSX.Element => (
    <Box>
        <CodeBlock code={codeSnippet} language="jsx" />
        {/* <CodeBlock code={codeSnippet} language="jsx" /> */}
    </Box>
);
