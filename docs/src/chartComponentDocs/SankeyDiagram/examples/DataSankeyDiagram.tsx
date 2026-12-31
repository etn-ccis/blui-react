import React, { JSX } from 'react';
import Box from '@mui/material/Box';
import { CodeBlock } from '../../../shared';

const codeSnippet = `// SankeyDiagramData.ts

export const sankeyNodes = [
  // Level 1 — Energy Sources
  { id: "grid",              label: "Grid"                },
  { id: "generator",         label: "Generator"           },
  { id: "solar",             label: "Solar"               },
  { id: "other",             label: "Other"               },

  // Level 2 — Plant Total
  { id: "plant_energy",      label: "Plant Energy Cons."  },

  // Level 3 — Areas
  { id: "rd_lab",             label: "R&D Laboratory"     },
  { id: "vi_workshop_a",      label: "VI Workshop"        },
  { id: "xxx_product_line",   label: "XXX Product Line"   },
  { id: "vi_workshop_b",      label: "VI Workshop"        },
  { id: "power_distribution", label: "Power Distribution" },

  // Level 4 — Sub-areas
  { id: "rd_lab_4a",   label: "R&D Laboratory 1"   },
  { id: "rd_lab_4b",   label: "R&D Laboratory 2"   },
  { id: "vi_ws_a_4a",  label: "VI Workshop A"       },
  { id: "xxx_4a",      label: "XXX Product Line 1"  },
  { id: "vi_ws_b_4a",  label: "VI Workshop B"       },
  { id: "power_4a",    label: "Power Distribution"  },

  // Level 5 — Sub-units
  { id: "rd_5a",    label: "R&D Laboratory A" },
  { id: "rd_5b",    label: "R&D Laboratory B" },
  { id: "rd_5c",    label: "R&D Laboratory C" },
  { id: "rd_5d",    label: "R&D Laboratory D" },
  { id: "rd_5e",    label: "R&D Laboratory E" },
  { id: "vi_a_5a",  label: "VI Workshop A-1"  },
  { id: "vi_a_5b",  label: "VI Workshop A-2"  },
  { id: "vi_a_5c",  label: "VI Workshop A-3"  },
  { id: "xxx_5a",   label: "XXX Product 1A"   },
  { id: "xxx_5b",   label: "XXX Product 1B"   },
  { id: "xxx_5c",   label: "XXX Product 1C"   },
  { id: "vi_b_5a",  label: "VI Workshop B-1"  },
  { id: "vi_b_5b",  label: "VI Workshop B-2"  },
  { id: "power_5a", label: "Power Dist. A"    },
  { id: "power_5b", label: "Power Dist. B"    },
];

export const sankeyFlows = [
  // L1 → L2
  { source: "grid",       target: "plant_energy", value: 5000, secondaryValue: 2300 },
  { source: "generator",  target: "plant_energy", value: 2000, secondaryValue: 1200 },
  { source: "solar",      target: "plant_energy", value: 1500, secondaryValue: 45   },
  { source: "other",      target: "plant_energy", value: 500,  secondaryValue: 210  },

  // L2 → L3
  { source: "plant_energy", target: "rd_lab",             value: 2500, secondaryValue: 1050 },
  { source: "plant_energy", target: "vi_workshop_a",      value: 1800, secondaryValue: 756  },
  { source: "plant_energy", target: "xxx_product_line",   value: 1500, secondaryValue: 630  },
  { source: "plant_energy", target: "vi_workshop_b",      value: 1700, secondaryValue: 714  },
  { source: "plant_energy", target: "power_distribution", value: 1500, secondaryValue: 605  },

  // L3 → L4
  { source: "rd_lab",             target: "rd_lab_4a",  value: 1400, secondaryValue: 588 },
  { source: "rd_lab",             target: "rd_lab_4b",  value: 1100, secondaryValue: 462 },
  { source: "vi_workshop_a",      target: "vi_ws_a_4a", value: 1800, secondaryValue: 756 },
  { source: "xxx_product_line",   target: "xxx_4a",     value: 1500, secondaryValue: 630 },
  { source: "vi_workshop_b",      target: "vi_ws_b_4a", value: 1700, secondaryValue: 714 },
  { source: "power_distribution", target: "power_4a",   value: 1500, secondaryValue: 605 },

  // L4 → L5
  { source: "rd_lab_4a",  target: "rd_5a",    value: 500, secondaryValue: 210 },
  { source: "rd_lab_4a",  target: "rd_5b",    value: 550, secondaryValue: 231 },
  { source: "rd_lab_4a",  target: "rd_5c",    value: 350, secondaryValue: 147 },
  { source: "rd_lab_4b",  target: "rd_5d",    value: 600, secondaryValue: 252 },
  { source: "rd_lab_4b",  target: "rd_5e",    value: 500, secondaryValue: 210 },
  { source: "vi_ws_a_4a", target: "vi_a_5a",  value: 600, secondaryValue: 252 },
  { source: "vi_ws_a_4a", target: "vi_a_5b",  value: 700, secondaryValue: 294 },
  { source: "vi_ws_a_4a", target: "vi_a_5c",  value: 500, secondaryValue: 210 },
  { source: "xxx_4a",     target: "xxx_5a",   value: 500, secondaryValue: 210 },
  { source: "xxx_4a",     target: "xxx_5b",   value: 550, secondaryValue: 231 },
  { source: "xxx_4a",     target: "xxx_5c",   value: 450, secondaryValue: 189 },
  { source: "vi_ws_b_4a", target: "vi_b_5a",  value: 900, secondaryValue: 378 },
  { source: "vi_ws_b_4a", target: "vi_b_5b",  value: 800, secondaryValue: 336 },
  { source: "power_4a",   target: "power_5a", value: 800, secondaryValue: 323 },
  { source: "power_4a",   target: "power_5b", value: 700, secondaryValue: 282 },
];`;

export const DataSankeyDiagram = (): JSX.Element => (
    <Box>
        <CodeBlock code={codeSnippet} language="jsx" />
    </Box>
);
