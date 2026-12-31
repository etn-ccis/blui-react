import React, { JSX } from 'react';
import Box from '@mui/material/Box';
import { CodeBlock, CodeBlockActionButtonRow } from '../../../shared';
import { GaugeChartWithInfoThresholdExample } from './GaugeChartWithInfoThresholdExample';

const codeSnippet = `{/* Info variant: status tag + info icon with tooltip and subtitle */}
const thresholds = [
    { ifBelow: 60, color: Colors.red[500] },
    { ifBelow: 80, color: Colors.yellow[500] },
    { color: Colors.green[700] },
];

const { mode, systemMode } = useColorScheme();
const isDark = (mode === "system" ? systemMode : mode) === "dark";
const successTagColors = isDark
    ? { backgroundColor: alpha(Colors.green[500], 0.2), fontColor: Colors.green[200] }
    : { backgroundColor: alpha(Colors.green[900], 0.1), fontColor: Colors.green[700] };

const tooltipText = (
    <>
        High Risk: 0-60
        <br />
        Medium Risk: 61-80
        <br />
        Healthy: 81-100
    </>
);

<GaugeChart
    value={93}
    max={100}
    thresholds={thresholds}
    thresholdLabelVariant="info"
    tooltipText={tooltipText}
    startAngle={215}
    belowValue="Subtitle"
    aboveValue={<ListItemTag label="HEALTHY" {...successTagColors} />}
/>

<GaugeChart
    value={73}
    max={100}
    thresholds={thresholds}
    thresholdLabelVariant="info"
    tooltipText={tooltipText}
    startAngle={215}
    belowValue="Subtitle"
    aboveValue={
        <ListItemTag label="MEDIUM RISK" backgroundColor={Colors.yellow[500]} />
    }
/>

<GaugeChart
    value={55}
    max={100}
    thresholds={thresholds}
    thresholdLabelVariant="info"
    tooltipText={tooltipText}
    startAngle={215}
    belowValue="Subtitle"
    aboveValue={
        <ListItemTag label="HIGH RISK" backgroundColor={Colors.red[500]} />
    }
/>`;

export const GaugeChartWithInfoThreshold = (): JSX.Element => (
    <Box>
        <GaugeChartWithInfoThresholdExample />
        <CodeBlock code={codeSnippet} language="jsx" dataLine="8-13,33" />
        <CodeBlockActionButtonRow
            copyText={codeSnippet}
            url="chartComponentDocs/GaugeCharts/examples/GaugeChartWithInfoThresholdExample.tsx"
        />
    </Box>
);
