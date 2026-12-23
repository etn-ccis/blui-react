import React, { JSX } from 'react';
import Box from '@mui/material/Box';
import Description from '@mui/icons-material/Description';
import { CalendarHeatmapChart, CalendarHeatmapChartProps } from '@brightlayer-ui/chart-components';
import { CodeBlock, CodeBlockActionButtonRow, ExampleShowcase } from '../../../shared';

const codeSnippet = `<CalendarHeatmapChart
    data={[]}
    year={2026}
  legendCount={4}
    tooltip={false}
    width={620}
    height={300}
    emptyStateProps={{
      icon: <Description />,
        title: "No Data Available",
        description: "Choose another year or connect a data source.",
    }}
/>`;

const emptyStateProps: NonNullable<CalendarHeatmapChartProps['emptyStateProps']> = {
    icon: <Description />,
    title: 'No Data Available',
    description: 'Choose another year or connect a data source.',
};

export const EmptyStateCalendarHeatmapExample = (): JSX.Element => (
    <Box>
        <ExampleShowcase sx={{ p: 0, overflowX: 'auto' }}>
            <Box sx={{ width: 620, mx: 'auto' }}>
                <CalendarHeatmapChart
                    data={[]}
                    year={2026}
                    legendCount={4}
                    tooltip={false}
                    width={620}
                    height={300}
                    emptyStateProps={emptyStateProps}
                />
            </Box>
        </ExampleShowcase>
        <CodeBlock code={codeSnippet} language="jsx" />
        <CodeBlockActionButtonRow
            copyText={codeSnippet}
            url="chartComponentDocs/CalendarHeatmap/examples/EmptyStateCalendarHeatmapExample.tsx"
        />
    </Box>
);
