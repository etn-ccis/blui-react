import React, { JSX } from 'react';
import Box from '@mui/material/Box';
import { BarColumnHeatmapChart } from '@brightlayer-ui/chart-components';
import { CodeBlock, CodeBlockActionButtonRow, ExampleShowcase } from '../../../shared';
import { barColumnHeatmapData, heatmapDays, heatmapHours } from '../data';

const codeSnippet = `<BarColumnHeatmapChart
    data={barColumnHeatmapData}
    xAxisLabels={heatmapDays}
    yAxisLabels={heatmapHours}
    xAxisLabelFormatter={(day) => day.charAt(0)}
    legendBoundaries={[300, 600, 900, 1200, 1600]}
    legendLabels={["Very high", "High", "Elevated", "Moderate", "Low", "Very low"]}
    unit="kW"
    tooltipValueLabel="Power"
/>`;

export const BucketBoundariesHeatmapExample = (): JSX.Element => (
    <Box>
        <ExampleShowcase sx={{ justifyContent: 'center' }}>
            <BarColumnHeatmapChart
                data={barColumnHeatmapData}
                xAxisLabels={heatmapDays}
                yAxisLabels={heatmapHours}
                xAxisLabelFormatter={(day) => day.charAt(0)}
                legendBoundaries={[300, 600, 900, 1200, 1600]}
                legendLabels={['Very high', 'High', 'Elevated', 'Moderate', 'Low', 'Very low']}
                unit="kW"
                tooltipValueLabel="Power"
            />
        </ExampleShowcase>
        <CodeBlock code={codeSnippet} language="jsx" />
        <CodeBlockActionButtonRow
            copyText={codeSnippet}
            url="chartComponentDocs/BarColumnHeatmap/examples/BucketBoundariesHeatmapExample.tsx"
        />
    </Box>
);
