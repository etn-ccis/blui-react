import React, { JSX } from 'react';
import Box from '@mui/material/Box';
import { CodeBlock } from '../../../shared';

const codeSnippet = `const year = 2026;

const data = Array.from({ length: 365 }, (_, index) => {
  const date = new Date(year, 0, index + 1);
  return {
    date: year + "-" + String(date.getMonth() + 1).padStart(2, "0") + "-" + String(date.getDate()).padStart(2, "0"),
    value: getDailyValue(date),
  };
});`;

export const DataCalendarHeatmap = (): JSX.Element => (
    <Box>
        <CodeBlock code={codeSnippet} language="jsx" />
    </Box>
);
