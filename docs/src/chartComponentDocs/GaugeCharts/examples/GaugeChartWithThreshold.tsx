import React, { JSX } from 'react';
import Box from '@mui/material/Box';
import { CodeBlock, CodeBlockActionButtonRow } from '../../../shared';
import { GaugeChartWithThresholdExample } from './GaugeChartWithThresholdExample';

const codeSnippet = `{/* Scale variant (default): boundary labels around the arc */}
const thresholds = [
    { ifBelow: 60, color: Colors.red[500] },
    { ifBelow: 80, color: Colors.yellow[500] },
    { color: Colors.green[700] },
];

// Green (success) tag uses a different fill and text color per theme.
const { mode, systemMode } = useColorScheme();
const isDark = (mode === "system" ? systemMode : mode) === "dark";
const successTagColors = isDark
    ? { backgroundColor: alpha(Colors.green[500], 0.2), fontColor: Colors.green[200] }
    : { backgroundColor: alpha(Colors.green[900], 0.1), fontColor: Colors.green[700] };

<GaugeChart
    value={93}
    max={100}
    thresholds={thresholds}
    startAngle={215}
    aboveValue={<ListItemTag label="HEALTHY" {...successTagColors} />}
/>

<GaugeChart
    value={76}
    max={100}
    thresholds={thresholds}
    startAngle={215}
    aboveValue={
        <ListItemTag label="MEDIUM RISK" backgroundColor={Colors.yellow[500]} />
    }
/>

<GaugeChart
    value={55}
    max={100}
    thresholds={thresholds}
    startAngle={215}
    aboveValue={
        <ListItemTag label="HIGH RISK" backgroundColor={Colors.red[500]} />
    }
/>`;

export const GaugeChartWithThreshold = (): JSX.Element => (
    <Box>
        <GaugeChartWithThresholdExample />
        <CodeBlock code={codeSnippet} language="jsx" dataLine="8-13,20" />
        <CodeBlockActionButtonRow
            copyText={codeSnippet}
            url="chartComponentDocs/GaugeCharts/examples/GaugeChartWithThresholdExample.tsx"
        />
    </Box>
);
