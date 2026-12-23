import React, { JSX } from 'react';
import Box from '@mui/material/Box';
import { CheckCircle, NotificationImportant, Warning, NightlightRound, WbSunny } from '@mui/icons-material';
import { ChartUnderlay, LineChart, type ChartUnderlayProps } from '@brightlayer-ui/chart-components';
import { CodeSnippetFunction, InputConfig, Playground, PreviewComponent } from '@brightlayer-ui/react-doc-components';

type IconName = 'default' | 'check' | 'warning' | 'critical' | 'night' | 'day';

type ChartUnderlayPlaygroundData = {
    orientation: ChartUnderlayProps['orientation'];
    thresholdOneValue?: number | string;
    thresholdOneColor?: string;
    thresholdOneIcon?: IconName;
    thresholdOneIconColor?: string;
    thresholdTwoValue?: number | string;
    thresholdTwoColor?: string;
    thresholdTwoIcon?: IconName;
    thresholdTwoIconColor?: string;
    thresholdThreeValue?: number | string;
    thresholdThreeColor?: string;
    thresholdThreeIcon?: IconName;
    thresholdThreeIconColor?: string;
};

const data = [
    { name: 'Jan', value: 30 },
    { name: 'Feb', value: 90 },
    { name: 'Mar', value: 60 },
    { name: 'Apr', value: 150 },
    { name: 'May', value: 30 },
    { name: 'Jun', value: 70 },
];

const icons = {
    default: undefined,
    check: <CheckCircle fontSize="small" />,
    warning: <Warning fontSize="small" />,
    critical: <NotificationImportant fontSize="small" />,
    night: <NightlightRound fontSize="small" />,
    day: <WbSunny fontSize="small" />,
} satisfies Record<IconName, JSX.Element | undefined>;

const iconComponentNames: Record<Exclude<IconName, 'default'>, string> = {
    check: 'CheckCircle',
    warning: 'Warning',
    critical: 'NotificationImportant',
    night: 'NightlightRound',
    day: 'WbSunny',
};

const getThresholds = (
    orientation: ChartUnderlayProps['orientation'],
    thresholds: Array<{
        value?: number | string;
        color?: string;
        icon?: IconName;
        iconColor?: string;
    }>
): Array<{
    value: number | string;
    color?: string;
    icon?: JSX.Element;
    iconColor?: string;
}> =>
    thresholds.flatMap((threshold) => {
        if (threshold.value === undefined || threshold.value === null || threshold.value === '') {
            return [];
        }

        return [
            {
                value: orientation === 'horizontal' ? Number(threshold.value) : String(threshold.value),
                color: threshold.color || undefined,
                icon: icons[threshold.icon || 'default'],
                iconColor: threshold.iconColor || undefined,
            },
        ];
    });

const inputConfig: InputConfig = [
    {
        id: 'orientation',
        type: 'select',
        typeLabel: `'horizontal', 'vertical'`,
        description: 'Direction of the threshold bands',
        required: true,
        initialValue: 'horizontal',
        options: [
            { label: 'horizontal', value: 'horizontal' },
            { label: 'vertical', value: 'vertical' },
        ],
        category: 'Required Props',
    },
    ...(['One', 'Two', 'Three'] as const).flatMap((position) => [
        {
            id: `threshold${position}Value`,
            type: 'string' as const,
            typeLabel: 'number | string',
            description: `The value of the ${position.toLowerCase()} threshold object`,
            required: false,
            category: 'Optional Props',
        },
        {
            id: `threshold${position}Color`,
            type: 'color' as const,
            typeLabel: 'string',
            description: `The color of the ${position.toLowerCase()} threshold object`,
            required: false,
            category: 'Optional Props',
        },
        {
            id: `threshold${position}Icon`,
            type: 'select' as const,
            typeLabel: 'JSX.Element',
            description: `The icon of the ${position.toLowerCase()} threshold object`,
            required: false,
            initialValue: 'default',
            options: [
                { label: 'Default', value: 'default' },
                { label: 'Check', value: 'check' },
                { label: 'Warning', value: 'warning' },
                { label: 'Critical', value: 'critical' },
                { label: 'Night', value: 'night' },
                { label: 'Day', value: 'day' },
            ],
            category: 'Optional Props',
        },
        {
            id: `threshold${position}IconColor`,
            type: 'color' as const,
            typeLabel: 'string',
            description: `The icon color of the ${position.toLowerCase()} threshold object`,
            required: false,
            category: 'Optional Props',
        },
    ]),
];

