import generateUtilityClass from '@mui/material/generateUtilityClass';
import generateUtilityClasses from '@mui/material/generateUtilityClasses';

export type GaugeChartClasses = {
    /** Styles applied to the root element */
    root?: string;
    /** Styles applied to the value text */
    value?: string;
    /** Styles applied to the unit text */
    unit?: string;
    /** Styles applied to the container rendered above the value */
    aboveValue?: string;
    /** Styles applied to the container rendered below the value */
    belowValue?: string;
    /** Styles applied to each scale boundary label (scale variant) */
    scaleLabel?: string;
};

export type GaugeChartClassKey = keyof GaugeChartClasses;

export function getGaugeChartUtilityClass(slot: string): string {
    return generateUtilityClass('BluiGaugeChart', slot);
}

const gaugeChartClasses: GaugeChartClasses = generateUtilityClasses('BluiGaugeChart', [
    'root',
    'value',
    'unit',
    'aboveValue',
    'belowValue',
    'scaleLabel',
]);

export default gaugeChartClasses;
