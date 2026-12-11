import generateUtilityClass from '@mui/material/generateUtilityClass';
import generateUtilityClasses from '@mui/material/generateUtilityClasses';

export type BarChartClasses = {
    /** Styles applied to the root element */
    root?: string;

    /** Styles applied to the chart container element */
    chartContainer?: string;

    /** Styles applied to the legend container */
    legend?: string;

    /** Styles applied to each legend item */
    legendItem?: string;

    /** Styles applied to each legend label */
    legendLabel?: string;
};

export type BarChartClassKey = keyof BarChartClasses;

export function getBarChartUtilityClass(slot: string): string {
    return generateUtilityClass('BluiBarChart', slot);
}

const barChartClasses: BarChartClasses = generateUtilityClasses('BluiBarChart', [
    'root',
    'chartContainer',
    'legend',
    'legendItem',
    'legendLabel',
]);

export default barChartClasses;
