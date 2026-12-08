import generateUtilityClass from '@mui/material/generateUtilityClass';
import generateUtilityClasses from '@mui/material/generateUtilityClasses';

export type PieChartClasses = {
    /** Styles applied to the root container element. */
    root?: string;
    /** Styles applied to the Recharts SVG chart container. */
    chart?: string;
    /** Styles applied to the legend wrapper (left or right). */
    legend?: string;
    /** Styles applied to each individual legend item row. */
    legendItem?: string;
    /** Styles applied to the legend color-dot indicator. */
    legendIcon?: string;
    /** Styles applied to the legend item label text. */
    legendLabel?: string;
    /** Styles applied to the legend value span. */
    legendValue?: string;
    /** Styles applied to the legend unit span. */
    legendUnits?: string;
    /** Styles applied to the ring center value label. */
    centralLabel?: string;
    /** Styles applied to the ring center unit label. */
    centralUnit?: string;
};

export type PieChartClassKey = keyof PieChartClasses;

export function getPieChartUtilityClass(slot: string): string {
    return generateUtilityClass('BluiPieChart', slot);
}

const pieChartClasses: PieChartClasses = generateUtilityClasses('BluiPieChart', [
    'root',
    'chart',
    'legend',
    'legendItem',
    'legendIcon',
    'legendLabel',
    'legendValue',
    'legendUnits',
    'centralLabel',
    'centralUnit',
]);

export default pieChartClasses;
