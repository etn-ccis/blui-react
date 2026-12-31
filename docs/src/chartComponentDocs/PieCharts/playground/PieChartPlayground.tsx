import React, { JSX } from 'react';
import Box from '@mui/material/Box';
import {
    InputConfig,
    PreviewComponent,
    CodeSnippetFunction,
    getPropsToString,
    getPropsMapping,
    Playground,
    usePlaygroundValues,
} from '@brightlayer-ui/react-doc-components';
import { data as chartData } from '../../data/PieChartData';
import { PieChart, PieChartLegendItemContext } from '@brightlayer-ui/chart-components';
import { removeEmptyProps } from '../../../shared';

const inputConfig: InputConfig = [
    // Optional Props
    {
        id: 'size',
        type: 'select',
        typeLabel: `'small', 'medium', 'large'`,
        description: 'Size of pie chart',
        required: false,
        initialValue: 'large',
        options: [
            { label: 'small', value: 'small' },
            { label: 'medium', value: 'medium' },
            { label: 'large', value: 'large' },
        ],
        defaultValue: 'large',
        category: 'Optional Props',
    },
    {
        id: 'legendPosition',
        type: 'select',
        typeLabel: `'left', 'right', 'none'`,
        description: 'Position of the legend',
        required: false,
        initialValue: 'right',
        options: [
            { label: 'left', value: 'left' },
            { label: 'right', value: 'right' },
            { label: 'none', value: 'none' },
        ],
        defaultValue: 'left',
        category: 'Optional Props',
    },
    {
        id: 'tooltip',
        type: 'boolean',
        initialValue: true,
        typeLabel: 'boolean',
        description: 'Show tooltip on segment hover',
        required: false,
        defaultValue: true,
        category: 'Optional Props',
    },
    {
        id: 'variant',
        type: 'select',
        typeLabel: `'pie' | 'ring'`,
        description: "Chart shape: 'pie' renders a solid circle; 'ring' renders a hollow donut with a central value",
        required: false,
        initialValue: 'pie',
        defaultValue: 'pie',
        options: [
            { label: 'pie', value: 'pie' },
            { label: 'ring', value: 'ring' },
        ],
        category: 'Optional Props',
    },
    {
        id: 'legendValueOrientation',
        type: 'select',
        typeLabel: `'horizontal' | 'vertical' | null`,
        description:
            'Orientation for legend metadata (value/percentage). Use null for a simple label-only legend; showLegendValue and showLegendPercentage are ignored until horizontal or vertical is selected.',
        required: false,
        initialValue: 'none',
        defaultValue: 'none',
        options: [
            { label: 'none (default)', value: 'none' },
            { label: 'horizontal', value: 'horizontal' },
            { label: 'vertical', value: 'vertical' },
        ],
        category: 'Optional Props',
    },
    {
        id: 'showLegendValue',
        type: 'boolean',
        initialValue: false,
        typeLabel: 'boolean',
        description: 'Show legend value and unit. Only applies when legendValueOrientation is horizontal or vertical.',
        required: false,
        defaultValue: false,
        category: 'Optional Props',
    },
    {
        id: 'showLegendPercentage',
        type: 'boolean',
        initialValue: false,
        typeLabel: 'boolean',
        description: 'Show legend percentage. Only applies when legendValueOrientation is horizontal or vertical.',
        required: false,
        defaultValue: false,
        category: 'Optional Props',
    },
    {
        id: 'hideCentralValue',
        type: 'boolean',
        initialValue: false,
        typeLabel: 'boolean',
        description: "When variant='ring', hide the total value and unit from the center of the ring.",
        required: false,
        defaultValue: false,
        category: 'Optional Props',
    },
    // Other Configurations
    {
        id: 'maxLegendItems',
        type: 'number',
        typeLabel: 'number',
        description: 'Maximum number of legend items to display from the visible slices. Extra items are hidden.',
        required: false,
        minValue: 0,
        maxValue: 10,
        valueStep: 1,
        initialValue: chartData.length,
        defaultValue: chartData.length,
        category: 'Other Configurations',
    },
    {
        id: 'formatLegendLabel',
        type: 'select',
        typeLabel: '(ctx: PieChartLegendItemContext) => ReactNode',
        description: 'Custom render for each legend label. Choose a preset to preview.',
        required: false,
        initialValue: 'none',
        defaultValue: 'none',
        options: [
            { label: 'none (default)', value: 'none' },
            { label: 'UPPERCASE name', value: 'uppercase' },
            { label: '#index Name', value: 'with-index' },
        ],
        category: 'Other Configurations',
    },
    {
        id: 'formatLegendValue',
        type: 'select',
        typeLabel: '(ctx: PieChartLegendItemContext) => string | null',
        description: 'Custom format for the legend value. Requires showLegendValue=true.',
        required: false,
        initialValue: 'none',
        defaultValue: 'none',
        options: [
            { label: 'none (default)', value: 'none' },
            { label: 'Abbreviated (1.2k)', value: 'abbreviated' },
        ],
        category: 'Other Configurations',
    },
    {
        id: 'formatLegendPercentage',
        type: 'select',
        typeLabel: '(ctx: PieChartLegendItemContext) => string | null',
        description: 'Custom format for the legend percentage. Requires showLegendPercentage=true.',
        required: false,
        initialValue: 'none',
        defaultValue: 'none',
        options: [
            { label: 'none (default)', value: 'none' },
            { label: '1 decimal place', value: 'one-decimal' },
        ],
        category: 'Other Configurations',
    },
    {
        id: 'maxSlices',
        type: 'number',
        typeLabel: 'number',
        description: 'Maximum number of slices to render. Slices beyond this index are hidden.',
        required: false,
        minValue: 0,
        maxValue: 10,
        valueStep: 1,
        initialValue: chartData.length,
        defaultValue: chartData.length,
        category: 'Other Configurations',
    },
    {
        id: 'centralValue',
        type: 'string',
        typeLabel: 'string | number | null',
        description: "Override the value displayed in the ring center. Only applies when variant='ring'.",
        required: false,
        initialValue: '',
        defaultValue: '',
        category: 'Other Configurations',
    },
    {
        id: 'centralUnit',
        type: 'string',
        typeLabel: 'string',
        description:
            "Override the unit string shown in the ring center. Defaults to data[0].unit. Only applies when variant='ring'.",
        required: false,
        initialValue: '',
        defaultValue: '',
        category: 'Other Configurations',
    },
    {
        id: 'centralUnitPrefix',
        type: 'boolean',
        typeLabel: 'boolean',
        description:
            "When true, render the unit before the center value instead of below it. Only applies when variant='ring'.",
        required: false,
        initialValue: false,
        defaultValue: false,
        category: 'Other Configurations',
    },
];

