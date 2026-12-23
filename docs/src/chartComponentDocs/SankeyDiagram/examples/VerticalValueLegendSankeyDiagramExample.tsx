import React, { JSX } from 'react';
import Box from '@mui/material/Box';
import { SankeyDiagram } from '@brightlayer-ui/chart-components';
import { ExampleShowcase } from '../../../shared';

const nodes = [
    { id: 'grid', label: 'Grid' },
    { id: 'other_source', label: 'Others' },
    { id: 'total_energy', label: 'Total Energy Cons.' },
    { id: 'hvac', label: 'HVAC' },
    { id: 'elevator', label: 'Elevator' },
    { id: 'illumination', label: 'Illumination' },
    { id: 'access_control', label: 'Access Control' },
    { id: 'fire_protection', label: 'Fire Protection' },
    { id: 'camera', label: 'Camera' },
    { id: 'other_loads', label: 'Others' },
    { id: 'peak_cons', label: 'Peak Cons.' },
    { id: 'off_peak_cons', label: 'Off Peak Cons.' },
];

const flows = [
    { source: 'grid', target: 'total_energy', value: 7200 },
    { source: 'other_source', target: 'total_energy', value: 1800 },

    { source: 'total_energy', target: 'hvac', value: 2500 },
    { source: 'total_energy', target: 'elevator', value: 900 },
    { source: 'total_energy', target: 'illumination', value: 1500 },
    { source: 'total_energy', target: 'access_control', value: 700 },
    { source: 'total_energy', target: 'fire_protection', value: 600 },
    { source: 'total_energy', target: 'camera', value: 800 },
    { source: 'total_energy', target: 'other_loads', value: 2000 },

    { source: 'hvac', target: 'peak_cons', value: 1500 },
    { source: 'hvac', target: 'off_peak_cons', value: 1000 },

    { source: 'elevator', target: 'peak_cons', value: 540 },
    { source: 'elevator', target: 'off_peak_cons', value: 360 },

    { source: 'illumination', target: 'peak_cons', value: 600 },
    { source: 'illumination', target: 'off_peak_cons', value: 900 },

    { source: 'access_control', target: 'peak_cons', value: 280 },
    { source: 'access_control', target: 'off_peak_cons', value: 420 },

    { source: 'fire_protection', target: 'peak_cons', value: 180 },
    { source: 'fire_protection', target: 'off_peak_cons', value: 420 },

    { source: 'camera', target: 'peak_cons', value: 320 },
    { source: 'camera', target: 'off_peak_cons', value: 480 },

    { source: 'other_loads', target: 'peak_cons', value: 780 },
    { source: 'other_loads', target: 'off_peak_cons', value: 1220 },
];

export const VerticalValueLegendSankeyDiagramExample = (): JSX.Element => (
    <ExampleShowcase sx={{ justifyContent: 'center' }}>
        <Box sx={{ width: '100%' }}>
            <SankeyDiagram
                nodes={nodes}
                flow={flows}
                showLabels
                showNodeValues
                width={980}
                height={520}
                primaryValueLabel="Energy"
                primaryValueUnit="kWh"
            />
        </Box>
    </ExampleShowcase>
);
