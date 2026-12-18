import React, { JSX } from 'react';
import Box from '@mui/material/Box';
import { CodeBlock, CodeBlockActionButtonRow } from '../../../shared';
import { CustomTooltipSankeyDiagramExample } from './CustomTooltipSankeyDiagramExample';

const codeSnippet = `import { SankeyDiagram, LayoutNode, LayoutFlow } from '@blui-community/bl-charts-components';

// Minimal sub-components for node and flow hover states.
// They receive the pre-computed viewport-safe position from the context
// and are responsible for their own sizing, background, and layout.
// Use MUI sx string tokens (e.g. 'background.paper', 'text.primary') instead
// of interpolating theme.palette.* values — with CssVarsProvider, the latter
// always returns the light-mode hex, while sx tokens resolve to CSS variables
// that follow the active color scheme automatically.

const NodeTooltipContent = ({ node, position }) => (
    <Box
        sx={{
            position: 'fixed',
            left: position.left,
            top: position.top,
            pointerEvents: 'none',
            zIndex: 9999,
            minWidth: 220,
            bgcolor: 'background.paper',
            border: \`2px solid \${node.color}\`,
            borderRadius: '6px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
            p: '12px 16px',
        }}
    >
        <Typography variant="subtitle2" sx={{ fontWeight: 700, color: node.color }}>
            {node.label}
        </Typography>
        <Divider sx={{ my: 1 }} />
        <Row label="Energy" value={node.value} unit="kWh" />
        {node.secondaryValue !== undefined && (
            <Row label="CO₂" value={node.secondaryValue} unit="kg CO₂e" />
        )}
    </Box>
);

const FlowTooltipContent = ({ flow, position }) => (
    <Box
        sx={{
            position: 'fixed',
            left: position.left,
            top: position.top,
            pointerEvents: 'none',
            zIndex: 9999,
            minWidth: 240,
            bgcolor: 'background.paper',
            border: '1px dashed',
            borderColor: 'divider',
            borderRadius: '6px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
            p: '12px 16px',
        }}
    >
        <Typography variant="subtitle2" sx={{ fontWeight: 700, color: 'text.primary' }}>
            {flow.source.label}
            <Box component="span" sx={{ mx: 0.75, color: 'text.disabled' }}>→</Box>
            {flow.target.label}
        </Typography>
        <Divider sx={{ my: 1 }} />
        <Row label="Energy transferred" value={flow.value} unit="kWh" />
        {flow.secondaryValue !== undefined && (
            <Row label="CO₂ footprint" value={flow.secondaryValue} unit="kg CO₂e" />
        )}
        {/* Derived metric — only possible with a custom tooltip */}
        {flow.secondaryValue !== undefined && flow.value > 0 && (
            <Row
                label="Carbon intensity"
                value={Math.round((flow.secondaryValue / flow.value) * 1000) / 1000}
                unit="kg/kWh"
            />
        )}
    </Box>
);

<SankeyDiagram
    nodes={nodes}
    flow={flows}
    showLabels
    primaryValueLabel="Energy"
    primaryValueUnit="kWh"
    secondaryValueLabel="CO₂"
    secondaryValueUnit="kg CO₂e"
    tooltipContent={(ctx) =>
        ctx.type === 'node' ? (
            <NodeTooltipContent node={ctx.node} position={ctx.position} />
        ) : (
            <FlowTooltipContent flow={ctx.flow} position={ctx.position} />
        )
    }
/>`;

export const CustomTooltipSankeyDiagram = (): JSX.Element => (
    <Box>
        <CustomTooltipSankeyDiagramExample />
        <CodeBlock code={codeSnippet} language="jsx" dataLine="82-92" />
        <CodeBlockActionButtonRow
            copyText={codeSnippet}
            url="componentDocs/SankeyDiagram/examples/CustomTooltipSankeyDiagramExample.tsx"
        />
    </Box>
);
