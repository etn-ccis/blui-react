import React, { JSX } from 'react';
import Box from '@mui/material/Box';
import { CheckCircle, NotificationImportant, Warning } from '@mui/icons-material';
import {
    InputConfig,
    PreviewComponent,
    CodeSnippetFunction,
    getPropsToString,
    getPropsMapping,
    Playground,
} from '@brightlayer-ui/react-doc-components';
import { predictiveData } from '../../data/Linedata';
import { ChartUnderlay, LineChart } from '@brightlayer-ui/chart-components';
import { removeEmptyProps } from '../../../shared';

type UnderlayIconName = 'default' | 'check' | 'warning' | 'critical';

const underlayIcons = {
    default: undefined,
    check: <CheckCircle fontSize="small" />,
    warning: <Warning fontSize="small" />,
    critical: <NotificationImportant fontSize="small" />,
} satisfies Record<UnderlayIconName, JSX.Element | undefined>;

const underlayIconComponentNames: Record<Exclude<UnderlayIconName, 'default'>, string> = {
    check: 'CheckCircle',
    warning: 'Warning',
    critical: 'NotificationImportant',
};

const resolveLineXAxisInterval = (
    value: unknown
): number | 'preserveStart' | 'preserveEnd' | 'preserveStartEnd' | 'equidistantPreserveStart' | undefined => {
    if (value === undefined || value === null || value === '') {
        return undefined;
    }

    const normalized = String(value).trim();
    if (
        normalized === 'preserveStart' ||
        normalized === 'preserveEnd' ||
        normalized === 'preserveStartEnd' ||
        normalized === 'equidistantPreserveStart'
    ) {
        return normalized;
    }

    const parsed = Number(normalized);
    return Number.isNaN(parsed) ? undefined : parsed;
};

const resolveLineDomainValue = (value: unknown): number | undefined => {
    if (value === undefined || value === null || value === '') {
        return undefined;
    }

    const parsed = Number(value);
    return Number.isNaN(parsed) ? undefined : parsed;
};

const getUnderlayThresholds = (
    orientation: 'horizontal' | 'vertical',
    thresholdValues: unknown[],
    thresholdColors: unknown[],
    thresholdIcons: unknown[],
    thresholdIconColors: unknown[]
): Array<{
    value: number | string;
    color?: string;
    icon?: JSX.Element;
    iconColor?: string;
}> =>
    thresholdValues.flatMap((thresholdValue, index) => {
        if (thresholdValue === undefined || thresholdValue === null || thresholdValue === '') {
            return [];
        }

        return [
            {
                value: orientation === 'horizontal' ? Number(thresholdValue) : String(thresholdValue),
                color: (thresholdColors[index] as string) || undefined,
                icon: underlayIcons[thresholdIcons[index] as UnderlayIconName],
                iconColor: (thresholdIconColors[index] as string) || undefined,
            },
        ];
    });

const monthlyData = [
    { name: 'Jan', 'Legend 1': 115, 'Legend 2': 150, 'Legend 3': 30 },
    { name: 'Feb', 'Legend 1': 160, 'Legend 2': 65, 'Legend 3': 80 },
    { name: 'Mar', 'Legend 1': 150, 'Legend 2': 70, 'Legend 3': 25 },
    { name: 'Apr', 'Legend 1': 170, 'Legend 2': 90, 'Legend 3': 45 },
    { name: 'May', 'Legend 1': 135, 'Legend 2': 105, 'Legend 3': 50 },
    { name: 'Jun', 'Legend 1': 155, 'Legend 2': 80, 'Legend 3': 76 },
];

