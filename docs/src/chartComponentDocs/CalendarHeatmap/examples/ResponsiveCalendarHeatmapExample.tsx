import React, { JSX } from 'react';
import Box from '@mui/material/Box';
import GlobalStyles from '@mui/material/GlobalStyles';
import { CalendarHeatmapChart } from '@brightlayer-ui/chart-components';
import { CodeBlock, CodeBlockActionButtonRow, ExampleShowcase } from '../../../shared';
import { calendarHeatmapData, calendarHeatmapYear } from '../data';

const codeSnippet = `<GlobalStyles
    styles={{
        ".responsive-calendar-heatmap": { maxWidth: 1100, margin: "0 auto" },
    }}
/>
<CalendarHeatmapChart
    data={calendarHeatmapData}
    year={2026}
    width="100%"
    height={260}
    tooltip={false}
    legendCount={4}
    ariaLabel="Annual demand heatmap without interactive tooltips"
    classes={{
        root: "responsive-calendar-heatmap",
    }}
/>`;

export const ResponsiveCalendarHeatmapExample = (): JSX.Element => (
    <Box>
        <GlobalStyles
            styles={{
                '.responsive-calendar-heatmap': {
                    maxWidth: 1100,
                    margin: '0 auto',
                },
            }}
        />
        <ExampleShowcase sx={{ p: 0, overflowX: 'auto' }}>
            <CalendarHeatmapChart
                data={calendarHeatmapData}
                year={calendarHeatmapYear}
                width="100%"
                height={260}
                tooltip={false}
                legendCount={4}
                ariaLabel="Annual demand heatmap without interactive tooltips"
                classes={{
                    root: 'responsive-calendar-heatmap',
                }}
            />
        </ExampleShowcase>
        <CodeBlock code={codeSnippet} language="jsx" />
        <CodeBlockActionButtonRow
            copyText={codeSnippet}
            url="chartComponentDocs/CalendarHeatmap/examples/ResponsiveCalendarHeatmapExample.tsx"
        />
    </Box>
);
