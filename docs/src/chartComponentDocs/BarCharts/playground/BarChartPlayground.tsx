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
import { data as chartData } from '../../data/data.js';
import { BarChart, ChartUnderlay } from '@brightlayer-ui/chart-components';
import { removeEmptyProps } from '../../../shared/utilities.js';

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

type BarChartPlaygroundData = {
    tooltip?: boolean;
    size?: 'small' | 'medium' | 'large';
    yReferenceLineLabel?: string;
    xReferenceLineLabel?: string;
    xReferenceLineValue?: string | number;
    yReferenceLineValue?: string | number;
    yReferenceLineStyle?: 'text' | 'chip';
    xReferenceLineStyle?: 'text' | 'chip';
    yAxisUnitPrefix?: boolean;
    orientation?: 'vertical' | 'horizontal';
    legendType?: 'standard' | 'interactive' | 'none';
    thresholdValue?: string | number;
    thresholdColor?: string;
    underlayOrientation?: 'horizontal' | 'vertical';
    underlayThresholdOneValue?: string | number;
    underlayThresholdOneColor?: string;
    underlayThresholdOneIcon?: UnderlayIconName;
    underlayThresholdOneIconColor?: string;
    underlayThresholdTwoValue?: string | number;
    underlayThresholdTwoColor?: string;
    underlayThresholdTwoIcon?: UnderlayIconName;
    underlayThresholdTwoIconColor?: string;
    underlayThresholdThreeValue?: string | number;
    underlayThresholdThreeColor?: string;
    underlayThresholdThreeIcon?: UnderlayIconName;
    underlayThresholdThreeIconColor?: string;
    barGap?: number;
    barSize?: number;
    gridLineCount?: number;
    showEmptyState?: boolean;
    [key: string]: unknown;
};

