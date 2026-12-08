import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { HeatmapPlot, HeatmapPlotOption } from '../core/shared/HeatmapPlot';
import { renderHeatmapCell } from '../core/shared/heatmap';

const option: HeatmapPlotOption = {
    grid: { left: 30, top: 2, height: 100, containLabel: true },
    xAxis: { type: 'category', data: ['Only column'] },
    yAxis: { type: 'category', data: ['Only row'] },
    tooltip: { show: true },
    series: [
        {
            type: 'custom',
            data: [[0, 0, 10]],
            renderItem: () => renderHeatmapCell({ x: 30, y: 2, width: 20, height: 8, r: 1 }, '#005EB8', 1, '#000'),
        },
    ],
};

const plotLayer = (): HTMLElement => {
    const layer = screen.getByTestId('echarts-mock').parentElement;
    if (!layer) throw new Error('Missing heatmap plot layer');
    return layer;
};

describe('shared heatmap plot', () => {
    it('animates only the plot and supports a single row/column without per-cell animators', () => {
        const entryPlayedRef = { current: false };
        render(<HeatmapPlot option={option} ariaLabel="Test heatmap" animate entryPlayedRef={entryPlayedRef} />);
        expect(screen.getAllByRole('img')).toHaveLength(1);
        const axes = screen.getByTestId('echarts-axes-mock');
        expect(axes).toHaveAttribute('aria-hidden', 'true');
        expect(axes).toHaveStyle({ pointerEvents: 'none' });
        expect(getComputedStyle(axes).animation).not.toContain('heatmapPlotReveal');
        expect(getComputedStyle(plotLayer()).animation).toBe(
            'heatmapPlotReveal 1000ms cubic-bezier(0.4, 0, 0.2, 1) backwards,heatmapPlotFade 1000ms cubic-bezier(0, 0, 1, 1) backwards'
        );
        const plot = screen.getByTestId('echarts-mock');
        expect(plot).toHaveAttribute('data-grid-left', '30');
        expect(plot).toHaveAttribute('data-grid-top', '2');
        expect(plot).toHaveAttribute('data-grid-height', '100');
        expect(plot).toHaveAttribute('data-cell-entry-duration', '');
        expect(plot).toHaveAttribute('data-cell-entry-mask-width', '');
    });

    it('removes the reveal clip on completion and does not replay on data or layout updates', () => {
        const entryPlayedRef = { current: false };
        const { rerender } = render(
            <HeatmapPlot option={option} ariaLabel="Test heatmap" animate entryPlayedRef={entryPlayedRef} />
        );
        const layer = plotLayer();
        fireEvent.animationEnd(layer);
        expect(layer).toHaveStyle({ animation: 'none' });
        expect(getComputedStyle(layer).clipPath).toBe('');
        rerender(
            <HeatmapPlot
                option={{
                    ...option,
                    grid: { ...option.grid, left: 50, height: 140 },
                    series: [
                        {
                            ...option.series[0],
                            data: [
                                [0, 0, 30],
                                [0, 0, 40],
                            ],
                        },
                    ],
                }}
                ariaLabel="Test heatmap"
                animate
                entryPlayedRef={entryPlayedRef}
            />
        );
        expect(plotLayer()).toBe(layer);
        expect(layer).toHaveStyle({ animation: 'none' });
        expect(screen.getByTestId('echarts-mock')).toHaveAttribute('data-grid-left', '50');
        expect(screen.getByTestId('echarts-mock')).toHaveAttribute('data-grid-height', '140');
        expect(screen.getByTestId('echarts-mock')).toHaveAttribute('data-series-count', '2');
    });

    it('waits for a nonzero plot before starting entry', () => {
        const entryPlayedRef = { current: false };
        const { rerender } = render(
            <HeatmapPlot
                option={{ ...option, grid: { ...option.grid, height: 0 } }}
                ariaLabel="Test heatmap"
                animate
                entryPlayedRef={entryPlayedRef}
            />
        );
        expect(screen.queryByTestId('echarts-mock')).not.toBeInTheDocument();
        rerender(<HeatmapPlot option={option} ariaLabel="Test heatmap" animate entryPlayedRef={entryPlayedRef} />);
        expect(getComputedStyle(plotLayer()).animation).toContain('heatmapPlotReveal');
    });

    it('cancels entry when opted out and does not start it again when re-enabled', () => {
        const entryPlayedRef = { current: false };
        const { rerender } = render(
            <HeatmapPlot option={option} ariaLabel="Test heatmap" animate entryPlayedRef={entryPlayedRef} />
        );
        rerender(
            <HeatmapPlot option={option} ariaLabel="Test heatmap" animate={false} entryPlayedRef={entryPlayedRef} />
        );
        expect(plotLayer()).toHaveStyle({ animation: 'none' });
        rerender(<HeatmapPlot option={option} ariaLabel="Test heatmap" animate entryPlayedRef={entryPlayedRef} />);
        expect(plotLayer()).toHaveStyle({ animation: 'none' });
    });

    it.each(['app opt-out', 'reduced motion'])('skips entry for %s', (reason) => {
        const entryPlayedRef = { current: false };
        const media = jest.spyOn(window, 'matchMedia');
        if (reason === 'reduced motion') media.mockReturnValue({ ...window.matchMedia(''), matches: true });
        try {
            render(
                <HeatmapPlot
                    option={option}
                    ariaLabel="Test heatmap"
                    animate={reason !== 'app opt-out'}
                    entryPlayedRef={entryPlayedRef}
                />
            );
            expect(plotLayer()).toHaveStyle({ animation: 'none' });
        } finally {
            media.mockRestore();
        }
    });
});
