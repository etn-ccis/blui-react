import React from 'react';
import { BarChart } from '@brightlayer-ui/chart-components';
import { Typography } from '@mui/material';

export const data = [
    {
        name: 'Sun',
        Battery: 3490,
        'EV Charger': 4300,
        Battery1: 2100,
        'EV Charger1': -2300,
    },
    {
        name: 'Mon',
        Battery: 4000,
        'EV Charger': 2400,
        Battery1: 2400,
        'EV Charger1': -1000,
    },
    {
        name: 'Tue',
        Battery: 3000,
        'EV Charger': 1398,
        Battery1: 2210,
        'EV Charger1': -2000,
    },
    {
        name: 'Wed',
        Battery: 2000,
        'EV Charger': 9800,
        Battery1: 2290,
        'EV Charger1': -1245,
    },
    {
        name: 'Thu',
        Battery: 2780,
        'EV Charger': 3908,
        Battery1: 2000,
        'EV Charger1': -1356,
    },
    {
        name: 'Fri',
        Battery: 1890,
        'EV Charger': 4800,
        Battery1: 2181,
        'EV Charger1': -3452,
    },
    {
        name: 'Sat',
        Battery: 2390,
        'EV Charger': 3800,
        Battery1: 2500,
        'EV Charger1': -1235,
    },
];

const BarChartExample: React.FC = () => (
    <>
        <Typography variant="h6" gutterBottom>
            Bar Chart
        </Typography>
        <BarChart data={data} xAxisKey="name" yAxisUnit="W" size="large" bars={[{ dataKey: 'Battery' }]} tooltip />
    </>
);

export default BarChartExample;
