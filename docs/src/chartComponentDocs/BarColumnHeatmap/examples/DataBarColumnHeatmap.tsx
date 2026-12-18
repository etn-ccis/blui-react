import React, { JSX } from 'react';
import Box from '@mui/material/Box';
import { CodeBlock } from '../../../shared';

const codeSnippet = `const xAxisLabels = ["Sunday", "Monday", "Tuesday"];
const yAxisLabels = ["12 AM", "2 AM"];
const values = [
  [820, 1180, 1960],
  [520, 900, 1120],
];

const data = yAxisLabels.flatMap((yLabel, yIndex) =>
  xAxisLabels.map((xLabel, xIndex) => ({
    x: xLabel,
    y: yLabel,
    value: values[yIndex][xIndex],
  }))
);`;

export const DataBarColumnHeatmap = (): JSX.Element => (
    <Box>
        <CodeBlock code={codeSnippet} language="jsx" />
    </Box>
);
