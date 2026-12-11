import React, { JSX } from 'react';
import { Box, useMediaQuery } from '@mui/material';
import EChartsReact from 'react-echarts-library';
import type {
    CustomSeriesOption,
    CustomSeriesRenderItem,
    EChartsOption,
    GridComponentOption,
    XAXisComponentOption,
    YAXisComponentOption,
} from 'echarts';
import { chartMotion } from '../../tokens';
import { CELL_HOVER_OUTLINE_WIDTH } from './heatmap';

export type HeatmapPlotOption = EChartsOption & {
    grid: GridComponentOption;
    xAxis: XAXisComponentOption;
    yAxis: YAXisComponentOption;
    series: CustomSeriesOption[];
};

type PlotBounds = { x: number; y: number; width: number; height: number };
type HeatmapPlotProps = {
    option: HeatmapPlotOption;
    className?: string;
    ariaLabel: string;
    animate: boolean;
    entryPlayedRef: React.RefObject<boolean>;
};

const plotEntrySx = {
    '@keyframes heatmapPlotReveal': {
        from: { clipPath: 'inset(0 calc(100% - var(--heatmap-plot-left)) 0 var(--heatmap-plot-left))' },
        to: { clipPath: 'inset(0 calc(100% - var(--heatmap-plot-right)) 0 var(--heatmap-plot-left))' },
    },
    '@keyframes heatmapPlotFade': {
        from: { opacity: 0 },
        to: { opacity: 1 },
    },
};

/**
 * Render the cell series against the static chart's measured grid, with axes hidden.
 * Animate the host once per chart lifetime rather than each cell or populated plot mount.
 */
const PlotLayer = ({
    option,
    bounds,
    animate,
    entryPlayedRef,
}: {
    option: HeatmapPlotOption;
    bounds: PlotBounds;
    animate: boolean;
    entryPlayedRef: React.RefObject<boolean>;
}): JSX.Element => {
    const reduceMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
    const [entering, setEntering] = React.useState(animate && !reduceMotion && !entryPlayedRef.current);

    React.useEffect(() => {
        // Consume entry in the chart-owned ref, even if an empty state interrupts the animation.
        entryPlayedRef.current = true;
        // Cancel entry permanently for this mount if motion is disabled while it is running.
        if (!animate || reduceMotion) setEntering(false);
    }, [animate, reduceMotion, entryPlayedRef]);

    return (
        <Box
            data-heatmap-plot
            onAnimationEnd={(event) => {
                // Remove the reveal clip after entry without reacting to descendant animations.
                if (event.target === event.currentTarget) setEntering(false);
            }}
            sx={{
                ...plotEntrySx,
                position: 'absolute',
                inset: 0,
                '--heatmap-plot-left': `${Math.max(0, bounds.x - CELL_HOVER_OUTLINE_WIDTH)}px`,
                '--heatmap-plot-right': `${bounds.x + bounds.width + CELL_HOVER_OUTLINE_WIDTH}px`,
                animation:
                    entering && animate && !reduceMotion
                        ? `heatmapPlotReveal ${chartMotion.duration.dataEntry}ms ${chartMotion.easing.dataEntry} backwards, heatmapPlotFade ${chartMotion.duration.dataEntry}ms ${chartMotion.easing.labelEntry} backwards`
                        : 'none',
            }}
        >
            <EChartsReact
                option={{
                    ...option,
                    animation: false,
                    aria: { enabled: false },
                    grid: {
                        left: bounds.x,
                        top: bounds.y,
                        width: bounds.width,
                        height: bounds.height,
                        containLabel: false,
                    },
                    xAxis: { ...option.xAxis, show: false },
                    yAxis: { ...option.yAxis, show: false },
                    series: [{ ...option.series[0], id: option.series[0].id ?? 'heatmap-cells', animation: false }],
                }}
                style={{ width: '100%', height: '100%' }}
                replaceMerge={['series', 'visualMap', 'graphic']}
            />
        </Box>
    );
};

/**
 * Keep axes in a static chart and cells in a separate chart with one CSS reveal/fade.
 * A silent layout probe uses renderItem's public coordinate system, including single-category axes.
 * The first series contains cells; remaining series (such as month labels) stay in the static chart.
 */
export const HeatmapPlot = ({
    option,
    className,
    ariaLabel,
    animate,
    entryPlayedRef,
}: HeatmapPlotProps): JSX.Element => {
    const measuredBounds = React.useRef<PlotBounds | null>(null);
    const [bounds, setBounds] = React.useState<PlotBounds | null>(null);

    /**
     * Capture ECharts' resolved plot rectangle without drawing a probe element.
     * Store it in a ref to avoid scheduling React updates during ECharts' rendering pass.
     */
    const measurePlot = React.useCallback<CustomSeriesRenderItem>((params) => {
        const plot = params.coordSys;
        if (
            'x' in plot &&
            typeof plot.x === 'number' &&
            'y' in plot &&
            typeof plot.y === 'number' &&
            'width' in plot &&
            typeof plot.width === 'number' &&
            'height' in plot &&
            typeof plot.height === 'number'
        ) {
            measuredBounds.current = { x: plot.x, y: plot.y, width: plot.width, height: plot.height };
        }
        return null;
    }, []);

    /**
     * Publish usable bounds after chart initialization or a completed render, including resize.
     * Ignore hidden/zero-sized layouts and unchanged bounds to avoid redundant chart update cycles.
     */
    const publishBounds = React.useCallback((): void => {
        const next = measuredBounds.current;
        if (!next || next.width <= 0 || next.height <= 0) return;
        setBounds((previous) =>
            previous?.x === next.x &&
            previous.y === next.y &&
            previous.width === next.width &&
            previous.height === next.height
                ? previous
                : next
        );
    }, []);
    const layoutEvents = React.useMemo(() => ({ finished: publishBounds }), [publishBounds]);

    return (
        <Box
            className={className}
            role="img"
            aria-label={ariaLabel}
            sx={{ position: 'relative', width: '100%', height: '100%', minWidth: 0 }}
        >
            <EChartsReact
                aria-hidden="true"
                option={{
                    ...option,
                    animation: false,
                    aria: { enabled: false },
                    visualMap: [],
                    tooltip: { show: false },
                    series: [
                        {
                            id: 'heatmap-layout',
                            type: 'custom',
                            coordinateSystem: 'cartesian2d',
                            data: [0],
                            renderItem: measurePlot,
                            silent: true,
                            animation: false,
                        },
                        ...option.series.slice(1).map((series) => ({ ...series, animation: false })),
                    ],
                }}
                style={{ width: '100%', height: '100%', pointerEvents: 'none' }}
                replaceMerge={['series', 'visualMap', 'graphic']}
                onChartReady={publishBounds}
                onEvents={layoutEvents}
            />
            {bounds && <PlotLayer option={option} bounds={bounds} animate={animate} entryPlayedRef={entryPlayedRef} />}
        </Box>
    );
};
