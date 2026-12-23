import React, { JSX } from 'react';
import Box from '@mui/material/Box';
import 'prismjs/components/prism-jsx.min';
import { EmptyState } from '@brightlayer-ui/react-components';
import HourglassEmptyIcon from '@mui/icons-material/HourglassEmpty';

export const PlaygroundComponent = (): JSX.Element => (
    <Box
        sx={{
            display: 'flex',
            width: '100%',
            height: { xs: 'calc(100vh - 105px)', sm: 'calc(100vh - 113px)' },
            justifyContent: 'center',
            alignItems: 'center',
        }}
    >
        <EmptyState
            title={'Coming Soon'}
            icon={<HourglassEmptyIcon sx={{ height: 100, width: 100 }} />}
            description={'Playground is still in development. Check back soon for updates!'}
        />
    </Box>
);
