import React, { JSX } from 'react';
import Box from '@mui/material/Box';
import { CalendarHeatmapChart } from '@brightlayer-ui/chart-components';
import { CodeBlock, CodeBlockActionButtonRow, ExampleShowcase } from '../../../shared';
import { calendarHeatmapData, calendarHeatmapYear } from '../data';

const fullMonthNames = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
];

const codeSnippet = `<CalendarHeatmapChart
    data={calendarHeatmapData}
    year={2026}
  legendCount={4}
    yAxisLabelFormatter={(label) => label.slice(0, 3)}
    xAxisLabelFormatter={(_label, index) => fullMonthNames[index]}
    unit="$"
    unitPrefix
    tooltipValueLabel="Cost"
/>`;

export const AxisFormattingCalendarHeatmapExample = (): JSX.Element => (
    <Box>
        <ExampleShowcase sx={{ p: 0, overflowX: 'auto' }}>
            <Box sx={{ width: 1514 }}>
                <CalendarHeatmapChart
                    data={calendarHeatmapData}
                    year={calendarHeatmapYear}
                    legendCount={4}
                    yAxisLabelFormatter={(label) => label.slice(0, 3)}
                    xAxisLabelFormatter={(_label, index) => fullMonthNames[index]}
                    unit="$"
                    unitPrefix
                    tooltipValueLabel="Cost"
                    width={1514}
                />
            </Box>
        </ExampleShowcase>
        <CodeBlock code={codeSnippet} language="jsx" />
        <CodeBlockActionButtonRow
            copyText={codeSnippet}
            url="chartComponentDocs/CalendarHeatmap/examples/AxisFormattingCalendarHeatmapExample.tsx"
        />
    </Box>
);
