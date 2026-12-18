import React, { JSX } from 'react';
import Box from '@mui/material/Box';
import { CodeBlock, CodeBlockActionButtonRow } from '../../../shared';
import { TimeSelectorExample } from './TimeSelectorExample';

const codeSnippet = `<TimeSelector />`;

export const TimeSelector = (): JSX.Element => (
    <Box>
        <TimeSelectorExample />
        <CodeBlock code={codeSnippet} language="jsx" />
        <CodeBlockActionButtonRow
            copyText={codeSnippet}
            url="componentDocs/DataGranularity/examples/TimeSelectorExample.tsx"
        />
    </Box>
);
