import React, { JSX } from 'react';
import { BarColumnHeatmapChart } from '@brightlayer-ui/chart-components';
import { CodeBlock, CodeBlockActionButtonRow, ExampleShowcase } from '../../../shared';

const codeSnippet = `<BarColumnHeatmapChart
    data={[]}
    width={620}
    height={300}
    legendBoundaries={[200, 600, 1000]}
    tooltipValueLabel="Power"
/>`;

export const EmptyStateHeatmapExample = (): JSX.Element => (
    <>
        <ExampleShowcase sx={{ justifyContent: 'center', display: 'flex' }}>
            <BarColumnHeatmapChart
                data={[]}
                width={620}
                height={300}
                legendBoundaries={[200, 600, 1000]}
                tooltipValueLabel="Power"
            />
        </ExampleShowcase>
        <CodeBlock code={codeSnippet} language="jsx" />
        <CodeBlockActionButtonRow
            copyText={codeSnippet}
            url="chartComponentDocs/BarColumnHeatmap/examples/EmptyStateHeatmapExample.tsx"
        />
    </>
);
