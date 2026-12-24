import React, { JSX } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';

import { SankeyDiagram, LayoutNode, LayoutFlow } from '@brightlayer-ui/chart-components';
import { ExampleShowcase } from '../../../shared';

const nodes = [
    { id: 'grid', label: 'Grid' },
    { id: 'solar', label: 'Solar' },
    { id: 'total', label: 'Total Energy' },
    { id: 'hvac', label: 'HVAC' },
    { id: 'lighting', label: 'Lighting' },
    { id: 'equipment', label: 'Equipment' },
];

const flows = [
    { source: 'grid', target: 'total', value: 6000, secondaryValue: 2760 },
    { source: 'solar', target: 'total', value: 1500, secondaryValue: 45 },
    { source: 'total', target: 'hvac', value: 3200, secondaryValue: 1472 },
    { source: 'total', target: 'lighting', value: 2100, secondaryValue: 966 },
    { source: 'total', target: 'equipment', value: 2200, secondaryValue: 1012 },
];

// ---------------------------------------------------------------------------
// Shared row helper used in both node and flow views
// ---------------------------------------------------------------------------
const Row = ({
    label,
    value,
    unit,
    prefix = false,
}: {
    label: string;
    value: number;
    unit: string;
    prefix?: boolean;
}): JSX.Element => (
    <Box
        sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'baseline',
            gap: 2,
        }}
    >
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            {label}
        </Typography>
        <Typography variant="body2" sx={{ fontWeight: 600, color: 'text.primary' }}>
            {prefix ? `${unit} ` : ''}
            {value.toLocaleString()}
            {!prefix ? ` ${unit}` : ''}
        </Typography>
    </Box>
);

// ---------------------------------------------------------------------------
// Node tooltip content
// ---------------------------------------------------------------------------
const NodeTooltipContent = ({
    node,
    position,
}: {
    node: LayoutNode;
    position: { left: number; top: number };
}): JSX.Element => (
    <Box
        sx={{
            position: 'fixed',
            left: position.left,
            top: position.top,
            pointerEvents: 'none',
            zIndex: 9999,
            minWidth: 220,
            bgcolor: 'background.paper',
            border: `2px solid ${node.color}`,
            borderRadius: '6px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
            p: '12px 16px',
        }}
    >
        {/* Coloured header bar */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
            <Box
                sx={{
                    width: 10,
                    height: 10,
                    borderRadius: '50%',
                    bgcolor: node.color,
                    flexShrink: 0,
                }}
            />
            <Typography variant="subtitle2" sx={{ fontWeight: 700, color: node.color }}>
                {node.label}
            </Typography>
        </Box>
        <Divider sx={{ mb: 1 }} />
        <Row label="Energy" value={node.value} unit="kWh" />
        {node.secondaryValue !== undefined && <Row label="CO₂" value={node.secondaryValue} unit="kg CO₂e" />}
    </Box>
);

// ---------------------------------------------------------------------------
// Flow tooltip content
// ---------------------------------------------------------------------------
const FlowTooltipContent = ({
    flow,
    position,
}: {
    flow: LayoutFlow;
    position: { left: number; top: number };
}): JSX.Element => (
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
        <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 0.5, color: 'text.primary' }}>
            {flow.source.label}
            <Box component="span" sx={{ mx: 0.75, color: 'text.disabled' }}>
                →
            </Box>
            {flow.target.label}
        </Typography>
        <Divider sx={{ mb: 1 }} />
        <Row label="Energy transferred" value={flow.value} unit="kWh" />
        {flow.secondaryValue !== undefined && <Row label="CO₂ footprint" value={flow.secondaryValue} unit="kg CO₂e" />}
        {/* Carbon intensity derived metric */}
        {flow.secondaryValue !== undefined && flow.value > 0 && (
            <>
                <Divider sx={{ my: 1 }} />
                <Row
                    label="Carbon intensity"
                    value={Math.round((flow.secondaryValue / flow.value) * 1000) / 1000}
                    unit="kg/kWh"
                />
            </>
        )}
    </Box>
);

// ---------------------------------------------------------------------------
// Example component
// ---------------------------------------------------------------------------
export const CustomTooltipSankeyDiagramExample = (): JSX.Element => (
    <ExampleShowcase sx={{ justifyContent: 'center' }}>
        <SankeyDiagram
            nodes={nodes}
            flow={flows}
            showLabels
            width={860}
            height={400}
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
        />
    </ExampleShowcase>
);
