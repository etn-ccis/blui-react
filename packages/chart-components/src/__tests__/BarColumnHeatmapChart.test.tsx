/**
 * BarColumnHeatmapChart unit tests
 *
 * react-echarts-library is redirected to src/__mocks__/react-echarts-library.tsx
 * via jest moduleNameMapper, so assertions target the lightweight stub DOM
 * (data-testid="echarts-mock") and its data-* attributes.
 */

import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { createTheme, ThemeProvider } from '@mui/material';
import { BarColumnHeatmapChart } from '../core/BarColumnHeatmapChart/BarColumnHeatmapChart';
import type { BarColumnHeatmapDataPoint } from '../core/BarColumnHeatmapChart/types';
import { Description } from '@mui/icons-material';
import {
    buildHeatmapVisualMap,
    clampGradientBarWidth,
    formatHeatmapValue,
    getHeatmapBucketColors,
    getHeatmapBucketIndex,
    getHeatmapColorForValue,
    getHeatmapGradientColors,
    getHeatmapLegendLabels,
    getHeatmapValuePrecision,
    isHexColor,
    normalizeHeatmapBucketCount,
    renderHeatmapCell,
    withAlpha,
} from '../core/shared/heatmap';

const theme = createTheme();

const wrap = (ui: React.ReactElement): void => {
    render(<ThemeProvider theme={theme}>{ui}</ThemeProvider>);
};

const days = ['Sunday', 'Monday', 'Tuesday'];
const hours = ['12 AM', '2 AM'];
const data: BarColumnHeatmapDataPoint[] = hours.flatMap((hour) =>
    days.map((day, index) => ({ x: day, y: hour, value: (index + 1) * 500 }))
);

