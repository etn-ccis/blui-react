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
import { BarColumnHeatmapChart, BarColumnHeatmapChartProps } from '@brightlayer-ui/chart-components';
import { barColumnHeatmapData, heatmapDays, heatmapHours } from '../data';
import { removeEmptyProps } from '../../../shared';

const inputConfig: InputConfig = [
    {
        id: 'tooltipValueLabel',
        type: 'string',
        typeLabel: 'string',
        description: 'Required when tooltip is enabled; not needed when tooltip is disabled',
        required: false,
        initialValue: 'Power',
        category: 'Required Props',
    },
    {
        id: 'legendStyle',
        type: 'select',
        typeLabel: `'row', 'gradient'`,
        description: 'The legend presentation',
        required: false,
        options: [
            { label: 'row', value: 'row' },
            { label: 'gradient', value: 'gradient' },
        ],
        initialValue: 'row',
        defaultValue: 'row',
        category: 'Optional Props',
    },
    {
        id: 'tooltip',
        type: 'boolean',
        initialValue: true,
        typeLabel: 'boolean',
        description: 'Show the tooltip',
        required: false,
        defaultValue: true,
        category: 'Optional Props',
    },
    {
        id: 'unit',
        type: 'string',
        typeLabel: 'string',
        description: 'Unit appended to values',
        required: false,
        initialValue: 'kW',
        category: 'Optional Props',
    },
    {
        id: 'unitPrefix',
        type: 'boolean',
        typeLabel: 'boolean',
        description: 'When true, the unit is placed before the value',
        required: false,
        initialValue: false,
        defaultValue: false,
        category: 'Optional Props',
    },
    {
        id: 'xAxisLabelFormatter',
        type: 'select',
        typeLabel: `'first-letter', 'two-letters', 'full'`,
        description: 'Preset formatter for x-axis labels',
        required: false,
        options: [
            { label: 'first-letter', value: 'first-letter' },
            { label: 'two-letters', value: 'two-letters' },
            { label: 'full', value: 'full' },
        ],
        initialValue: 'first-letter',
        defaultValue: 'first-letter',
        category: 'Optional Props',
    },
    {
        id: 'yAxisLabelFormatter',
        type: 'select',
        typeLabel: `'default', 'number-with-unit'`,
        description: 'Preset formatter for y-axis labels',
        required: false,
        options: [
            { label: 'default', value: 'default' },
            { label: 'number-with-unit', value: 'number-with-unit' },
        ],
        initialValue: 'default',
        defaultValue: 'default',
        category: 'Optional Props',
    },
    {
        id: 'legendCount',
        type: 'number',
        typeLabel: 'number',
        description: 'Number of discrete legend segments',
        required: false,
        minValue: 2,
        maxValue: 6,
        valueStep: 1,
        initialValue: 4,
        defaultValue: 4,
        category: 'Optional Props',
    },
    {
        id: 'legendBoundaryPreset',
        type: 'select',
        typeLabel: `'none', 'default', 'six-segments'`,
        description: 'Preset legend boundaries; when selected, these define the legend count',
        required: false,
        options: [
            { label: 'none', value: 'none' },
            { label: 'default', value: 'default' },
            { label: 'six-segments', value: 'six-segments' },
        ],
        initialValue: 'default',
        defaultValue: 'default',
        category: 'Optional Props',
    },
    {
        id: 'legendColorsPreset',
        type: 'select',
        typeLabel: `'default', 'multi-color', 'highest-only'`,
        description: 'Preset legend color and opacity overrides applied to cells and the legend',
        required: false,
        options: [
            { label: 'default', value: 'default' },
            { label: 'multi-color', value: 'multi-color' },
            { label: 'highest-only', value: 'highest-only' },
        ],
        initialValue: 'default',
        defaultValue: 'default',
        category: 'Optional Props',
    },
    {
        id: 'legendLabels',
        type: 'select',
        typeLabel: `'generated', 'named'`,
        description: 'Use generated or custom row-legend labels',
        required: false,
        options: [
            { label: 'generated', value: 'generated' },
            { label: 'named', value: 'named' },
        ],
        initialValue: 'generated',
        defaultValue: 'generated',
        category: 'Optional Props',
    },
    {
        id: 'cornerRadius',
        type: 'number',
        typeLabel: 'number',
        description: 'Cell corner radius in px',
        required: false,
        minValue: 0,
        maxValue: 12,
        valueStep: 1,
        initialValue: 1,
        defaultValue: 1,
        category: 'Optional Props',
    },
    {
        id: 'cellHeight',
        type: 'number',
        typeLabel: 'number',
        description: 'Fixed cell height in px',
        required: false,
        minValue: 1,
        maxValue: 24,
        valueStep: 0.25,
        initialValue: 8.75,
        defaultValue: 8.75,
        category: 'Optional Props',
    },
    {
        id: 'columnGap',
        type: 'number',
        typeLabel: 'number',
        description: 'Horizontal gap between day columns in px',
        required: false,
        minValue: 0,
        maxValue: 40,
        valueStep: 2,
        initialValue: 24,
        defaultValue: 24,
        category: 'Optional Props',
    },
    {
        id: 'cellGap',
        type: 'number',
        typeLabel: 'number',
        description: 'Vertical gap between cells within a column in px',
        required: false,
        minValue: 0,
        maxValue: 20,
        valueStep: 2,
        initialValue: 12,
        defaultValue: 12,
        category: 'Optional Props',
    },
    {
        id: 'gradientBarWidth',
        type: 'number',
        typeLabel: 'number',
        description: 'Gradient bar thickness in px (8-24, multiple of 4)',
        required: false,
        minValue: 8,
        maxValue: 24,
        valueStep: 4,
        initialValue: 8,
        defaultValue: 8,
        category: 'Optional Props',
    },
    {
        id: 'gradientPosition',
        type: 'select',
        typeLabel: `'left', 'right'`,
        description: 'Which side the gradient bar is anchored to',
        required: false,
        options: [
            { label: 'right', value: 'right' },
            { label: 'left', value: 'left' },
        ],
        initialValue: 'right',
        defaultValue: 'right',
        category: 'Optional Props',
    },
    {
        id: 'gradientGap',
        type: 'number',
        typeLabel: 'number',
        description: 'Gap between the heatmap plot and active gradient legend in px (playground range: 0-80)',
        required: false,
        minValue: 0,
        maxValue: 80,
        valueStep: 1,
        initialValue: 40,
        defaultValue: 40,
        category: 'Optional Props',
    },
    {
        id: 'height',
        type: 'number',
        typeLabel: 'number',
        description: 'Chart height in px',
        required: false,
        minValue: 200,
        maxValue: 600,
        valueStep: 10,
        initialValue: 340,
        defaultValue: 340,
        category: 'Optional Props',
    },
    {
        id: 'width',
        type: 'number',
        typeLabel: 'number',
        description: 'Chart width in px',
        required: false,
        minValue: 200,
        maxValue: 2000,
        valueStep: 10,
        initialValue: 960,
        defaultValue: 960,
        category: 'Optional Props',
    },
    {
        id: 'color',
        type: 'string',
        typeLabel: 'string',
        description: 'Base cell color override; leave blank to use the theme color',
        required: false,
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
        category: 'Optional Props',
    },
];

