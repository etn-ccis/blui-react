import React, { JSX } from 'react';
import Box from '@mui/material/Box';
import { BarColumnHeatmapChart } from '@brightlayer-ui/chart-components';
import { CodeBlock, CodeBlockActionButtonRow, ExampleShowcase } from '../../../shared';
import { barColumnHeatmapData, heatmapDays, heatmapHours } from '../data';

const codeSnippet = `<BarColumnHeatmapChart
    data={barColumnHeatmapData}
    xAxisLabels={heatmapDays}
    yAxisLabels={heatmapHours}
    xAxisLabelFormatter={(day) => day.slice(0, 2)}
    legendStyle="gradient"
    legendCount={4}
    gradientPosition="right"
    gradientBarWidth={8}
    gradientGap={40}
    unit="kW"
    tooltipValueLabel="Power"
/>`;

export const GradientLegendHeatmapExample = (): JSX.Element => (
    <Box>
        <ExampleShowcase sx={{ justifyContent: 'center' }}>
            <BarColumnHeatmapChart
                data={barColumnHeatmapData}
                xAxisLabels={heatmapDays}
                yAxisLabels={heatmapHours}
                xAxisLabelFormatter={(day) => day.slice(0, 2)}
                legendStyle="gradient"
                legendCount={4}
                gradientPosition="right"
                gradientBarWidth={8}
                gradientGap={40}
                unit="kW"
                tooltipValueLabel="Power"
            />
        </ExampleShowcase>
        <CodeBlock code={codeSnippet} language="jsx" />
        <CodeBlockActionButtonRow
            copyText={codeSnippet}
            url="chartComponentDocs/BarColumnHeatmap/examples/GradientLegendHeatmapExample.tsx"
        />
    </Box>
);
