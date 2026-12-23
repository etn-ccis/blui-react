import React, { JSX } from 'react';
import Box from '@mui/material/Box';
import { CodeBlock, CodeBlockActionButtonRow } from '../../../shared';
import { LineChartWithPredictionExample } from './LineChartWithPredictionExample';

const codeSnippet = `<LineChart
  type="predictive"
  data={predictiveData}
  xAxisKey="x"
  yAxisKey="y"
  legendType="interactive"
  tooltipType="multiple"
  yAxisUnit="kW"
  chartWidth={800}
  lines={[
    {
      dataKey: "Electric Grid",
      dataKey1: "measured",
      dataKey2: "forecast",
      dataLabel1: "ElectricGridMeasured",
      dataLabel2: "ElectricGridPredicted",
    },
    {
      dataKey: "EV Chargers",
      dataKey1: "measured",
      dataKey2: "forecast",
      dataLabel1: "EVChargersMeasured",
      dataLabel2: "EVChargersPredicted",
    },
    {
      dataKey: "Solar Panels",
      dataKey1: "measured",
      dataKey2: "forecast",
      dataLabel1: "SolarPanelsMeasured",
      dataLabel2: "SolarPanelsPredicted",
    },
    {
      dataKey: "xStorage",
      dataKey1: "measured",
      dataKey2: "forecast",
      dataLabel1: "StorageMeasured",
      dataLabel2: "StoragePredicted",
    },
    {
      dataKey: "Other Loads",
      dataKey1: "measured",
      dataKey2: "forecast",
      dataLabel1: "OtherLoadsMeasured",
      dataLabel2: "OtherLoadsPredicted",
    },
  ]}
  underlay={
    <ChartUnderlay
      orientation="vertical"
      thresholds={[
        {
          value: "06:00",
          color: "rgba(85, 144, 239, 0.10)",
          icon: <NightlightRound fontSize="small" />,
          iconColor: "rgba(0, 94, 184, 1)",
        },
        {
          value: "18:00",
          color: "rgba(242, 183, 65, 0.10)",
          icon: <WbSunny fontSize="small" />,
          iconColor: "#F0A920",
        },
        {
          value: "24:00",
          color: "rgba(85, 144, 239, 0.10)",
          icon: <NightlightRound fontSize="small" />,
          iconColor: "rgba(0, 94, 184, 1)",
        },
      ]}
    />
  }
  xReferenceLines={[
    { value: "18:00", label: "current time", style: "chip" },
  ]}
/>`;

export const LineChartWithPrediction = (): JSX.Element => (
    <Box>
        <LineChartWithPredictionExample />
        <CodeBlock code={codeSnippet} language="jsx" dataLine="3,4,5,6,7" />
        <CodeBlockActionButtonRow
            copyText={codeSnippet}
            url="chartComponentDocs/LineCharts/examples/LineChartWithPredictionExample.tsx"
        />
    </Box>
);
