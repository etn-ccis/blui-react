import type { SankeyNode, SankeyFlow } from '@blui-community/bl-charts-components';

/**
 * Sankey Diagram data — Plant Energy Consumption Flow
 *
 * Five-level energy hierarchy:
 *   L1  Energy sources  (Grid, Generator, Solar, Other)                  4 nodes
 *   L2  Plant total     (Plant Energy Cons.)                              1 node
 *   L3  Areas           (R&D Laboratory, VI Workshop ×2,
 *                        XXX Product Line, Power Distribution)            5 nodes
 *   L4  Sub-areas       (2× R&D, 1× VI-A, 2× XXX, 1× VI-B,
 *                        1× Power)                                       6 nodes  ← wait, actually:
 *                        rd_lab→2, vi_workshop_a→1, xxx→2,
 *                        vi_workshop_b→1, power_distribution→1  = 7... let's keep 6:
 *                        rd_lab→2, vi_workshop_a→1, xxx→1,
 *                        vi_workshop_b→1, power_distribution→1  = 6 nodes
 *   L5  Sub-units                                                        15 nodes
 *
 * Flows only exist between consecutive levels: L1→L2, L2→L3, L3→L4, L4→L5.
 * Every node has at least one outgoing flow — nothing ends before L5.
 * Values are in kWh.  Total flow = 9 000 kWh.
 */

export const sankeyNodes: SankeyNode[] = [
    // Level 1 — Energy Sources
    { id: 'grid', label: 'Grid' },
    { id: 'generator', label: 'Generator' },
    { id: 'solar', label: 'Solar' },
    { id: 'other', label: 'Other' },

    // Level 2 — Plant Total
    { id: 'plant_energy', label: 'Plant Energy Cons.' },

    // Level 3 — Areas
    { id: 'rd_lab', label: 'R&D Laboratory' },
    { id: 'vi_workshop_a', label: 'VI Workshop' },
    { id: 'xxx_product_line', label: 'XXX Product Line' },
    { id: 'vi_workshop_b', label: 'VI Workshop' },
    { id: 'power_distribution', label: 'Power Distribution' },

    // Level 4 — Sub-areas (6 total; every L3 node feeds at least one)
    { id: 'rd_lab_4a', label: 'R&D Laboratory 1' }, // ← rd_lab
    { id: 'rd_lab_4b', label: 'R&D Laboratory 2' }, // ← rd_lab
    { id: 'vi_ws_a_4a', label: 'VI Workshop A' }, // ← vi_workshop_a
    { id: 'xxx_4a', label: 'XXX Product Line 1' }, // ← xxx_product_line
    { id: 'vi_ws_b_4a', label: 'VI Workshop B' }, // ← vi_workshop_b
    { id: 'power_4a', label: 'Power Distribution' }, // ← power_distribution

    // Level 5 — Sub-units (15 total; every L4 node feeds at least one)
    { id: 'rd_5a', label: 'R&D Laboratory A' }, // ← rd_lab_4a
    { id: 'rd_5b', label: 'R&D Laboratory B' }, // ← rd_lab_4a
    { id: 'rd_5c', label: 'R&D Laboratory C' }, // ← rd_lab_4a
    { id: 'rd_5d', label: 'R&D Laboratory D' }, // ← rd_lab_4b
    { id: 'rd_5e', label: 'R&D Laboratory E' }, // ← rd_lab_4b
    { id: 'vi_a_5a', label: 'VI Workshop A-1' }, // ← vi_ws_a_4a
    { id: 'vi_a_5b', label: 'VI Workshop A-2' }, // ← vi_ws_a_4a
    { id: 'vi_a_5c', label: 'VI Workshop A-3' }, // ← vi_ws_a_4a
    { id: 'xxx_5a', label: 'XXX Product 1A' }, // ← xxx_4a
    { id: 'xxx_5b', label: 'XXX Product 1B' }, // ← xxx_4a
    { id: 'xxx_5c', label: 'XXX Product 1C' }, // ← xxx_4a
    { id: 'vi_b_5a', label: 'VI Workshop B-1' }, // ← vi_ws_b_4a
    { id: 'vi_b_5b', label: 'VI Workshop B-2' }, // ← vi_ws_b_4a
    { id: 'power_5a', label: 'Power Dist. A' }, // ← power_4a
    { id: 'power_5b', label: 'Power Dist. B' }, // ← power_4a
];

