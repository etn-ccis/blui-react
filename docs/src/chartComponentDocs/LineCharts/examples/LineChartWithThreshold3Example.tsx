import React, { JSX } from 'react';
import { ExampleShowcase } from '../../../shared';
import { LineChart, ChartUnderlay } from '@brightlayer-ui/chart-components';
import { CheckCircle, Warning, NotificationImportant } from '@mui/icons-material';

const powerData = [
    { name: '00:00', Power: 55 },
    { name: '00:30', Power: 75 },
    { name: '01:00', Power: 45 },
    { name: '01:30', Power: 85 },
    { name: '02:00', Power: 50 },
    { name: '02:30', Power: 90 },
    { name: '03:00', Power: 48 },
    { name: '03:30', Power: 80 },
    { name: '04:00', Power: 60 },
    { name: '04:30', Power: 95 },
    { name: '05:00', Power: 150 },
    { name: '05:30', Power: 15 },
    { name: '06:00', Power: 70 },
    { name: '06:30', Power: 95 },
    { name: '07:00', Power: 110 },
    { name: '07:30', Power: 100 },
    { name: '08:00', Power: 125 },
    { name: '08:30', Power: 115 },
    { name: '09:00', Power: 140 },
    { name: '09:30', Power: 135 },
    { name: '10:00', Power: 175 },
    { name: '10:30', Power: 200 },
    { name: '11:00', Power: 215 },
    { name: '11:30', Power: 205 },
    { name: '12:00', Power: 225 },
    { name: '12:30', Power: 215 },
    { name: '13:00', Power: 200 },
    { name: '13:30', Power: 230 },
    { name: '14:00', Power: 205 },
    { name: '14:30', Power: 235 },
    { name: '15:00', Power: 245 },
];

export const LineChartWithThreshold3Example = (): JSX.Element => (
    <ExampleShowcase sx={{ justifyContent: 'center' }}>
        <LineChart
            type="standard"
            data={powerData}
            xAxisKey="name"
            xAxisInterval={5}
            legendType="none"
            tooltipType="single"
            yAxisUnit="kW"
            lines={[{ dataKey: 'Power' }]}
            underlay={
                <ChartUnderlay
                    orientation="horizontal"
                    thresholds={[
                        {
                            value: 130,
                            color: 'rgba(57, 182, 32, 0.10)',
                            icon: <CheckCircle fontSize="small" />,
                            iconColor: 'rgba(57, 182, 32, 1)',
                        },
                        {
                            value: 195,
                            color: 'rgba(240, 203, 47, 0.10)',
                            icon: <Warning fontSize="small" />,
                            iconColor: 'rgba(240, 203, 47, 1)',
                        },
                        {
                            value: 260,
                            color: 'rgba(202, 60, 61, 0.10)',
                            icon: <NotificationImportant fontSize="small" />,
                            iconColor: 'rgba(202, 60, 61, 1)',
                        },
                    ]}
                />
            }
        />
    </ExampleShowcase>
);
