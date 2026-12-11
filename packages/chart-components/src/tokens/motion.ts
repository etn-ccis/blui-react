export const chartMotion = {
    duration: {
        staggerDelay: 100,
        labelEntry: 200,
        barEntry: 500,
        dataEntry: 1000,
    },
    easing: {
        dataEntry: 'cubic-bezier(0.4, 0, 0.2, 1)',
        labelEntry: 'cubic-bezier(0, 0, 1, 1)',
    },
    hover: {
        bar: { unselectedOpacity: 0.5 },
        line: { unselectedOpacity: 0.3 },
        pie: { unselectedOpacity: 0.5 },
        legend: { unselectedOpacity: 0.5 },
        heatmap: { unselectedOpacity: 0.1 },
        node: { unselectedOpacity: 0.2 },
        flow: { unselectedOpacity: 0.2 },
    },
} as const;

// cubic-bezier(0.4, 0, 0.2, 1) approximation for JS-driven animations
export const cubicBezierEaseInOut = (t: number): number => {
    if (t <= 0) return 0;
    if (t >= 1) return 1;
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
};
