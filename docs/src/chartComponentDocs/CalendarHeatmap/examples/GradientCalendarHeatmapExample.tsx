import React, { JSX } from 'react';
import Box from '@mui/material/Box';
import { CalendarHeatmapChart } from '@brightlayer-ui/chart-components';
import { CodeBlock, CodeBlockActionButtonRow, ExampleShowcase } from '../../../shared';
import { calendarHeatmapData, calendarHeatmapYear } from '../data';

const codeSnippet = `<CalendarHeatmapChart
    data={calendarHeatmapData}
    year={2026}
  legendCount={4}
    legendStyle="gradient"
    gradientPosition="right"
    gradientBarWidth={8}
    unit="kW"
    tooltipValueLabel="Power"
/>`;

export const GradientCalendarHeatmapExample = (): JSX.Element => (
    <Box>
        <ExampleShowcase sx={{ p: 0, overflowX: 'auto' }}>
            <Box sx={{ width: 1514 }}>
                <CalendarHeatmapChart
                    data={calendarHeatmapData}
                    year={calendarHeatmapYear}
                    legendCount={4}
                    legendStyle="gradient"
                    gradientPosition="right"
                    gradientBarWidth={8}
                    unit="kW"
                    tooltipValueLabel="Power"
                    width={1514}
                />
            </Box>
        </ExampleShowcase>
        <CodeBlock code={codeSnippet} language="jsx" />
        <CodeBlockActionButtonRow
            copyText={codeSnippet}
            url="chartComponentDocs/CalendarHeatmap/examples/GradientCalendarHeatmapExample.tsx"
        />
    </Box>
);
