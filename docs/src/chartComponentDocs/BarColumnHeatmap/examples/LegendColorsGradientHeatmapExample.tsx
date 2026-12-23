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
    legendStyle="gradient"
    legendCount={4}
    legendColors={[
      '#C2130E',
      { opacity: 0.75 },
      { color: '#F0CB2F', opacity: 0.65 },
      null,
    ]}
    unit="kW"
    tooltipValueLabel="Power"
/>`;

export const LegendColorsGradientHeatmapExample = (): JSX.Element => (
    <Box>
        <ExampleShowcase sx={{ justifyContent: 'center' }}>
            <BarColumnHeatmapChart
                data={barColumnHeatmapData}
                xAxisLabels={heatmapDays}
                yAxisLabels={heatmapHours}
                xAxisLabelFormatter={(day) => day.charAt(0)}
                legendStyle="gradient"
                legendCount={4}
                legendColors={['#C2130E', { opacity: 0.75 }, { color: '#F0CB2F', opacity: 0.65 }, null]}
                unit="kW"
                tooltipValueLabel="Power"
            />
        </ExampleShowcase>
        <CodeBlock code={codeSnippet} language="jsx" />
        <CodeBlockActionButtonRow
            copyText={codeSnippet}
            url="chartComponentDocs/BarColumnHeatmap/examples/LegendColorsGradientHeatmapExample.tsx"
        />
    </Box>
);
