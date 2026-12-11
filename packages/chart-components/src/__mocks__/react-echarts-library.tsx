import React, { JSX } from 'react';

type MockRenderedItem = {
    enterFrom?: { style?: { opacity?: number } };
    enterAnimation?: { duration?: number };
    clipPath?: { enterFrom?: { shape?: { width?: number } } };
    shape?: { x?: number; y?: number; width?: number; height?: number; r?: number };
    style?: {
        text?: string;
        font?: string;
        opacity?: number;
        fill?: string;
        stroke?: string;
        lineWidth?: number;
    };
    focus?: string;
    blurScope?: string;
    emphasis?: { style?: { stroke?: string; lineWidth?: number; opacity?: number } };
    blur?: { style?: { opacity?: number } };
    children?: MockRenderedItem[];
};

/**
 * Manual mock for `react-echarts-library`.
 *
 * The real component renders to a canvas/SVG via ECharts, which jsdom cannot
 * paint. This lightweight stub instead exposes the key parts of the resolved
 * ECharts `option` as `data-*` attributes so tests can assert what the chart
 * was configured to render without pulling in the real library.
 */

type MockEChartsProps = {
    option?: {
        series?: Array<{
            data?: unknown[];
            cursor?: string;
            animationDuration?: number | ((index: number) => number);
            animationEasing?: string;
            renderItem?: (params: unknown, api: unknown) => MockRenderedItem | null;
        }>;
        animation?: boolean;
        tooltip?: { formatter?: (params: unknown) => string };
        visualMap?: { type?: string; hoverLink?: boolean; show?: boolean };
        xAxis?: { data?: unknown[]; axisLabel?: { formatter?: (label: string, index: number) => string } };
        yAxis?: {
            data?: unknown[];
            axisLabel?: { formatter?: (label: string, index: number) => string; fontSize?: number };
        };
        grid?: { left?: number; right?: number; top?: number; height?: number };
        graphic?: { left?: number; right?: number };
    };
    className?: string;
    style?: React.CSSProperties;
    replaceMerge?: string[];
    onEvents?: Record<string, (params: unknown, chart: unknown) => void>;
    onChartReady?: () => void;
    'aria-hidden'?: string | boolean;
};

const getLabelText = (label: unknown): string =>
    typeof label === 'string' || typeof label === 'number' ? String(label) : '';

