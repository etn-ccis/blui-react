import type { BarColumnHeatmapDataPoint } from '@blui-community/bl-charts-components';

/** Full day names (unique cell identity + tooltip title). */
export const heatmapDays = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

/** Two-hour time blocks shown on the y-axis, top → bottom. */
export const heatmapHours = [
    '12 AM',
    '2 AM',
    '4 AM',
    '6 AM',
    '8 AM',
    '10 AM',
    '12 PM',
    '2 PM',
    '4 PM',
    '6 PM',
    '8 PM',
    '10 PM',
    '11 PM',
];

// Deterministic sample power readings (kW) for each day/hour cell.
// Most values are 0-2000; one 4830 outlier is included for scale coverage.
const values: number[][] = [
    [820, 1180, 1960, 1420, 1780, 1240, 1900],
    [520, 900, 1120, 640, 1860, 480, 460],
    [1780, 1520, 480, 1180, 1240, 980, 900],
    [1840, 700, 1160, 1180, 620, 1020, 1720],
    [1920, 1780, 460, 520, 1980, 1160, 1240],
    [1240, 480, 500, 980, 1180, 520, 1820],
    [560, 1180, 1040, 1860, 1920, 1180, 500],
    [1180, 1820, 1160, 1240, 1180, 480, 1180],
    [1960, 1180, 1900, 1820, 1180, 980, 1900],
    [480, 520, 1180, 1820, 460, 480, 1900],
    [1900, 1160, 1980, 620, 1780, 1180, 500],
    [520, 1900, 980, 1180, 1820, 1900, 1180],
    [123, 4830, 884, 1180, 1820, 400, 399],
];

/** Flattened day × hour heatmap cells. */
export const barColumnHeatmapData: BarColumnHeatmapDataPoint[] = heatmapHours.flatMap((hour, hourIndex) =>
    heatmapDays.map((day, dayIndex) => ({
        x: day,
        y: hour,
        value: values[hourIndex][dayIndex],
    }))
);
