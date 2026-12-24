import React, { JSX } from 'react';
import Box from '@mui/material/Box';
import GlobalStyles from '@mui/material/GlobalStyles';
import { BarColumnHeatmapChart } from '@brightlayer-ui/chart-components';
import { CodeBlock, CodeBlockActionButtonRow, ExampleShowcase } from '../../../shared';
import { barColumnHeatmapData } from '../data';

const codeSnippet = `<GlobalStyles
    styles={{
        ".compact-heatmap": { maxWidth: 760, margin: "0 auto" },
    }}
/>
<BarColumnHeatmapChart
    data={barColumnHeatmapData}
    width="100%"
    height={342}
    tooltip={false}
    legendBoundaries={[200, 600, 1000]}
    ariaLabel="Weekly demand heatmap without interactive tooltips"
    classes={{
        root: "compact-heatmap",
    }}
/>`;

export const ResponsiveHeatmapExample = (): JSX.Element => (
    <Box>
        <GlobalStyles
            styles={{
                '.compact-heatmap': { maxWidth: 760, margin: '0 auto' },
            }}
        />
        <ExampleShowcase>
            <BarColumnHeatmapChart
                data={barColumnHeatmapData}
                width="100%"
                height={342}
                tooltip={false}
                legendBoundaries={[200, 600, 1000]}
                ariaLabel="Weekly demand heatmap without interactive tooltips"
                classes={{
                    root: 'compact-heatmap',
                }}
            />
        </ExampleShowcase>
        <CodeBlock code={codeSnippet} language="jsx" />
        <CodeBlockActionButtonRow
            copyText={codeSnippet}
            url="chartComponentDocs/BarColumnHeatmap/examples/ResponsiveHeatmapExample.tsx"
        />
    </Box>
);
