import React, { JSX } from 'react';
import Box from '@mui/material/Box';
import {
    InputConfig,
    PreviewComponent,
    CodeSnippetFunction,
    getPropsToString,
    getPropsMapping,
    Playground,
} from '@brightlayer-ui/react-doc-components';
import { LineBarComposedChart } from '@brightlayer-ui/chart-components';
import { removeEmptyProps } from '../../../shared';

const chartData = [
    {
        name: 'Sun',
        Consumption: 3490,
        Production: 3000,
        Temperature: 22,
        Humidity: 78,
    },
    {
        name: 'Mon',
        Consumption: 4000,
        Production: 3200,
        Temperature: 22,
        Humidity: 65,
    },
    {
        name: 'Tue',
        Consumption: 3000,
        Production: 2800,
        Temperature: 24,
        Humidity: 72,
    },
    {
        name: 'Wed',
        Consumption: 2000,
        Production: 2400,
        Temperature: 23,
        Humidity: 68,
    },
    {
        name: 'Thu',
        Consumption: 2780,
        Production: 3100,
        Temperature: 25,
        Humidity: 70,
    },
    {
        name: 'Fri',
        Consumption: 1890,
        Production: 2200,
        Temperature: 26,
        Humidity: 75,
    },
    {
        name: 'Sat',
        Consumption: 2390,
        Production: 2600,
        Temperature: 24,
        Humidity: 80,
    },
];

type LineBarComposedChartPlaygroundData = {
    legendType?: 'standard' | 'interactive' | 'none';
    tooltip?: boolean;
    size?: 'small' | 'medium' | 'large';
    showRightYAxis?: boolean;
    yReferenceLineValue?: number | string;
    yReferenceLineLabel?: string;
    xReferenceLineLabel?: string;
    yReferenceLineStyle?: 'text' | 'chip';
    xReferenceLineStyle?: 'text' | 'chip';
    xReferenceLineValue?: string;
    isThreshold?: boolean;
    barGap?: number;
    threshold?: number;
    yAxisUnitPrefix?: boolean;
};

