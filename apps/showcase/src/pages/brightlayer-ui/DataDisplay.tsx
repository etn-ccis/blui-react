import React from 'react';
import {
    ChannelValueExample,
    ComponentExample,
    DataTableExample,
    EmptyStateExample,
    ExampleCardList,
    FileDragUploadExample,
    HeroExample,
    InfoListItemExample,
    ListItemTagExample,
    DrawerLiteExample,
    ThreeLinerExample,
    UserMenuExample,
    HorizontalStackedBarExample,
    ImageAnnotationExample,
} from '../../components';
import { usePageTitle } from '../../hooks/usePageTitle';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardHeader from '@mui/material/CardHeader';
import { ChartsExample } from '../../components/brightlayer-ui/data-display/ChartsExample';

export const BLUIDataDisplay: React.FC = () => {
    const examples: ComponentExample[] = [
        { label: 'Channel Value', component: <ChannelValueExample /> },
        { label: 'Empty State', component: <EmptyStateExample /> },
        { label: 'File Drag Upload', component: <FileDragUploadExample />, fullWidth: true },
        { label: 'Hero', component: <HeroExample /> },
        { label: 'Info List Item', component: <InfoListItemExample /> },
        { label: 'List Item Tag', component: <ListItemTagExample /> },
        { label: 'Three Liner', component: <ThreeLinerExample /> },
        { label: 'UserMenu', component: <UserMenuExample /> },
        { label: 'Horizontal Stacked Bar', component: <HorizontalStackedBarExample />, fullWidth: true },
    ];
    usePageTitle('Brightlayer UI Data Display');

    return (
        <>
            <Box sx={{ m: 2 }}>
                <Card sx={{ width: '100%' }}>
                    <CardHeader title="Charts" />
                    <CardContent>
                        <ChartsExample />
                    </CardContent>
                </Card>
            </Box>
            <Box sx={{ m: 2 }}>
                <Card sx={{ width: '100%' }}>
                    <CardHeader title="Image Annotator" />
                    <CardContent>
                        <ImageAnnotationExample />
                    </CardContent>
                </Card>
            </Box>
            <ExampleCardList examples={examples} />
            <Box sx={{ m: 2 }}>
                <Card sx={{ width: '100%' }}>
                    <CardHeader title="Data Table" />
                    <CardContent>
                        <DataTableExample />
                    </CardContent>
                </Card>
            </Box>
            <Box sx={{ m: 2 }}>
                <Card sx={{ width: '100%' }}>
                    <CardHeader title="Drawer Lite" />
                    <CardContent>
                        <DrawerLiteExample />
                    </CardContent>
                </Card>
            </Box>
        </>
    );
};
