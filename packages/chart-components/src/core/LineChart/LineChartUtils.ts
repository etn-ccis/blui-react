import { FindMinAndMaxYAxisValuesProps } from './types';

// function to return the highest and lowest value for the YAxis
export const findMinAndMaxYAxisValues = ({
    array,
    lines,
    isPredictive,
    yAxisKey,
}: FindMinAndMaxYAxisValuesProps): { min: number; max: number } => {
    const allValues: number[] = [];

    if (isPredictive && yAxisKey) {
        // Predictive data is nested: each line maps (by index) to a `data` element whose `dataKey1`
        // (actual) and `dataKey2` (predicted) properties are arrays of points, with the numeric value
        // stored under `yAxisKey`. Walk both series to collect every value.
        lines.forEach((line, index) => {
            const item = array[index];
            if (!item) return;
            const dataKey1 = 'dataKey1' in line ? line.dataKey1 : undefined;
            const dataKey2 = 'dataKey2' in line ? line.dataKey2 : undefined;
            [dataKey1, dataKey2].forEach((seriesKey) => {
                const series = seriesKey ? item[seriesKey] : undefined;
                if (Array.isArray(series)) {
                    series.forEach((point) => {
                        const value = point?.[yAxisKey];
                        if (typeof value === 'number') {
                            allValues.push(value);
                        }
                    });
                }
            });
        });
    } else {
        const linesDataKeyArray = lines.map((item) => item.dataKey);
        array.forEach((item) => {
            linesDataKeyArray.forEach((key) => {
                if (key in item) {
                    allValues.push(item[key]);
                }
            });
        });
    }

    // Guard against an empty collection (Math.min/max would otherwise return ±Infinity and break the
    // y-axis domain). Fall back to a neutral 0..0 range so the chart still renders.
    if (allValues.length === 0) {
        return { min: 0, max: 0 };
    }

    return {
        min: Math.min.apply(null, allValues),
        max: Math.max.apply(null, allValues),
    };
};
