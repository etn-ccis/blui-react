import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { createTheme, ThemeProvider } from '@mui/material';
import { init } from 'echarts';
import * as EChartsLibrary from 'react-echarts-library';
import { CalendarHeatmapChart } from '../core/CalendarHeatmapChart';
import { getMonthGeometry, getMonthWeekCounts } from '../core/CalendarHeatmapChart/calendarUtils';

const theme = createTheme();
const data = [
    { date: '2026-01-01', value: 200 },
    { date: '2026-04-20', value: 1820 },
    { date: '2026-12-31', value: 900 },
];

const wrap = (ui: React.ReactElement): ReturnType<typeof render> =>
    render(<ThemeProvider theme={theme}>{ui}</ThemeProvider>);

describe('CalendarHeatmapChart', () => {
    it.each(['running', 'completed'])('does not replay a %s entry after data becomes empty', (entryState) => {
        const chart = (chartData: typeof data): React.ReactElement => (
            <ThemeProvider theme={theme}>
                <CalendarHeatmapChart data={chartData} year={2026} legendCount={4} tooltipValueLabel="Power" />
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

    it('reuses ECharts cell elements on legend hover instead of replaying entry', () => {
        const renderer = jest.spyOn(EChartsLibrary, 'default');
        const chart = init(null, undefined, { renderer: 'svg', ssr: true, width: 400, height: 200 });
        const updateChart = (): void => {
            const option = renderer.mock.calls[renderer.mock.calls.length - 1][0].option;
            chart.setOption(
                {
                    ...option,
                    aria: { enabled: false },
                    yAxis: { ...option.yAxis, axisLabel: { show: false } },
                    series: Array.isArray(option.series) ? option.series.slice(0, 1) : option.series,
                },
                { replaceMerge: ['series'] }
            );
        };
        const cells = (): ReturnType<ReturnType<typeof chart.getZr>['storage']['getDisplayList']> =>
            chart
                .getZr()
                .storage.getDisplayList(true)
                .filter((element) => element.name === 'cell');
        try {
            wrap(
                <CalendarHeatmapChart
                    data={data}
                    year={2026}
                    legendCount={4}
                    legendLabels={['High', 'Medium', 'Low', 'Very low']}
                    tooltipValueLabel="Value"
                />
            );
            updateChart();
            const originalCells = [...cells()];
            expect(originalCells).toHaveLength(data.length);
            fireEvent.pointerEnter(screen.getByRole('button', { name: 'High' }));
            updateChart();
            cells().forEach((cell, index) => expect(cell).toBe(originalCells[index]));
            fireEvent.pointerLeave(screen.getByRole('button', { name: 'High' }));
            updateChart();
            cells().forEach((cell, index) => expect(cell).toBe(originalCells[index]));
        } finally {
            chart.dispose();
            renderer.mockRestore();
        }
    });

    it.each([0, 8])('adds a default week-column only at non-overlapping boundaries plus %s px', (extraGap) => {
        const year = 2026;
        const plotWidth = 1200;
        const weekCounts = getMonthWeekCounts(year);
        const defaultGapCount = Array.from({ length: 11 }, (_, boundary) =>
            new Date(year, boundary + 1, 1).getDay() === 1 ? 1 : 0
        ).reduce<number>((sum, count) => sum + count, 0);
        const weekColumnWidth =
            (plotWidth - extraGap * 11) / (weekCounts.reduce((sum, weeks) => sum + weeks, 0) + defaultGapCount);

        for (let month = 0; month < 11; month += 1) {
            const currentMonth = getMonthGeometry(month, year, plotWidth, weekCounts, extraGap);
            const nextMonth = getMonthGeometry(month + 1, year, plotWidth, weekCounts, extraGap);
            const defaultGap = new Date(year, month + 1, 1).getDay() === 1 ? weekColumnWidth : 0;

            expect(nextMonth.x - (currentMonth.x + currentMonth.width)).toBeCloseTo(defaultGap + extraGap);
        }
    });

    it.each([
        ['chart', 2026],
        ['empty state', 2025],
    ])('merges the caller className with the root utility class for the %s', (_renderType, year) => {
        const { container } = wrap(
            <CalendarHeatmapChart
                data={data}
                year={year}
                legendCount={4}
                tooltipValueLabel="Value"
                className="custom-calendar-root"
            />
        );

        expect(container.firstElementChild).toHaveClass('custom-calendar-root', 'BluiCalendarHeatmapChart-root');
    });

    it.each(['row', 'gradient'] as const)('reserves the outer hover outline above the %s plot', (legendStyle) => {
        wrap(
            <CalendarHeatmapChart
                data={data}
                year={2026}
                legendCount={4}
                legendStyle={legendStyle}
                tooltipValueLabel="Power"
            />
        );
        expect(screen.getByTestId('echarts-mock')).toHaveAttribute('data-grid-top', '2');
        if (legendStyle === 'gradient') {
            const legend = screen.getByRole('slider').parentElement;
            expect(legend).toHaveStyle({ top: '2px', height: 'calc(100% - 25px)' });
        }
    });

    it('renders dated cells, weekday labels, and all month labels', () => {
        wrap(<CalendarHeatmapChart data={data} year={2026} legendCount={4} unit="kW" tooltipValueLabel="Power" />);
        const chart = screen.getByTestId('echarts-mock');
        expect(chart).toHaveAttribute('data-series-count', String(data.length));
        const axes = screen.getByTestId('echarts-axes-mock');
        expect(axes).toHaveAttribute('data-secondary-series-count', '12');
        expect(chart).toHaveAttribute('data-y-label', 'Monday');
        expect(axes).toHaveAttribute('data-secondary-render-text', 'Jan');
        expect(axes).toHaveAttribute('data-secondary-font', expect.stringMatching(/^600 14px/));
        expect(chart).toHaveAttribute('data-y-font-size', '14');
    });

    it('formats visible month and weekday axis labels', () => {
        wrap(
            <CalendarHeatmapChart
                data={data}
                year={2026}
                legendCount={4}
                tooltipValueLabel="Value"
                xAxisLabelFormatter={(label) => `${label}.`}
                yAxisLabelFormatter={(label) => label.slice(0, 3)}
            />
        );
        const chart = screen.getByTestId('echarts-mock');
        expect(screen.getByTestId('echarts-axes-mock')).toHaveAttribute('data-secondary-render-text', 'Jan.');
        expect(chart).toHaveAttribute('data-y-label', 'Mon');
    });

    it('renders a custom row legend and applies cell appearance overrides', () => {
        const view = wrap(
            <CalendarHeatmapChart
                data={data}
                year={2026}
                legendCount={4}
                tooltipValueLabel="Value"
                color="#C2130E"
                cornerRadius={4}
                legendLabels={['Critical', 'High', 'Medium', 'Low']}
            />
        );
        const rowLegend = view.container.querySelector('.BluiCalendarHeatmapChart-legend');
        expect(rowLegend).toHaveStyle({ paddingBottom: '8px', marginBottom: '4px' });
        expect(screen.getByText('Critical')).toHaveStyle({ fontSize: '16px', fontWeight: '400' });
        expect(screen.getByText('Low')).toBeInTheDocument();
        expect(screen.getByTestId('echarts-mock')).toHaveAttribute('data-render-radius', '4');
    });

    it('moves only the gradient legend when gradientGap changes', () => {
        const { container, rerender } = wrap(
            <CalendarHeatmapChart
                data={data}
                year={2026}
                legendCount={4}
                legendStyle="gradient"
                gradientBarWidth={21}
                gradientGap={16}
                unit="kW"
                tooltipValueLabel="Power"
            />
        );
        const legend = container.querySelector('.BluiCalendarHeatmapChart-legend');
        expect(legend).toHaveTextContent('1,820');
        expect(legend).toHaveTextContent('200');
        const channelValues = container.querySelectorAll('[data-testid="channel-value"]');
        expect(channelValues).toHaveLength(2);
        channelValues.forEach((channelValue) => expect(channelValue).toHaveAttribute('data-font-size', '14'));
        expect(legend).toHaveStyle({ height: 'calc(100% - 25px)' });
        expect(legend).toHaveStyle({ width: '109.5px', left: '16px', overflow: 'visible' });
        expect(legend?.firstElementChild).toHaveStyle({ width: '20px', flexShrink: '0', borderRadius: '10px' });
        expect(legend?.parentElement).toHaveStyle({ width: '125.5px', flex: '0 0 125.5px' });

        rerender(
            <ThemeProvider theme={theme}>
                <CalendarHeatmapChart
                    data={data}
                    year={2026}
                    legendCount={4}
                    legendStyle="gradient"
                    gradientBarWidth={21}
                    gradientGap={40}
                    unit="kW"
                    tooltipValueLabel="Power"
                />
            </ThemeProvider>
        );

        expect(legend).toHaveStyle({ width: '85.5px', left: '40px' });
        expect(legend?.parentElement).toHaveStyle({ width: '125.5px', flex: '0 0 125.5px' });
    });

    it.each(['left', 'right'] as const)('uses ellipsis for shrinking gradient labels on the %s', (gradientPosition) => {
        const { container } = wrap(
            <CalendarHeatmapChart
                data={data}
                year={2026}
                legendCount={4}
                legendStyle="gradient"
                gradientPosition={gradientPosition}
                gradientGap={68}
                unit="kW"
                tooltipValueLabel="Power"
            />
        );
        const legend = container.querySelector('.BluiCalendarHeatmapChart-legend');
        expect(legend).toHaveStyle({
            width: '45.5px',
            [gradientPosition === 'right' ? 'left' : 'right']: '68px',
        });
        const labels = container.querySelectorAll('[data-testid="channel-value"]');
        labels.forEach((label) =>
            expect(label.parentElement).toHaveStyle({
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
            })
        );
    });

    it('shows the matching date and value in the tooltip', () => {
        wrap(<CalendarHeatmapChart data={data} year={2026} legendCount={4} tooltipValueLabel="Power" unit="kW" />);
        const tooltipHtml = screen.getByTestId('echarts-mock').getAttribute('data-tooltip-html');
        expect(tooltipHtml).toContain('1st January');
        expect(tooltipHtml).toContain('Thursday');
        expect(tooltipHtml).toContain('Power');
        expect(tooltipHtml).toContain('200');
    });

    it('uses a custom HTML tooltip formatter', () => {
        wrap(
            <CalendarHeatmapChart
                data={data}
                year={2026}
                legendCount={4}
                tooltipValueLabel="Value"
                tooltipFormatter={({ dateLabel, formattedValue }) => `<strong>${dateLabel}: ${formattedValue}</strong>`}
            />
        );
        expect(screen.getByTestId('echarts-mock')).toHaveAttribute(
            'data-tooltip-html',
            '<strong>1st January: 200</strong>'
        );
    });

    it('reveals the cell grid and dims cells outside the hovered legend bucket', () => {
        wrap(
            <CalendarHeatmapChart
                data={data}
                year={2026}
                legendCount={4}
                legendLabels={['High', 'Medium', 'Low', 'Very low']}
                tooltipValueLabel="Value"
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
        expect(screen.getByTestId('echarts-mock')).toHaveAttribute('data-cell-opacities', '[0.1,1,0.1]');
        expect(screen.getByRole('button', { name: 'High' })).toHaveStyle({ opacity: '1' });
        expect(screen.getByRole('button', { name: 'Very low' })).toHaveStyle({ opacity: '0.5' });

        fireEvent.pointerLeave(screen.getByRole('button', { name: 'High' }));
        expect(screen.getByTestId('echarts-mock')).toHaveAttribute('data-render-opacity', '1');
    });

    it('highlights a focused legend bucket and clears dimming on blur without click selection', () => {
        wrap(
            <CalendarHeatmapChart
                data={data}
                year={2026}
                legendCount={4}
                legendLabels={['High', 'Medium', 'Low', 'Very low']}
                tooltipValueLabel="Value"
            />
        );
        const high = screen.getByRole('button', { name: 'High' });
        const low = screen.getByRole('button', { name: 'Very low' });

        fireEvent.focus(high);
        fireEvent.click(high);
        expect(high).not.toHaveAttribute('aria-pressed');
        expect(high).toHaveStyle({ opacity: '1' });
        expect(low).toHaveStyle({ opacity: '0.5' });
        expect(screen.getByTestId('echarts-mock')).toHaveAttribute('data-cell-opacities', '[0.1,1,0.1]');

        fireEvent.blur(high);
        expect(high).not.toHaveAttribute('aria-pressed');
        expect(low).toHaveStyle({ opacity: '1' });
        expect(screen.getByTestId('echarts-mock')).toHaveAttribute('data-cell-opacities', '[1,1,1]');
    });

    it.each([
        ['light', 'rgba(0, 94, 184, 1)', '#FFFFFF'],
        ['dark', 'rgba(45, 113, 210, 1)', '#1D2529'],
    ] as const)('uses the %s theme colors for the gradient indicator', (mode, fill, border) => {
        render(
            <ThemeProvider theme={createTheme({ palette: { mode } })}>
                <CalendarHeatmapChart
                    data={data}
                    year={2026}
                    legendStyle="gradient"
                    legendCount={4}
                    tooltipValueLabel="Value"
                />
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

    it('highlights nearby calendar values and dims all cells for unmatched gradient values', () => {
        const view = wrap(
            <CalendarHeatmapChart
                data={data}
                year={2026}
                legendStyle="gradient"
                legendCount={4}
                tooltipValueLabel="Value"
            />
        );
        const gradient = screen.getByRole('slider', { name: 'Highlight heatmap values' });
        Object.defineProperty(gradient, 'getBoundingClientRect', {
            value: () => ({ top: 0, bottom: 100, left: 0, right: 8, width: 8, height: 100 }),
        });
        fireEvent(gradient, new MouseEvent('pointermove', { clientY: 95, bubbles: true }));

        expect(screen.getByTestId('echarts-mock')).toHaveAttribute('data-cell-opacities', '[0.1,0.1,0.1]');
        expect(gradient.querySelector('[aria-hidden="true"]')).toBeInTheDocument();
        expect(gradient).toHaveStyle({ cursor: 'pointer' });
        expect(gradient.querySelector('[data-heatmap-hover-value]')).toHaveTextContent('281');
        expect(gradient).toHaveAttribute('aria-valuenow', '281');
        expect(gradient.querySelector('[aria-hidden="true"]')).toHaveStyle({
            backgroundColor: '#FFFFFF',
            backgroundImage: 'linear-gradient(rgba(0, 94, 184, 0.2875), rgba(0, 94, 184, 0.2875))',
            border: '2px solid #FFFFFF',
            width: '10px',
            height: '10px',
            boxSizing: 'content-box',
            top: '95%',
        });

        fireEvent(gradient, new MouseEvent('pointermove', { clientY: 97, bubbles: true }));
        expect(screen.getByTestId('echarts-mock')).toHaveAttribute('data-cell-opacities', '[1,0.1,0.1]');
        expect(gradient.querySelector('[data-heatmap-hover-value]')).toHaveTextContent('200');

        fireEvent(gradient, new MouseEvent('pointermove', { clientY: 60, bubbles: true }));
        expect(screen.getByTestId('echarts-mock')).toHaveAttribute('data-cell-opacities', '[0.1,0.1,1]');
        expect(gradient).toHaveAttribute('aria-valuenow', '900');

        fireEvent(gradient, new MouseEvent('pointermove', { clientY: 0, bubbles: true }));
        expect(screen.getByTestId('echarts-mock')).toHaveAttribute('data-cell-opacities', '[0.1,1,0.1]');
        expect(gradient.querySelector('[data-heatmap-hover-value]')).toHaveTextContent('1,820');

        fireEvent.pointerLeave(gradient);
        expect(view.getByTestId('echarts-mock')).toHaveAttribute('data-render-opacity', '1');
        expect(screen.getByTestId('echarts-mock')).toHaveAttribute('data-cell-opacities', '[1,1,1]');
        expect(gradient.querySelector('[aria-hidden="true"]')).not.toBeInTheDocument();
    });

    it('keeps the dark-theme outline hover-only after clicking a cell', () => {
        render(
            <ThemeProvider theme={createTheme({ palette: { mode: 'dark' } })}>
                <CalendarHeatmapChart data={data} year={2026} legendCount={4} tooltipValueLabel="Value" />
            </ThemeProvider>
        );
        fireEvent.click(screen.getByTestId('echarts-mock'));
        expect(screen.getByTestId('echarts-mock')).toHaveAttribute('data-render-selected-stroke', '');
        expect(screen.getByTestId('echarts-mock')).toHaveAttribute('data-render-selected-width', '');
        expect(screen.getByTestId('echarts-mock')).toHaveAttribute('data-render-emphasis-stroke', '#FFFFFF');
        expect(screen.getByTestId('echarts-mock')).toHaveAttribute('data-render-emphasis-width', '2');
        expect(screen.getByTestId('echarts-mock')).toHaveAttribute('data-cell-opacities', '[1,1,1]');
        expect(screen.getByTestId('echarts-mock')).toHaveAttribute('data-render-focus', 'none');
        expect(screen.getByTestId('echarts-mock')).toHaveAttribute('data-render-blur-opacity', '');
    });

    it('renders the empty state when no values exist for the selected year', () => {
        wrap(<CalendarHeatmapChart data={data} year={2025} legendCount={4} tooltip={false} />);
        expect(screen.getByText('No Data Available')).toBeInTheDocument();
    });
});
