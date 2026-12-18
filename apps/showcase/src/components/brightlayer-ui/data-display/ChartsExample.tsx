import React from 'react';
import Box from '@mui/material/Box';
import { LineChartExample } from './LineChartExample';
import BarChartExample from './BarChartExample';
import { PieChartExample } from './PieChartExample';

export const ChartsExample: React.FC = () => (
    <Box sx={{ mb: 4 }}>
        <LineChartExample />
        <BarChartExample />
        <PieChartExample />
    </Box>
);
