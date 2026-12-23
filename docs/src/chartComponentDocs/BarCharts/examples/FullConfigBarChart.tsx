import React, { JSX } from 'react';
import Box from '@mui/material/Box';
import { CodeBlock, CodeBlockActionButtonRow } from '../../../shared';
import { FullConfigBarChartExample } from './FullConfigBarChartExample';
import FullConfigBarChartDescription from './FullConfigBarChartDescription.mdx';

const codeSnippet = `<BarChart
    data={data}
    bars={[{ dataKey: 'Battery', label: 'Battery Usage' }]}
    xAxisKey="name"
    yAxisUnit="kWh"
    yAxisDomain={[0, 800]}
    xAxisValueFormatter={(value) => String(value).substring(0, 3)}
    size="large"
    chartWidth={800}
    chartHeight={450}
    barSize={28}
    barGap={6}
    gridLineCount={6}
    legendType="interactive"
    tooltip={true}
    underlay={
        <ChartUnderlay
            orientation="horizontal"
            thresholds={[
                {
                    value: 300,
                    color: 'rgba(57, 182, 32, 0.10)',
                    icon: <CheckCircle fontSize="small" />,
                    iconColor: 'rgba(57, 182, 32, 1)',
                },
                {
                    value: 500,
                    color: 'rgba(240, 203, 47, 0.10)',
                    icon: <Warning fontSize="small" />,
                    iconColor: 'rgba(240, 203, 47, 1)',
                },
                {
                    value: 800,
                    color: 'rgba(202, 60, 61, 0.10)',
                    icon: <NotificationImportant fontSize="small" />,
                    iconColor: 'rgba(202, 60, 61, 1)',
                },
            ]}
        />
    }
    xReferenceLines={[{ value: 'Thu', label: 'Midweek', style: 'chip' }]}
    yReferenceLines={[{ value: 600, label: 'Target', style: 'chip' }]}
    thresholds={[{ ifAbove: 500 }]}
    ariaLabel="Weekly energy usage bar chart showing Battery and EV Charger consumption"
/>`;

export const FullConfigBarChart = (): JSX.Element => (
    <Box>
        <FullConfigBarChartExample />
        <Box sx={{ pb: 2 }}>
            <FullConfigBarChartDescription />
        </Box>
        <CodeBlock code={codeSnippet} language="jsx" />
        <CodeBlockActionButtonRow
            copyText={codeSnippet}
            url="chartComponentDocs/BarCharts/examples/FullConfigBarChartExample.tsx"
        />
    </Box>
);