const inputConfig: InputConfig = [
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
        id: 'size',
        type: 'select',
        typeLabel: `'small', 'medium', 'large'`,
        description: 'Size of bar chart',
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
        id: 'xReferenceLineValue',
        type: 'select',
        typeLabel: `'Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'`,
        description: 'X reference line value',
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
        id: 'yReferenceLineValue',
        type: 'number',
        typeLabel: `number`,
        description: 'Y reference line value',
        required: false,
        minValue: 0,
        maxValue: 4000,
        valueStep: 1000,
        initialValue: 3000,
        defaultValue: 'inherit',
        category: 'Other Configuration',
    },
    {
        id: 'yReferenceLineLabel',
        label: 'yReferenceLineLabel',
        type: 'string',
        typeLabel: 'string',
        description: 'The Y reference line label',
        required: false,
        defaultValue: 'inherit',
        category: 'Other Configuration',
    },
    {
        id: 'xReferenceLineLabel',
        label: 'xReferenceLineLabel',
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
        id: 'yAxisUnitPrefix',
        label: 'yAxisUnitPrefix',
        type: 'boolean',
        typeLabel: 'boolean',
        description: 'When true, renders the Y-axis unit before the value',
        required: false,
        initialValue: false,
        category: 'Optional Props',
    },
    {
        id: 'orientation',
        type: 'select',
        typeLabel: `'vertical', 'horizontal'`,
        description: 'The orientation of the bar chart',
        required: false,
        options: [
            { label: 'vertical', value: 'vertical' },
            { label: 'horizontal', value: 'horizontal' },
        ],
        initialValue: 'vertical',
        defaultValue: 'vertical',
        category: 'Optional Props',
    },
    {
        id: 'legendType',
        type: 'select',
        typeLabel: `'standard', 'interactive', 'none'`,
        description: 'The type of legend to display',
        required: false,
        options: [
            { label: 'standard', value: 'standard' },
            { label: 'interactive', value: 'interactive' },
            { label: 'none', value: 'none' },
        ],
        initialValue: 'standard',
        defaultValue: 'standard',
        category: 'Optional Props',
    },
    {
        id: 'thresholdValue',
        type: 'number',
        typeLabel: 'number',
        description: 'Value used for thresholds[0].ifAbove in the generated thresholds array',
        required: false,
        minValue: 0,
        maxValue: 10000,
        valueStep: 500,
        initialValue: 2000,
        category: 'Other Configuration',
    },
    {
        id: 'thresholdColor',
        label: 'thresholdColor',
        type: 'color',
        typeLabel: 'string',
        description: 'Color used for thresholds[0].color in the generated thresholds array',
        required: false,
        category: 'Other Configuration',
        initialValue: '#CA3C3D',
    },
    {
        id: 'useSvgText',
        type: 'boolean',
        initialValue: false,
        typeLabel: 'boolean',
        description: 'Use native SVG text instead of foreignObject labels',
        required: false,
        defaultValue: false,
        category: 'Optional Props',
    },
    {
        id: 'underlayOrientation',
        type: 'select',
        typeLabel: `'horizontal', 'vertical'`,
        description: 'The orientation of underlay threshold bands',
        required: false,
        options: [
            { label: 'horizontal', value: 'horizontal' },
            { label: 'vertical', value: 'vertical' },
        ],
        initialValue: 'horizontal',
        defaultValue: 'horizontal',
        category: 'Other Configuration',
    },
    ...(['One', 'Two', 'Three'] as const).flatMap((position) => [
        {
            id: `underlayThreshold${position}Value`,
            type: 'string' as const,
            typeLabel: 'number | string',
            description: `The value of the ${position.toLowerCase()} underlay threshold object`,
            required: false,
            category: 'Other Configuration',
        },
        {
            id: `underlayThreshold${position}Color`,
            type: 'color' as const,
            typeLabel: 'string',
            description: `The color of the ${position.toLowerCase()} underlay threshold object`,
            required: false,
            category: 'Other Configuration',
        },
        {
            id: `underlayThreshold${position}Icon`,
            type: 'select' as const,
            typeLabel: 'JSX.Element',
            description: `The icon of the ${position.toLowerCase()} underlay threshold object`,
            required: false,
            initialValue: 'default',
            options: [
                { label: 'Default', value: 'default' },
                { label: 'Check', value: 'check' },
                { label: 'Warning', value: 'warning' },
                { label: 'Critical', value: 'critical' },
            ],
            category: 'Other Configuration',
        },
        {
            id: `underlayThreshold${position}IconColor`,
            type: 'color' as const,
            typeLabel: 'string',
            description: `The icon color of the ${position.toLowerCase()} underlay threshold object`,
            required: false,
            category: 'Other Configuration',
        },
    ]),
    {
        id: 'barGap',
        type: 'number',
        typeLabel: 'number',
        description: 'Gap between bars in a grouped bar chart',
        required: false,
        minValue: 0,
        maxValue: 20,
        valueStep: 2,
        initialValue: 4,
        defaultValue: 4,
        category: 'Optional Props',
    },
    {
        id: 'barSize',
        type: 'number',
        typeLabel: 'number',
        description: 'Width of each bar in pixels (8-40, should be a multiple of 4)',
        required: false,
        minValue: 8,
        maxValue: 40,
        valueStep: 4,
        initialValue: 24,
        defaultValue: 24,
        category: 'Optional Props',
    },
    {
        id: 'gridLineCount',
        type: 'number',
        typeLabel: 'number',
        description: 'Number of grid lines (and Y-axis ticks) to display',
        required: false,
        minValue: 2,
        maxValue: 10,
        valueStep: 1,
        initialValue: 7,
        category: 'Optional Props',
    },
    {
        id: 'showEmptyState',
        type: 'boolean',
        initialValue: false,
        typeLabel: 'boolean',
        description: 'Toggle to show the chart with empty data (for testing empty state)',
        required: false,
        defaultValue: false,
        category: 'Other Configuration',
    },
];