const BarColumnHeatmapPreview: PreviewComponent = ({ data }) => {
    const typedData = data as Record<string, unknown>;
    const {
        showEmptyState,
        tooltip,
        color,
        legendCount: legendCountInput,
        ariaLabel,
        xAxisLabelFormatter,
        yAxisLabelFormatter,
        tooltipValueLabel,
        legendBoundaryPreset,
        legendColorsPreset,
        legendLabels,
        classesPreset,
        ...rest
    } = typedData;
    const resolvedColor = typeof color === 'string' && color.trim() ? color.trim() : undefined;
    const xLabelFormatter =
        xAxisLabelFormatter === 'two-letters'
            ? (label: string): string => label.slice(0, 2)
            : xAxisLabelFormatter === 'full'
              ? (label: string): string => label
              : (label: string): string => label.charAt(0);
    const yLabelFormatter =
        yAxisLabelFormatter === 'number-with-unit' ? (label: string): string => `${label} hrs` : undefined;
    const legendBoundaries =
        legendBoundaryPreset === 'six-segments'
            ? [300, 600, 900, 1200, 1600]
            : legendBoundaryPreset === 'none'
              ? undefined
              : [400, 800, 1200];
    const legendCount = Number(legendCountInput ?? 4);
    const effectiveLegendCount = legendBoundaries ? legendBoundaries.length + 1 : Math.max(1, Math.floor(legendCount));
    const scaleProps = legendBoundaries ? { legendBoundaries } : { legendCount };
    const resolvedLegendColors =
        legendColorsPreset === 'multi-color'
            ? Array.from(
                  { length: effectiveLegendCount },
                  (_, index) => ['#8B1A1A', '#CA3C3D', '#F47721', '#F0CB2F', '#A5B51C', '#39B620'][index % 6]
              )
            : legendColorsPreset === 'highest-only'
              ? [{ color: '#C2130E', opacity: 0.9 }, ...Array.from({ length: effectiveLegendCount - 1 }, () => null)]
              : undefined;
    const resolvedLegendLabels =
        legendLabels === 'named'
            ? effectiveLegendCount === 6
                ? ['Very high', 'High', 'Upper typical', 'Lower typical', 'Low', 'Very low']
                : ['High', 'Typical high', 'Typical', 'Typical low']
            : undefined;
    const resolvedTooltipValueLabel =
        typeof tooltipValueLabel === 'string' && tooltipValueLabel.trim() ? tooltipValueLabel : 'Power';
    const resolvedClasses =
        classesPreset === 'custom'
            ? {
                  root: 'playground-heatmap',
                  chartContainer: 'playground-heatmap-chart',
              }
            : undefined;
    const tooltipProps =
        tooltip === false
            ? { tooltip: false as const }
            : {
                  tooltip: true as const,
                  tooltipValueLabel: resolvedTooltipValueLabel,
              };
    return (
        <Box sx={{ alignItems: 'center', mx: 4, mt: 4, maxWidth: '100%' }}>
            <BarColumnHeatmapChart
                data={showEmptyState ? [] : barColumnHeatmapData}
                xAxisLabels={heatmapDays}
                yAxisLabels={heatmapHours}
                xAxisLabelFormatter={xLabelFormatter}
                yAxisLabelFormatter={yLabelFormatter}
                {...scaleProps}
                legendColors={resolvedLegendColors}
                legendLabels={resolvedLegendLabels}
                {...tooltipProps}
                classes={resolvedClasses}
                color={resolvedColor}
                ariaLabel={typeof ariaLabel === 'string' ? ariaLabel : undefined}
                {...(removeEmptyProps(rest) as Partial<
                    Omit<BarColumnHeatmapChartProps, 'tooltip' | 'tooltipValueLabel' | 'ref'>
                >)}
            />
        </Box>
    );
};