const ChartUnderlayPreview: PreviewComponent = ({ data: previewData }) => {
    const playgroundData = previewData as ChartUnderlayPlaygroundData;
    const thresholds = getThresholds(playgroundData.orientation, [
        {
            value: playgroundData.thresholdOneValue,
            color: playgroundData.thresholdOneColor,
            icon: playgroundData.thresholdOneIcon,
            iconColor: playgroundData.thresholdOneIconColor,
        },
        {
            value: playgroundData.thresholdTwoValue,
            color: playgroundData.thresholdTwoColor,
            icon: playgroundData.thresholdTwoIcon,
            iconColor: playgroundData.thresholdTwoIconColor,
        },
        {
            value: playgroundData.thresholdThreeValue,
            color: playgroundData.thresholdThreeColor,
            icon: playgroundData.thresholdThreeIcon,
            iconColor: playgroundData.thresholdThreeIconColor,
        },
    ]);

    return (
        <Box sx={{ width: '100%', p: 2 }}>
            <LineChart
                type="standard"
                data={data}
                xAxisKey="name"
                chartWidth={900}
                legendType="none"
                tooltipType="none"
                yAxisUnit="kW"
                gridLineCount={7}
                lineWidth={2}
                yAxisUnitPrefix={false}
                yAxisDomain={[0, 180]}
                lines={[{ dataKey: 'value' }]}
                underlay={
                    thresholds.length > 0 ? (
                        <ChartUnderlay orientation={playgroundData.orientation} thresholds={thresholds} />
                    ) : undefined
                }
            />
        </Box>
    );
};

const generateSnippet: CodeSnippetFunction = (_data) => {
    const previewData = _data as ChartUnderlayPlaygroundData;
    const thresholds = [
        {
            value: previewData.thresholdOneValue,
            color: previewData.thresholdOneColor,
            icon: previewData.thresholdOneIcon,
            iconColor: previewData.thresholdOneIconColor,
        },
        {
            value: previewData.thresholdTwoValue,
            color: previewData.thresholdTwoColor,
            icon: previewData.thresholdTwoIcon,
            iconColor: previewData.thresholdTwoIconColor,
        },
        {
            value: previewData.thresholdThreeValue,
            color: previewData.thresholdThreeColor,
            icon: previewData.thresholdThreeIcon,
            iconColor: previewData.thresholdThreeIconColor,
        },
    ].filter((threshold) => threshold.value !== undefined && threshold.value !== null && threshold.value !== '');
    const thresholdsSnippet = thresholds
        .map((threshold) => {
            const value =
                previewData.orientation === 'horizontal' ? Number(threshold.value) : `"${String(threshold.value)}"`;

            return `{ value: ${value}${threshold.color ? `, color: "${threshold.color}"` : ''}${
                threshold.icon && threshold.icon !== 'default'
                    ? `, icon: <${iconComponentNames[threshold.icon as Exclude<IconName, 'default'>]} />`
                    : ''
            }${threshold.iconColor ? `, iconColor: "${threshold.iconColor}"` : ''} }`;
        })
        .join(', ');
    const props = [`orientation="${previewData.orientation}"`, `thresholds={[${thresholdsSnippet}]}`];

    return `<ChartUnderlay\n  ${props.join('\n  ')}\n/>`;
};

export const ChartUnderlayPlayground = (): JSX.Element => (
    <Box
        sx={{
            width: '100%',
            height: { xs: 'calc(100vh - 105px)', sm: 'calc(100vh - 113px)' },
        }}
    >
        <Playground inputConfig={inputConfig} codeSnippet={generateSnippet} previewComponent={ChartUnderlayPreview} />
    </Box>
);
