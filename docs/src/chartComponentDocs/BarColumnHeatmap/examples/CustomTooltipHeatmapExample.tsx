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
    legendBoundaries={[400, 800, 1200]}
    unit="kW"
    tooltipValueLabel="Power"
    tooltipFormatter={({ xLabel, yLabel, formattedValue, color }) =>
      \`<div style="min-width:180px">
        <strong>\${xLabel} at \${yLabel}</strong>
        <div style="margin-top:8px;border-left:4px solid \${color};padding-left:8px">
          Peak load: \${formattedValue}
        </div>
        </div>\`
    }
/>`;

export const CustomTooltipHeatmapExample = (): JSX.Element => (
    <Box>
        <ExampleShowcase sx={{ justifyContent: 'center' }}>
            <BarColumnHeatmapChart
                data={barColumnHeatmapData}
                xAxisLabels={heatmapDays}
                yAxisLabels={heatmapHours}
                xAxisLabelFormatter={(day) => day.charAt(0)}
                legendBoundaries={[400, 800, 1200]}
                unit="kW"
                tooltipValueLabel="Power"
                tooltipFormatter={({ xLabel, yLabel, formattedValue, color }) =>
                    `<div style="min-width:180px">
            <strong>${xLabel} at ${yLabel}</strong>
            <div style="margin-top:8px;border-left:4px solid ${color};padding-left:8px">
              Peak load: ${formattedValue}
            </div>
          </div>`
                }
            />
        </ExampleShowcase>
        <CodeBlock code={codeSnippet} language="jsx" />
        <CodeBlockActionButtonRow
            copyText={codeSnippet}
            url="chartComponentDocs/BarColumnHeatmap/examples/CustomTooltipHeatmapExample.tsx"
        />
    </Box>
);
