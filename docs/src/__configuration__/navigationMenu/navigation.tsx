import React from 'react';
import { ComponentPreviewPage, MarkdownPage, HomePage } from '../../pages';

// API Docs markdown
import DrawerNavGroupAPIDocs from '../../componentDocs/DrawerNavGroup/markdown/DrawerNavGroupAPIDocs.mdx';
import DrawerAPIDocs from '../../componentDocs/Drawer/markdown/DrawerAPIDocs.mdx';
import DrawerHeaderAPIDocs from '../../componentDocs/DrawerHeader/markdown/DrawerHeaderAPIDocs.mdx';
import DrawerFooterAPIDocs from '../../componentDocs/DrawerFooter/markdown/DrawerFooterAPIDocs.mdx';
import DrawerBodyAPIDocs from '../../componentDocs/DrawerBody/markdown/DrawerBodyAPIDocs.mdx';
import DrawerRailItemAPIDocs from '../../componentDocs/DrawerRailItem/markdown/DrawerRailItemAPIDocs.mdx';
import DrawerNavItemAPIDocs from '../../componentDocs/DrawerNavItem/markdown/DrawerNavItemAPIDocs.mdx';
import DrawerLayoutAPIDocs from '../../componentDocs/DrawerLayout/markdown/DrawerLayoutAPIDocs.mdx';
import DrawerLiteAPIDocs from '../../componentDocs/DrawerLite/markdown/DrawerLiteAPIDocs.mdx';
import DrawerSubheaderAPIDocs from '../../componentDocs/DrawerSubheader/markdown/DrawerSubheaderAPIDocs.mdx';
import ChannelValueAPIDocs from '../../componentDocs/ChannelValue/markdown/ChannelValueAPIDocs.mdx';
import DataTableAPIDocs from '../../componentDocs/DataTable/markdown/DataTableAPIDocs.mdx';
import EmptyStateAPIDocs from '../../componentDocs/EmptyState/markdown/EmptyStateAPIDocs.mdx';
import FileDragUploadAPIDocs from '../../componentDocs/FileDragUpload/markdown/FileDragUploadAPIDocs.mdx';
import HeroAPIDocs from '../../componentDocs/Hero/markdown/HeroAPIDocs.mdx';
import HorizontalStackedBarAPIDocs from '../../componentDocs/HorizontalStackedBar/markdown/HorizontalStackedBarAPIDocs.mdx';
import InfoListItemAPIDocs from '../../componentDocs/InfoListItem/markdown/InfoListItemAPIDocs.mdx';
import AppBarAPIDocs from '../../componentDocs/AppBar/markdown/AppBarAPIDocs.mdx';
import ListItemTagAPIDocs from '../../componentDocs/ListItemTag/markdown/ListItemTagAPIDocs.mdx';
import UserMenuAPIDocs from '../../componentDocs/UserMenu/markdown/UserMenuAPIDocs.mdx';
import ThreeLinerAPIDocs from '../../componentDocs/ThreeLiner/markdown/ThreeLinerAPIDocs.mdx';
import SpacerAPIDocs from '../../componentDocs/Spacer/markdown/SpacerAPIDocs.mdx';
import ScoreCardAPIDocs from '../../componentDocs/ScoreCard/markdown/ScoreCardAPIDocs.mdx';
import ToolbarMenuAPIDocs from '../../componentDocs/ToolbarMenu/markdown/ToolbarMenuAPIDocs.mdx';
import ProgressIconAPIDocs from '../../componentDocs/ProgressIcon/markdown/ProgressIconAPIDocs.mdx';
import TwoToneIconAPIDocs from '../../componentDocs/TwoToneIcon/markdown/TwoToneIconAPIDocs.mdx';
import ImageAnnotatorAPIDocs from '../../componentDocs/ImageAnnotator/markdown/ImageAnnotatorAPIDocs.mdx';
import SlashedIconAPIDocs from '../../componentDocs/SlashedIcon/markdown/SlashedIconAPIDocs.mdx';

// workflow docs
import WorkflowOverview from '../../markdownDocs/workflowDocs/Overview/overview.mdx';
import AuthenticationWorkflow from '../../markdownDocs/workflowDocs/AuthenticationWorkflow/authenticationWorkflow.mdx';
import RegistrationWorkflow from '../../markdownDocs/workflowDocs/RegistrationWorkflow/registrationWorkflow.mdx';
import WorkflowCustomization from '../../markdownDocs/workflowDocs/Customization/customization.mdx';
import ErrorManagement from '../../markdownDocs/workflowDocs/ErrorManagement/errorManagement.mdx';
import LanguageSupport from '../../markdownDocs/workflowDocs/LanguageSupport/languageSupport.mdx';
import ErrorHandling from '../../markdownDocs/workflowDocs/ErrorHandling/errorHandling.mdx';
import Routing from '../../markdownDocs/workflowDocs/Routing/routing.mdx';

// workflow components
import BasicDialog from '../../markdownDocs/workflowDocs/Components/BasicDialog/basicDialog.mdx';
import ErrorManager from '../../markdownDocs/workflowDocs/Components/ErrorManager/errorManager.mdx';
import PasswordTextField from '../../markdownDocs/workflowDocs/Components/PasswordTextField/passwordTextField.mdx';
import SetPassword from '../../markdownDocs/workflowDocs/Components/SetPassword/setPassword.mdx';
import WorkflowCard from '../../markdownDocs/workflowDocs/Components/WorkflowCard/workflowCard.mdx';
import WorkflowComponents from '../../markdownDocs/workflowDocs/Components/components.mdx';