const inputConfig: InputConfig = [
    {
        id: 'type',
        type: 'select',
        typeLabel: `'standard', 'predictive'`,
        description: 'Select the chart type to display',
        required: true,
        initialValue: 'standard',
        options: [
            { label: 'Standard', value: 'standard' },
            { label: 'Predictive', value: 'predictive' },
        ],
        category: 'Required Props',
    },
    {
        id: 'legendType',
        type: 'select',
        typeLabel: `'none', 'standard', 'interactive'`,
        description: 'Select the type of legend to display',
        required: false,
        initialValue: 'standard',
        options: [
            { label: 'None', value: 'none' },
            { label: 'Standard', value: 'standard' },
            { label: 'Interactive', value: 'interactive' },
        ],
        category: 'Optional Props',
    },
    {
        id: 'size',
        type: 'select',
        typeLabel: `'small' | 'medium' | 'large'`,
        description: 'Size of the line chart',
        required: false,
        initialValue: 'medium',
        options: [
            { label: 'Small', value: 'small' },
            { label: 'Medium', value: 'medium' },
            { label: 'Large', value: 'large' },
        ],
        defaultValue: 'medium',
        category: 'Optional Props',
    },
    {
        id: 'lineType',
        type: 'select',
        typeLabel: `'linear', 'monotone', 'step', 'stepBefore', 'stepAfter'`,
        description: 'The interpolation type used to draw the lines',
        required: false,
        initialValue: 'linear',
        options: [
            { label: 'Linear', value: 'linear' },
            { label: 'Monotone', value: 'monotone' },
            { label: 'Step', value: 'step' },
            { label: 'Step Before', value: 'stepBefore' },
            { label: 'Step After', value: 'stepAfter' },
        ],
        defaultValue: 'linear',
        category: 'Optional Props',
    },
    {
        id: 'tooltipType',
        type: 'select',
        typeLabel: `'single', 'multiple', 'none'`,
        description: 'Select the type of tooltip to display',
        required: false,
        initialValue: 'multiple',
        options: [
            { label: 'None', value: 'none' },
            { label: 'Single Item Tooltip', value: 'single' },
            { label: 'Multiple Item Tooltip', value: 'multiple' },
        ],
        category: 'Optional Props',
    },
    {
        id: 'dots',
        type: 'boolean',
        initialValue: false,
        typeLabel: 'boolean',
        description: 'Show or hide dots on the chart',
        required: false,
        defaultValue: false,
        category: 'Optional Props',
    },
    {
        id: 'yAxisUnitPrefix',
        type: 'boolean',
        initialValue: false,
        typeLabel: 'boolean',
        description: 'Render the Y-axis unit before the value',
        required: false,
        defaultValue: false,
        category: 'Optional Props',
    },
    {
        id: 'useMinMaxDomain',
        type: 'boolean',
        typeLabel: 'boolean',
        description: 'Whether to use the minimum and maximum values of the dataset for the Y-axis domain',
        required: false,
        defaultValue: false,
        category: 'Optional Props',
    },
    {
        id: 'lineWidth',
        type: 'number',
        typeLabel: 'number',
        description: 'Line stroke width in pixels',
        required: false,
        minValue: 1,
        maxValue: 8,
        valueStep: 1,
        category: 'Optional Props',
    },
    {
        id: 'gridLineCount',
        type: 'number',
        typeLabel: 'number',
        description: 'Number of horizontal grid lines to render',
        required: false,
        minValue: 2,
        maxValue: 10,
        valueStep: 1,
        category: 'Optional Props',
    },
    {
        id: 'xAxisInterval',
        type: 'string',
        typeLabel: `number | 'preserveStart' | 'preserveEnd' | 'preserveStartEnd' | 'equidistantPreserveStart'`,
        description: 'X-axis tick interval strategy',
        required: false,
        category: 'Optional Props',
    },
    {
        id: 'yAxisDomainMin',
        type: 'string',
        typeLabel: 'number',
        description: 'Lower Y-axis domain bound',
        required: false,
        category: 'Optional Props',
    },
    {
        id: 'yAxisDomainMax',
        type: 'string',
        typeLabel: 'number',
        description: 'Upper Y-axis domain bound',
        required: false,
        category: 'Optional Props',
    },
    {
        id: 'yRefLineValue',
        type: 'number',
        typeLabel: 'number',
        description: 'The value at which to draw a horizontal (y-axis) reference line',
        required: false,
        minValue: 0,
        maxValue: 200,
        valueStep: 1,
        defaultValue: 0,
        category: 'Optional Props',
    },
    {
        id: 'yRefLabelText',
        type: 'string',
        typeLabel: 'string',
        description: 'The label text for the y-axis reference line',
        required: false,
        defaultValue: '',
        category: 'Optional Props',
    },
    {
        id: 'yRefLineStyle',
        type: 'select',
        typeLabel: `'text', 'chip'`,
        description: 'The style of the y-axis reference line label',
        required: false,
        initialValue: 'text',
        options: [
            { label: 'Text', value: 'text' },
            { label: 'Chip', value: 'chip' },
        ],
        category: 'Optional Props',
    },
    {
        id: 'xRefLineValue',
        type: 'string',
        typeLabel: 'string or number',
        description: 'The value at which to draw a vertical (x-axis) reference line',
        required: false,
        initialValue: '',
        category: 'Optional Props',
    },
    {
        id: 'xRefLabelText',
        type: 'string',
        typeLabel: 'string',
        description: 'The label text for the x-axis reference line',
        required: false,
        defaultValue: '',
        category: 'Optional Props',
    },
    {
        id: 'xRefLineStyle',
        type: 'select',
        typeLabel: `'text', 'chip'`,
        description: 'The style of the x-axis reference line label',
        required: false,
        initialValue: 'text',
        options: [
            { label: 'Text', value: 'text' },
            { label: 'Chip', value: 'chip' },
        ],
        category: 'Optional Props',
    },
    {
        id: 'thresholdValue',
        type: 'number',
        typeLabel: 'number',
        description: 'The value above which the line takes the threshold color',
        required: false,
        minValue: 0,
        maxValue: 200,
        valueStep: 1,
        defaultValue: 0,
        category: 'Optional Props',
    },
    {
        id: 'thresholdColor',
        type: 'color',
        typeLabel: 'string',
        description: 'The line color applied above the threshold value',
        required: false,
        defaultValue: '',
        category: 'Optional Props',
    },
    {
        id: 'underlayOrientation',
        type: 'select',
        typeLabel: `'horizontal', 'vertical'`,
        description: 'The orientation of the underlay threshold bands',
        required: false,
        options: [
            { label: 'Horizontal', value: 'horizontal' },
            { label: 'Vertical', value: 'vertical' },
        ],
        category: 'Optional Props',
    },
    {
        id: 'underlayThresholdOneValue',
        type: 'string',
        typeLabel: 'number | string',
        description: 'The value of the first underlay threshold object',
        required: false,
        defaultValue: '',
        category: 'Optional Props',
    },
    {
        id: 'underlayThresholdOneColor',
        type: 'color',
        typeLabel: 'string',
        description: 'The color of the first underlay threshold object',
        required: false,
        defaultValue: '',
        category: 'Optional Props',
    },
    {
        id: 'underlayThresholdOneIcon',
        type: 'select',
        typeLabel: 'JSX.Element',
        description: 'The icon of the first underlay threshold object',
        required: false,
        initialValue: 'default',
        options: [
            { label: 'Default', value: 'default' },
            { label: 'Check', value: 'check' },
            { label: 'Warning', value: 'warning' },
            { label: 'Critical', value: 'critical' },
        ],
        category: 'Optional Props',
    },
    {
        id: 'underlayThresholdOneIconColor',
        type: 'color',
        typeLabel: 'string',
        description: 'The icon color of the first underlay threshold object',
        required: false,
        defaultValue: '',
        category: 'Optional Props',
    },
    {
        id: 'underlayThresholdTwoValue',
        type: 'string',
        typeLabel: 'number | string',
        description: 'The value of the second underlay threshold object',
        required: false,
        defaultValue: '',
        category: 'Optional Props',
    },
    {
        id: 'underlayThresholdTwoColor',
        type: 'color',
        typeLabel: 'string',
        description: 'The color of the second underlay threshold object',
        required: false,
        defaultValue: '',
        category: 'Optional Props',
    },
    {
        id: 'underlayThresholdTwoIcon',
        type: 'select',
        typeLabel: 'JSX.Element',
        description: 'The icon of the second underlay threshold object',
        required: false,
        initialValue: 'default',
        options: [
            { label: 'Default', value: 'default' },
            { label: 'Check', value: 'check' },
            { label: 'Warning', value: 'warning' },
            { label: 'Critical', value: 'critical' },
        ],
        category: 'Optional Props',
    },
    {
        id: 'underlayThresholdTwoIconColor',
        type: 'color',
        typeLabel: 'string',
        description: 'The icon color of the second underlay threshold object',
        required: false,
        defaultValue: '',
        category: 'Optional Props',
    },
    {
        id: 'underlayThresholdThreeValue',
        type: 'string',
        typeLabel: 'number | string',
        description: 'The value of the third underlay threshold object',
        required: false,
        defaultValue: '',
        category: 'Optional Props',
    },
    {
        id: 'underlayThresholdThreeColor',
        type: 'color',
        typeLabel: 'string',
        description: 'The color of the third underlay threshold object',
        required: false,
        defaultValue: '',
        category: 'Optional Props',
    },
    {
        id: 'underlayThresholdThreeIcon',
        type: 'select',
        typeLabel: 'JSX.Element',
        description: 'The icon of the third underlay threshold object',
        required: false,
        initialValue: 'default',
        options: [
            { label: 'Default', value: 'default' },
            { label: 'Check', value: 'check' },
            { label: 'Warning', value: 'warning' },
            { label: 'Critical', value: 'critical' },
        ],
        category: 'Optional Props',
    },
    {
        id: 'underlayThresholdThreeIconColor',
        type: 'color',
        typeLabel: 'string',
        description: 'The icon color of the third underlay threshold object',
        required: false,
        defaultValue: '',
        category: 'Optional Props',
    },
];