// ── Preset → function mappings ─────────────────────────────────────────────
const RENDER_LEGEND_LABEL_MAP: Record<string, (ctx: PieChartLegendItemContext) => React.ReactNode> = {
    uppercase: ({ item }) => item.name.toUpperCase(),
    withIndex: ({ item, index }) => `#${index + 1} ${item.name}`,
};

const FORMAT_LEGEND_VALUE_MAP: Record<string, (ctx: PieChartLegendItemContext) => string | null> = {
    abbreviated: ({ item }) => (item.value >= 1000 ? `${(item.value / 1000).toFixed(1)}k` : String(item.value)),
};

const FORMAT_LEGEND_PERCENTAGE_MAP: Record<string, (ctx: PieChartLegendItemContext) => string | null> = {
    oneDecimal: ({ item, total }) => ((item.value / total) * 100).toFixed(1),
    hidden: () => null,
};

const FN_PROP_IDS = ['formatLegendLabel', 'formatLegendValue', 'formatLegendPercentage'];
const baseInputConfig = inputConfig.filter((c) => !FN_PROP_IDS.includes(c.id));

const PieChartPreview: PreviewComponent = ({ data }) => {
    const { updateData } = usePlaygroundValues();
    const {
        size,
        variant,
        legendPosition,
        legendValueOrientation,
        showLegendValue,
        showLegendPercentage,
        hideCentralValue,
        tooltip,
        maxLegendItems,
        maxSlices,
        centralValue,
        centralUnit,
        centralUnitPrefix,
        formatLegendLabel,
        formatLegendValue,
        formatLegendPercentage,
        ...rest
    } = data;
    const isLegendMetadataDisabled = legendValueOrientation === 'none';
    const shouldShowLegendValue = !isLegendMetadataDisabled && (showLegendValue as boolean);
    const shouldShowLegendPercentage = !isLegendMetadataDisabled && (showLegendPercentage as boolean);

    React.useEffect(() => {
        if (isLegendMetadataDisabled && showLegendValue) {
            updateData('showLegendValue', false);
        }
        if (isLegendMetadataDisabled && showLegendPercentage) {
            updateData('showLegendPercentage', false);
        }
    }, [isLegendMetadataDisabled, showLegendPercentage, showLegendValue, updateData]);

    const formatLegendLabelFn = RENDER_LEGEND_LABEL_MAP[formatLegendLabel as string];
    const formatLegendValueFn = FORMAT_LEGEND_VALUE_MAP[formatLegendValue as string];
    const formatLegendPercentageFn = FORMAT_LEGEND_PERCENTAGE_MAP[formatLegendPercentage as string];

    return (
        <Box
            sx={{
                display: 'flex',
                flexDirection: 'column',
                gap: 2,
                height: '100%',
                justifyContent: 'center',
                alignItems: 'center',
            }}
        >
            <PieChart
                data={chartData}
                size={size as 'small' | 'medium' | 'large'}
                variant={variant as 'pie' | 'ring'}
                legendPosition={legendPosition as 'left' | 'right' | 'none'}
                legendValueOrientation={
                    legendValueOrientation === 'none' ? null : (legendValueOrientation as 'horizontal' | 'vertical')
                }
                showLegendValue={shouldShowLegendValue}
                showLegendPercentage={shouldShowLegendPercentage}
                hideCentralValue={hideCentralValue as boolean}
                tooltip={tooltip as boolean}
                maxLegendItems={Math.max(0, Number(maxLegendItems))}
                maxSlices={Math.max(0, Number(maxSlices))}
                centralValue={centralValue !== '' ? (centralValue as string) : undefined}
                centralUnit={centralUnit !== '' ? (centralUnit as string) : undefined}
                centralUnitPrefix={centralUnitPrefix as boolean}
                formatLegendLabel={formatLegendLabelFn}
                formatLegendValue={formatLegendValueFn}
                formatLegendPercentage={formatLegendPercentageFn}
                {...removeEmptyProps(rest)}
            />
        </Box>
    );
};

