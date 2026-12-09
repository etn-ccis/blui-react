import type { Preview } from '@storybook/react-vite';
import React from 'react';
import { ThemeProvider } from '@mui/material/styles';
import { blueThemes } from '@brightlayer-ui/react-themes';

const preview: Preview = {
    decorators: [(Story) => React.createElement(ThemeProvider, { theme: blueThemes }, React.createElement(Story))],
    parameters: {
        controls: {
            matchers: {
                color: /(background|color)$/i,
                date: /Date$/i,
            },
        },
    },
};

export default preview;
