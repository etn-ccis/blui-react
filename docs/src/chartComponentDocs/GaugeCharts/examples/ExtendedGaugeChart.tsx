import React, { JSX } from 'react';
import Box from '@mui/material/Box';
import { CodeBlock, CodeBlockActionButtonRow } from '../../../shared';
import { ExtendedGaugeExample } from './ExtendedGaugeChartExample';

const codeSnippet = `<GaugeChart
    value={83452}
    max={115000}
    unit="kW"
    startAngle={200}
  />`;

export const ExtendedGaugeChart = (): JSX.Element => (
    <Box>
        <ExtendedGaugeExample />
        <CodeBlock code={codeSnippet} language="jsx" dataLine="6" />
        <CodeBlockActionButtonRow
            copyText={codeSnippet}
            url="chartComponentDocs/GaugeCharts/examples/ExtendedGaugeChartExample.tsx"
        />
    </Box>
);