// workflow screens
import WorkflowScreens from '../../markdownDocs/workflowDocs/Screens/screens.mdx';
import AccountDetails from '../../markdownDocs/workflowDocs/Screens/AccountDetails/accountDetails.mdx';
import ChangePassword from '../../markdownDocs/workflowDocs/Screens/ChangePassword/changePassword.mdx';
import Contact from '../../markdownDocs/workflowDocs/Screens/Contact/contact.mdx';
import CreateAccount from '../../markdownDocs/workflowDocs/Screens/CreateAccount/createAccount.mdx';
import CreatePassword from '../../markdownDocs/workflowDocs/Screens/CreatePassword/createPassword.mdx';
import Eula from '../../markdownDocs/workflowDocs/Screens/Eula/eula.mdx';
import ExistingAccountSuccess from '../../markdownDocs/workflowDocs/Screens/ExistingAccountSuccess/existingAccountSuccess.mdx';
import ForgotPassword from '../../markdownDocs/workflowDocs/Screens/ForgotPassword/forgotPassword.mdx';
import Login from '../../markdownDocs/workflowDocs/Screens/Login/login.mdx';
import OktaLogin from '../../markdownDocs/workflowDocs/Screens/OktaLogin/oktaLogin.mdx';
import RegistrationSuccess from '../../markdownDocs/workflowDocs/Screens/RegistrationSuccess/registrationSuccess.mdx';
import ResetPassword from '../../markdownDocs/workflowDocs/Screens/ResetPassword/resetPassword.mdx';
import Success from '../../markdownDocs/workflowDocs/Screens/Success/success.mdx';
import VerifyCode from '../../markdownDocs/workflowDocs/Screens/VerifyCode/verifyCode.mdx';

// Examples markdown
import DrawerNavItemExamples from '../../componentDocs/DrawerNavItem/markdown/DrawerNavItemExamples.mdx';
import DrawerFooterExamples from '../../componentDocs/DrawerFooter/markdown/DrawerFooterExamples.mdx';
import DrawerBodyExamples from '../../componentDocs/DrawerBody/markdown/DrawerBodyExamples.mdx';
import DrawerNavGroupExamples from '../../componentDocs/DrawerNavGroup/markdown/DrawerNavGroupExamples.mdx';
import DrawerExamples from '../../componentDocs/Drawer/markdown/DrawerExamples.mdx';
import DrawerHeaderExamples from '../../componentDocs/DrawerHeader/markdown/DrawerHeaderExamples.mdx';
import DrawerSubheaderExamples from '../../componentDocs/DrawerSubheader/markdown/DrawerSubheaderExamples.mdx';
import DataTableExamples from '../../componentDocs/DataTable/markdown/DataTableExamples.mdx';
import EmptyStateExamples from '../../componentDocs/EmptyState/markdown/EmptyStateExamples.mdx';
import FileDragUploadExamples from '../../componentDocs/FileDragUpload/markdown/FileDragUploadExamples.mdx';
import HeroExamples from '../../componentDocs/Hero/markdown/HeroExamples.mdx';
import ListItemTagExamples from '../../componentDocs/ListItemTag/markdown/ListItemTagExamples.mdx';
import InfoListItemExamples from '../../componentDocs/InfoListItem/markdown/InfoListItemExamples.mdx';
import DrawerLayoutExamples from '../../componentDocs/DrawerLayout/markdown/DrawerLayoutExamples.mdx';
import DrawerLiteExamples from '../../componentDocs/DrawerLite/markdown/DrawerLiteExamples.mdx';
import AppBarExamples from '../../componentDocs/AppBar/markdown/AppBarExamples.mdx';
import UserMenuExamples from '../../componentDocs/UserMenu/markdown/UserMenuExamples.mdx';
import ChannelValueExamples from '../../componentDocs/ChannelValue/markdown/ChannelValueExamples.mdx';
import ToolbarMenuExamples from '../../componentDocs/ToolbarMenu/markdown/ToolbarMenuExamples.mdx';
import ScoreCardExamples from '../../componentDocs/ScoreCard/markdown/ScoreCardExamples.mdx';
import SpacerExamples from '../../componentDocs/Spacer/markdown/SpacerExamples.mdx';
import ThreeLinerExamples from '../../componentDocs/ThreeLiner/markdown/ThreeLinerExamples.mdx';
import HorizontalStackedBarExamples from '../../componentDocs/HorizontalStackedBar/markdown/HorizontalStackedBarExamples.mdx';
import DrawerRailItemExamples from '../../componentDocs/DrawerRailItem/markdown/DrawerRailItemExamples.mdx';
import ProgressIconExamples from '../../componentDocs/ProgressIcon/markdown/ProgressIconExamples.mdx';
import TwoToneIconExamples from '../../componentDocs/TwoToneIcon/markdown/TwoToneIconExamples.mdx';
import ImageAnnotatorExamples from '../../componentDocs/ImageAnnotator/markdown/ImageAnnotatorExamples.mdx';
import SlashedIconExamples from '../../componentDocs/SlashedIcon/markdown/SlashedIconExamples.mdx';

