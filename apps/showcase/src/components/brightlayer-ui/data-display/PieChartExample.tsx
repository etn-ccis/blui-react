import React, { JSX } from 'react';
import { PieChart } from '@brightlayer-ui/chart-components';
import { Typography } from '@mui/material';

export const data = [
    { name: 'Electric Grid', value: 5520, unit: 'kWh' },
    { name: 'Solar Panels', value: 3000, unit: 'kWh' },
    { name: 'xStorage', value: 1920, unit: 'kWh' },
    { name: 'EV Chargers', value: 1200, unit: 'kWh' },
    { name: 'Other Loads', value: 360, unit: 'kWh' },
];

export const PieChartExample = (): JSX.Element => (
    <>
        <Typography variant="h6" gutterBottom>
            Pie Chart
        </Typography>
        <PieChart data={data} size="large" />
    </>
);
