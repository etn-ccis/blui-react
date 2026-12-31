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
import { TimeSelector } from '@brightlayer-ui/chart-components';
import { removeEmptyProps } from '../../../shared';

const inputConfig: InputConfig = [
    {
        id: 'searchCurrent',
        type: 'boolean',
        initialValue: false,
        typeLabel: 'boolean',
        description: 'Full or Partial data views',
        required: false,
        defaultValue: false,
        category: 'Optional Props',
    },
    {
        id: 'granularity',
        type: 'select',
        typeLabel: `'day', 'week', 'month', 'year'`,
        description: 'Time granularities',
        required: false,
        initialValue: 'day',
        options: [
            { label: 'day', value: 'day' },
            { label: 'week', value: 'week' },
            { label: 'month', value: 'month' },
            { label: 'year', value: 'year' },
        ],
        defaultValue: 'day',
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
];

const TimeSelectorPreview: PreviewComponent = ({ data }) => {
    const { graphWidth, granularity, searchCurrent, ...rest } = data;

    return (
        <Box sx={{ alignItems: 'center', ml: 2, mt: 4 }}>
            <TimeSelector
                graphWidth={graphWidth}
                granularity={granularity}
                searchCurrent={searchCurrent}
                {...removeEmptyProps(rest)}
            />
        </Box>
    );
};

const generateSnippet: CodeSnippetFunction = (data) =>
    ` <TimeSelector 
    ${getPropsToString(getPropsMapping(data, inputConfig), { join: '\n\t' })}
  />`
        .replace(/^\s*$(?:\r\n?|\n)/gm, '')
        .replace(/(?:^|)( {4}|\t)/gm, '    ');

export const TimeSelectorPlaygroundComponent = (): JSX.Element => (
    <Box
        sx={{
            width: '100%',
            height: { xs: 'calc(100vh - 105px)', sm: 'calc(100vh - 113px)' },
            '& .mediumAxis, & .largeAxis, & .smallAxis': {
                margin: 'auto',
            },
        }}
    >
        <Playground inputConfig={inputConfig} codeSnippet={generateSnippet} previewComponent={TimeSelectorPreview} />
    </Box>
);
