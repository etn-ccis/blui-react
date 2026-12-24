import React, { JSX } from 'react';
import Box from '@mui/material/Box';
import { CodeBlock, CodeBlockActionButtonRow } from '../../../shared';
import { VerticalValueLegendSankeyDiagramExample } from './VerticalValueLegendSankeyDiagramExample';

const codeSnippet = `<SankeyDiagram
    nodes={nodes}
    flow={flows}
    showLabels
    showNodeValues
    width={980}
    height={520}
    primaryValueLabel="Energy"
    primaryValueUnit="kWh"
/>`;

export const VerticalValueLegendSankeyDiagram = (): JSX.Element => (
    <Box>
        <VerticalValueLegendSankeyDiagramExample />
        <CodeBlock code={codeSnippet} language="jsx" />
        <CodeBlockActionButtonRow
            copyText={codeSnippet}
            url="chartComponentDocs/SankeyDiagram/examples/VerticalValueLegendSankeyDiagramExample.tsx"
        />
    </Box>
);
