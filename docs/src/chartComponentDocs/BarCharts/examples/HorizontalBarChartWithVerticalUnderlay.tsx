import React, { JSX } from 'react';
import Box from '@mui/material/Box';
import { CodeBlock, CodeBlockActionButtonRow } from '../../../shared';
import { HorizontalBarChartWithVerticalUnderlayExample } from './HorizontalBarChartWithVerticalUnderlayExample';

const codeSnippet = `<BarChart
    size="large"
    data={data}
    xAxisKey="name"
    yAxisUnit="W"
    orientation="horizontal"
    bars={[{ dataKey: 'Battery' }]}
    underlay={
        <ChartUnderlay
            orientation="vertical"
            thresholds={[
                {
                    value: 2000,
                    color: 'rgba(85, 144, 239, 0.10)',
                    icon: <NightlightRound fontSize="small" />,
                    iconColor: 'rgba(0, 94, 184, 1)',
                },
                {
                    value: 3000,
                    color: 'rgba(242, 183, 65, 0.10)',
                    icon: <WbSunny fontSize="small" />,
                    iconColor: '#F0A920',
                },
                {
                    value: 4000,
                    color: 'rgba(85, 144, 239, 0.10)',
                    icon: <NightlightRound fontSize="small" />,
                    iconColor: 'rgba(0, 94, 184, 1)',
                },
            ]}
        />
    }
    tooltip
/>`;

export const HorizontalBarChartWithVerticalUnderlay = (): JSX.Element => (
    <Box>
        <HorizontalBarChartWithVerticalUnderlayExample />
        <CodeBlock code={codeSnippet} language="jsx" dataLine="8-11" />
        <CodeBlockActionButtonRow
            copyText={codeSnippet}
            url="chartComponentDocs/BarCharts/examples/HorizontalBarChartWithVerticalUnderlayExample.tsx"
        />
    </Box>
);
