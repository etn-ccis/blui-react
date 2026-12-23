import React, { JSX } from 'react';
import Box from '@mui/material/Box';
import { BarColumnHeatmapChart } from '@brightlayer-ui/chart-components';
import { CodeBlock, CodeBlockActionButtonRow, ExampleShowcase } from '../../../shared';
import { barColumnHeatmapData, heatmapDays, heatmapHours } from '../data';

const shortDays = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
const shortDayData = barColumnHeatmapData.map((point) => ({
    ...point,
    x: shortDays[heatmapDays.indexOf(String(point.x))],
}));

const codeSnippet = `const shortDays = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const shortDayData = barColumnHeatmapData.map((point) => ({
    ...point,
    x: shortDays[heatmapDays.indexOf(String(point.x))],
}));

<BarColumnHeatmapChart
    data={shortDayData}
    xAxisLabels={shortDays}
    yAxisLabels={heatmapHours}
    xAxisTooltipLabels={heatmapDays.map((day) => day.substring(0, 3))}
    xAxisLabelFormatter={(label) => label.toUpperCase()}
    yAxisLabelFormatter={(label) => label.replace(" ", "_")}
    unit="$"
    unitPrefix
    legendBoundaries={[500, 1000, 1500]}
    tooltipValueLabel="Energy cost"
/>`;

export const AxisFormattingHeatmapExample = (): JSX.Element => (
    <Box>
        <ExampleShowcase sx={{ justifyContent: 'center' }}>
            <BarColumnHeatmapChart
                data={shortDayData}
                xAxisLabels={shortDays}
                yAxisLabels={heatmapHours}
                xAxisTooltipLabels={heatmapDays.map((day) => day.substring(0, 3))}
                xAxisLabelFormatter={(label) => label.toUpperCase()}
                yAxisLabelFormatter={(label) => label.replace(' ', '_')}
                unit="$"
                unitPrefix
                legendBoundaries={[500, 1000, 1500]}
                tooltipValueLabel="Energy cost"
            />
        </ExampleShowcase>
        <CodeBlock code={codeSnippet} language="jsx" />
        <CodeBlockActionButtonRow
            copyText={codeSnippet}
            url="chartComponentDocs/BarColumnHeatmap/examples/AxisFormattingHeatmapExample.tsx"
        />
    </Box>
);