// Playground components
import { AppBarPlaygroundComponent } from '../../componentDocs/AppBar/playground/PlaygroundPage';
import { ChannelValuePlaygroundComponent } from '../../componentDocs/ChannelValue/playground';
import { DrawerPlaygroundComponent } from '../../componentDocs/Drawer/playground';
import { DrawerHeaderPlaygroundComponent } from '../../componentDocs/DrawerHeader/playground';
import { DrawerLitePlaygroundComponent } from '../../componentDocs/DrawerLite/playground';
import { DrawerSubheaderPlaygroundComponent } from '../../componentDocs/DrawerSubheader/playground';
import { DrawerFooterPlaygroundComponent } from '../../componentDocs/DrawerFooter/playground';
import { DrawerNavGroupPlaygroundComponent } from '../../componentDocs/DrawerNavGroup/playground';
import { DrawerNavItemPlaygroundComponent } from '../../componentDocs/DrawerNavItem/playground';
import { DrawerRailItemPlaygroundComponent } from '../../componentDocs/DrawerRailItem/playground';
import { EmptyStatePlaygroundComponent } from '../../componentDocs/EmptyState/playground';
import { FileDragUploadPlaygroundComponent } from '../../componentDocs/FileDragUpload/playground';
import { HeroPlaygroundComponent } from '../../componentDocs/Hero/playground';
import { InfoListItemPlaygroundComponent } from '../../componentDocs/InfoListItem/playground';
import { ListItemTagPlaygroundComponent } from '../../componentDocs/ListItemTag/playground';
import { ScoreCardPlaygroundComponent } from '../../componentDocs/ScoreCard/playground';
import { ThreeLinerPlaygroundComponent } from '../../componentDocs/ThreeLiner/playground';
import { ToolbarMenuPlaygroundComponent } from '../../componentDocs/ToolbarMenu/playground';
import { UserMenuPlaygroundComponent } from '../../componentDocs/UserMenu/playground';
import { HorizontalStackedBarPlaygroundComponent } from '../../componentDocs/HorizontalStackedBar/playground/PlaygroundPage';
import { ImageAnnotatorPlaygroundComponent } from '../../componentDocs/ImageAnnotator/playground/PlaygroundPage';
import { Outlet, RouteProps } from 'react-router';
import { OpenInNew } from '@mui/icons-material';
import { Box } from '@mui/material';
import { ListItemTag, NavItem } from '@brightlayer-ui/react-components';

// Site markdown docs
import * as markdownDocs from '../../markdownDocs/';
import { ProgressIconPlaygroundComponent } from '../../componentDocs/ProgressIcon/playground';
import { TwoToneIconPlaygroundComponent } from '../../componentDocs/TwoToneIcon/playground';
import { SlashedIconPlaygroundComponent } from '../../componentDocs/SlashedIcon/playground';

// Chart components markdown
import BarChartExamples from '../../chartComponentDocs/BarCharts/markdown/BarChartExamples.mdx';
import BarChartAPIDocs from '../../chartComponentDocs/BarCharts/markdown/BarChartAPIDocs.mdx';
import { BarChartPlaygroundComponent } from '../../chartComponentDocs/BarCharts/playground';
import LineChartExamples from '../../chartComponentDocs/LineCharts/markdown/LineChartExamples.mdx';
import LineChartAPIDocs from '../../chartComponentDocs/LineCharts/markdown/LineChartAPIDocs.mdx';
import { LineChartPlaygroundComponent } from '../../chartComponentDocs/LineCharts/playground';
import PieChartExamples from '../../chartComponentDocs/PieCharts/markdown/PieChartExamples.mdx';
import PieChartAPIDocs from '../../chartComponentDocs/PieCharts/markdown/PieChartAPIDocs.mdx';
import { PieChartPlaygroundComponent } from '../../chartComponentDocs/PieCharts/playground';
import GaugeChartExamples from '../../chartComponentDocs/GaugeCharts/markdown/GaugeChartExamples.mdx';
import GaugeChartAPIDocs from '../../chartComponentDocs/GaugeCharts/markdown/GaugeChartAPIDocs.mdx';
import { GaugePlaygroundComponent } from '../../chartComponentDocs/GaugeCharts/playground';
import SankeyDiagramExamples from '../../chartComponentDocs/SankeyDiagram/markdown/SankeyDiagramExamples.mdx';
import SankeyDiagramAPIDocs from '../../chartComponentDocs/SankeyDiagram/markdown/SankeyDiagramAPIDocs.mdx';
import { SankeyDiagramPlaygroundComponent } from '../../chartComponentDocs/SankeyDiagram/playground';
import BarColumnHeatmapExamples from '../../chartComponentDocs/BarColumnHeatmap/markdown/BarColumnHeatmapExamples.mdx';
import BarColumnHeatmapAPIDocs from '../../chartComponentDocs/BarColumnHeatmap/markdown/BarColumnHeatmapAPIDocs.mdx';
import { BarColumnHeatmapPlayground } from '../../chartComponentDocs/BarColumnHeatmap/playground';
import CalendarHeatmapExamples from '../../chartComponentDocs/CalendarHeatmap/markdown/CalendarHeatmapExamples.mdx';
import CalendarHeatmapAPIDocs from '../../chartComponentDocs/CalendarHeatmap/markdown/CalendarHeatmapAPIDocs.mdx';
import { CalendarHeatmapPlayground } from '../../chartComponentDocs/CalendarHeatmap/playground';
import LineBarComposedChartExamples from '../../chartComponentDocs/LineBarComposedCharts/markdown/LineBarComposedChartExamples.mdx';
import LineBarComposedChartAPIDocs from '../../chartComponentDocs/LineBarComposedCharts/markdown/LineBarComposedChartAPIDocs.mdx';
import { LineBarComposedChartPlaygroundComponent } from '../../chartComponentDocs/LineBarComposedCharts/playground';
import TimeSelectorExamples from '../../chartComponentDocs/DataGranularity/markdown/TimeSelectorExamples.mdx';
import TimeSelectorAPIDocs from '../../chartComponentDocs/DataGranularity/markdown/TimeSelectorAPIDocs.mdx';
import { TimeSelectorPlaygroundComponent } from '../../chartComponentDocs/DataGranularity/playground/TimeSelectorPlayground';
import ChartUnderlayExamples from '../../chartComponentDocs/DataGranularity/markdown/ChartUnderlayExamples.mdx';
import { ChartUnderlayPlayground } from '../../chartComponentDocs/DataGranularity/playground/ChartUnderlayPlayground';
import ChartUnderlayAPIDocs from '../../chartComponentDocs/DataGranularity/markdown/ChartUnderlayAPIDocs.mdx';

export type RouteConfig = Omit<RouteProps, 'children'> & {
    title: string;
    icon?: React.JSX.Element;
    pages?: RouteConfig[];
    children?: RouteConfig[];
    hidden?: boolean;
};

