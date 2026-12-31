import React, { JSX } from 'react';
import Box from '@mui/material/Box';
import { BarColumnHeatmapChart, BarColumnHeatmapDataPoint } from '@brightlayer-ui/chart-components';
import { CodeBlock, CodeBlockActionButtonRow, ExampleShowcase } from '../../../shared';

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const years = [2024, 2025, 2026];
const monthlyValues = [
    [48, 52, 61, 69, 78, 86, 94, 91, 82, 70, 59, 51],
    [53, 57, 65, 74, 82, 91, 98, 96, 87, 75, 63, 55],
    [56, 60, 68, 77, 85, 94, 100, 97, 89, 79, 67, 58],
];

const monthlyYearData: BarColumnHeatmapDataPoint[] = years.flatMap((year, yearIndex) =>
    months.map((month, monthIndex) => ({
        x: month,
        y: year,
        value: monthlyValues[yearIndex][monthIndex],
    }))
);

const codeSnippet = `const months = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];
const years = [2024, 2025, 2026];
const monthlyValues = [
    [48, 52, 61, 69, 78, 86, 94, 91, 82, 70, 59, 51],
    [53, 57, 65, 74, 82, 91, 98, 96, 87, 75, 63, 55],
    [56, 60, 68, 77, 85, 94, 100, 97, 89, 79, 67, 58],
];

const monthlyYearData = years.flatMap((year, yearIndex) =>
    months.map((month, monthIndex) => ({
        x: month,
        y: year,
        value: monthlyValues[yearIndex][monthIndex],
    }))
);

<BarColumnHeatmapChart
    data={monthlyYearData}
    xAxisLabels={months}
    yAxisLabels={years}
    height={220}
    legendBoundaries={[25, 50, 75]}
    legendLabels={["75-100%", "50-75%", "25-50%", "0-25%"]}
    tooltipValueLabel="Utilization"
    unit="%"
    columnGap={12}
/>`;

export const MonthlyYearHeatmapExample = (): JSX.Element => (
    <Box>
        <ExampleShowcase sx={{ justifyContent: 'center' }}>
            <BarColumnHeatmapChart
                data={monthlyYearData}
                xAxisLabels={months}
                yAxisLabels={years}
                height={220}
                legendBoundaries={[25, 50, 75]}
                legendLabels={['75-100%', '50-75%', '25-50%', '0-25%']}
                tooltipValueLabel="Utilization"
                unit="%"
                columnGap={12}
            />
        </ExampleShowcase>
        <CodeBlock code={codeSnippet} language="jsx" />
        <CodeBlockActionButtonRow
            copyText={codeSnippet}
            url="chartComponentDocs/BarColumnHeatmap/examples/MonthlyYearHeatmapExample.tsx"
        />
    </Box>
);
