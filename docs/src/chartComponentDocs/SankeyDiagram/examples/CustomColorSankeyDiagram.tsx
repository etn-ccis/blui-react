import React, { JSX } from 'react';
import Box from '@mui/material/Box';
import { CodeBlock, CodeBlockActionButtonRow } from '../../../shared';
import { CustomColorSankeyDiagramExample } from './CustomColorSankeyDiagramExample';

const codeSnippet = `// One color per level — index 0 = Level 1, index 1 = Level 2, …
const levelColors = [
    "#7B2D8B", // Level 1 — Energy Sources
    "#C0392B", // Level 2 — Plant Total
    "#1A7A6E", // Level 3 — Areas
    "#D4770A", // Level 4 — Sub-areas
    "#376890", // Level 5 — Sub-units
];

// Override tooltip text color to theme primary
<GlobalStyles
    styles={(theme) => ({
        ".my-sankey-tooltip": {
            "& *": { color: \`\${theme.vars?.palette.primary.main ?? theme.palette.primary.main} !important\` },
        },
    })}
/>
<SankeyDiagram
    nodes={simpleSankeyNodes}
    flow={simpleSankeyFlows}
    levelColors={levelColors}
    showLabels
    height={480}
    width={860}
    primaryValueLabel="Energy"
    primaryValueUnit="kWh"
    classes={{ tooltip: "my-sankey-tooltip" }}
/>`;

export const CustomColorSankeyDiagram = (): JSX.Element => (
    <Box>
        <CustomColorSankeyDiagramExample />
        <CodeBlock code={codeSnippet} language="jsx" dataLine="11-17" />
        <CodeBlockActionButtonRow
            copyText={codeSnippet}
            url="chartComponentDocs/SankeyDiagram/examples/CustomColorSankeyDiagramExample.tsx"
        />
    </Box>
);
