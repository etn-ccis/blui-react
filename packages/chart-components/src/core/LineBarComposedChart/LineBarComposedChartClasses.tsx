import generateUtilityClass from '@mui/material/generateUtilityClass';
import generateUtilityClasses from '@mui/material/generateUtilityClasses';

export type LineBarComposedChartClasses = {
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

export type LineBarComposedChartClassKey = keyof LineBarComposedChartClasses;

export function getLineBarComposedChartUtilityClass(slot: string): string {
    return generateUtilityClass('BluiLineBarComposedChart', slot);
}

const lineBarComposedChartClasses: LineBarComposedChartClasses = generateUtilityClasses('BluiLineBarComposedChart', [
    'root',
    'chartContainer',
    'legend',
    'legendItem',
    'legendLabel',
]);

export default lineBarComposedChartClasses;
