import React, { JSX } from 'react';
import Box from '@mui/material/Box';
import { CodeBlock, CodeBlockActionButtonRow } from '../../../shared';
import { BarChartWithUnderlayExample } from './BarChartWithUnderlayExample';

const codeSnippet = `<BarChart
    size="large"
    data={data}
    xAxisKey="name"
    yAxisUnit="W"
    bars={[{ dataKey: 'Battery' }]}
    underlay={
        <ChartUnderlay
            orientation="horizontal"
            thresholds={[
                {
                    value: 2000,
                    color: 'rgba(57, 182, 32, 0.10)',
                    icon: <CheckCircle fontSize="small" />,
                    iconColor: 'rgba(57, 182, 32, 1)',
                },
                {
                    value: 3000,
                    color: 'rgba(240, 203, 47, 0.10)',
                    icon: <Warning fontSize="small" />,
                    iconColor: 'rgba(240, 203, 47, 1)',
                },
                {
                    value: 4000,
                    color: 'rgba(202, 60, 61, 0.10)',
                    icon: <NotificationImportant fontSize="small" />,
                    iconColor: 'rgba(202, 60, 61, 1)',
                },
            ]}
        />
    }
    tooltip
/>`;

export const BarChartWithUnderlay = (): JSX.Element => (
    <Box>
        <BarChartWithUnderlayExample />
        <CodeBlock code={codeSnippet} language="jsx" dataLine="7-15" />
        <CodeBlockActionButtonRow
            copyText={codeSnippet}
            url="chartComponentDocs/BarCharts/examples/BarChartWithUnderlayExample.tsx"
        />
    </Box>
);
