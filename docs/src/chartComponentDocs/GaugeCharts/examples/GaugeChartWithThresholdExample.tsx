import React, { JSX } from 'react';
import { useColorScheme, alpha } from '@mui/material/styles';
import { ExampleShowcase } from '../../../shared';
import * as Colors from '@brightlayer-ui/colors';
import { ListItemTag } from '@brightlayer-ui/react-components';
import { GaugeChart } from '@brightlayer-ui/chart-components';

const thresholds = [
    { ifBelow: 60, color: Colors.red[500] },
    { ifBelow: 80, color: Colors.yellow[500] },
    { color: Colors.green[700] },
];

export const GaugeChartWithThresholdExample = (): JSX.Element => {
    const { mode, systemMode } = useColorScheme();
    const isDark = (mode === 'system' ? systemMode : mode) === 'dark';
    // Green (success) tag uses a different fill and text color per theme.
    const successTagColors = isDark
        ? {
              backgroundColor: alpha(Colors.green[500], 0.2),
              fontColor: Colors.green[200],
          }
        : {
              backgroundColor: alpha(Colors.green[900], 0.1),
              fontColor: Colors.green[700],
          };

    return (
        <ExampleShowcase
            sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
                pt: 0,
            }}
        >
            {/* Scale variant (default): shows threshold labels around the arc */}
            <GaugeChart
                value={93}
                max={100}
                thresholds={thresholds}
                startAngle={215}
                aboveValue={<ListItemTag label="HEALTHY" {...successTagColors} />}
            />
            {/* Yellow threshold with scale labels */}
            <GaugeChart
                value={76}
                max={100}
                thresholds={thresholds}
                startAngle={215}
                aboveValue={<ListItemTag label="MEDIUM RISK" backgroundColor={Colors.yellow[500]} />}
            />
            {/* Red threshold with scale labels */}
            <GaugeChart
                value={55}
                max={100}
                thresholds={thresholds}
                startAngle={215}
                aboveValue={<ListItemTag label="HIGH RISK" backgroundColor={Colors.red[500]} />}
            />
        </ExampleShowcase>
    );
};
