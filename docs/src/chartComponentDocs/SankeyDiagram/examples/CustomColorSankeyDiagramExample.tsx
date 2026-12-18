import React, { JSX } from 'react';
import { GlobalStyles } from '@mui/material';
import { ExampleShowcase } from '../../../shared';
import { SankeyDiagram } from '@brightlayer-ui/chart-components';
import { simpleSankeyNodes, simpleSankeyFlows } from '../../data/SankeyDiagramData';

// One color per level (column). Index 0 = Level 1, index 1 = Level 2, etc.
const levelColors = [
    '#7B2D8B', // Level 1 — Energy Sources  (purple)
    '#C0392B', // Level 2 — Plant Total      (red)
    '#1A7A6E', // Level 3 — Areas            (dark teal)
    '#D4770A', // Level 4 — Sub-areas        (burnt orange)
    '#376890', // Level 5 — Sub-units        (steel blue)
];

export const CustomColorSankeyDiagramExample = (): JSX.Element => (
    <ExampleShowcase sx={{ justifyContent: 'center' }}>
        {/* Override tooltip text color to theme primary */}
        <GlobalStyles
            styles={(theme) => ({
                '.my-sankey-tooltip': {
                    '& *': {
                        color: `${theme.vars?.palette.primary.main ?? theme.palette.primary.main} !important`,
                    },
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
            classes={{ tooltip: 'my-sankey-tooltip' }}
        />
    </ExampleShowcase>
);