const inputConfig: InputConfig = [
    {
        id: 'size',
        type: 'select',
        typeLabel: `'small', 'medium', 'large'`,
        description: 'Size of line bar chart',
        required: false,
        initialValue: 'large',
        options: [
            { label: 'small', value: 'small' },
            { label: 'medium', value: 'medium' },
            { label: 'large', value: 'large' },
        ],
        defaultValue: 'medium',
        category: 'Optional Props',
    },
    {
        id: 'legendType',
        type: 'select',
        typeLabel: `'standard', 'interactive', 'none'`,
        description: 'Type of legend to display',
        required: false,
        initialValue: 'standard',
        options: [
            { label: 'Standard', value: 'standard' },
            { label: 'Interactive', value: 'interactive' },
            { label: 'None', value: 'none' },
        ],
        defaultValue: 'standard',
        category: 'Optional Props',
    },
    {
        id: 'tooltip',
        type: 'boolean',
        initialValue: true,
        typeLabel: 'boolean',
        description: 'Show the tooltip',
        required: false,
        defaultValue: false,
        category: 'Optional Props',
    },
    {
        id: 'showRightYAxis',
        type: 'boolean',
        initialValue: true,
        typeLabel: 'boolean',
        description: 'Show secondary Y-axis on the right',
        required: false,
        defaultValue: false,
        category: 'Optional Props',
    },
    {
        id: 'barGap',
        type: 'number',
        typeLabel: 'number',
        description: 'Gap between bars in a grouped bar chart',
        required: false,
        minValue: 0,
        maxValue: 16,
        valueStep: 2,
        initialValue: 4,
        defaultValue: 'inherit',
        category: 'Optional Props',
    },
    {
        id: 'yAxisUnitPrefix',
        label: 'yAxisUnitPrefix',
        type: 'boolean',
        typeLabel: 'boolean',
        description: 'When true, displays the left Y-axis unit before values',
        required: false,
        initialValue: false,
        category: 'Optional Props',
    },
    {
        id: 'yReferenceLineValue',
        type: 'number',
        typeLabel: `number`,
        description: 'First Y reference line value',
        required: false,
        minValue: 0,
        maxValue: 5000,
        valueStep: 500,
        initialValue: 2500,
        defaultValue: 'inherit',
        category: 'Other Configuration',
    },
    {
        id: 'yReferenceLineLabel',
        label: 'yReferenceLines[0].label',
        type: 'string',
        typeLabel: 'string',
        description: 'The Y reference line label',
        required: false,
        defaultValue: 'inherit',
        category: 'Other Configuration',
    },
    {
        id: 'xReferenceLineLabel',
        label: 'xReferenceLines[0].label',
        type: 'string',
        typeLabel: 'string',
        description: 'The X reference line label',
        required: false,
        defaultValue: 'inherit',
        category: 'Other Configuration',
    },
    {
        id: 'yReferenceLineStyle',
        type: 'select',
        typeLabel: `'text', 'chip'`,
        description: 'The Y reference line label style',
        required: false,
        options: [
            { label: 'text', value: 'text' },
            { label: 'chip', value: 'chip' },
        ],
        initialValue: 'text',
        category: 'Other Configuration',
    },
    {
        id: 'xReferenceLineStyle',
        type: 'select',
        typeLabel: `'text', 'chip'`,
        description: 'The X reference line label style',
        required: false,
        options: [
            { label: 'text', value: 'text' },
            { label: 'chip', value: 'chip' },
        ],
        initialValue: 'text',
        category: 'Other Configuration',
    },
    {
        id: 'xReferenceLineValue',
        type: 'select',
        typeLabel: `'Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'`,
        description: 'The x-axis reference line value',
        required: false,
        initialValue: 'Wed',
        options: [
            { label: 'Sun', value: 'Sun' },
            { label: 'Mon', value: 'Mon' },
            { label: 'Tue', value: 'Tue' },
            { label: 'Wed', value: 'Wed' },
            { label: 'Thu', value: 'Thu' },
            { label: 'Fri', value: 'Fri' },
            { label: 'Sat', value: 'Sat' },
        ],
        category: 'Other Configuration',
    },
    {
        id: 'isThreshold',
        type: 'boolean',
        initialValue: false,
        typeLabel: 'boolean',
        description: 'Deprecated compatibility flag for legacy threshold-based bar color switching',
        required: false,
        defaultValue: false,
        category: 'Other Configuration',
    },
    {
        id: 'threshold',
        type: 'number',
        typeLabel: 'number',
        description: 'Deprecated legacy threshold value. Use thresholds in the component API instead',
        required: false,
        minValue: 0,
        maxValue: 5000,
        valueStep: 500,
        initialValue: 0,
        defaultValue: 'inherit',
        category: 'Other Configuration',
    },
];

const LineBarComposedChartPreview: PreviewComponent = ({ data: _data }) => {
    const data = _data as unknown as LineBarComposedChartPlaygroundData;
    const {
        tooltip,
        size,
        yReferenceLineLabel,
        xReferenceLineLabel,
        yReferenceLineValue,
        yReferenceLineStyle,
        xReferenceLineValue,
        xReferenceLineStyle,
        showRightYAxis,
        isThreshold,
        barGap,
        threshold,
        yAxisUnitPrefix,
        ...rest
    } = data;

    const thresholds =
        isThreshold && threshold !== undefined && threshold !== null && Number(threshold) !== 0
            ? [{ ifAbove: Number(threshold) }]
            : undefined;

    const yReferenceLines =
        yReferenceLineValue !== undefined && Number(yReferenceLineValue) !== 0
            ? [
                  {
                      value: Number(yReferenceLineValue),
                      label: yReferenceLineLabel || undefined,
                      style: yReferenceLineStyle! || 'text',
                  },
              ]
            : undefined;

    const xReferenceLines =
        xReferenceLineValue !== '' && xReferenceLineValue !== undefined
            ? [
                  {
                      value: String(xReferenceLineValue),
                      label: xReferenceLineLabel || undefined,
                      style: xReferenceLineStyle! || 'text',
                  },
              ]
            : undefined;

    return (
        <Box sx={{ alignItems: 'center', ml: 4, mt: 2 }}>
            <LineBarComposedChart
                data={chartData}
                xAxisKey="name"
                bars={[
                    {
                        dataKey: 'Consumption',
                        unit: 'kWh',
                    },
                    {
                        dataKey: 'Production',
                        unit: 'kWh',
                    },
                ]}
                lines={[
                    {
                        dataKey: 'Temperature',
                        unit: '℃',
                        yAxisId: 'right',
                    },
                    {
                        dataKey: 'Humidity',
                        unit: '%',
                        yAxisId: 'right2',
                    },
                ]}
                yAxisUnit="kWh"
                xReferenceLines={xReferenceLines}
                yReferenceLines={yReferenceLines}
                tooltip={tooltip}
                size={size}
                showRightYAxis={showRightYAxis}
                barGap={barGap}
                thresholds={thresholds}
                yAxisUnitPrefix={yAxisUnitPrefix}
                {...removeEmptyProps(rest)}
            />
        </Box>
    );
};