const EChartsReact = ({
    option,
    className,
    style,
    replaceMerge,
    onEvents,
    onChartReady,
    'aria-hidden': ariaHidden,
}: MockEChartsProps): JSX.Element => {
    React.useEffect(() => {
        onChartReady?.();
    }, [onChartReady]);
    React.useEffect(() => {
        onEvents?.finished?.(undefined, undefined);
    }, [option, onEvents]);
    const firstSeries = option?.series?.[0];
    const firstValue = firstSeries?.data?.[0];
    const coordinateSystem = {
        x: ariaHidden ? (option?.grid?.left ?? 0) : 0,
        y: ariaHidden ? (option?.grid?.top ?? 0) : 0,
        width: 400,
        height: ariaHidden ? (option?.grid?.height ?? 168) : 168,
    };
    const renderedRoot = firstSeries?.renderItem?.(
        { coordSys: coordinateSystem, dataIndex: 0 },
        {
            coord: (): number[] => [50, 40],
            size: (): number[] => [40, 24],
            value: (index: number): unknown => (Array.isArray(firstValue) ? firstValue[index] : undefined),
            visual: (): string => '#005EB8',
        }
    );
    const renderedItem = renderedRoot?.children?.[0] ?? renderedRoot;
    const renderedOutline = renderedRoot?.children?.[1];
    const cellOpacities = firstSeries?.data?.map((value, dataIndex) => {
        const item = firstSeries.renderItem?.(
            { coordSys: coordinateSystem, dataIndex },
            {
                coord: (): number[] => [50, 40],
                size: (): number[] => [40, 24],
                value: (index: number): unknown => (Array.isArray(value) ? value[index] : undefined),
                visual: (): string => '#005EB8',
            }
        );
        return (item?.children?.[0] ?? item)?.style?.opacity ?? 1;
    });
    const secondSeries = option?.series?.[1];
    const secondValue = secondSeries?.data?.[0];
    const renderedSecondItem = secondSeries?.renderItem?.(
        { coordSys: { x: 0, y: 0, width: 400, height: 168 } },
        {
            value: (index: number): unknown => (Array.isArray(secondValue) ? secondValue[index] : undefined),
        }
    );
    const tooltipHtml = firstValue ? option?.tooltip?.formatter?.({ value: firstValue }) : undefined;
    const rawXAxisLabel = getLabelText(option?.xAxis?.data?.[0]);
    const rawYAxisLabel = getLabelText(option?.yAxis?.data?.[0]);
    const xAxisLabel = option?.xAxis?.axisLabel?.formatter?.(rawXAxisLabel, 0) ?? rawXAxisLabel;
    const yAxisLabel = option?.yAxis?.axisLabel?.formatter?.(rawYAxisLabel, 0) ?? rawYAxisLabel;

    return (
        <div
            data-testid={ariaHidden ? 'echarts-axes-mock' : 'echarts-mock'}
            aria-hidden={ariaHidden ? true : undefined}
            className={['echarts-react', className].filter(Boolean).join(' ')}
            style={style}
            data-series-count={firstSeries?.data?.length ?? 0}
            data-render-width={renderedItem?.shape?.width ?? ''}
            data-render-height={renderedItem?.shape?.height ?? ''}
            data-render-radius={renderedItem?.shape?.r ?? ''}
            data-render-style={JSON.stringify(renderedItem?.style ?? null)}
            data-render-opacity={renderedItem?.style?.opacity ?? 1}
            data-cell-entry-duration={renderedItem?.enterAnimation?.duration ?? ''}
            data-cell-entry-opacity={renderedItem?.enterFrom?.style?.opacity ?? ''}
            data-cell-entry-mask-width={renderedRoot?.clipPath?.enterFrom?.shape?.width ?? ''}
            data-render-focus={renderedRoot?.focus ?? ''}
            data-render-blur-opacity={renderedItem?.blur?.style?.opacity ?? ''}
            data-render-emphasis-stroke={renderedOutline?.style?.stroke ?? ''}
            data-render-emphasis-width={renderedOutline?.style?.lineWidth ?? ''}
            data-render-selected-stroke={renderedOutline?.style?.opacity ? renderedOutline.style.stroke : ''}
            data-render-selected-width={renderedOutline?.style?.opacity ? renderedOutline.style.lineWidth : ''}
            data-render-outline-shape={JSON.stringify(renderedOutline?.shape)}
            data-cell-opacities={JSON.stringify(cellOpacities)}
            data-series-cursor={firstSeries?.cursor ?? ''}
            data-animation={String(option?.animation)}
            data-secondary-series-count={secondSeries?.data?.length ?? 0}
            data-secondary-render-text={(renderedSecondItem?.style as { text?: string } | undefined)?.text ?? ''}
            data-secondary-font={(renderedSecondItem?.style as { font?: string } | undefined)?.font ?? ''}
            data-tooltip-html={tooltipHtml ?? ''}
            data-x-label={xAxisLabel ?? ''}
            data-y-label={yAxisLabel ?? ''}
            data-y-font-size={option?.yAxis?.axisLabel?.fontSize ?? ''}
            data-visualmap-type={option?.visualMap?.type ?? ''}
            data-visualmap-hover-link={String(option?.visualMap?.hoverLink)}
            data-visualmap-show={String(option?.visualMap?.show)}
            data-x-count={option?.xAxis?.data?.length ?? 0}
            data-y-count={option?.yAxis?.data?.length ?? 0}
            data-grid-left={option?.grid?.left ?? ''}
            data-grid-right={option?.grid?.right ?? ''}
            data-grid-top={option?.grid?.top ?? ''}
            data-grid-height={option?.grid?.height ?? ''}
            data-graphic-left={option?.graphic?.left ?? ''}
            data-graphic-right={option?.graphic?.right ?? ''}
            data-replace-merge={replaceMerge?.join(',') ?? ''}
            onMouseEnter={() => onEvents?.mouseover?.({ value: firstValue, event: { offsetX: 50, offsetY: 40 } }, {})}
            onMouseLeave={() => onEvents?.mouseout?.({}, {})}
            onClick={() => onEvents?.click?.({ componentType: 'series', seriesIndex: 0, dataIndex: 0 }, {})}
        />
    );
};

export default EChartsReact;
