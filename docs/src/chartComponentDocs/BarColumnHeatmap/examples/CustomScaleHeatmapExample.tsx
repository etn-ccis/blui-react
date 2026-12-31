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
    legendBoundaries={[600, 1400]}
    legendLabels={["High demand", "Typical demand", "Low demand"]}
    color="#00998F"
    cornerRadius={4}
    columnGap={16}
    cellGap={8}
    unit="kW"
    tooltipValueLabel="Power"
/>`;

export const CustomScaleHeatmapExample = (): JSX.Element => (
    <Box>
        <ExampleShowcase sx={{ justifyContent: 'center' }}>
            <BarColumnHeatmapChart
                data={barColumnHeatmapData}
                xAxisLabels={heatmapDays}
                yAxisLabels={heatmapHours}
                xAxisLabelFormatter={(day) => day.charAt(0)}
                legendBoundaries={[600, 1400]}
                legendLabels={['High demand', 'Typical demand', 'Low demand']}
                color="#00998F"
                cornerRadius={4}
                columnGap={16}
                cellGap={8}
                unit="kW"
                tooltipValueLabel="Power"
            />
        </ExampleShowcase>
        <CodeBlock code={codeSnippet} language="jsx" />
        <CodeBlockActionButtonRow
            copyText={codeSnippet}
            url="chartComponentDocs/BarColumnHeatmap/examples/CustomScaleHeatmapExample.tsx"
        />
    </Box>
);
