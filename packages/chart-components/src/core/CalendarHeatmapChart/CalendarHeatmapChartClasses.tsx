import { generateUtilityClass, generateUtilityClasses } from '@mui/material';

export type CalendarHeatmapChartClasses = {
    root?: string;
    chartContainer?: string;
    legend?: string;
    emptyState?: string;
};

export type CalendarHeatmapChartClassKey = keyof CalendarHeatmapChartClasses;

export const getCalendarHeatmapChartUtilityClass = (slot: string): string =>
    generateUtilityClass('BluiCalendarHeatmapChart', slot);

const calendarHeatmapChartClasses: CalendarHeatmapChartClasses = generateUtilityClasses('BluiCalendarHeatmapChart', [
    'root',
    'chartContainer',
    'legend',
    'emptyState',
]);

export default calendarHeatmapChartClasses;
