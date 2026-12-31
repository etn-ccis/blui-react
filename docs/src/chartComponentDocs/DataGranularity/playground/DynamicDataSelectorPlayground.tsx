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
import { DataManipulation } from '@brightlayer-ui/chart-components';
import { data as generatedData } from '../../data/generatedData';
import { removeEmptyProps } from '../../../shared';

const inputConfig: InputConfig = [
    {
        id: 'legend',
        type: 'boolean',
        initialValue: true,
        typeLabel: 'boolean',
        description: 'Show the legend of data manipulation',
        required: false,
        defaultValue: true,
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
        id: 'dots',
        type: 'boolean',
        initialValue: true,
        typeLabel: 'boolean',
        description: 'Show the dots',
        required: false,
        defaultValue: true,
        category: 'Optional Props',
    },
    {
        id: 'graphWidth',
        type: 'number',
        typeLabel: `number`,
        description: 'Graph Width',
        required: false,
        minValue: 600,
        maxValue: 1000,
        valueStep: 100,
        defaultValue: 900,
        initialValue: 900,
        category: 'Optional Props',
    },
    {
        id: 'graphHeight',
        type: 'number',
        typeLabel: `number`,
        description: 'Graph Height',
        required: false,
        minValue: 100,
        maxValue: 600,
        valueStep: 100,
        defaultValue: 500,
        initialValue: 500,
        category: 'Optional Props',
    },
];

const DynamicDataSelectorPreview: PreviewComponent = ({ data }) => {
    const { legend, dots, tooltip, ...rest } = data;

    return (
        <Box sx={{ m: 2 }}>
            <DataManipulation
                data={generatedData}
                lines={[{ dataKey: 'avg', stroke: '#0088f2' }]}
                xAxisKey="timestamp"
                dots={dots}
                legend={legend}
                tooltip={tooltip}
                {...removeEmptyProps(rest)}
            />
        </Box>
    );
};

const generateSnippet: CodeSnippetFunction = (data) =>
    `<DataManipulation 
    data={{
      partial: {
        day: [
          {
            timestamp: 1660086000000,
            humanReadable: "Wednesday, August 10th, 2022 4:30:00 AM",
            ev: "6550.28",
            pv: "2445.79",
            amt: "2045.99",
            avg: "7601.98",
          },
        ],
        week: [
          {
            timestamp: 1659965400000,
            humanReadable: "Monday, August 8th, 2022 7:00:00 PM",
            ev: "9588.19",
            pv: "2609.17",
            amt: "4472.72",
            avg: "9508.99",
          },
        ],
        month: [
          {
            timestamp: 1659360600000,
            humanReadable: "Monday, August 1st, 2022 7:00:00 PM",
            ev: "9829.77",
            pv: "6157.03",
            amt: "7780.23",
            avg: "2221.52",
          },
        ],
        year: [
          {
            timestamp: 1641043800000,
            humanReadable: "Saturday, January 1st, 2022 7:00:00 PM",
            ev: "4056.95",
            pv: "3666.55",
            amt: "9691.56",
            avg: "7969.18",
          },
        ],
      },
    }}
    ${getPropsToString(getPropsMapping(data, inputConfig), { join: '\n\t' })}
  />`
        .replace(/^\s*$(?:\r\n?|\n)/gm, '')
        .replace(/(?:^|)( {4}|\t)/gm, '    ');

export const DynamicDataSelectorPlaygroundComponent = (): JSX.Element => (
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
            previewComponent={DynamicDataSelectorPreview}
        />
    </Box>
);
