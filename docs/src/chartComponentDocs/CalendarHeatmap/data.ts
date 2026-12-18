import type { CalendarHeatmapDataPoint } from '@blui-community/bl-charts-components';

export const calendarHeatmapYear = 2026;

const twoDigits = (value: number): string => (value < 10 ? `0${value}` : String(value));

export const calendarHeatmapData: CalendarHeatmapDataPoint[] = Array.from({ length: 365 }, (_, index) => {
    const date = new Date(calendarHeatmapYear, 0, index + 1);
    const value = 220 + ((index * 317 + date.getMonth() * 181) % 1781);
    return {
        date: `${calendarHeatmapYear}-${twoDigits(date.getMonth() + 1)}-${twoDigits(date.getDate())}`,
        value,
    };
});