describe('BarColumnHeatmapChart', () => {
    it.each(['running', 'completed'])('does not replay a %s entry after data becomes empty', (entryState) => {
        const chart = (chartData: typeof data): React.ReactElement => (
            <ThemeProvider theme={theme}>
                <BarColumnHeatmapChart data={chartData} legendCount={4} tooltipValueLabel="Power" />
            </ThemeProvider>
        );
        const { rerender } = render(chart([]));
        expect(screen.queryByTestId('echarts-mock')).not.toBeInTheDocument();

        rerender(chart(data));
        const layer = screen.getByTestId('echarts-mock').parentElement;
        if (!layer) throw new Error('Missing heatmap plot layer');
        expect(getComputedStyle(layer).animation).toContain('heatmapPlotReveal');
        if (entryState === 'completed') fireEvent.animationEnd(layer);

        rerender(chart([]));
        expect(screen.queryByTestId('echarts-mock')).not.toBeInTheDocument();
        rerender(chart(data));
        expect(screen.getByTestId('echarts-mock').parentElement).toHaveStyle({ animation: 'none' });
        expect(screen.getByTestId('echarts-mock')).toHaveAttribute('data-series-count', String(data.length));
    });

    it.each([
        ['populated', data],
        ['empty', []],
    ])('forwards root BoxProps for the %s chart', (_state, chartData) => {
        const onClick = jest.fn();
        const ref = React.createRef<HTMLDivElement>();
        wrap(
            <BarColumnHeatmapChart
                ref={ref}
                data={chartData}
                legendCount={4}
                tooltipValueLabel="Power"
                data-testid="blui-bar-column-heatmap-chart-root"
                className="custom-heatmap"
                classes={{ root: 'custom-root' }}
                aria-label="Power heatmap"
                title="Power usage"
                onClick={onClick}
                style={{ opacity: 0.5 }}
            />
        );
        const root = screen.getByTestId('blui-bar-column-heatmap-chart-root');
        expect(root).toHaveClass('BluiBarColumnHeatmapChart-root', 'custom-root', 'custom-heatmap');
        expect(root).toHaveAttribute('aria-label', 'Power heatmap');
        expect(root).toHaveAttribute('title', 'Power usage');
        expect(root).toHaveStyle({ opacity: '0.5' });
        expect(ref.current).toBe(root);
        fireEvent.click(root);
        expect(onClick).toHaveBeenCalledTimes(1);
    });

    it.each([
        ['populated', data],
        ['empty', []],
    ])('merges object, array, and function sx for the %s chart', (_state, chartData) => {
        const { rerender } = render(
            <ThemeProvider theme={theme}>
                <BarColumnHeatmapChart
                    data={chartData}
                    legendCount={4}
                    tooltipValueLabel="Power"
                    data-testid="blui-bar-column-heatmap-chart-root"
                    width={640}
                    sx={{ width: 320, height: 200 }}
                />
            </ThemeProvider>
        );
        expect(screen.getByTestId('blui-bar-column-heatmap-chart-root')).toHaveStyle({
            width: '320px',
            height: '200px',
        });

        rerender(
            <ThemeProvider theme={theme}>
                <BarColumnHeatmapChart
                    data={chartData}
                    legendCount={4}
                    tooltipValueLabel="Power"
                    data-testid="blui-bar-column-heatmap-chart-root"
                    sx={[{ height: 220 }, false, { height: 240 }]}
                />
            </ThemeProvider>
        );
        expect(screen.getByTestId('blui-bar-column-heatmap-chart-root')).toHaveStyle({ height: '240px' });

        rerender(
            <ThemeProvider theme={theme}>
                <BarColumnHeatmapChart
                    data={chartData}
                    legendCount={4}
                    tooltipValueLabel="Power"
                    data-testid="blui-bar-column-heatmap-chart-root"
                    sx={(currentTheme) => ({ padding: currentTheme.spacing(2) })}
                />
            </ThemeProvider>
        );
        expect(screen.getByTestId('blui-bar-column-heatmap-chart-root')).toHaveStyle({ padding: '16px' });
    });

    it.each([
        ['populated', data],
        ['empty', []],
    ])('uses the default root test ID for the %s chart when not overridden', (_state, chartData) => {
        wrap(<BarColumnHeatmapChart data={chartData} legendCount={4} tooltipValueLabel="Power" />);
        expect(screen.getByTestId('blui-bar-column-heatmap-chart-root')).toHaveClass('BluiBarColumnHeatmapChart-root');
    });

    it('renders the chart with the expected cell/axis counts', () => {
        wrap(
            <BarColumnHeatmapChart
                data={data}
                xAxisLabels={days}
                yAxisLabels={hours}
                legendCount={4}
                tooltipValueLabel="Power"
            />
        );
        const chart = screen.getByTestId('echarts-mock');
        expect(chart).toBeInTheDocument();
        expect(chart).toHaveAttribute('data-series-count', String(days.length * hours.length));
        expect(chart).toHaveAttribute('data-x-count', String(days.length));
        expect(chart).toHaveAttribute('data-y-count', String(hours.length));
    });

    it('configures rounded cell geometry for the ECharts custom renderer', () => {
        wrap(
            <BarColumnHeatmapChart
                data={data}
                xAxisLabels={days}
                yAxisLabels={hours}
                legendCount={4}
                cellHeight={10}
                cellGap={4}
                columnGap={12}
                tooltipValueLabel="Power"
            />
        );
        const chart = screen.getByTestId('echarts-mock');
        expect(chart).toHaveAttribute('data-render-width', '28');
        expect(chart).toHaveAttribute('data-render-height', '10');
        expect(chart).toHaveAttribute('data-render-style', '{"fill":"#005EB8","opacity":1}');
        expect(chart).toHaveAttribute('data-render-focus', 'none');
        expect(chart).toHaveAttribute('data-render-blur-opacity', '');
        expect(chart).toHaveAttribute('data-series-cursor', 'pointer');
        expect(chart).toHaveAttribute('data-render-outline-shape', '{"x":35,"y":34,"width":30,"height":12,"r":2}');
        expect(chart).toHaveAttribute('data-render-emphasis-stroke', '#000000');
        expect(chart).toHaveAttribute('data-render-emphasis-width', '2');
    });

    it('reveals heatmap cells and dims cells outside the hovered legend bucket', () => {
        wrap(
            <BarColumnHeatmapChart
                data={data}
                xAxisLabels={days}
                yAxisLabels={hours}
                legendCount={4}
                legendLabels={['High', 'Medium', 'Low', 'Very low']}
                tooltipValueLabel="Power"
            />
        );
        const chart = screen.getByTestId('echarts-mock');
        expect(chart).not.toHaveClass('heatmap-entry');
        expect(chart).toHaveAttribute('data-cell-entry-duration', '');
        expect(chart).toHaveAttribute('data-cell-entry-mask-width', '');
        expect(chart.parentElement).toHaveAttribute('data-heatmap-plot');
        expect(chart).toHaveAttribute('data-animation', 'false');

        fireEvent.pointerEnter(screen.getByRole('button', { name: 'High' }));
        expect(screen.getByTestId('echarts-mock')).toHaveAttribute('data-render-opacity', '0.1');
        expect(screen.getByRole('button', { name: 'Very low' })).toHaveStyle({ opacity: '0.5' });

        fireEvent.pointerLeave(screen.getByRole('button', { name: 'High' }));
        expect(screen.getByTestId('echarts-mock')).toHaveAttribute('data-render-opacity', '1');
    });

    it('does not persist a cell outline after clicking', () => {
        wrap(<BarColumnHeatmapChart data={data} legendCount={4} tooltipValueLabel="Power" />);
        fireEvent.click(screen.getByTestId('echarts-mock'));
        expect(screen.getByTestId('echarts-mock')).toHaveAttribute('data-render-selected-stroke', '');
        expect(screen.getByTestId('echarts-mock')).toHaveAttribute('data-render-selected-width', '');
        expect(screen.getByTestId('echarts-mock')).toHaveAttribute('data-render-emphasis-stroke', '#000000');
        expect(screen.getByTestId('echarts-mock')).toHaveAttribute('data-render-emphasis-width', '2');
        expect(screen.getByTestId('echarts-mock')).toHaveAttribute('data-cell-opacities', '[1,1,1,1,1,1]');

        fireEvent.click(screen.getByTestId('echarts-mock'));
        expect(screen.getByTestId('echarts-mock')).toHaveAttribute('data-render-selected-stroke', '');
    });

    it('uses a piecewise visualMap for the row legend', () => {
        wrap(
            <BarColumnHeatmapChart
                data={data}
                xAxisLabels={days}
                yAxisLabels={hours}
                legendStyle="row"
                legendCount={4}
                tooltipValueLabel="Power"
            />
        );
        const chart = screen.getByTestId('echarts-mock');
        expect(chart).toHaveAttribute('data-visualmap-type', 'piecewise');
        expect(chart).toHaveAttribute('data-visualmap-hover-link', 'false');
    });

    it.each([
        ['light', 'rgba(0, 94, 184, 1)', '#FFFFFF'],
        ['dark', 'rgba(45, 113, 210, 1)', '#1D2529'],
    ] as const)('uses the %s theme colors for the gradient indicator', (mode, fill, border) => {
        render(
            <ThemeProvider theme={createTheme({ palette: { mode } })}>
                <BarColumnHeatmapChart data={data} legendStyle="gradient" legendCount={4} tooltipValueLabel="Power" />
            </ThemeProvider>
        );
        const gradient = screen.getByRole('slider', { name: 'Highlight heatmap values' });
        fireEvent.pointerMove(gradient);
        expect(gradient.querySelector('[aria-hidden="true"]')).toHaveStyle({
            backgroundColor: border,
            backgroundImage: `linear-gradient(${fill}, ${fill})`,
            border: `2px solid ${border}`,
            width: '10px',
            height: '10px',
            boxSizing: 'content-box',
            borderRadius: '50%',
        });
    });

    it('uses a continuous visualMap for the gradient legend', () => {
        wrap(
            <BarColumnHeatmapChart
                data={data}
                xAxisLabels={days}
                yAxisLabels={hours}
                legendStyle="gradient"
                legendCount={4}
                tooltipValueLabel="Power"
            />
        );
        const chart = screen.getByTestId('echarts-mock');
        expect(chart).toHaveAttribute('data-visualmap-type', 'continuous');
        expect(chart).toHaveAttribute('data-replace-merge', 'series,visualMap,graphic');
    });

    it('snaps to nearby decimal values and dims all cells beyond the snap radius', () => {
        wrap(
            <BarColumnHeatmapChart
                data={[0.12, 0.12, 1.12].map((value, x) => ({ x, y: 'Power', value }))}
                legendStyle="gradient"
                legendCount={4}
                tooltipValueLabel="Power"
            />
        );
        const slider = screen.getByRole('slider');
        jest.spyOn(slider, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, 0, 8, 100));
        const hover = (clientY: number): void => {
            fireEvent(slider, new MouseEvent('pointermove', { clientY, bubbles: true }));
        };
        hover(30);
        expect(slider).toHaveAttribute('aria-valuenow', '0.82');
        expect(slider.querySelector('[data-heatmap-hover-value]')).toHaveTextContent('0.82');
        expect(screen.getByTestId('echarts-mock')).toHaveAttribute('data-cell-opacities', '[0.1,0.1,0.1]');

        hover(96);
        expect(slider).toHaveAttribute('aria-valuenow', '0.12');
        expect(screen.getByTestId('echarts-mock')).toHaveAttribute('data-cell-opacities', '[1,1,0.1]');

        hover(95);
        expect(slider).toHaveAttribute('aria-valuenow', '0.17');
        expect(screen.getByTestId('echarts-mock')).toHaveAttribute('data-cell-opacities', '[0.1,0.1,0.1]');

        fireEvent.pointerLeave(slider);
        expect(screen.getByTestId('echarts-mock')).toHaveAttribute('data-cell-opacities', '[1,1,1]');
    });

    it('renders all matching cells across the data range', () => {
        wrap(
            <BarColumnHeatmapChart
                data={[...data, { x: 'Sunday', y: '12 AM', value: 4830 }]}
                xAxisLabels={days}
                yAxisLabels={hours}
                legendCount={4}
                tooltipValueLabel="Power"
            />
        );
        expect(screen.getByTestId('echarts-mock')).toHaveAttribute('data-series-count', String(data.length + 1));
    });

    it('formats axis labels and escapes the default tooltip content', () => {
        wrap(
            <BarColumnHeatmapChart
                data={[{ x: '<Sunday>', y: '12 AM', value: 1234 }]}
                xAxisLabels={['<Sunday>']}
                yAxisLabels={['12 AM']}
                xAxisTooltipLabels={['<Sun & day>']}
                xAxisLabelFormatter={(label) => label.replace(/[<>]/g, '')}
                legendCount={4}
                unit={'<kW>'}
                tooltipValueLabel={'Power & load'}
            />
        );
        const chart = screen.getByTestId('echarts-mock');
        expect(chart).toHaveAttribute('data-x-label', 'Sunday');
        expect(chart).toHaveAttribute('data-y-label', '{head|12} {tail|AM}');
        expect(chart.getAttribute('data-tooltip-html')).toContain('&lt;Sun &amp; day&gt;');
        expect(chart.getAttribute('data-tooltip-html')).toContain('Power &amp; load');
        expect(chart.getAttribute('data-tooltip-html')).toContain('&lt;kW&gt;');
    });

    it('uses the custom tooltip formatter when provided', () => {
        wrap(
            <BarColumnHeatmapChart
                data={data}
                xAxisLabels={days}
                yAxisLabels={hours}
                legendCount={4}
                tooltipValueLabel="Power"
                tooltipFormatter={({ xLabel, yLabel, formattedValue }) => `${xLabel}:${yLabel}:${formattedValue}`}
            />
        );
        expect(screen.getByTestId('echarts-mock')).toHaveAttribute('data-tooltip-html', 'Sunday:12 AM:500');
    });

    it('uses a custom y-axis formatter when provided', () => {
        wrap(
            <BarColumnHeatmapChart
                data={data}
                xAxisLabels={days}
                yAxisLabels={hours}
                yAxisLabelFormatter={(label, index) => `${index}-${label}`}
                legendCount={4}
                tooltipValueLabel="Power"
            />
        );
        expect(screen.getByTestId('echarts-mock')).toHaveAttribute('data-y-label', '0-12 AM');
    });

    it('moves only the gradient legend and clips labels when gradientGap changes', () => {
        const { rerender } = render(
            <ThemeProvider theme={theme}>
                <BarColumnHeatmapChart
                    data={data}
                    xAxisLabels={days}
                    yAxisLabels={hours}
                    legendStyle="gradient"
                    legendCount={4}
                    gradientGap={40}
                    tooltipValueLabel="Power"
                />
            </ThemeProvider>
        );
        const chart = screen.getByTestId('echarts-mock');
        const gridRight = chart.getAttribute('data-grid-right');
        const gradientLegend = screen.getByRole('slider', { name: 'Highlight heatmap values' }).parentElement;
        expect(gradientLegend).toHaveStyle({ left: 'calc(100% - 82px)', width: '82px', overflow: 'visible' });

        rerender(
            <ThemeProvider theme={theme}>
                <BarColumnHeatmapChart
                    data={data}
                    xAxisLabels={days}
                    yAxisLabels={hours}
                    legendStyle="gradient"
                    legendCount={4}
                    gradientGap={16}
                    tooltipValueLabel="Power"
                />
            </ThemeProvider>
        );

        expect(chart).toHaveAttribute('data-grid-right', gridRight ?? '');
        expect(gradientLegend).toHaveStyle({ left: 'calc(100% - 106px)', width: '106px', overflow: 'visible' });
    });

    it.each([8, 24])('reserves the full unit label width for a left gradient with a %s px bar', (barWidth) => {
        wrap(
            <BarColumnHeatmapChart
                data={[...data, { x: 'Sunday', y: '12 AM', value: 4830 }]}
                legendStyle="gradient"
                gradientPosition="left"
                gradientBarWidth={barWidth}
                legendCount={4}
                unit="kW"
                tooltipValueLabel="Power"
            />
        );
        const legend = screen.getByRole('slider', { name: 'Highlight heatmap values' }).parentElement;
        expect(legend).toHaveStyle({ left: '0px', width: `${barWidth + 6 + 60}px` });
        expect(screen.getByTestId('echarts-axes-mock')).toHaveAttribute(
            'data-grid-left',
            String(40 + barWidth + 6 + 60)
        );
        expect(screen.getByText('4,830kW')).toBeInTheDocument();
    });

    it('derives axis labels from data when not provided', () => {
        wrap(<BarColumnHeatmapChart data={data} legendCount={4} tooltipValueLabel="Power" />);
        const chart = screen.getByTestId('echarts-mock');
        expect(chart).toHaveAttribute('data-x-count', String(days.length));
        expect(chart).toHaveAttribute('data-y-count', String(hours.length));
    });

    it('uses fixed cell geometry and grows the chart height from row count', () => {
        wrap(
            <BarColumnHeatmapChart data={data} legendCount={4} cellHeight={10} cellGap={14} tooltipValueLabel="Power" />
        );
        const chart = screen.getByTestId('echarts-mock');
        expect(chart).toHaveAttribute('data-grid-height', '68');
        expect(
            screen.getByTestId('echarts-mock').closest('[data-testid="blui-bar-column-heatmap-chart-root"]')
        ).toHaveStyle({ height: '120px' });
    });

    it('honors an explicit chart height and width', () => {
        wrap(<BarColumnHeatmapChart data={data} legendCount={4} height={420} width={640} tooltipValueLabel="Power" />);
        const root = screen.getByTestId('blui-bar-column-heatmap-chart-root');
        expect(root).toHaveStyle({ width: '640px', height: '420px' });
    });

    it('applies custom classes to the root and ECharts container', () => {
        wrap(
            <BarColumnHeatmapChart
                data={data}
                legendCount={4}
                classes={{ root: 'custom-root', chartContainer: 'custom-chart' }}
                tooltipValueLabel="Power"
            />
        );
        expect(screen.getByRole('img', { name: 'Bar column heatmap' })).toHaveClass('custom-chart');
        expect(screen.getByTestId('blui-bar-column-heatmap-chart-root')).toHaveClass('custom-root');
    });

    it('passes custom empty-state props over the default values', () => {
        wrap(
            <BarColumnHeatmapChart
                data={[]}
                legendCount={4}
                tooltipValueLabel="Power"
                emptyStateProps={{ title: 'No readings', description: 'Try another range.', icon: <span>icon</span> }}
            />
        );
        expect(screen.getByText('No readings')).toBeInTheDocument();
        expect(screen.getByText('Try another range.')).toBeInTheDocument();
        expect(screen.getByText('icon')).toBeInTheDocument();
    });

    it('renders the default empty state when data is empty', () => {
        wrap(<BarColumnHeatmapChart data={[]} legendCount={4} tooltipValueLabel="Power" />);
        expect(screen.queryByTestId('echarts-mock')).not.toBeInTheDocument();
        expect(screen.getByText('No Data Available')).toBeInTheDocument();
    });

    it('renders custom empty-state props', () => {
        wrap(
            <BarColumnHeatmapChart
                data={[]}
                legendCount={4}
                tooltipValueLabel="Power"
                emptyStateProps={{ title: 'Custom Title', description: 'Custom description', icon: <Description /> }}
            />
        );
        expect(screen.getByText('Custom Title')).toBeInTheDocument();
        expect(screen.getByText('Custom description')).toBeInTheDocument();
    });
});