const LEGEND_LABEL_SNIPPETS: Record<string, string> = {
    uppercase: `formatLegendLabel={({ item }) => item.name.toUpperCase()}`,
    'with-index': 'formatLegendLabel={({ item, index }) => `#${index + 1} ${item.name}`}',
};

const FORMAT_VALUE_SNIPPETS: Record<string, string> = {
    abbreviated:
        'formatLegendValue={({ item }) => item.value >= 1000 ? `${(item.value / 1000).toFixed(1)}k` : String(item.value)}',
};

const FORMAT_PCT_SNIPPETS: Record<string, string> = {
    'one-decimal': `formatLegendPercentage={({ item, total }) => ((item.value / total) * 100).toFixed(1)}`,
};

const generateSnippet: CodeSnippetFunction = (data) => {
    // Destructure fn-preset keys so they're excluded from getPropsMapping serialization
    const { formatLegendLabel, formatLegendValue, formatLegendPercentage, ...baseData } = data as Record<
        string,
        unknown
    >;
    const isLegendMetadataDisabled = baseData.legendValueOrientation === 'none';
    const normalizedBaseData = {
        ...baseData,
        showLegendValue: isLegendMetadataDisabled ? false : baseData.showLegendValue,
        showLegendPercentage: isLegendMetadataDisabled ? false : baseData.showLegendPercentage,
    };

    const fnSnippets = [
        LEGEND_LABEL_SNIPPETS[formatLegendLabel as string] ?? '',
        !isLegendMetadataDisabled ? (FORMAT_VALUE_SNIPPETS[formatLegendValue as string] ?? '') : '',
        !isLegendMetadataDisabled ? (FORMAT_PCT_SNIPPETS[formatLegendPercentage as string] ?? '') : '',
    ].filter(Boolean);

    const autoProps = getPropsToString(
        getPropsMapping(normalizedBaseData as Parameters<typeof getPropsMapping>[0], baseInputConfig),
        { join: '\n    ' }
    );
    const allProps = [autoProps, ...fnSnippets].filter(Boolean).join('\n    ');

    return `<PieChart
    data={[
        { name: "Electric Grid", value: 5520, unit: "kWh" },
        { name: "Solar Panels", value: 3000, unit: "kWh" },
        { name: "xStorage", value: 1920, unit: "kWh" },
        { name: "EV Chargers", value: 1200, unit: "kWh" },
        { name: "Other Loads", value: 360, unit: "kWh" },
    ]}
    ${allProps}
/>`
        .replace(/^\s*$(?:\r\n?|\n)/gm, '')
        .replace(/(?:^|)( {4}|\t)/gm, '    ');
};

export const PieChartPlaygroundComponent = (): JSX.Element => (
    <Box
        sx={{
            width: '100%',
            height: { xs: 'calc(100vh - 105px)', sm: 'calc(100vh - 113px)' },
            '& .mediumAxis': {
                maxWidth: '500px',
            },
            '& .smallAxis': {
                maxWidth: '400px',
            },
            '& .mediumAxis, & .largeAxis, & .smallAxis': {
                margin: 'auto',
            },
        }}
    >
        <Playground inputConfig={inputConfig} codeSnippet={generateSnippet} previewComponent={PieChartPreview} />
    </Box>
);