export const pageDefinitions: RouteConfig[] = [
    {
        title: 'Home',
        path: '/',
        element: <HomePage />,
        hidden: true,
    },
    {
        title: 'Getting Started',
        path: '/getting-started/',
        element: <Outlet />,
        pages: [
            {
                title: 'Environment',
                path: 'environment',
                element: <MarkdownPage title={'Environment Setup'} markdown={markdownDocs.Environment} />,
            },
            {
                title: 'Start a BLUI Project',
                path: 'start-a-project',
                element: <MarkdownPage title={'Start a Brightlayer UI Project'} markdown={markdownDocs.React} />,
            },
            {
                title: 'Testing a BLUI Project',
                path: 'test-a-project',
                element: (
                    <MarkdownPage title={'Testing Brightlayer UI Projects'} markdown={markdownDocs.ReactTesting} />
                ),
            },
        ],
    },
    {
        title: 'Components',
        path: '/components/',
        element: <Outlet />,
        pages: [
            {
                title: 'All Components',
                path: 'component-catalog',
                element: <MarkdownPage title={'Components'} markdown={markdownDocs.AllComponents} />,
            },
            {
                title: 'App Bar',
                path: 'app-bar/',
                element: <ComponentPreviewPage title={'App Bar'} />,
                children: [
                    {
                        title: 'examples',
                        path: 'examples',
                        element: <AppBarExamples />,
                    },
                    {
                        title: 'API Docs',
                        path: 'api-docs',
                        element: <AppBarAPIDocs />,
                    },
                    {
                        title: 'playground',
                        path: 'playground',
                        element: <AppBarPlaygroundComponent />,
                    },
                ],
            },
            {
                title: 'Channel Value',
                path: 'channel-value/',
                element: <ComponentPreviewPage title={'Channel Value'} />,
                children: [
                    {
                        title: 'examples',
                        path: 'examples',
                        element: <ChannelValueExamples />,
                    },
                    {
                        title: 'API Docs',
                        path: 'api-docs',
                        element: <ChannelValueAPIDocs />,
                    },
                    {
                        title: 'playground',
                        path: 'playground',
                        element: <ChannelValuePlaygroundComponent />,
                    },
                ],
            },
            {
                title: 'Data Table',
                path: 'data-table/',
                element: <ComponentPreviewPage title={'Data Table'} />,
                children: [
                    {
                        title: 'examples',
                        path: 'examples',
                        element: <DataTableExamples />,
                    },
                    {
                        title: 'API Docs',
                        path: 'api-docs',
                        element: <DataTableAPIDocs />,
                    },
                ],
            },
            {
                title: 'Drawer',
                path: '',
                pages: [
                    {
                        title: 'Drawer Layout',
                        path: 'drawer-layout/',
                        element: <ComponentPreviewPage title={'Drawer Layout'} />,
                        children: [
                            {
                                title: 'examples',
                                path: 'examples',
                                element: <DrawerLayoutExamples />,
                            },
                            {
                                title: 'API Docs',
                                path: 'api-docs',
                                element: <DrawerLayoutAPIDocs />,
                            },
                        ],
                    },
                    {
                        title: 'Drawer Lite',
                        path: 'drawer-lite/',
                        element: <ComponentPreviewPage title={'Drawer Lite'} />,
                        children: [
                            {
                                title: 'examples',
                                path: 'examples',
                                element: <DrawerLiteExamples />,
                            },
                            {
                                title: 'API Docs',
                                path: 'api-docs',
                                element: <DrawerLiteAPIDocs />,
                            },
                            {
                                title: 'playground',
                                path: 'playground',
                                element: <DrawerLitePlaygroundComponent />,
                            },
                        ],
                    },
                    {
                        title: 'Drawer',
                        path: 'drawer/',
                        element: <ComponentPreviewPage title={'Drawer'} />,
                        children: [
                            {
                                title: 'examples',
                                path: 'examples',
                                element: <DrawerExamples />,
                            },
                            {
                                title: 'API Docs',
                                path: 'api-docs',
                                element: <DrawerAPIDocs />,
                            },
                            {
                                title: 'playground',
                                path: 'playground',
                                element: <DrawerPlaygroundComponent />,
                            },
                        ],
                    },
                    {
                        title: 'Drawer Header',
                        path: 'drawer-header/',
                        element: <ComponentPreviewPage title={'Drawer Header'} />,
                        children: [
                            {
                                title: 'examples',
                                path: 'examples',
                                element: <DrawerHeaderExamples />,
                            },
                            {
                                title: 'API Docs',
                                path: 'api-docs',
                                element: <DrawerHeaderAPIDocs />,
                            },
                            {
                                title: 'playground',
                                path: 'playground',
                                element: <DrawerHeaderPlaygroundComponent />,
                            },
                        ],
                    },
                    {
                        title: 'Drawer Subheader',
                        path: 'drawer-subheader/',
                        element: <ComponentPreviewPage title={'Drawer Subheader'} />,
                        children: [
                            {
                                title: 'examples',
                                path: 'examples',
                                element: <DrawerSubheaderExamples />,
                            },
                            {
                                title: 'API Docs',
                                path: 'api-docs',
                                element: <DrawerSubheaderAPIDocs />,
                            },
                            {
                                title: 'playground',
                                path: 'playground',
                                element: <DrawerSubheaderPlaygroundComponent />,
                            },
                        ],
                    },

                    {
                        title: 'Drawer Body',
                        path: 'drawer-body/',
                        element: <ComponentPreviewPage title={'Drawer Body'} />,
                        children: [
                            {
                                title: 'examples',
                                path: 'examples',
                                element: <DrawerBodyExamples />,
                            },
                            {
                                title: 'API Docs',
                                path: 'api-docs',
                                element: <DrawerBodyAPIDocs />,
                            },
                        ],
                    },
                    {
                        title: 'Drawer Nav Group',
                        path: 'drawer-nav-group/',
                        element: <ComponentPreviewPage title={'Drawer Nav Group'} />,
                        children: [
                            {
                                title: 'examples',
                                path: 'examples',
                                element: <DrawerNavGroupExamples />,
                            },
                            {
                                title: 'API Docs',
                                path: 'api-docs',
                                element: <DrawerNavGroupAPIDocs />,
                            },
                            {
                                title: 'playground',
                                path: 'playground',
                                element: <DrawerNavGroupPlaygroundComponent />,
                            },
                        ],
                    },
                    {
                        title: 'Drawer Nav Item',
                        path: 'drawer-nav-item/',
                        element: <ComponentPreviewPage title={'Drawer Nav Item'} />,
                        children: [
                            {
                                title: 'examples',
                                path: 'examples',
                                element: <DrawerNavItemExamples />,
                            },
                            {
                                title: 'API Docs',
                                path: 'api-docs',
                                element: <DrawerNavItemAPIDocs />,
                            },
                            {
                                title: 'playground',
                                path: 'playground',
                                element: <DrawerNavItemPlaygroundComponent />,
                            },
                        ],
                    },
                    {
                        title: 'Drawer Rail Item',
                        path: 'drawer-rail-item/',
                        element: <ComponentPreviewPage title={'Drawer Rail Item'} />,
                        children: [
                            {
                                title: 'examples',
                                path: 'examples',
                                element: <DrawerRailItemExamples />,
                            },
                            {
                                title: 'API Docs',
                                path: 'api-docs',
                                element: <DrawerRailItemAPIDocs />,
                            },
                            {
                                title: 'playground',
                                path: 'playground',
                                element: <DrawerRailItemPlaygroundComponent />,
                            },
                        ],
                    },
                    {
                        title: 'Drawer Footer',
                        path: 'drawer-footer/',
                        element: <ComponentPreviewPage title={'Drawer Footer'} />,
                        children: [
                            {
                                title: 'examples',
                                path: 'examples',
                                element: <DrawerFooterExamples />,
                            },
                            {
                                title: 'API Docs',
                                path: 'api-docs',
                                element: <DrawerFooterAPIDocs />,
                            },
                            {
                                title: 'playground',
                                path: 'playground',
                                element: <DrawerFooterPlaygroundComponent />,
                            },
                        ],
                    },
                ],
            },
            {
                title: 'Empty State',
                path: 'empty-state/',
                element: <ComponentPreviewPage title={'Empty State'} />,
                children: [
                    {
                        title: 'examples',
                        path: 'examples',
                        element: <EmptyStateExamples />,
                    },
                    {
                        title: 'API Docs',
                        path: 'api-docs',
                        element: <EmptyStateAPIDocs />,
                    },
                    {
                        title: 'playground',
                        path: 'playground',
                        element: <EmptyStatePlaygroundComponent />,
                    },
                ],
            },
            {
                title: 'File Drag Upload',
                path: 'file-drag-upload/',
                element: <ComponentPreviewPage title={'File Drag Upload'} />,
                children: [
                    {
                        title: 'examples',
                        path: 'examples',
                        element: <FileDragUploadExamples />,
                    },
                    {
                        title: 'API Docs',
                        path: 'api-docs',
                        element: <FileDragUploadAPIDocs />,
                    },
                    {
                        title: 'playground',
                        path: 'playground',
                        element: <FileDragUploadPlaygroundComponent />,
                    },
                ],
            },
            {
                title: 'Hero',
                path: 'hero/',
                element: <ComponentPreviewPage title={'Hero'} />,
                children: [
                    {
                        title: 'examples',
                        path: 'examples',
                        element: <HeroExamples />,
                    },
                    {
                        title: 'API Docs',
                        path: 'api-docs',
                        element: <HeroAPIDocs />,
                    },
                    {
                        title: 'playground',
                        path: 'playground',
                        element: <HeroPlaygroundComponent />,
                    },
                ],
            },
            {
                title: 'Horizontal Stacked Bar',
                path: 'horizontal-stacked-bar/',
                element: <ComponentPreviewPage title={'Horizontal Stacked Bar'} />,
                children: [
                    {
                        title: 'examples',
                        path: 'examples',
                        element: <HorizontalStackedBarExamples />,
                    },
                    {
                        title: 'API Docs',
                        path: 'api-docs',
                        element: <HorizontalStackedBarAPIDocs />,
                    },
                    {
                        title: 'playground',
                        path: 'playground',
                        element: <HorizontalStackedBarPlaygroundComponent />,
                    },
                ],
            },
            {
                title: 'Image Annotator',
                path: 'image-annotator/',
                element: <ComponentPreviewPage title={'Image Annotator'} />,
                children: [
                    {
                        title: 'examples',
                        path: 'examples',
                        element: <ImageAnnotatorExamples />,
                    },
                    {
                        title: 'API Docs',
                        path: 'api-docs',
                        element: <ImageAnnotatorAPIDocs />,
                    },
                    {
                        title: 'playground',
                        path: 'playground',
                        element: <ImageAnnotatorPlaygroundComponent />,
                    },
                ],
            },
            {
                title: 'Info List Item',
                path: 'info-list-item/',
                element: <ComponentPreviewPage title={'Info List Item'} />,
                children: [
                    {
                        title: 'examples',
                        path: 'examples',
                        element: <InfoListItemExamples />,
                    },
                    {
                        title: 'API Docs',
                        path: 'api-docs',
                        element: <InfoListItemAPIDocs />,
                    },
                    {
                        title: 'playground',
                        path: 'playground',
                        element: <InfoListItemPlaygroundComponent />,
                    },
                ],
            },
            {
                title: 'List Item Tag',
                path: 'list-item-tag/',
                element: <ComponentPreviewPage title={'List Item Tag'} />,
                children: [
                    {
                        title: 'examples',
                        path: 'examples',
                        element: <ListItemTagExamples />,
                    },
                    {
                        title: 'API Docs',
                        path: 'api-docs',
                        element: <ListItemTagAPIDocs />,
                    },
                    {
                        title: 'playground',
                        path: 'playground',
                        element: <ListItemTagPlaygroundComponent />,
                    },
                ],
            },
            {
                title: 'Score Card',
                path: 'score-card/',
                element: <ComponentPreviewPage title={'Score Card'} />,
                children: [
                    {
                        title: 'examples',
                        path: 'examples',
                        element: <ScoreCardExamples />,
                    },
                    {
                        title: 'API Docs',
                        path: 'api-docs',
                        element: <ScoreCardAPIDocs />,
                    },
                    {
                        title: 'playground',
                        path: 'playground',
                        element: <ScoreCardPlaygroundComponent />,
                    },
                ],
            },
            {
                title: 'Spacer',
                path: 'spacer/',
                element: <ComponentPreviewPage title={'Spacer'} />,
                children: [
                    {
                        title: 'examples',
                        path: 'examples',
                        element: <SpacerExamples />,
                    },
                    {
                        title: 'API Docs',
                        path: 'api-docs',
                        element: <SpacerAPIDocs />,
                    },
                ],
            },
            {
                title: 'Three Liner',
                path: 'three-liner/',
                element: <ComponentPreviewPage title={'Three Liner'} />,
                children: [
                    {
                        title: 'examples',
                        path: 'examples',
                        element: <ThreeLinerExamples />,
                    },
                    {
                        title: 'API Docs',
                        path: 'api-docs',
                        element: <ThreeLinerAPIDocs />,
                    },
                    {
                        title: 'playground',
                        path: 'playground',
                        element: <ThreeLinerPlaygroundComponent />,
                    },
                ],
            },
            {
                title: 'Toolbar Menu',
                path: 'toolbar-menu/',
                element: <ComponentPreviewPage title={'Toolbar Menu'} />,
                children: [
                    {
                        title: 'examples',
                        path: 'examples',
                        element: <ToolbarMenuExamples />,
                    },
                    {
                        title: 'API Docs',
                        path: 'api-docs',
                        element: <ToolbarMenuAPIDocs />,
                    },
                    {
                        title: 'playground',
                        path: 'playground',
                        element: <ToolbarMenuPlaygroundComponent />,
                    },
                ],
            },
            {
                title: 'User Menu',
                path: 'user-menu/',
                element: <ComponentPreviewPage title={'User Menu'} />,
                children: [
                    {
                        title: 'examples',
                        path: 'examples',
                        element: <UserMenuExamples />,
                    },
                    {
                        title: 'API Docs',
                        path: 'api-docs',
                        element: <UserMenuAPIDocs />,
                    },
                    {
                        title: 'playground',
                        path: 'playground',
                        element: <UserMenuPlaygroundComponent />,
                    },
                ],
            },
        ],
    },
    {
        title: 'Themes',
        path: '/themes/',
        element: <Outlet />,
        pages: [
            {
                title: 'Overview',
                path: 'overview',
                element: <MarkdownPage title={'Theme Overview'} markdown={markdownDocs.ThemesOverview} />,
            },
            {
                title: 'Usage',
                path: 'usage',
                element: <MarkdownPage title={'Theme Usage'} markdown={markdownDocs.ThemesUsage} />,
            },
            {
                title: 'Customization',
                path: 'customization',
                element: <MarkdownPage title={'Theme Customization'} markdown={markdownDocs.ThemeCustomization} />,
            },
        ],
    },
    {
        title: 'Workflows',
        path: '/workflows/',
        element: <Outlet />,
        pages: [
            {
                title: 'Overview',
                path: 'getting-started/',
                element: <MarkdownPage title={'Overview'} markdown={WorkflowOverview} />,
            },
            {
                title: 'Authentication Workflow',
                path: 'authentication-workflow/',
                element: <MarkdownPage title={'Authentication Workflow'} markdown={AuthenticationWorkflow} />,
            },
            {
                title: 'Registration Workflow',
                path: 'registration-workflow/',
                element: <MarkdownPage title={'Registration Workflow'} markdown={RegistrationWorkflow} />,
            },
            {
                title: 'Customization',
                path: 'customization/',
                element: <MarkdownPage title={'Customization'} markdown={WorkflowCustomization} />,
            },
            {
                title: 'Error Management',
                path: 'error-management/',
                element: <MarkdownPage title={'Error Management'} markdown={ErrorManagement} />,
            },
            {
                title: 'Language Support',
                path: 'language-support/',
                element: <MarkdownPage title={'Language Support'} markdown={LanguageSupport} />,
            },
            {
                title: 'Error Handling',
                path: 'error-handling/',
                element: <MarkdownPage title={'Error Handling'} markdown={ErrorHandling} />,
            },
            {
                title: 'Routing',
                path: 'routing/',
                element: <MarkdownPage title={'Routing'} markdown={Routing} />,
            },
            {
                title: 'Components',
                path: 'components/',
                pages: [
                    {
                        title: 'Overview',
                        path: 'overview',
                        element: <MarkdownPage title={'Components'} markdown={WorkflowComponents} />,
                    },
                    {
                        title: 'Basic Dialog',
                        path: 'basic-dialog/',
                        element: <MarkdownPage title={'Basic Dialog'} markdown={BasicDialog} />,
                    },
                    {
                        title: 'Error Manager',
                        path: 'error-manager/',
                        element: <MarkdownPage title={'Error Manager'} markdown={ErrorManager} />,
                    },
                    {
                        title: 'Password Text Field',
                        path: 'password-text-field/',
                        element: <MarkdownPage title={'Error Manager'} markdown={PasswordTextField} />,
                    },
                    {
                        title: 'Set Password',
                        path: 'set-password/',
                        element: <MarkdownPage title={'Set Password'} markdown={SetPassword} />,
                    },
                    {
                        title: 'WorkflowCard*',
                        path: 'workflow-card/',
                        element: <MarkdownPage title={'WorkflowCard*'} markdown={WorkflowCard} />,
                    },
                ],
            },
            {
                title: 'Screens',
                path: 'screens/',
                pages: [
                    {
                        title: 'Overview',
                        path: 'overview',
                        element: <MarkdownPage title={'Screens'} markdown={WorkflowScreens} />,
                    },
                    {
                        title: 'Account Details',
                        path: 'account-details/',
                        element: <MarkdownPage title={'Account Details'} markdown={AccountDetails} />,
                    },
                    {
                        title: 'Change Password',
                        path: 'change-password/',
                        element: <MarkdownPage title={'Change Password'} markdown={ChangePassword} />,
                    },
                    {
                        title: 'Contact',
                        path: 'contact/',
                        element: <MarkdownPage title={'Contact'} markdown={Contact} />,
                    },
                    {
                        title: 'Create Account',
                        path: 'create-account/',
                        element: <MarkdownPage title={'Create Account'} markdown={CreateAccount} />,
                    },
                    {
                        title: 'Create Password',
                        path: 'create-password/',
                        element: <MarkdownPage title={'Create Password'} markdown={CreatePassword} />,
                    },
                    {
                        title: 'Eula',
                        path: 'eula/',
                        element: <MarkdownPage title={'Eula'} markdown={Eula} />,
                    },
                    {
                        title: 'Existing Account Success',
                        path: 'existing-account-success/',
                        element: <MarkdownPage title={'Existing Account Success'} markdown={ExistingAccountSuccess} />,
                    },
                    {
                        title: 'Forgot Password',
                        path: 'forgot-password/',
                        element: <MarkdownPage title={'Forgot Password'} markdown={ForgotPassword} />,
                    },
                    {
                        title: 'Login',
                        path: 'login/',
                        element: <MarkdownPage title={'Login'} markdown={Login} />,
                    },
                    {
                        title: 'Okta Login',
                        path: 'okta-login/',
                        element: <MarkdownPage title={'Okta Login'} markdown={OktaLogin} />,
                    },
                    {
                        title: 'Registration Success',
                        path: 'registration-success/',
                        element: <MarkdownPage title={'Registration Success'} markdown={RegistrationSuccess} />,
                    },
                    {
                        title: 'Reset Password',
                        path: 'reset-password/',
                        element: <MarkdownPage title={'Reset Password'} markdown={ResetPassword} />,
                    },
                    {
                        title: 'Success',
                        path: 'success/',
                        element: <MarkdownPage title={'Success'} markdown={Success} />,
                    },
                    {
                        title: 'Verify Code',
                        path: 'verify-code/',
                        element: <MarkdownPage title={'Verify Code'} markdown={VerifyCode} />,
                    },
                ],
            },
        ],
    },
    {
        title: 'Data Visualization',
        path: '/data-visualization/',
        element: <Outlet />,
        pages: [
            {
                title: 'Bar Charts',
                path: 'bar-charts/',
                element: <ComponentPreviewPage title={'Bar Chart'} />,
                children: [
                    {
                        title: 'examples',
                        path: 'examples',
                        element: <BarChartExamples />,
                    },
                    {
                        title: 'API Docs',
                        path: 'api-docs',
                        element: <BarChartAPIDocs />,
                    },
                    {
                        title: 'playground',
                        path: 'playground',
                        element: <BarChartPlaygroundComponent />,
                    },
                ],
            },
            {
                title: 'Line Charts',
                path: 'line-charts/',
                element: <ComponentPreviewPage title={'Line Chart'} />,
                children: [
                    {
                        title: 'examples',
                        path: 'examples',
                        element: <LineChartExamples />,
                    },
                    {
                        title: 'API Docs',
                        path: 'api-docs',
                        element: <LineChartAPIDocs />,
                    },
                    {
                        title: 'playground',
                        path: 'playground',
                        element: <LineChartPlaygroundComponent />,
                    },
                ],
            },
            {
                title: 'Pie Charts',
                path: 'pie-charts/',
                element: <ComponentPreviewPage title={'Pie Chart'} />,
                children: [
                    {
                        title: 'examples',
                        path: 'examples',
                        element: <PieChartExamples />,
                    },
                    {
                        title: 'API Docs',
                        path: 'api-docs',
                        element: <PieChartAPIDocs />,
                    },
                    {
                        title: 'playground',
                        path: 'playground',
                        element: <PieChartPlaygroundComponent />,
                    },
                ],
            },
            {
                title: 'Gauge Charts',
                path: 'gauge-charts/',
                element: <ComponentPreviewPage title={'Gauge Chart'} />,
                children: [
                    {
                        title: 'examples',
                        path: 'examples',
                        element: <GaugeChartExamples />,
                    },
                    {
                        title: 'API Docs',
                        path: 'api-docs',
                        element: <GaugeChartAPIDocs />,
                    },
                    {
                        title: 'playground',
                        path: 'playground',
                        element: <GaugePlaygroundComponent />,
                    },
                ],
            },
            {
                title: 'Sankey Diagrams',
                path: 'sankey-diagram/',
                element: <ComponentPreviewPage title={'Sankey Diagram'} />,
                children: [
                    {
                        title: 'examples',
                        path: 'examples',
                        element: <SankeyDiagramExamples />,
                    },
                    {
                        title: 'API Docs',
                        path: 'api-docs',
                        element: <SankeyDiagramAPIDocs />,
                    },
                    {
                        title: 'playground',
                        path: 'playground',
                        element: <SankeyDiagramPlaygroundComponent />,
                    },
                ],
            },
            {
                title: 'Heatmap',
                path: 'heatmap/',
                pages: [
                    {
                        title: 'Bar Column Heatmap',
                        path: 'bar-column-heatmap/',
                        element: <ComponentPreviewPage title={'Bar Column Heatmap'} />,
                        children: [
                            {
                                title: 'examples',
                                path: 'examples',
                                element: <BarColumnHeatmapExamples />,
                            },
                            {
                                title: 'API Docs',
                                path: 'api-docs',
                                element: <BarColumnHeatmapAPIDocs />,
                            },
                            {
                                title: 'playground',
                                path: 'playground',
                                element: <BarColumnHeatmapPlayground />,
                            },
                        ],
                    },
                    {
                        title: 'Calendar Heatmap',
                        path: 'calendar-heatmap/',
                        element: <ComponentPreviewPage title={'Calendar Heatmap'} />,
                        children: [
                            {
                                title: 'examples',
                                path: 'examples',
                                element: <CalendarHeatmapExamples />,
                            },
                            {
                                title: 'API Docs',
                                path: 'api-docs',
                                element: <CalendarHeatmapAPIDocs />,
                            },
                            {
                                title: 'playground',
                                path: 'playground',
                                element: <CalendarHeatmapPlayground />,
                            },
                        ],
                    },
                ],
            },
            {
                title: 'Combo Charts',
                path: 'combo-charts/',
                element: <ComponentPreviewPage title={'Combo Charts'} />,
                children: [
                    {
                        title: 'examples',
                        path: 'examples',
                        element: <LineBarComposedChartExamples />,
                    },
                    {
                        title: 'API Docs',
                        path: 'api-docs',
                        element: <LineBarComposedChartAPIDocs />,
                    },
                    {
                        title: 'playground',
                        path: 'playground',
                        element: <LineBarComposedChartPlaygroundComponent />,
                    },
                ],
            },
            {
                title: 'Shared',
                path: 'shared/',
                pages: [
                    {
                        title: 'Data Granularity',
                        path: 'data-granularity/',
                        pages: [
                            {
                                title: 'Time Selector',
                                path: 'timeselector/',
                                element: <ComponentPreviewPage title={'Time Selector'} />,
                                children: [
                                    {
                                        title: 'examples',
                                        path: 'examples',
                                        element: <TimeSelectorExamples />,
                                    },
                                    {
                                        title: 'API Docs',
                                        path: 'api-docs',
                                        element: <TimeSelectorAPIDocs />,
                                    },
                                    {
                                        title: 'playground',
                                        path: 'playground',
                                        element: <TimeSelectorPlaygroundComponent />,
                                    },
                                ],
                            },
                        ],
                    },
                    {
                        title: 'Chart Underlay',
                        path: 'chartunderlay/',
                        element: <ComponentPreviewPage title={'Chart Underlay'} />,
                        children: [
                            {
                                title: 'examples',
                                path: 'examples',
                                element: <ChartUnderlayExamples />,
                            },
                            {
                                title: 'API Docs',
                                path: 'api-docs',
                                element: <ChartUnderlayAPIDocs />,
                            },
                            {
                                title: 'playground',
                                path: 'playground',
                                element: <ChartUnderlayPlayground />,
                            },
                        ],
                    },
                ],
            },
        ],
    },
    {
        title: 'Icons',
        path: '/icons/',
        element: <Outlet />,
        hidden: true,
        pages: [
            {
                title: 'Progress Icons',
                path: 'progress-icons/',
                element: <ComponentPreviewPage title={'Progress Icons'} />,
                children: [
                    {
                        title: 'examples',
                        path: 'examples',
                        element: <ProgressIconExamples />,
                    },
                    {
                        title: 'API Docs',
                        path: 'api-docs',
                        element: <ProgressIconAPIDocs />,
                    },
                    {
                        title: 'playground',
                        path: 'playground',
                        element: <ProgressIconPlaygroundComponent />,
                    },
                ],
            },
            {
                title: 'Two Tone Icon',
                path: 'two-tone-icon/',
                element: <ComponentPreviewPage title={'Two Tone Icon'} />,
                children: [
                    {
                        title: 'examples',
                        path: 'examples',
                        element: <TwoToneIconExamples />,
                    },
                    {
                        title: 'API Docs',
                        path: 'api-docs',
                        element: <TwoToneIconAPIDocs />,
                    },
                    {
                        title: 'playground',
                        path: 'playground',
                        element: <TwoToneIconPlaygroundComponent />,
                    },
                ],
            },
            {
                title: 'Slashed Icon',
                path: 'slashed-icon/',
                element: <ComponentPreviewPage title={'Slashed Icon'} />,
                children: [
                    {
                        title: 'examples',
                        path: 'examples',
                        element: <SlashedIconExamples />,
                    },
                    {
                        title: 'API Docs',
                        path: 'api-docs',
                        element: <SlashedIconAPIDocs />,
                    },
                    {
                        title: 'playground',
                        path: 'playground',
                        element: <SlashedIconPlaygroundComponent />,
                    },
                ],
            },
        ],
    },
];