describe('shared heatmap helpers', () => {
    it('adds only an outer outline on hover and preserves the cell fill and opacity', () => {
        const cell = renderHeatmapCell(
            { x: 10, y: 20, width: 30, height: 8, r: 1 },
            'rgba(0, 94, 184, 0.25)',
            1,
            '#000000'
        );
        expect(cell).toMatchObject({
            type: 'group',
            focus: 'none',
            children: [
                {
                    style: { fill: 'rgba(0, 94, 184, 0.25)', opacity: 1 },
                    emphasis: { style: { fill: 'rgba(0, 94, 184, 0.25)' } },
                },
                {
                    shape: { x: 9, y: 19, width: 32, height: 10, r: 2 },
                    style: { fill: 'none', stroke: '#000000', lineWidth: 2, opacity: 0 },
                    emphasis: { style: { fill: 'none', stroke: '#000000', lineWidth: 2, opacity: 1 } },
                },
            ],
        });
    });

    it('builds evenly-spaced bucket colors (lightest → darkest)', () => {
        const colors = getHeatmapBucketColors('#005EB8', 4);
        expect(colors).toEqual([
            'rgba(0, 94, 184, 0.25)',
            'rgba(0, 94, 184, 0.5)',
            'rgba(0, 94, 184, 0.75)',
            'rgba(0, 94, 184, 1)',
        ]);
    });

    it('converts hex to rgba', () => {
        expect(withAlpha('#2D71D2', 0.5)).toBe('rgba(45, 113, 210, 0.5)');
    });

    it('applies per-bucket color and opacity overrides', () => {
        const colors = getHeatmapBucketColors('#005EB8', 4, [
            { opacity: 0.4 },
            null,
            '#F47721',
            { color: '#C2130E', opacity: 0.6 },
        ]);
        expect(colors).toEqual([
            'rgba(194, 19, 14, 0.6)',
            'rgba(244, 119, 33, 1)',
            'rgba(0, 94, 184, 0.75)',
            'rgba(0, 94, 184, 0.4)',
        ]);
    });

    it('paints cells with the overriding bucket color for the row legend', () => {
        const config = {
            legendStyle: 'row' as const,
            min: 0,
            max: 100,
            baseColor: '#005EB8',
            bucketCount: 4,
            bucketColors: [null, null, { color: '#C2130E' }, null],
        };
        expect(getHeatmapColorForValue(30, config)).toBe('rgba(194, 19, 14, 1)');
        expect(getHeatmapColorForValue(10, config)).toBe('rgba(0, 94, 184, 0.25)');
    });

    it('resolves row legend buckets and keeps legend labels ordered highest to lowest', () => {
        const config = { min: 0, max: 100, bucketCount: 4, bucketBoundaries: [25, 50, 75] };
        expect(getHeatmapBucketIndex(10, config)).toBe(0);
        expect(getHeatmapBucketIndex(75, config)).toBe(3);
        expect(getHeatmapLegendLabels(0, 100, 4, [25, 50, 75], { unit: 'kW' })).toEqual([
            '>75kW',
            '50-75kW',
            '25-50kW',
            '<25kW',
        ]);
        expect(getHeatmapLegendLabels(0, 100, 4, [25, 50, 75], {}, ['High', 'Mid', 'Low', 'Very low'])).toEqual([
            'High',
            'Mid',
            'Low',
            'Very low',
        ]);
    });

    it('finds the finest decimal precision, including values in scientific notation', () => {
        expect(getHeatmapValuePrecision([1, 10])).toBe(0);
        expect(getHeatmapValuePrecision([1.2, 1.125])).toBe(3);
        expect(getHeatmapValuePrecision([1.25e-7, 1e21])).toBe(9);
    });

    it('runs the gradient scale through the custom bucket colors', () => {
        const gradient = getHeatmapGradientColors('#005EB8', 5, {
            bucketCount: 2,
            bucketColors: ['#C2130E', '#34F651'],
        });
        expect(gradient).toEqual(['rgba(52, 246, 81, 1)', 'rgba(194, 19, 14, 1)']);
    });

    it('duplicates a single custom bucket color so gradient stops stay finite', () => {
        const gradient = getHeatmapGradientColors('#005EB8', 5, {
            bucketColors: ['#C2130E', null, null, null],
        });
        expect(gradient).toEqual(['rgba(194, 19, 14, 1)', 'rgba(194, 19, 14, 1)']);
    });

    it('blends between custom bucket colors for gradient cell values', () => {
        expect(
            getHeatmapColorForValue(50, {
                legendStyle: 'gradient',
                min: 0,
                max: 100,
                baseColor: '#005EB8',
                bucketCount: 2,
                bucketColors: ['#FFFFFF', '#000000'],
            })
        ).toBe('rgba(128, 128, 128, 1)');
    });

    it('accepts only three- or six-digit hex colors for generated scales', () => {
        expect(isHexColor('#abc')).toBe(true);
        expect(isHexColor('#005EB8')).toBe(true);
        expect(isHexColor('rgb(0, 94, 184)')).toBe(false);
        expect(isHexColor('var(--heatmap-color)')).toBe(false);
    });

    it('clamps the gradient bar width to 8–24 (multiple of 4)', () => {
        expect(clampGradientBarWidth(3)).toBe(8);
        expect(clampGradientBarWidth(30)).toBe(24);
        expect(clampGradientBarWidth(14)).toBe(16);
    });

    it('falls back to one bucket for invalid bucket counts', () => {
        expect(normalizeHeatmapBucketCount(-4)).toBe(1);
        expect(normalizeHeatmapBucketCount(0)).toBe(1);
        expect(normalizeHeatmapBucketCount(Number.NaN)).toBe(1);
        expect(normalizeHeatmapBucketCount(Number.POSITIVE_INFINITY)).toBe(1);
        expect(normalizeHeatmapBucketCount(5.9)).toBe(5);
    });

    it('builds row-legend pieces (low → high) with default labels', () => {
        const visualMap = buildHeatmapVisualMap({
            legendStyle: 'row',
            min: 0,
            max: 1600,
            baseColor: '#005EB8',
            bucketCount: 4,
            bucketBoundaries: [400, 800, 1200],
            textColor: '#353C44',
            fontFamily: 'Open Sans',
            valueFormat: { unit: 'kW' },
        }) as { inverse?: boolean; pieces: Array<{ label?: string }> };
        const labels = visualMap.pieces.map((piece) => piece.label);
        expect(labels).toEqual(['<400kW', '400-800kW', '800-1200kW', '>1200kW']);
        // Rendered high → low (darkest first) to match the Figma legend.
        expect(visualMap.inverse).toBe(true);
    });

    it('places a prefixed unit before row-legend values', () => {
        const visualMap = buildHeatmapVisualMap({
            legendStyle: 'row',
            min: 0,
            max: 1600,
            baseColor: '#005EB8',
            bucketCount: 4,
            bucketBoundaries: [400, 800, 1200],
            textColor: '#353C44',
            fontFamily: 'Open Sans',
            valueFormat: { unit: '$', unitPrefix: true },
        }) as { pieces: Array<{ label?: string }> };
        expect(visualMap.pieces.map((piece) => piece.label)).toEqual(['<$400', '$400-800', '$800-1200', '>$1200']);
    });

    it('uses bucketBoundaries to define bucket count even when bucketCount differs', () => {
        const visualMap = buildHeatmapVisualMap({
            legendStyle: 'row',
            min: 0,
            max: 2000,
            baseColor: '#005EB8',
            bucketCount: 6,
            bucketBoundaries: [400, 800, 1200],
            textColor: '#353C44',
            fontFamily: 'Open Sans',
            valueFormat: { unit: 'kW' },
        }) as { pieces: Array<{ label?: string }> };

        expect(visualMap.pieces).toHaveLength(4);
        expect(visualMap.pieces.every((piece) => piece.label?.includes('undefined') === false)).toBe(true);
        expect(visualMap.pieces.map((piece) => piece.label)).toEqual(['<400kW', '400-800kW', '800-1200kW', '>1200kW']);
    });

    it('uses one uniform bucket when bucketCount and bucketBoundaries are omitted', () => {
        const visualMap = buildHeatmapVisualMap({
            legendStyle: 'row',
            min: 0,
            max: 2000,
            baseColor: '#005EB8',
            textColor: '#353C44',
            fontFamily: 'Open Sans',
            valueFormat: { unit: 'kW' },
        }) as { pieces: Array<{ color?: string; label?: string }> };

        expect(visualMap.pieces).toHaveLength(1);
        expect(visualMap.pieces[0]).toMatchObject({ color: 'rgba(0, 94, 184, 1)', label: '0-2000kW' });
    });

    it('uses the requested row legend count, custom text, and cell-derived colors', () => {
        const visualMap = buildHeatmapVisualMap({
            legendStyle: 'row',
            min: 0,
            max: 2000,
            baseColor: '#00998F',
            bucketCount: 3,
            bucketBoundaries: [600, 1400],
            legendLabels: ['High', 'Medium', 'Low'],
            textColor: '#353C44',
            fontFamily: 'Open Sans',
        }) as { pieces: Array<{ color: string; label: string }> };

        expect(visualMap.pieces).toHaveLength(3);
        expect(visualMap.pieces.map((piece) => piece.label)).toEqual(['Low', 'Medium', 'High']);
        expect(visualMap.pieces.map((piece) => piece.color)).toEqual(getHeatmapBucketColors('#00998F', 3));
    });

    it('configures gradient position, range, unit, color, and normalized width', () => {
        const visualMap = buildHeatmapVisualMap({
            legendStyle: 'gradient',
            min: 100,
            max: 2100,
            baseColor: '#00998F',
            bucketCount: 4,
            textColor: '#353C44',
            fontFamily: 'Open Sans',
            valueFormat: { unit: '$', unitPrefix: true },
            gradientPosition: 'left',
            gradientBarWidth: 14,
        }) as {
            left?: number;
            right?: number;
            min: number;
            max: number;
            itemWidth: number;
            text: string[];
            inRange: { color: string[] };
        };

        expect(visualMap.left).toBe(0);
        expect(visualMap.right).toBeUndefined();
        expect([visualMap.min, visualMap.max]).toEqual([100, 2100]);
        expect(visualMap.text).toEqual(['$ 2,100', '$ 100']);
        expect(visualMap.itemWidth).toBe(16);
        expect(visualMap.inRange.color).toEqual(getHeatmapGradientColors('#00998F', 5, { bucketCount: 4 }));
    });

    it('maps a value to its bucket color for the row legend', () => {
        const config = {
            legendStyle: 'row' as const,
            min: 0,
            max: 1600,
            baseColor: '#005EB8',
            bucketCount: 4,
            bucketBoundaries: [400, 800, 1200],
        };
        expect(getHeatmapColorForValue(300, config)).toBe('rgba(0, 94, 184, 0.25)');
        expect(getHeatmapColorForValue(1000, config)).toBe('rgba(0, 94, 184, 0.75)');
        expect(getHeatmapColorForValue(1500, config)).toBe('rgba(0, 94, 184, 1)');
    });

    it('interpolates a value to its gradient color', () => {
        const config = {
            legendStyle: 'gradient' as const,
            min: 0,
            max: 2000,
            baseColor: '#005EB8',
            bucketCount: 4,
        };
        expect(getHeatmapColorForValue(0, config)).toBe('rgba(0, 94, 184, 0.25)');
        expect(getHeatmapColorForValue(2000, config)).toBe('rgba(0, 94, 184, 1)');
        expect(getHeatmapColorForValue(1000, config)).toBe('rgba(0, 94, 184, 0.625)');
    });

    it('formats values with locale formatting and unit placement', () => {
        expect(formatHeatmapValue(1234.56, { unit: '$', unitPrefix: true })).toBe('$ 1,234.56');
        expect(formatHeatmapValue(1234.56, { unit: 'kW' })).toBe('1,234.56 kW');
    });
});
