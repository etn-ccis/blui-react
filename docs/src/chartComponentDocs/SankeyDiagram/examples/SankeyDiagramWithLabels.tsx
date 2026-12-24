import React, { JSX } from 'react';
import Box from '@mui/material/Box';
import { CodeBlock, CodeBlockActionButtonRow } from '../../../shared';
import { SankeyDiagramWithLabelsExample } from './SankeyDiagramWithLabelsExample';

const codeSnippet = `import { sankeyNodes, sankeyFlows } from './data/SankeyDiagramData';

<SankeyDiagram
    nodes={sankeyNodes}
    flow={sankeyFlows}
    showLabels
    primaryValueLabel="Energy"
    primaryValueUnit="kWh"
    secondaryValueLabel="CO₂ Footprint"
    secondaryValueUnit="kg CO₂e"
/>`;

export const SankeyDiagramWithLabels = (): JSX.Element => (
    <Box>
        <SankeyDiagramWithLabelsExample />
        <CodeBlock code={codeSnippet} language="jsx" dataLine="4" />
        <CodeBlockActionButtonRow
            copyText={codeSnippet}
            url="chartComponentDocs/SankeyDiagram/examples/SankeyDiagramWithLabelsExample.tsx"
        />
    </Box>
);
