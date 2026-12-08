import generateUtilityClass from '@mui/material/generateUtilityClass';
import generateUtilityClasses from '@mui/material/generateUtilityClasses';

export type LineChartClasses = {
    /** Styles applied to the root element */
    root?: string;

    /** Styles applied to the legend container */
    legend?: string;

    /** Styles applied to each legend item */
    legendItem?: string;

    /** Styles applied to each legend item label */
    legendLabel?: string;

    /** Styles applied to the x-axis label */
    xAxisLabel?: string;

    /** Styles applied to the y-axis */
    yAxisLabel?: string;

    /** Styles applied to the tooltip container */
    tooltip?: string;

    /** Styles applied to the tooltip heading (x-axis value) */
    tooltipHeading?: string;

    /** Styles applied to each tooltip series label */
    tooltipLabel?: string;

    /** Styles applied to each tooltip series value */
    tooltipValue?: string;

    /** Styles applied to each reference line label */
    referenceLabel?: string;
};

export type LineChartClassKey = keyof LineChartClasses;

export function getLineChartUtilityClass(slot: string): string {
    return generateUtilityClass('BluiLineChart', slot);
}

const lineChartClasses: LineChartClasses = generateUtilityClasses('BluiLineChart', [
    'root',
    'legend',
    'legendItem',
    'legendLabel',
    'xAxisLabel',
    'yAxisLabel',
    'tooltip',
    'tooltipHeading',
    'tooltipLabel',
    'tooltipValue',
    'referenceLabel',
    'emptyState',
]);

export default lineChartClasses;