const LineChartPreview: PreviewComponent = ({ data }) => {
    const {
        type,
        legendType,
        size,
        lineType,
        tooltipType,
        yAxisUnitPrefix,
        lineWidth,
        gridLineCount,
        xAxisInterval,
        yAxisDomainMin,
        yAxisDomainMax,
        yRefLineValue,
        yRefLabelText,
        yRefLineStyle,
        xRefLineValue,
        xRefLabelText,
        xRefLineStyle,
        thresholdValue,
        thresholdColor,
        underlayOrientation,
        underlayThresholdOneValue,
        underlayThresholdOneColor,
        underlayThresholdOneIcon,
        underlayThresholdOneIconColor,
        underlayThresholdTwoValue,
        underlayThresholdTwoColor,
        underlayThresholdTwoIcon,
        underlayThresholdTwoIconColor,
        underlayThresholdThreeValue,
        underlayThresholdThreeColor,
        underlayThresholdThreeIcon,
        underlayThresholdThreeIconColor,
        ...rest
    } = data;

    const isPredictive = type === 'predictive';

    const predictiveLines = [
        {
            dataKey: 'Electric Grid',
            dataKey1: 'measured',
            dataKey2: 'forecast',
            dataLabel1: 'ElectricGridMeasured',
            dataLabel2: 'ElectricGridPredicted',
        },
        {
            dataKey: 'EV Chargers',
            dataKey1: 'measured',
            dataKey2: 'forecast',
            dataLabel1: 'EVChargersMeasured',
            dataLabel2: 'EVChargersPredicted',
        },
        {
            dataKey: 'Solar Panels',
            dataKey1: 'measured',
            dataKey2: 'forecast',
            dataLabel1: 'SolarPanelsMeasured',
            dataLabel2: 'SolarPanelsPredicted',
        },
        {
            dataKey: 'xStorage',
            dataKey1: 'measured',
            dataKey2: 'forecast',
            dataLabel1: 'XStorageMeasured',
            dataLabel2: 'XStoragePredicted',
        },
        {
            dataKey: 'Other Loads',
            dataKey1: 'measured',
            dataKey2: 'forecast',
            dataLabel1: 'OtherLoadsMeasured',
            dataLabel2: 'OtherLoadsPredicted',
        },
    ];

    const nonPredictiveLines = [{ dataKey: 'Legend 1' }, { dataKey: 'Legend 2' }, { dataKey: 'Legend 3' }];

    // Build a single y-axis reference line from the flat playground controls.
    const yReferenceLines =
        yRefLineValue !== '' && yRefLineValue !== undefined && Number(yRefLineValue) !== 0
            ? [
                  {
                      value: Number(yRefLineValue),
                      label: (yRefLabelText as string) || undefined,
                      style: (yRefLineStyle as 'text' | 'chip') || 'text',
                  },
              ]
            : undefined;

    // Build a single x-axis reference line from the flat playground controls.
    const xReferenceLines =
        xRefLineValue !== '' && xRefLineValue !== undefined
            ? [
                  {
                      value: String(xRefLineValue),
                      label: (xRefLabelText as string) || undefined,
                      style: (xRefLineStyle as 'text' | 'chip') || 'text',
                  },
              ]
            : undefined;

    // Build a single line-color threshold from the flat playground controls.
    const thresholds =
        thresholdValue !== '' && thresholdValue !== undefined && Number(thresholdValue) !== 0
            ? [
                  {
                      ifAbove: Number(thresholdValue),
                      color: (thresholdColor as string) || undefined,
                  },
              ]
            : undefined;

    const resolvedYAxisDomainMin = resolveLineDomainValue(yAxisDomainMin);
    const resolvedYAxisDomainMax = resolveLineDomainValue(yAxisDomainMax);
    const yAxisDomain: [number, number] | undefined =
        resolvedYAxisDomainMin !== undefined && resolvedYAxisDomainMax !== undefined
            ? [resolvedYAxisDomainMin, resolvedYAxisDomainMax]
            : undefined;

    const underlayThresholds = underlayOrientation
        ? getUnderlayThresholds(
              underlayOrientation as 'horizontal' | 'vertical',
              [underlayThresholdOneValue, underlayThresholdTwoValue, underlayThresholdThreeValue],
              [underlayThresholdOneColor, underlayThresholdTwoColor, underlayThresholdThreeColor],
              [underlayThresholdOneIcon, underlayThresholdTwoIcon, underlayThresholdThreeIcon],
              [underlayThresholdOneIconColor, underlayThresholdTwoIconColor, underlayThresholdThreeIconColor]
          )
        : [];

    // Build the underlay element from the flat playground controls. A single threshold
    // object is valid and renders the zone up to its boundary.
    const underlay =
        underlayOrientation && underlayThresholds.length > 0 ? (
            <ChartUnderlay
                orientation={underlayOrientation as 'horizontal' | 'vertical'}
                thresholds={underlayThresholds}
            />
        ) : undefined;

    const sharedProps = {
        yAxisUnit: 'kW',
        yAxisUnitPrefix: yAxisUnitPrefix as boolean,
        legendType: legendType as 'none' | 'standard' | 'interactive',
        tooltipType: tooltipType as 'none' | 'single' | 'multiple',
        size: size as 'small' | 'medium' | 'large',
        lineType: lineType as 'linear' | 'monotone' | 'step' | 'stepBefore' | 'stepAfter',
        lineWidth: lineWidth !== undefined && lineWidth !== null && lineWidth !== '' ? Number(lineWidth) : undefined,
        gridLineCount:
            gridLineCount !== undefined && gridLineCount !== null && gridLineCount !== ''
                ? Number(gridLineCount)
                : undefined,
        xAxisInterval: resolveLineXAxisInterval(xAxisInterval),
        yAxisDomain,
        yReferenceLines,
        xReferenceLines,
        thresholds,
        underlay,
        ...removeEmptyProps(rest),
    };

    return (
        <Box sx={{ alignItems: 'center', ml: 4, mt: 2 }}>
            {isPredictive ? (
                <LineChart
                    type="predictive"
                    data={predictiveData}
                    lines={predictiveLines}
                    xAxisKey="x"
                    yAxisKey="y"
                    chartWidth={700}
                    {...sharedProps}
                />
            ) : (
                <LineChart
                    type="standard"
                    data={monthlyData}
                    lines={nonPredictiveLines}
                    xAxisKey="name"
                    {...sharedProps}
                />
            )}
        </Box>
    );
};

