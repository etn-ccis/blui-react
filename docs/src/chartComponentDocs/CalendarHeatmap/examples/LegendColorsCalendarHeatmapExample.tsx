import React, { JSX } from 'react';
import Box from '@mui/material/Box';
import { CalendarHeatmapChart } from '@brightlayer-ui/chart-components';
import { CodeBlock, CodeBlockActionButtonRow, ExampleShowcase } from '../../../shared';
import { calendarHeatmapData, calendarHeatmapYear } from '../data';

const legendColors = ['#C2130E', { opacity: 0.75 }, { color: '#F0CB2F', opacity: 0.65 }, null];

const codeSnippet = `<CalendarHeatmapChart
    data={calendarHeatmapData}
    year={2026}
    legendBoundaries={[500, 1000, 1500]}
    legendColors={[
        "#C2130E",
        { opacity: 0.75 },
        { color: "#F0CB2F", opacity: 0.65 },
        null,
    ]}
    legendLabels={["Critical", "High", "Elevated", "Normal"]}
    unit="kW"
    tooltipValueLabel="Power"
/>`;

export const LegendColorsCalendarHeatmapExample = (): JSX.Element => (
    <Box>
        <ExampleShowcase sx={{ p: 0, overflowX: 'auto' }}>
            <Box sx={{ width: 1514 }}>
                <CalendarHeatmapChart
                    data={calendarHeatmapData}
                    year={calendarHeatmapYear}
                    legendBoundaries={[500, 1000, 1500]}
                    legendColors={legendColors}
                    legendLabels={['Critical', 'High', 'Elevated', 'Normal']}
                    unit="kW"
                    tooltipValueLabel="Power"
                    width={1514}
                />
            </Box>
        </ExampleShowcase>
        <CodeBlock code={codeSnippet} language="jsx" />
        <CodeBlockActionButtonRow
            copyText={codeSnippet}
            url="chartComponentDocs/CalendarHeatmap/examples/LegendColorsCalendarHeatmapExample.tsx"
        />
    </Box>
);
