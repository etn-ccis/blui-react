import React, { JSX } from 'react';
import Box from '@mui/material/Box';
import { CodeBlock, CodeBlockActionButtonRow } from '../../../shared';
import { VerticalBarChartWithVerticalUnderlayExample } from './VerticalBarChartWithVerticalUnderlayExample';

const codeSnippet = `<BarChart
    size="large"
    data={data}
    xAxisKey="name"
    yAxisUnit="W"
    orientation="vertical"
    bars={[{ dataKey: 'Battery' }]}
    underlay={
        <ChartUnderlay
            orientation="vertical"
            thresholds={[
                {
                    value: '08:00',
                    color: 'rgba(85, 144, 239, 0.10)',
                    icon: <NightlightRound fontSize="small" />,
                    iconColor: 'rgba(0, 94, 184, 1)',
                },
                {
                    value: '16:00',
                    color: 'rgba(242, 183, 65, 0.10)',
                    icon: <WbSunny fontSize="small" />,
                    iconColor: '#F0A920',
                },
                {
                    value: '24:00',
                    color: 'rgba(85, 144, 239, 0.10)',
                    icon: <NightlightRound fontSize="small" />,
                    iconColor: 'rgba(0, 94, 184, 1)',
                },
            ]}
        />
    }
    tooltip
/>`;

export const VerticalBarChartWithVerticalUnderlay = (): JSX.Element => (
    <Box>
        <VerticalBarChartWithVerticalUnderlayExample />
        <CodeBlock code={codeSnippet} language="jsx" dataLine="8" />
        <CodeBlockActionButtonRow
            copyText={codeSnippet}
            url="chartComponentDocs/BarCharts/examples/VerticalBarChartWithVerticalUnderlayExample.tsx"
        />
    </Box>
);
