import React, { JSX } from 'react';
import { CheckCircle, NotificationImportant, Warning } from '@mui/icons-material';
import { ExampleShowcase } from '../../../shared';
import { BarChart, ChartUnderlay } from '@brightlayer-ui/chart-components';

const data = [
    { name: 'Sun', Battery: 280, 'EV Charger': 140 },
    { name: 'Mon', Battery: 200, 'EV Charger': 120 },
    { name: 'Tue', Battery: 380, 'EV Charger': 150 },
    { name: 'Wed', Battery: 420, 'EV Charger': 180 },
    { name: 'Thu', Battery: 550, 'EV Charger': 220 },
    { name: 'Fri', Battery: 480, 'EV Charger': 200 },
    { name: 'Sat', Battery: 350, 'EV Charger': 160 },
];

export const FullConfigBarChartExample = (): JSX.Element => (
    <ExampleShowcase sx={{ justifyContent: 'center' }}>
        <BarChart
            // Data configuration
            data={data}
            bars={[{ dataKey: 'Battery', label: 'Battery Usage' }]}
            xAxisKey="name"
            // Y-axis formatting
            yAxisUnit="kWh"
            yAxisDomain={[0, 800]}
            // X-axis formatting
            xAxisValueFormatter={(value) => String(value).substring(0, 3)}
            // Chart dimensions & appearance
            size="large"
            chartWidth={800}
            chartHeight={450}
            barSize={28}
            barGap={6}
            gridLineCount={6}
            // Legend & tooltip
            legendType="interactive"
            tooltip={true}
            // Underlay
            underlay={
                <ChartUnderlay
                    orientation="horizontal"
                    thresholds={[
                        {
                            value: 300,
                            color: 'rgba(57, 182, 32, 0.10)',
                            icon: <CheckCircle fontSize="small" />,
                            iconColor: 'rgba(57, 182, 32, 1)',
                        },
                        {
                            value: 500,
                            color: 'rgba(240, 203, 47, 0.10)',
                            icon: <Warning fontSize="small" />,
                            iconColor: 'rgba(240, 203, 47, 1)',
                        },
                        {
                            value: 800,
                            color: 'rgba(202, 60, 61, 0.10)',
                            icon: <NotificationImportant fontSize="small" />,
                            iconColor: 'rgba(202, 60, 61, 1)',
                        },
                    ]}
                />
            }
            // Reference lines
            xReferenceLines={[{ value: 'Thu', label: 'Midweek', style: 'chip' }]}
            yReferenceLines={[{ value: 600, label: 'Target', style: 'chip' }]}
            // Thresholds
            thresholds={[{ ifAbove: 500 }]}
            // Accessibility
            ariaLabel="Weekly energy usage bar chart showing Battery and EV Charger consumption"
        />
    </ExampleShowcase>
);