const BarChartPreview: PreviewComponent = ({ data }) => {
    const typedData = data as BarChartPlaygroundData;
    const {
        tooltip,
        size,
        yReferenceLineLabel,
        xReferenceLineLabel,
        xReferenceLineValue,
        yReferenceLineValue,
        yReferenceLineStyle,
        xReferenceLineStyle,
        yAxisUnitPrefix,
        orientation,
        legendType,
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
        barGap,
        barSize,
        gridLineCount,
        showEmptyState,
        ...rest
    } = typedData;

    const xRefLabel = typeof xReferenceLineLabel === 'string' ? xReferenceLineLabel : undefined;
    const yRefLabel = typeof yReferenceLineLabel === 'string' ? yReferenceLineLabel : undefined;
    const xRefStyle =
        xReferenceLineStyle === 'chip' || xReferenceLineStyle === 'text' ? xReferenceLineStyle : undefined;
    const yRefStyle =
        yReferenceLineStyle === 'chip' || yReferenceLineStyle === 'text' ? yReferenceLineStyle : undefined;

    const xReferenceLines: Array<{ value: string | number; label?: string; style?: 'text' | 'chip' }> | undefined =
        xReferenceLineValue !== undefined && xReferenceLineValue !== ''
            ? [
                  {
                      value: xReferenceLineValue as string | number,
                      label: xRefLabel,
                      style: xRefStyle,
                  },
              ]
            : undefined;

    const yReferenceLines: Array<{ value: string | number; label?: string; style?: 'text' | 'chip' }> | undefined =
        yReferenceLineValue !== undefined && yReferenceLineValue !== null && yReferenceLineValue !== ''
            ? [
                  {
                      value: Number(yReferenceLineValue),
                      label: yRefLabel,
                      style: yRefStyle,
                  },
              ]
            : undefined;

    // Give horizontal layouts extra vertical space so underlay icons are not obscured by top grouped bars.
    const horizontalChartHeight =
        orientation === 'horizontal' ? (size === 'large' ? 700 : size === 'medium' ? 440 : 320) : undefined;

    const resolvedOrientation = orientation === 'horizontal' || orientation === 'vertical' ? orientation : 'vertical';
    const resolvedUnderlayOrientation =
        underlayOrientation === 'horizontal' || underlayOrientation === 'vertical' ? underlayOrientation : undefined;
    const underlayThresholds = resolvedUnderlayOrientation
        ? [
              {
                  value: underlayThresholdOneValue,
                  color: underlayThresholdOneColor,
                  icon: underlayThresholdOneIcon,
                  iconColor: underlayThresholdOneIconColor,
              },
              {
                  value: underlayThresholdTwoValue,
                  color: underlayThresholdTwoColor,
                  icon: underlayThresholdTwoIcon,
                  iconColor: underlayThresholdTwoIconColor,
              },
              {
                  value: underlayThresholdThreeValue,
                  color: underlayThresholdThreeColor,
                  icon: underlayThresholdThreeIcon,
                  iconColor: underlayThresholdThreeIconColor,
              },
          ].flatMap((threshold) => {
              if (threshold.value === undefined || threshold.value === null || threshold.value === '') {
                  return [];
              }

              return [
                  {
                      value:
                          resolvedOrientation === resolvedUnderlayOrientation
                              ? String(threshold.value)
                              : Number(threshold.value),
                      color: threshold.color || undefined,
                      icon: underlayIcons[threshold.icon || 'default'],
                      iconColor: threshold.iconColor || undefined,
                  },
              ];
          })
        : [];
    const underlay =
        resolvedUnderlayOrientation && underlayThresholds.length > 0 ? (
            <ChartUnderlay orientation={resolvedUnderlayOrientation} thresholds={underlayThresholds} />
        ) : undefined;

    return (
        <Box sx={{ alignItems: 'center', ml: 4, mt: 4 }}>
            <BarChart
                data={showEmptyState ? [] : chartData}
                bars={[{ dataKey: 'Battery' }, { dataKey: 'EV Charger' }]}
                xAxisKey="name"
                yAxisUnit="W"
                tooltip={tooltip}
                size={size}
                xReferenceLines={xReferenceLines}
                yReferenceLines={yReferenceLines}
                yAxisUnitPrefix={yAxisUnitPrefix}
                orientation={orientation}
                legendType={legendType}
                chartHeight={horizontalChartHeight}
                thresholds={
                    thresholdValue !== undefined && thresholdValue !== null && thresholdValue !== ''
                        ? [
                              {
                                  ifAbove: Number(thresholdValue),
                                  color: typeof thresholdColor === 'string' ? thresholdColor : undefined,
                              },
                          ]
                        : undefined
                }
                underlay={underlay}
                barGap={barGap}
                barSize={barSize}
                gridLineCount={gridLineCount}
                {...removeEmptyProps(rest)}
            />
        </Box>
    );
};