const generateSnippet: CodeSnippetFunction = (data) =>
    `<BarColumnHeatmapChart
    ${data.showEmptyState ? `data={[]}` : 'data={barColumnHeatmapData}'}
    xAxisLabels={heatmapDays}
    yAxisLabels={heatmapHours}
    xAxisLabelFormatter={(label) => ${data.xAxisLabelFormatter === 'two-letters' ? 'label.slice(0, 2)' : data.xAxisLabelFormatter === 'full' ? 'label' : 'label.charAt(0)'}}
    ${data.yAxisLabelFormatter === 'number-with-unit' ? 'yAxisLabelFormatter={(label) => `${label} hrs`}' : ''}
    ${data.legendBoundaryPreset === 'none' ? `legendCount={${data.legendCount ?? 4}}` : data.legendBoundaryPreset === 'six-segments' ? `legendBoundaries={[300, 600, 900, 1200, 1600]}` : `legendBoundaries={[400, 800, 1200]}`}
    ${data.tooltip !== false ? `tooltipValueLabel="${data.tooltipValueLabel || 'Power'}"` : ''}
    ${data.color ? `color="${data.color}"` : ''}
    ${getPropsToString(getPropsMapping(data, inputConfig), {
        join: '\n\t',
        skip: [
            'showEmptyState',
            'color',
            'legendCount',
            'tooltipValueLabel',
            'xAxisLabelFormatter',
            'yAxisLabelFormatter',
            'tooltipFormatterPreset',
            'legendBoundaryPreset',
            'legendColorsPreset',
            'legendLabels',
            'classesPreset',
        ],
    })}
/>`
        .replace(/^\s*$(?:\r\n?|\n)/gm, '')
        .replace(/(?:^|)( {4}|\t)/gm, '    ');

export const BarColumnHeatmapPlayground = (): JSX.Element => (
    <Box
        sx={{
            width: '100%',
            height: { xs: 'calc(100vh - 105px)', sm: 'calc(100vh - 113px)' },
        }}
    >
        <Playground
            inputConfig={inputConfig}
            codeSnippet={generateSnippet}
            previewComponent={BarColumnHeatmapPreview}
        />
    </Box>
);