const generateSnippet: CodeSnippetFunction = (data) => {
    const playgroundData = data as unknown as LineBarComposedChartPlaygroundData;

    const skipProps = [
        'isThreshold',
        'threshold',
        'yReferenceLineValue',
        'yReferenceLineLabel',
        'yReferenceLineStyle',
        'xReferenceLineValue',
        'xReferenceLineLabel',
        'xReferenceLineStyle',
    ];

    const thresholdsSnippet =
        playgroundData.isThreshold && playgroundData.threshold !== undefined && Number(playgroundData.threshold) !== 0
            ? `
    thresholds=[{
      { ifAbove: ${Number(playgroundData.threshold)} }
    }]`
            : '';

    const yReferenceLinesSnippet =
        playgroundData.yReferenceLineValue !== undefined && Number(playgroundData.yReferenceLineValue) !== 0
            ? `
    yReferenceLines={[
      { value: ${Number(playgroundData.yReferenceLineValue)}, label: "${playgroundData.yReferenceLineLabel ?? ''}", style: "${playgroundData.yReferenceLineStyle ?? 'text'}" }
    ]}`
            : '';

    const xReferenceLinesSnippet =
        playgroundData.xReferenceLineValue !== '' && playgroundData.xReferenceLineValue !== undefined
            ? `
    xReferenceLines={[
      { value: "${playgroundData.xReferenceLineValue}", label: "${playgroundData.xReferenceLineLabel ?? ''}", style: "${playgroundData.xReferenceLineStyle ?? 'text'}" }
    ]}`
            : '';

    return `<LineBarComposedChart 
    data={[
      { name: "Sun", Consumption: 3490, Production: 3000, Temperature: 22, Humidity: 78 },
      { name: "Mon", Consumption: 4000, Production: 3200, Temperature: 22, Humidity: 65 },
      { name: "Tue", Consumption: 3000, Production: 2800, Temperature: 24, Humidity: 72 },
      { name: "Wed", Consumption: 2000, Production: 2400, Temperature: 23, Humidity: 68 },
      { name: "Thu", Consumption: 2780, Production: 3100, Temperature: 25, Humidity: 70 },
      { name: "Fri", Consumption: 1890, Production: 2200, Temperature: 26, Humidity: 75 },
      { name: "Sat", Consumption: 2390, Production: 2600, Temperature: 24, Humidity: 80 },
    ]}
    xAxisKey="name"
    bars={[
      { dataKey: "Consumption", unit: "kWh" },
      { dataKey: "Production", unit: "kWh" }
    ]}
    lines={[
      { dataKey: "Temperature", yAxisId: "right" },
      { dataKey: "Humidity", unit: "%", yAxisId: "right2" }
    ]}
    yAxisUnit="kWh"
    ${getPropsToString(getPropsMapping(data, inputConfig), { join: '\n\t', skip: skipProps })}${thresholdsSnippet}${xReferenceLinesSnippet}${yReferenceLinesSnippet}
/>`
        .replace(/^\s*$(?:\r\n?|\n)/gm, '')
        .replace(/(?:^|)( {4}|\t)/gm, '    ');
};

export const LineBarComposedChartPlaygroundComponent = (): JSX.Element => (
    <Box
        sx={{
            width: '100%',
            height: { xs: 'calc(100vh - 105px)', sm: 'calc(100vh - 113px)' },
            '& .mediumAxis, & .largeAxis, & .smallAxis': {
                margin: 'auto',
            },
        }}
    >
        <Playground
            inputConfig={inputConfig}
            codeSnippet={generateSnippet}
            previewComponent={LineBarComposedChartPreview}
        />
    </Box>
);
