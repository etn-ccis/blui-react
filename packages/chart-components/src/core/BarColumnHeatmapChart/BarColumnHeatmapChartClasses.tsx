import generateUtilityClass from '@mui/material/generateUtilityClass';
import generateUtilityClasses from '@mui/material/generateUtilityClasses';

export type BarColumnHeatmapChartClasses = {
    /** Styles applied to the root element */
    root?: string;
    /** Styles applied to the ECharts chart container */
    chartContainer?: string;
    /** Styles applied to the empty-state container */
    emptyState?: string;
};

export type BarColumnHeatmapChartClassKey = keyof BarColumnHeatmapChartClasses;

export function getBarColumnHeatmapChartUtilityClass(slot: string): string {
    return generateUtilityClass('BluiBarColumnHeatmapChart', slot);
}

const barColumnHeatmapChartClasses: BarColumnHeatmapChartClasses = generateUtilityClasses('BluiBarColumnHeatmapChart', [
    'root',
    'chartContainer',
    'emptyState',
]);

export default barColumnHeatmapChartClasses;
