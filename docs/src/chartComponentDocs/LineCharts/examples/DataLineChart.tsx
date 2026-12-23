import React, { JSX } from 'react';
import Box from '@mui/material/Box';
import { CodeBlock } from '../../../shared';

const codeSnippet = `export const data = [
  { 
    name: "Jan", 
    "Legend 1": 115, 
    "Legend 2": 150, 
    "Legend 3": 30 
  },
  { 
    name: "Feb", 
    "Legend 1": 160, 
    "Legend 2": 65, 
    "Legend 3": 80 
  },
  { 
    name: "Mar", 
    "Legend 1": 150, 
    "Legend 2": 70, 
    "Legend 3": 25 
  },
  { 
    name: "Apr", 
    "Legend 1": 170, 
    "Legend 2": 90, 
    "Legend 3": 45 
  },
  { 
    name: "May", 
    "Legend 1": 135, 
    "Legend 2": 105, 
    "Legend 3": 50 
  },
  { 
    name: "Jun", 
    "Legend 1": 155, 
    "Legend 2": 80, 
    "Legend 3": 76 
  },
  // ...
]`;

const codeSnippet2 = `export const dataPredictive = [
  {
    name: "Electric_Grid",
    measured: [
      { x: "00:00", y: 100 },
      { x: "02:00", y: 100 },
      { x: "04:00", y: 100 },
      { x: "06:00", y: 105 },
      { x: "08:00", y: 150 },
      { x: "10:00", y: 165 },
      { x: "12:00", y: 140 },
      { x: "14:00", y: 195 },
      { x: "16:00", y: 180 },
      { x: "18:00", y: 150 },
    ],
    forecast: [
      { x: "18:00", y: 150 },
      { x: "20:00", y: 165 },
      { x: "22:00", y: 150 },
      { x: "24:00", y: 110 },
    ],
  },
  {
    name: "EV_Chargers",
    measured: [
      { x: "00:00", y: 100 },
      { x: "02:00", y: 110 },
      { x: "04:00", y: 100 },
      { x: "06:00", y: 98 },
      { x: "08:00", y: 95 },
      { x: "10:00", y: 90 },
      { x: "12:00", y: 85 },
      { x: "14:00", y: 10 },
      { x: "16:00", y: 60 },
      { x: "18:00", y: 80 },
    ],
    forecast: [
      { x: "18:00", y: 80 },
      { x: "20:00", y: 90 },
      { x: "22:00", y: 95 },
      { x: "24:00", y: 100 },
    ],
  },
  // ...
]`;

export const DataLineChart = (): JSX.Element => (
    <Box
        sx={{
            display: 'flex',
            justifyContent: 'center',
            alignContent: 'center',
            gap: '12%',
            overflowY: 'auto',
            maxHeight: '450px',
        }}
    >
        <CodeBlock code={codeSnippet} language="jsx" sx={{ width: '35%' }} />
        <CodeBlock code={codeSnippet2} language="jsx" sx={{ width: '55%' }} />
    </Box>
);
