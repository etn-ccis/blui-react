import React, { JSX } from 'react';
import Box from '@mui/material/Box';
import { CalendarHeatmapChart } from '@brightlayer-ui/chart-components';
import { CodeBlock, CodeBlockActionButtonRow, ExampleShowcase } from '../../../shared';
import { calendarHeatmapData, calendarHeatmapYear } from '../data';

const codeSnippet = `<CalendarHeatmapChart
    data={calendarHeatmapData}
    year={2026}
    legendStyle="row"
    legendBoundaries={[400, 800, 1200]}
    unit="kW"
    tooltipValueLabel="Power"
/>`;

export const CalendarHeatmapExample = (): JSX.Element => (
    <Box>
        <ExampleShowcase sx={{ p: 0, overflowX: 'auto' }}>
            <Box sx={{ width: 1514 }}>
                <CalendarHeatmapChart
                    data={calendarHeatmapData}
                    year={calendarHeatmapYear}
                    legendStyle="row"
                    legendBoundaries={[400, 800, 1200]}
                    unit="kW"
                    tooltipValueLabel="Power"
                    width={1514}
                />
            </Box>
        </ExampleShowcase>
        <CodeBlock code={codeSnippet} language="jsx" />
        <CodeBlockActionButtonRow
            copyText={codeSnippet}
            url="chartComponentDocs/CalendarHeatmap/examples/CalendarHeatmapExample.tsx"
        />
    </Box>
);
