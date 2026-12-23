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
    legendBoundaries={[1200, 2400, 3600]}
    legendColors={[
        '#C2130E',
        { opacity: 0.75 },
        { color: '#F0CB2F', opacity: 0.65 },
        null,
    ]}
    legendLabels={['Danger', 'High risk', 'Vulnerable', 'Default safe']}
    unit="kW"
    tooltipValueLabel="Power"
/>`;

export const LegendColorsHeatmapExample = (): JSX.Element => (
    <Box>
        <ExampleShowcase sx={{ justifyContent: 'center' }}>
            <BarColumnHeatmapChart
                data={barColumnHeatmapData}
                xAxisLabels={heatmapDays}
                yAxisLabels={heatmapHours}
                xAxisLabelFormatter={(day) => day.charAt(0)}
                legendBoundaries={[1200, 2400, 3600]}
                legendColors={['#C2130E', { opacity: 0.75 }, { color: '#F0CB2F', opacity: 0.65 }, null]}
                legendLabels={['Danger', 'High risk', 'Vulnerable', 'Default safe']}
                unit="kW"
                tooltipValueLabel="Power"
            />
        </ExampleShowcase>
        <CodeBlock code={codeSnippet} language="jsx" />
        <CodeBlockActionButtonRow
            copyText={codeSnippet}
            url="chartComponentDocs/BarColumnHeatmap/examples/LegendColorsHeatmapExample.tsx"
        />
    </Box>
);