export const sankeyFlows: SankeyFlow[] = [
    // L1 → L2  (secondaryValue = kg CO₂e)
    { source: 'grid', target: 'plant_energy', value: 5000, secondaryValue: 2300 },
    {
        source: 'generator',
        target: 'plant_energy',
        value: 2000,
        secondaryValue: 1200,
    },
    { source: 'solar', target: 'plant_energy', value: 1500, secondaryValue: 45 },
    { source: 'other', target: 'plant_energy', value: 500, secondaryValue: 210 },

    // L2 → L3
    {
        source: 'plant_energy',
        target: 'rd_lab',
        value: 2500,
        secondaryValue: 1050,
    },
    {
        source: 'plant_energy',
        target: 'vi_workshop_a',
        value: 1800,
        secondaryValue: 756,
    },
    {
        source: 'plant_energy',
        target: 'xxx_product_line',
        value: 1500,
        secondaryValue: 630,
    },
    {
        source: 'plant_energy',
        target: 'vi_workshop_b',
        value: 1700,
        secondaryValue: 714,
    },
    {
        source: 'plant_energy',
        target: 'power_distribution',
        value: 1500,
        secondaryValue: 605,
    },

    // L3 → L4
    { source: 'rd_lab', target: 'rd_lab_4a', value: 1400, secondaryValue: 588 },
    { source: 'rd_lab', target: 'rd_lab_4b', value: 1100, secondaryValue: 462 },
    {
        source: 'vi_workshop_a',
        target: 'vi_ws_a_4a',
        value: 1800,
        secondaryValue: 756,
    },
    {
        source: 'xxx_product_line',
        target: 'xxx_4a',
        value: 1500,
        secondaryValue: 630,
    },
    {
        source: 'vi_workshop_b',
        target: 'vi_ws_b_4a',
        value: 1700,
        secondaryValue: 714,
    },
    {
        source: 'power_distribution',
        target: 'power_4a',
        value: 1500,
        secondaryValue: 605,
    },

    // L4 → L5
    { source: 'rd_lab_4a', target: 'rd_5a', value: 500, secondaryValue: 210 },
    { source: 'rd_lab_4a', target: 'rd_5b', value: 550, secondaryValue: 231 },
    { source: 'rd_lab_4a', target: 'rd_5c', value: 350, secondaryValue: 147 },
    { source: 'rd_lab_4b', target: 'rd_5d', value: 600, secondaryValue: 252 },
    { source: 'rd_lab_4b', target: 'rd_5e', value: 500, secondaryValue: 210 },
    { source: 'vi_ws_a_4a', target: 'vi_a_5a', value: 600, secondaryValue: 252 },
    { source: 'vi_ws_a_4a', target: 'vi_a_5b', value: 700, secondaryValue: 294 },
    { source: 'vi_ws_a_4a', target: 'vi_a_5c', value: 500, secondaryValue: 210 },
    { source: 'xxx_4a', target: 'xxx_5a', value: 500, secondaryValue: 210 },
    { source: 'xxx_4a', target: 'xxx_5b', value: 550, secondaryValue: 231 },
    { source: 'xxx_4a', target: 'xxx_5c', value: 450, secondaryValue: 189 },
    { source: 'vi_ws_b_4a', target: 'vi_b_5a', value: 900, secondaryValue: 378 },
    { source: 'vi_ws_b_4a', target: 'vi_b_5b', value: 800, secondaryValue: 336 },
    { source: 'power_4a', target: 'power_5a', value: 800, secondaryValue: 323 },
    { source: 'power_4a', target: 'power_5b', value: 700, secondaryValue: 282 },
];

/**
 * Simple Sankey data — same structure as sankeyNodes/sankeyFlows but without secondaryValue.
 * Use this when a secondary metric (e.g. CO₂) is not needed.
 */
export const simpleSankeyNodes: SankeyNode[] = sankeyNodes;

export const simpleSankeyFlows: SankeyFlow[] = [
    // L1 → L2
    { source: 'grid', target: 'plant_energy', value: 6200 },
    { source: 'generator', target: 'plant_energy', value: 1400 },
    { source: 'solar', target: 'plant_energy', value: 900 },
    { source: 'other', target: 'plant_energy', value: 300 },

    // L2 → L3
    { source: 'plant_energy', target: 'rd_lab', value: 1600 },
    { source: 'plant_energy', target: 'vi_workshop_a', value: 2400 },
    { source: 'plant_energy', target: 'xxx_product_line', value: 1300 },
    { source: 'plant_energy', target: 'vi_workshop_b', value: 1400 },
    { source: 'plant_energy', target: 'power_distribution', value: 2100 },

    // L3 → L4
    { source: 'vi_workshop_a', target: 'vi_ws_a_4a', value: 2400 },
    { source: 'power_distribution', target: 'power_4a', value: 2100 },
    { source: 'rd_lab', target: 'rd_lab_4a', value: 900 },
    { source: 'rd_lab', target: 'rd_lab_4b', value: 700 },
    { source: 'xxx_product_line', target: 'xxx_4a', value: 1300 },
    { source: 'vi_workshop_b', target: 'vi_ws_b_4a', value: 1400 },

    // L4 → L5
    { source: 'vi_ws_a_4a', target: 'vi_a_5a', value: 850 },
    { source: 'vi_ws_a_4a', target: 'vi_a_5b', value: 900 },
    { source: 'vi_ws_a_4a', target: 'vi_a_5c', value: 650 },
    { source: 'power_4a', target: 'power_5a', value: 1100 },
    { source: 'power_4a', target: 'power_5b', value: 1000 },
    { source: 'rd_lab_4a', target: 'rd_5a', value: 300 },
    { source: 'rd_lab_4a', target: 'rd_5b', value: 350 },
    { source: 'rd_lab_4a', target: 'rd_5c', value: 250 },
    { source: 'rd_lab_4b', target: 'rd_5d', value: 400 },
    { source: 'rd_lab_4b', target: 'rd_5e', value: 300 },
    { source: 'xxx_4a', target: 'xxx_5a', value: 450 },
    { source: 'xxx_4a', target: 'xxx_5b', value: 500 },
    { source: 'xxx_4a', target: 'xxx_5c', value: 350 },
    { source: 'vi_ws_b_4a', target: 'vi_b_5a', value: 750 },
    { source: 'vi_ws_b_4a', target: 'vi_b_5b', value: 650 },
];