const generateSnippet: CodeSnippetFunction = (data) => {
    const resolvedOrientation =
        data.orientation === 'horizontal' || data.orientation === 'vertical' ? data.orientation : 'vertical';
    const resolvedUnderlayOrientation =
        data.underlayOrientation === 'horizontal' || data.underlayOrientation === 'vertical'
            ? data.underlayOrientation
            : undefined;
    const underlayThresholds = resolvedUnderlayOrientation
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
          ].filter((threshold) => threshold.value !== undefined && threshold.value !== null && threshold.value !== '')
        : [];
    const underlaySnippet =
        resolvedUnderlayOrientation && underlayThresholds.length > 0
            ? `underlay={<ChartUnderlay orientation="${resolvedUnderlayOrientation}" thresholds={[${underlayThresholds
                  .map((threshold) => {
                      const value =
                          resolvedOrientation === resolvedUnderlayOrientation
                              ? `"${String(threshold.value)}"`
                              : Number(threshold.value);
                      const icon = threshold.icon as UnderlayIconName | undefined;

                      return `{ value: ${value}${threshold.color ? `, color: "${threshold.color}"` : ''}${
                          icon && icon !== 'default'
                              ? `, icon: <${
                                    underlayIconComponentNames[icon as Exclude<UnderlayIconName, 'default'>]
                                } />`
                              : ''
                      }${threshold.iconColor ? `, iconColor: "${threshold.iconColor}"` : ''} }`;
                  })
                  .join(', ')}]}/>`
            : '';

    return `<BarChart 
    bars={[{ dataKey: "Battery" }, { dataKey: "EV Charger" }]}
    data={[
    {
        name: "Sun",
        Battery: 3490,
        "EV Charger": 4300,
        Battery1: 2100,
        "EV Charger1": -2300,
    },
    {
        name: "Mon",
        Battery: 4000,
        "EV Charger": 2400,
        Battery1: 2400,
        "EV Charger1": -1000,
    },
    {
        name: "Tue",
        Battery: 3000,
        "EV Charger": 1398,
        Battery1: 2210,
        "EV Charger1": -2000,
    },
    {
        name: "Wed",
        Battery: 2000,
        "EV Charger": 9800,
        Battery1: 2290,
        "EV Charger1": -1245,
    },
    {
        name: "Thu",
        Battery: 2780,
        "EV Charger": 3908,
        Battery1: 2000,
        "EV Charger1": -1356,
    },
    {
        name: "Fri",
        Battery: 1890,
        "EV Charger": 4800,
        Battery1: 2181,
        "EV Charger1": -3452,
    },
    {
        name: "Sat",
        Battery: 2390,
        "EV Charger": 3800,
        Battery1: 2500,
        "EV Charger1": -1235,
    },
    ]}
    xAxisKey="name"
    yAxisUnit="W"
    size="${data.size}"
    ${
        data.xReferenceLineValue !== undefined && data.xReferenceLineValue !== ''
            ? `xReferenceLines={[{ value: "${data.xReferenceLineValue}", label: ${
                  data.xReferenceLineLabel ? `"${data.xReferenceLineLabel}"` : 'undefined'
              }, style: "${data.xReferenceLineStyle || 'text'}" }]}`
            : ''
    }
    ${underlaySnippet}
    ${
        data.yReferenceLineValue !== undefined && data.yReferenceLineValue !== null && data.yReferenceLineValue !== ''
            ? `yReferenceLines={[{ value: ${Number(data.yReferenceLineValue)}, label: ${
                  data.yReferenceLineLabel ? `"${data.yReferenceLineLabel}"` : 'undefined'
              }, style: "${data.yReferenceLineStyle || 'text'}" }]}`
            : ''
    }
    ${
        data.thresholdValue !== undefined && data.thresholdValue !== null && data.thresholdValue !== ''
            ? `thresholds={[{ ifAbove: ${Number(data.thresholdValue)}, color: ${
                  data.thresholdColor ? `"${data.thresholdColor}"` : 'undefined'
              } }]}`
            : ''
    }
    ${getPropsToString(getPropsMapping(data, inputConfig), {
        join: '\n\t',
        skip: [
            'showEmptyState',
            'xReferenceLineValue',
            'yReferenceLineValue',
            'xReferenceLineLabel',
            'yReferenceLineLabel',
            'xReferenceLineStyle',
            'yReferenceLineStyle',
            'thresholdValue',
            'thresholdColor',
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
        ],
    })}
/>`
        .replace(/^\s*$(?:\r\n?|\n)/gm, '')
        .replace(/(?:^|)( {4}|\t)/gm, '    ');
};

export const BarChartPlaygroundComponent = (): JSX.Element => (
    <Box
        sx={{
            width: '100%',
            height: { xs: 'calc(100vh - 105px)', sm: 'calc(100vh - 113px)' },
            '& .mediumAxis, & .largeAxis, & .smallAxis': {
                margin: 'auto',
            },
        }}
    >
        <Playground inputConfig={inputConfig} codeSnippet={generateSnippet} previewComponent={BarChartPreview} />
    </Box>
);