const generateSnippet: CodeSnippetFunction = (data) => {
    const isPredictive = data.type === 'predictive';

    // Flat controls that are hand-assembled into array/element props below are skipped
    // from the auto-generated prop string so they are not emitted as invalid flat props.
    const skip = [
        'type',
        'yRefLineValue',
        'yRefLabelText',
        'yRefLineStyle',
        'xRefLineValue',
        'xRefLabelText',
        'xRefLineStyle',
        'thresholdValue',
        'thresholdColor',
        'xAxisInterval',
        'yAxisDomainMin',
        'yAxisDomainMax',
        'underlayOrientation',
        'underlayThresholdOneValue',
        'underlayThresholdOneColor',
        'underlayThresholdOneIcon',
        'underlayThresholdOneIconColor',
        'underlayThresholdTwoValue',
        'underlayThresholdTwoColor',
        'underlayThresholdTwoIcon',
        'underlayThresholdTwoIconColor',
        'underlayThresholdThreeValue',
        'underlayThresholdThreeColor',
        'underlayThresholdThreeIcon',
        'underlayThresholdThreeIconColor',
    ];

    const autoProps = getPropsToString(getPropsMapping(data, inputConfig), {
        join: '\n\t',
        skip,
    });

    const yReferenceLinesSnippet =
        data.yRefLineValue !== '' && data.yRefLineValue !== undefined && Number(data.yRefLineValue) !== 0
            ? `\n    yReferenceLines={[\n        { value: ${Number(
                  data.yRefLineValue
              )}, label: "${data.yRefLabelText ?? ''}", style: "${data.yRefLineStyle ?? 'text'}" },\n    ]}`
            : '';

    const xReferenceLinesSnippet =
        data.xRefLineValue !== '' && data.xRefLineValue !== undefined
            ? `\n    xReferenceLines={[\n        { value: "${data.xRefLineValue}", label: "${
                  data.xRefLabelText ?? ''
              }", style: "${data.xRefLineStyle ?? 'text'}" },\n    ]}`
            : '';

    const thresholdsSnippet =
        data.thresholdValue !== '' && data.thresholdValue !== undefined && Number(data.thresholdValue) !== 0
            ? `\n    thresholds={[\n        { ifAbove: ${Number(data.thresholdValue)}${
                  data.thresholdColor ? `, color: "${data.thresholdColor}"` : ''
              } },\n    ]}`
            : '';

    const resolvedXAxisInterval = resolveLineXAxisInterval(data.xAxisInterval);
    const xAxisIntervalSnippet =
        resolvedXAxisInterval !== undefined
            ? `\n    xAxisInterval={${
                  typeof resolvedXAxisInterval === 'number' ? resolvedXAxisInterval : `"${resolvedXAxisInterval}"`
              }}`
            : '';

    const resolvedSnippetYAxisDomainMin = resolveLineDomainValue(data.yAxisDomainMin);
    const resolvedSnippetYAxisDomainMax = resolveLineDomainValue(data.yAxisDomainMax);
    const yAxisDomainSnippet =
        resolvedSnippetYAxisDomainMin !== undefined && resolvedSnippetYAxisDomainMax !== undefined
            ? `\n    yAxisDomain={[${resolvedSnippetYAxisDomainMin}, ${resolvedSnippetYAxisDomainMax}]}`
            : '';

    const underlaySnippetThresholds = data.underlayOrientation
        ? [
              {
                  value: data.underlayThresholdOneValue,
                  color: data.underlayThresholdOneColor,
                  icon: data.underlayThresholdOneIcon,
                  iconColor: data.underlayThresholdOneIconColor,
              },
              {
                  value: data.underlayThresholdTwoValue,
                  color: data.underlayThresholdTwoColor,
                  icon: data.underlayThresholdTwoIcon,
                  iconColor: data.underlayThresholdTwoIconColor,
              },
              {
                  value: data.underlayThresholdThreeValue,
                  color: data.underlayThresholdThreeColor,
                  icon: data.underlayThresholdThreeIcon,
                  iconColor: data.underlayThresholdThreeIconColor,
              },
          ].flatMap((threshold) => {
              if (threshold.value === undefined || threshold.value === null || threshold.value === '') {
                  return [];
              }

              return [
                  {
                      ...threshold,
                      value:
                          data.underlayOrientation === 'horizontal' ? Number(threshold.value) : String(threshold.value),
                  },
              ];
          })
        : [];
    const underlaySnippet =
        data.underlayOrientation && underlaySnippetThresholds.length > 0
            ? `\n    underlay={\n        <ChartUnderlay orientation="${
                  data.underlayOrientation
              }" thresholds={[${underlaySnippetThresholds
                  .map(
                      ({ value, color, icon, iconColor }) =>
                          `{ value: ${typeof value === 'number' ? value : `"${value}"`}${
                              color ? `, color: "${color}"` : ''
                          }${
                              icon && icon !== 'default'
                                  ? `, icon: <${
                                        underlayIconComponentNames[icon as Exclude<UnderlayIconName, 'default'>]
                                    } />`
                                  : ''
                          }${iconColor ? `, iconColor: "${iconColor}"` : ''} }`
                  )
                  .join(', ')}]}/>\n    }`
            : '';

    const manualProps = [
        thresholdsSnippet,
        yReferenceLinesSnippet,
        xReferenceLinesSnippet,
        xAxisIntervalSnippet,
        yAxisDomainSnippet,
        underlaySnippet,
    ].join('');

    const predictiveSnippet = `
  <LineChart 
    type="predictive"
    data={[
        {
            name: "Electric_Grid",
            measured: [
                { x: "00:00", y: 100 },
                { x: "06:00", y: 105 },
                { x: "12:00", y: 140 },
                { x: "18:00", y: 150 },
            ],
            forecast: [
                { x: "18:00", y: 150 },
                { x: "20:00", y: 165 },
                { x: "24:00", y: 110 },
            ],
        },
        // ...EV Chargers, Solar Panels, xStorage, Other Loads
    ]}
    xAxisKey="x"
    yAxisKey="y"
    yAxisUnit="kW"
    lines={[
        {
            dataKey: "Electric Grid",
            dataKey1: "measured",
            dataKey2: "forecast",
            dataLabel1: "ElectricGridMeasured",
            dataLabel2: "ElectricGridPredicted",
            stroke: "#0088f2",
        },
        {
            dataKey: "EV Chargers",
            dataKey1: "measured",
            dataKey2: "forecast",
            dataLabel1: "EVChargersMeasured",
            dataLabel2: "EVChargersPredicted",
            stroke: "#E2721A",
        },
        {
            dataKey: "Solar Panels",
            dataKey1: "measured",
            dataKey2: "forecast",
            dataLabel1: "SolarPanelsMeasured",
            dataLabel2: "SolarPanelsPredicted",
            stroke: "#F0C808",
        },
        {
            dataKey: "xStorage",
            dataKey1: "measured",
            dataKey2: "forecast",
            dataLabel1: "StorageMeasured",
            dataLabel2: "StoragePredicted",
            stroke: "#39A0AB",
        },
        {
            dataKey: "Other Loads",
            dataKey1: "measured",
            dataKey2: "forecast",
            dataLabel1: "OtherLoadsMeasured",
            dataLabel2: "OtherLoadsPredicted",
            stroke: "#9B59B6",
        },
    ]}${manualProps}
    ${autoProps}
/>`;

    const standardSnippet = `
<LineChart 
    type="standard"
    data={[
        { name: "Jan", "Legend 1": 115, "Legend 2": 150, "Legend 3": 30 },
        { name: "Feb", "Legend 1": 160, "Legend 2": 65, "Legend 3": 80 },
        { name: "Mar", "Legend 1": 150, "Legend 2": 70, "Legend 3": 25 },
        { name: "Apr", "Legend 1": 170, "Legend 2": 90, "Legend 3": 45 },
        { name: "May", "Legend 1": 135, "Legend 2": 105, "Legend 3": 50 },
        { name: "Jun", "Legend 1": 155, "Legend 2": 80, "Legend 3": 76 },
    ]}
    xAxisKey="name"
    yAxisUnit="kW"
    lines={[
        { dataKey: "Legend 1", stroke: "#005EB8" },
        { dataKey: "Legend 2", stroke: "#A5B51C" },
        { dataKey: "Legend 3", stroke: "#E2721A" },
    ]}${manualProps}
    ${autoProps}
/>`;

    return (isPredictive ? predictiveSnippet : standardSnippet)
        .replace(/^\s*$(?:\r\n?|\n)/gm, '')
        .replace(/(?:^|)( {4}|\t)/gm, '    ');
};

export const LineChartPlaygroundComponent = (): JSX.Element => (
    <Box
        sx={{
            width: '100%',
            height: { xs: 'calc(100vh - 105px)', sm: 'calc(100vh - 113px)' },
            '& .mediumAxis, & .largeAxis, & .smallAxis': {
                margin: 'auto',
            },
        }}
    >
        <Playground inputConfig={inputConfig} codeSnippet={generateSnippet} previewComponent={LineChartPreview} />
    </Box>
);
