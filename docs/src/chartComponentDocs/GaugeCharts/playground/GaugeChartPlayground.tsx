import React, { JSX, ReactNode } from 'react';
import Box from '@mui/material/Box';
import { useColorScheme } from '@mui/material/styles';
import * as Colors from '@brightlayer-ui/colors';
import {
    InputConfig,
    PreviewComponent,
    CodeSnippetFunction,
    getPropsToString,
    getPropsMapping,
    Playground,
} from '@brightlayer-ui/react-doc-components';
import { GaugeChart } from '@brightlayer-ui/chart-components';
import { ListItemTag } from '@brightlayer-ui/react-components';
import { removeEmptyProps } from '../../../shared';

// Default threshold configuration for the playground demo (red < 60, yellow < 80, green otherwise).
const defaultThresholdConfig = {
    threshold1Value: 60,
    threshold1Color: '#CA3C3D',
    threshold2Value: 80,
    threshold2Color: '#F0AC1B',
    threshold3Color: '#39B620',
};

// Returns the color only if it is a complete, valid hex/CSS color; otherwise the fallback.
// Guards against empty or partial values while typing (e.g. "" or "#CA3C3") that would
// crash MUI's color parser (getContrastText -> "Unsupported color").
const safeColor = (c: string | undefined, fallback: string): string => {
    const trimmed = (c ?? '').trim();
    const isHex = /^#([0-9a-fA-F]{3,4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/.test(trimmed);
    const isFunc = /^(rgb|rgba|hsl|hsla|color)\(/.test(trimmed);
    return isHex || isFunc ? trimmed : fallback;
};

// Derive a status tag (label + colors) from the value's threshold zone, mirroring the
// HEALTHY / MEDIUM RISK / HIGH RISK tags used in the threshold examples. The green HEALTHY
// tag is theme-aware: dark theme uses a stronger 20% background with a lighter Green/200 text
// (per design), while light theme keeps the 10% background with the full-strength green text.
const getStatusTag = (
    v: number,
    t1: number,
    c1: string,
    t2: number,
    c2: string,
    c3: string,
    isDark = false
): { label: string; backgroundColor: string; fontColor?: string } => {
    if (v < t1) return { label: 'HIGH RISK', backgroundColor: c1 };
    if (v < t2) return { label: 'MEDIUM RISK', backgroundColor: c2 };
    return {
        label: 'HEALTHY',
        backgroundColor: isDark ? `${c3}33` : `${c3}1A`,
        fontColor: isDark ? Colors.green[200] : c3,
    };
};

// Tooltip content for the info variant, built from the configured zone boundaries.
const buildTooltip = (t1: number, t2: number, max: number): JSX.Element => (
    <>
        High Risk: 0-{t1}
        <br />
        Medium Risk: {t1 + 1}-{t2}
        <br />
        Healthy: {t2 + 1}-{max}
    </>
);

const inputConfig: InputConfig = [
    // Required Props
    {
        id: 'value',
        type: 'number',
        typeLabel: 'number',
        description: 'The current value to display on the gauge',
        required: true,
        initialValue: 75,
        minValue: 0,
        maxValue: 200,
        valueStep: 1,
        category: 'Required Props',
    },

    // Optional Props
    {
        id: 'min',
        type: 'number',
        typeLabel: 'number',
        description: 'The minimum value of the gauge',
        required: false,
        initialValue: 0,
        minValue: 0,
        maxValue: 100,
        valueStep: 5,
        defaultValue: 0,
        category: 'Optional Props',
    },
    {
        id: 'max',
        type: 'number',
        typeLabel: 'number',
        description: 'The maximum value of the gauge',
        required: false,
        initialValue: 100,
        minValue: 10,
        maxValue: 500,
        valueStep: 10,
        defaultValue: 100,
        category: 'Optional Props',
    },
    {
        id: 'unit',
        type: 'string',
        typeLabel: 'string',
        description: 'The unit to display alongside the value (e.g. %, kW, $)',
        required: false,
        initialValue: 'kW',
        defaultValue: '',
        category: 'Optional Props',
    },
    {
        id: 'unitPrefix',
        type: 'boolean',
        typeLabel: 'boolean',
        description: 'When true, render the unit before the value ($ 8,452) instead of after it (3,452 kW).',
        required: false,
        initialValue: false,
        defaultValue: false,
        category: 'Optional Props',
    },
    {
        id: 'showValue',
        type: 'boolean',
        typeLabel: 'boolean',
        description: 'Whether to show the value text in the center',
        required: false,
        initialValue: true,
        defaultValue: true,
        category: 'Optional Props',
    },
    {
        id: 'color',
        type: 'string',
        typeLabel: 'string',
        description: 'The color of the gauge fill (hex). Defaults to the theme data-vis primary blue when empty.',
        required: false,
        initialValue: '',
        defaultValue: '',
        category: 'Optional Props',
    },
    {
        id: 'arcBackgroundColor',
        type: 'string',
        typeLabel: 'string',
        description: 'The color of the gauge background track (hex). Defaults to a theme gray.',
        required: false,
        initialValue: '',
        defaultValue: '',
        category: 'Optional Props',
    },
    {
        id: 'valueFontSize',
        type: 'number',
        typeLabel: 'number',
        description: 'Font size for the value text in pixels. Sized automatically when empty.',
        required: false,
        initialValue: '',
        minValue: 20,
        maxValue: 64,
        valueStep: 1,
        defaultValue: '',
        category: 'Optional Props',
    },
    {
        id: 'unitFontSize',
        type: 'number',
        typeLabel: 'number',
        description: 'Font size for the unit text in pixels',
        required: false,
        initialValue: 20,
        minValue: 10,
        maxValue: 40,
        valueStep: 1,
        defaultValue: 20,
        category: 'Optional Props',
    },
    {
        id: 'width',
        type: 'number',
        typeLabel: 'number',
        description:
            'Width of the gauge chart in pixels. Drives the arc size; the height is derived automatically from the arc.',
        required: false,
        initialValue: 240,
        minValue: 160,
        maxValue: 600,
        valueStep: 10,
        defaultValue: 240,
        category: 'Optional Props',
    },
    {
        id: 'arcThickness',
        type: 'number',
        typeLabel: 'number',
        description: 'Thickness of the gauge arc in pixels',
        required: false,
        initialValue: 18,
        minValue: 2,
        maxValue: 60,
        valueStep: 2,
        defaultValue: 18,
        category: 'Optional Props',
    },
    {
        id: 'startAngle',
        type: 'number',
        typeLabel: 'number',
        description:
            'Start angle of the arc in degrees. The arc is symmetric, so the end angle is derived automatically (180 - startAngle). Clamped between 180 (semicircle) and 215 (widest arc).',
        required: false,
        initialValue: 180,
        minValue: 180,
        maxValue: 215,
        valueStep: 5,
        defaultValue: 180,
        category: 'Optional Props',
    },
    {
        id: 'aboveValue',
        type: 'select',
        typeLabel: 'ReactNode',
        description:
            "Custom content rendered above the value. Choose a preset to preview; in code this prop accepts any JSX. In threshold mode, 'Auto' renders a status tag derived from the value.",
        required: false,
        initialValue: 'none',
        defaultValue: 'none',
        options: [
            { label: 'Auto (default)', value: 'none' },
            { label: 'Status Tag', value: 'tag' },
            { label: 'Plain text', value: 'text' },
        ],
        category: 'Optional Props',
    },
    {
        id: 'belowValue',
        type: 'select',
        typeLabel: 'ReactNode',
        description:
            'Custom content rendered below the value. Choose a preset to preview; in code this prop accepts any JSX.',
        required: false,
        initialValue: 'none',
        defaultValue: 'none',
        options: [
            { label: 'none (default)', value: 'none' },
            { label: 'Status Tag', value: 'tag' },
            { label: 'Plain text (Subtitle)', value: 'text' },
        ],
        category: 'Optional Props',
    },

    // Other Configuration
    {
        id: 'showThresholds',
        label: 'Show Thresholds',
        type: 'boolean',
        typeLabel: 'boolean',
        description: 'Demo the threshold gauge using the Threshold 1/2/3 values and colors configured below.',
        required: false,
        initialValue: false,
        defaultValue: false,
        category: 'Other Configuration',
    },
    {
        id: 'showUnitInScaleLabels',
        type: 'boolean',
        typeLabel: 'boolean',
        description:
            "Also apply the unit to the scale boundary labels (0 / 60 / 100) in the 'scale' threshold variant. Only applies when Show Thresholds is on.",
        required: false,
        initialValue: false,
        defaultValue: false,
        category: 'Other Configuration',
    },
    {
        id: 'thresholdLabelVariant',
        type: 'select',
        typeLabel: `'scale' | 'info'`,
        description:
            "Display mode for threshold gauges: 'scale' shows boundary labels, 'info' shows an info icon with tooltip. Only applies when Show Thresholds is on.",
        required: false,
        initialValue: 'scale',
        defaultValue: 'scale',
        options: [
            { label: 'scale', value: 'scale' },
            { label: 'info', value: 'info' },
        ],
        category: 'Other Configuration',
    },
    {
        id: 'tooltipText',
        type: 'string',
        typeLabel: 'ReactNode',
        description: "Tooltip content shown when hovering the info icon. Only applies to the 'info' threshold variant.",
        required: false,
        initialValue: '',
        defaultValue: '',
        category: 'Other Configuration',
    },
    {
        id: 'threshold1Value',
        label: 'Threshold 1 Value (ifBelow)',
        type: 'number',
        typeLabel: 'number',
        description: 'Upper boundary for zone 1. Values below this use Threshold 1 Color.',
        required: false,
        initialValue: 60,
        minValue: 0,
        maxValue: 500,
        valueStep: 1,
        defaultValue: 60,
        category: 'Other Configuration',
    },
    {
        id: 'threshold1Color',
        label: 'Threshold 1 Color',
        type: 'string',
        typeLabel: 'string',
        description: 'Color (hex) for zone 1 (values below Threshold 1 Value).',
        required: false,
        initialValue: '#CA3C3D',
        defaultValue: '#CA3C3D',
        category: 'Other Configuration',
    },
    {
        id: 'threshold2Value',
        label: 'Threshold 2 Value (ifBelow)',
        type: 'number',
        typeLabel: 'number',
        description:
            'Upper boundary for zone 2. Values below this (and at or above Threshold 1 Value) use Threshold 2 Color.',
        required: false,
        initialValue: 80,
        minValue: 0,
        maxValue: 500,
        valueStep: 1,
        defaultValue: 80,
        category: 'Other Configuration',
    },
    {
        id: 'threshold2Color',
        label: 'Threshold 2 Color',
        type: 'string',
        typeLabel: 'string',
        description: 'Color (hex) for zone 2 (values below Threshold 2 Value).',
        required: false,
        initialValue: '#F0AC1B',
        defaultValue: '#F0AC1B',
        category: 'Other Configuration',
    },
    {
        id: 'threshold3Color',
        label: 'Threshold 3 Color (catch-all)',
        type: 'string',
        typeLabel: 'string',
        description: 'Color (hex) for the final catch-all zone (values at or above Threshold 2 Value).',
        required: false,
        initialValue: '#39B620',
        defaultValue: '#39B620',
        category: 'Other Configuration',
    },
];

// ── Preset → ReactNode mappings ────────────────────────────────────────────
// The aboveValue / belowValue props accept any ReactNode. A text control can only
// produce a string, so instead we offer preset options that map to real JSX (the
// same pattern the PieChart playground uses for its ReactNode props).
const ABOVE_VALUE_MAP: Record<string, ReactNode> = {
    tag: <ListItemTag label="HEALTHY" backgroundColor="#39B62022" fontColor="#39B620" />,
    text: (
        <span
            style={{
                fontFamily: 'Open Sans, sans-serif',
                fontWeight: 400,
                fontSize: '16px',
            }}
        >
            Custom label
        </span>
    ),
};

const BELOW_VALUE_MAP: Record<string, ReactNode> = {
    tag: <ListItemTag label="HEALTHY" backgroundColor="#39B62022" fontColor="#39B620" />,
    text: <span>Subtitle</span>,
};

const ABOVE_VALUE_SNIPPETS: Record<string, string> = {
    tag: `aboveValue={<ListItemTag label="HEALTHY" backgroundColor="#39B62022" fontColor="#39B620" />}`,
    text: `aboveValue={<span style={{ fontFamily: "Open Sans, sans-serif", fontWeight: 400, fontSize: "16px" }}>Custom label</span>}`,
};

const BELOW_VALUE_SNIPPETS: Record<string, string> = {
    tag: `belowValue={<ListItemTag label="HEALTHY" backgroundColor="#39B62022" fontColor="#39B620" />}`,
    text: `belowValue={<span>Subtitle</span>}`,
};

const GaugePreview: PreviewComponent = ({ data }) => {
    const { mode, systemMode } = useColorScheme();
    const isDark = (mode === 'system' ? systemMode : mode) === 'dark';
    const {
        value = 75,
        min = 0,
        max = 100,
        unit,
        belowValue,
        aboveValue,
        tooltipText,
        showThresholds,
        thresholdLabelVariant,
        threshold1Value = defaultThresholdConfig.threshold1Value,
        threshold1Color = defaultThresholdConfig.threshold1Color,
        threshold2Value = defaultThresholdConfig.threshold2Value,
        threshold2Color = defaultThresholdConfig.threshold2Color,
        threshold3Color = defaultThresholdConfig.threshold3Color,
        ...rest
    } = data;

    const t1 = (threshold1Value as number) || defaultThresholdConfig.threshold1Value;
    const c1 = safeColor(threshold1Color as string, defaultThresholdConfig.threshold1Color);
    const t2 = (threshold2Value as number) || defaultThresholdConfig.threshold2Value;
    const c2 = safeColor(threshold2Color as string, defaultThresholdConfig.threshold2Color);
    const c3 = safeColor(threshold3Color as string, defaultThresholdConfig.threshold3Color);
    const dynamicThresholds = [{ ifBelow: t1, color: c1 }, { ifBelow: t2, color: c2 }, { color: c3 }];

    const isInfo = showThresholds && thresholdLabelVariant === 'info';
    const userAbove = ABOVE_VALUE_MAP[aboveValue as string];
    const belowNode = BELOW_VALUE_MAP[belowValue as string];
    const userTooltip = (tooltipText as string) || undefined;
    const tag = getStatusTag(value as number, t1, c1, t2, c2, c3, isDark);
    // Threshold mode defaults aboveValue to a status tag; a selected preset overrides it.
    // Plain (non-threshold) gauges simply honor the selected aboveValue preset.
    const resolvedAbove = showThresholds
        ? (userAbove ?? (
              <ListItemTag
                  label={tag.label}
                  backgroundColor={tag.backgroundColor}
                  {...(tag.fontColor ? { fontColor: tag.fontColor } : {})}
              />
          ))
        : userAbove;
    const resolvedTooltip = isInfo ? (userTooltip ?? buildTooltip(t1, t2, max as number)) : undefined;

    return (
        <Box
            sx={{
                display: 'flex',
                width: '100%',
                height: '100%',
                overflow: 'auto',
            }}
        >
            <Box sx={{ m: 'auto', p: 2 }}>
                <GaugeChart
                    value={value as number}
                    min={min as number}
                    max={max as number}
                    unit={(unit as string) || undefined}
                    belowValue={belowNode}
                    aboveValue={resolvedAbove}
                    tooltipText={resolvedTooltip}
                    thresholds={showThresholds ? dynamicThresholds : undefined}
                    thresholdLabelVariant={showThresholds ? (thresholdLabelVariant as 'scale' | 'info') : undefined}
                    {...removeEmptyProps(rest)}
                />
            </Box>
        </Box>
    );
};

const generateSnippet: CodeSnippetFunction = (data) => {
    const isInfo = data.showThresholds && data.thresholdLabelVariant === 'info';
    const t1 = (data.threshold1Value as number) || defaultThresholdConfig.threshold1Value;
    const c1 = safeColor(data.threshold1Color as string, defaultThresholdConfig.threshold1Color);
    const t2 = (data.threshold2Value as number) || defaultThresholdConfig.threshold2Value;
    const c2 = safeColor(data.threshold2Color as string, defaultThresholdConfig.threshold2Color);
    const c3 = safeColor(data.threshold3Color as string, defaultThresholdConfig.threshold3Color);
    const max = (data.max as number) ?? 100;
    const aboveSnippet = ABOVE_VALUE_SNIPPETS[data.aboveValue as string];
    const belowSnippet = BELOW_VALUE_SNIPPETS[data.belowValue as string];
    const tag = getStatusTag((data.value as number) ?? 75, t1, c1, t2, c2, c3);
    const tagJsx = tag.fontColor
        ? `<ListItemTag label="${tag.label}" backgroundColor="${tag.backgroundColor}" fontColor="${tag.fontColor}" />`
        : `<ListItemTag label="${tag.label}" backgroundColor="${tag.backgroundColor}" />`;
    const aboveLine = data.showThresholds
        ? aboveSnippet
            ? `\n    ${aboveSnippet}`
            : `\n    aboveValue={${tagJsx}}`
        : aboveSnippet
          ? `\n    ${aboveSnippet}`
          : '';
    const belowLine = belowSnippet ? `\n    ${belowSnippet}` : '';
    const tooltipLine = isInfo
        ? `\n    tooltipText={
        <>
            High Risk: 0-${t1}
            <br />
            Medium Risk: ${t1 + 1}-${t2}
            <br />
            Healthy: ${t2 + 1}-${max}
        </>
    }`
        : '';

    return `<GaugeChart
    ${getPropsToString(getPropsMapping(data, inputConfig), {
        join: '\n\t',
        skip: data.showThresholds
            ? [
                  'showThresholds',
                  'thresholdLabelVariant',
                  'aboveValue',
                  'belowValue',
                  'tooltipText',
                  'threshold1Value',
                  'threshold1Color',
                  'threshold2Value',
                  'threshold2Color',
                  'threshold3Color',
              ]
            : [
                  'showThresholds',
                  'thresholdLabelVariant',
                  'aboveValue',
                  'belowValue',
                  'tooltipText',
                  'threshold1Value',
                  'threshold1Color',
                  'threshold2Value',
                  'threshold2Color',
                  'threshold3Color',
              ],
    })}${aboveLine}${belowLine}${
        data.showThresholds
            ? `
    thresholds={[
        { ifBelow: ${t1}, color: "${c1}" },
        { ifBelow: ${t2}, color: "${c2}" },
        { color: "${c3}" },
    ]}
    thresholdLabelVariant="${data.thresholdLabelVariant ?? 'scale'}"${tooltipLine}`
            : ''
    }
/>`
        .replace(/^\s*$(?:\r\n?|\n)/gm, '')
        .replace(/(?:^|)( {4}|\t)/gm, '    ');
};

export const GaugePlaygroundComponent = (): JSX.Element => (
    <Box
        sx={{
            width: '100%',
            height: { xs: 'calc(100vh - 105px)', sm: 'calc(100vh - 113px)' },
        }}
    >
        <Playground inputConfig={inputConfig} codeSnippet={generateSnippet} previewComponent={GaugePreview} />
    </Box>
);