const openInNewTab = (url = '#'): any => {
    window.open(url);
};

export const externalLinkDefinitions: NavItem[] = [
    {
        title: 'Resources & Assets',
        itemID: 'Resources & Assets',
        items: [
            {
                title: 'Progress Icons',
                itemID: '/icons/progress-icons',
            },
            {
                title: 'Two Tone Icon',
                itemID: '/icons/two-tone-icon',
            },
            {
                title: 'Slashed Icon',
                itemID: '/icons/slashed-icon',
            },
        ],
    },
    {
        title: 'Packages',
        itemID: 'Packages',
        rightComponent: <OpenInNew color="disabled" />,
        onClick: (): void => openInNewTab('https://brightlayer-ui.github.io/resources/developer'),
    },
    {
        title: 'Release Notes',
        itemID: 'Release Notes',
        rightComponent: (
            <Box
                sx={{
                    display: 'flex',
                    alignItems: 'center',
                }}
            >
                <ListItemTag sx={{ mr: 1 }} label="New" />
                <OpenInNew color="disabled" />
            </Box>
        ),
        onClick: (): void => openInNewTab('https://brightlayer-ui.github.io/release-notes'),
    },
    {
        title: 'Roadmap',
        itemID: 'Roadmap',
        rightComponent: <OpenInNew color="disabled" />,
        onClick: (): void => openInNewTab('https://brightlayer-ui.github.io/roadmap'),
    },
];
