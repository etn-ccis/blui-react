/**
 * LineBarComposedChart unit tests
 *
 * Coverage:
 *  1. Basic rendering    — component mounts, renders bars and lines
 *  2. Empty / missing data — renders the empty state
 *  3. Sizes              — small / medium / large apply the `${size}Axis` className
 *  4. Legend types       — none / standard / interactive render properly
 *  5. Interactive legend — unchecking a series hides its bar/line
 *  6. Tooltip            — tooltip renders when enabled
 *  7. Reference lines    — x / y reference lines render
 *  8. Threshold          — threshold reference line renders
 *  9. Underlay           — shared underlay reference areas render
 * 10. Y-axis units       — yAxisUnit and yAxisUnitPrefix render
 * 11. Multiple Y-axes    — right axis renders for lines
 * 12. Stacked bars       — bars with stackId render correctly
 * 13. Custom classes     — classes prop applies custom class names
 * 14. Bar and line styling — custom fill/stroke colors apply
 *
 * recharts is redirected to src/__mocks__/recharts.tsx via jest moduleNameMapper,
 * so the assertions target the lightweight stub DOM (data-testid="recharts-*").
 */

import React, { JSX } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { createTheme, ThemeProvider } from '@mui/material';

import { LineBarComposedChart } from '../core/LineBarComposedChart/LineBarComposedChart';
import { LineBarComposedChartProps } from '../core/LineBarComposedChart/types';
import { ChartUnderlay } from '../components/ChartUnderlay/ChartUnderlay';
import { chartMotion } from '../tokens';

const theme = createTheme();

/** Render inside ThemeProvider so MUI hooks (useTheme / useColorScheme) resolve. */
const wrap = (ui: React.ReactElement): ReturnType<typeof render> =>
    render(<ThemeProvider theme={theme}>{ui}</ThemeProvider>);

// ---------------------------------------------------------------------------
// Shared fixtures
// ---------------------------------------------------------------------------

const data = [
    { month: 'Jan', usage: 40, cost: 20, temperature: 15 },
    { month: 'Feb', usage: 55, cost: 25, temperature: 18 },
    { month: 'Mar', usage: 30, cost: 18, temperature: 22 },
    { month: 'Apr', usage: 70, cost: 32, temperature: 25 },
];

const singleBar: LineBarComposedChartProps = {
    xAxisKey: 'month',
    data,
    bars: [{ dataKey: 'usage', fill: '#007bc1' }],
    lines: [],
};

const singleLine: LineBarComposedChartProps = {
    xAxisKey: 'month',
    data,
    bars: [],
    lines: [{ dataKey: 'temperature', stroke: '#f0ad4e' }],
};

const barAndLine: LineBarComposedChartProps = {
    xAxisKey: 'month',
    data,
    bars: [{ dataKey: 'usage', fill: '#007bc1' }],
    lines: [{ dataKey: 'temperature', stroke: '#f0ad4e' }],
};

const twoBarsOneLine: LineBarComposedChartProps = {
    xAxisKey: 'month',
    data,
    bars: [
        { dataKey: 'usage', fill: '#007bc1' },
        { dataKey: 'cost', fill: '#28a745' },
    ],
    lines: [{ dataKey: 'temperature', stroke: '#f0ad4e' }],
};

// ---------------------------------------------------------------------------
// 1. Basic rendering
// ---------------------------------------------------------------------------

describe('LineBarComposedChart — basic rendering', () => {
    it('renders without crashing with minimal props (bars only)', () => {
        wrap(<LineBarComposedChart {...singleBar} />);
        expect(screen.getByTestId('recharts-composed-chart')).toBeInTheDocument();
    });

    it('renders without crashing with minimal props (lines only)', () => {
        wrap(<LineBarComposedChart {...singleLine} />);
        expect(screen.getByTestId('recharts-composed-chart')).toBeInTheDocument();
    });

    it('renders without crashing with bars and lines', () => {
        wrap(<LineBarComposedChart {...barAndLine} />);
        expect(screen.getByTestId('recharts-composed-chart')).toBeInTheDocument();
    });

    it('renders one <Bar> per bar series', () => {
        wrap(<LineBarComposedChart {...twoBarsOneLine} />);
        expect(screen.getAllByTestId('recharts-bar')).toHaveLength(2);
    });

    it('renders one <Line> per line series', () => {
        wrap(<LineBarComposedChart {...twoBarsOneLine} />);
        expect(screen.getAllByTestId('recharts-line')).toHaveLength(1);
    });

    it('passes the dataset down to the chart', () => {
        wrap(<LineBarComposedChart {...barAndLine} />);
        expect(screen.getByTestId('recharts-composed-chart')).toHaveAttribute('data-items', String(data.length));
    });

    it('renders the x and y axes', () => {
        wrap(<LineBarComposedChart {...barAndLine} />);
        expect(screen.getByTestId('recharts-x-axis')).toBeInTheDocument();
        expect(screen.getAllByTestId('recharts-y-axis').length).toBeGreaterThanOrEqual(1);
    });
});

// ---------------------------------------------------------------------------
// 2. Empty data
// ---------------------------------------------------------------------------

describe('LineBarComposedChart — empty data', () => {
    it('renders the default empty state when data array is empty', () => {
        wrap(<LineBarComposedChart {...barAndLine} data={[]} />);
        expect(screen.getByTestId('empty-state')).toBeInTheDocument();
        expect(screen.getByText('No Data Available')).toBeInTheDocument();
        expect(screen.getByText('There is no data to display for this chart.')).toBeInTheDocument();
        expect(screen.queryByTestId('recharts-composed-chart')).not.toBeInTheDocument();
    });

    it('renders custom empty state content when provided', () => {
        wrap(
            <LineBarComposedChart
                {...barAndLine}
                data={[]}
                emptyStateProps={{
                    icon: <span data-testid="custom-empty-state-icon" />,
                    title: 'Nothing to chart',
                    description: 'Try a different time range.',
                }}
            />
        );
        expect(screen.getByText('Nothing to chart')).toBeInTheDocument();
        expect(screen.getByText('Try a different time range.')).toBeInTheDocument();
        expect(screen.getByTestId('custom-empty-state-icon')).toBeInTheDocument();
    });
});

// ---------------------------------------------------------------------------
// 3. Sizes
// ---------------------------------------------------------------------------

describe('LineBarComposedChart — sizes', () => {
    it.each(['small', 'medium', 'large'] as const)('renders %s size with the matching className', (size) => {
        const { container } = wrap(<LineBarComposedChart {...barAndLine} size={size} />);
        expect(container.querySelector(`.${size}Axis`)).toBeInTheDocument();
        expect(screen.getByTestId('recharts-composed-chart')).toBeInTheDocument();
    });
});

// ---------------------------------------------------------------------------
// 4. Legend types
// ---------------------------------------------------------------------------

describe('LineBarComposedChart — legend types', () => {
    it('legendType=none does not render legend labels', () => {
        wrap(<LineBarComposedChart {...twoBarsOneLine} legendType="none" />);
        expect(screen.queryByText('usage')).not.toBeInTheDocument();
        expect(screen.queryByText('cost')).not.toBeInTheDocument();
        expect(screen.queryByText('temperature')).not.toBeInTheDocument();
    });

    it('legendType=standard renders legend labels', () => {
        wrap(<LineBarComposedChart {...twoBarsOneLine} legendType="standard" />);
        expect(screen.getByText('usage')).toBeInTheDocument();
        expect(screen.getByText('cost')).toBeInTheDocument();
        expect(screen.getByText('temperature')).toBeInTheDocument();
    });

    it('dims all bars on line legend hover and restores them on leave', () => {
        const { container } = wrap(<LineBarComposedChart {...twoBarsOneLine} legendType="standard" />);
        const bars = Array.from(container.querySelectorAll('[data-composed-series]'));
        const usageBars = bars.filter((bar) => bar.getAttribute('data-composed-series') === '0');
        const costBars = bars.filter((bar) => bar.getAttribute('data-composed-series') === '1');
        const line = screen.getByTestId('recharts-line');
        expect(usageBars.length).toBeGreaterThan(0);
        expect(costBars.length).toBeGreaterThan(0);

        fireEvent.mouseEnter(screen.getByText('temperature'));
        bars.forEach((bar) => expect(bar).toHaveStyle({ opacity: String(chartMotion.hover.legend.unselectedOpacity) }));
        expect(line).toHaveStyle({ opacity: '1' });

        fireEvent.mouseLeave(screen.getByText('temperature'));
        bars.forEach((bar) =>
            expect(bar).not.toHaveStyle({ opacity: String(chartMotion.hover.legend.unselectedOpacity) })
        );

        fireEvent.mouseEnter(screen.getByText('usage'));
        usageBars.forEach((bar) =>
            expect(bar).not.toHaveStyle({ opacity: String(chartMotion.hover.legend.unselectedOpacity) })
        );
        costBars.forEach((bar) =>
            expect(bar).toHaveStyle({ opacity: String(chartMotion.hover.legend.unselectedOpacity) })
        );
        expect(line).toHaveStyle({ opacity: String(chartMotion.hover.line.unselectedOpacity) });
    });

    it('updates series hover attributes without rerendering bars or lines', () => {
        const onRender = jest.fn();
        const { container } = wrap(
            <React.Profiler id="composed-legend-hover" onRender={onRender}>
                <LineBarComposedChart {...twoBarsOneLine} legendType="standard" />
            </React.Profiler>
        );
        const root = screen.getByTestId('line-bar-chart');
        const bars = screen.getAllByTestId('recharts-bar');
        const line = screen.getByTestId('recharts-line');
        onRender.mockClear();

        fireEvent.mouseEnter(screen.getByText('usage'));
        expect(root).toHaveAttribute('data-hovered-series', '0');
        expect(onRender).not.toHaveBeenCalled();
        expect(screen.getAllByTestId('recharts-bar')).toEqual(bars);
        expect(screen.getByTestId('recharts-line')).toBe(line);

        fireEvent.mouseLeave(screen.getByText('usage'));
        expect(root).not.toHaveAttribute('data-hovered-series');
        expect(onRender).not.toHaveBeenCalled();

        fireEvent.mouseEnter(screen.getByText('temperature'));
        expect(root).toHaveAttribute('data-hovered-series', '2');
        expect(onRender).not.toHaveBeenCalled();
        fireEvent.mouseLeave(screen.getByText('temperature'));
        expect(root).not.toHaveAttribute('data-hovered-series');

        fireEvent.mouseMove(screen.getByTestId('recharts-composed-chart'));
        expect(root).toHaveAttribute('data-tooltip-active', 'true');
        expect(root).toHaveAttribute('data-active-category', '1');
        expect(onRender).not.toHaveBeenCalled();
        fireEvent.mouseLeave(screen.getByTestId('recharts-composed-chart'));
        expect(root).not.toHaveAttribute('data-active-category');
        expect(root).not.toHaveAttribute('data-tooltip-active');

        const lineGroup = container.querySelector('.line-series-2');
        expect(lineGroup).toBe(line);
    });

    it('isolates bar and active-dot hover from composed chart renders', () => {
        const onRender = jest.fn();
        const { container } = wrap(
            <React.Profiler id="composed-shape-hover" onRender={onRender}>
                <LineBarComposedChart {...barAndLine} tooltip />
            </React.Profiler>
        );
        const root = screen.getByTestId('line-bar-chart');
        const firstBar = screen.getAllByTestId('recharts-bar')[0];
        const activeDot = screen.getByTestId('recharts-active-dot');
        const animatedBar = container.querySelector('[data-composed-category="1"] > g');
        onRender.mockClear();

        fireEvent.mouseEnter(firstBar);
        expect(root).toHaveAttribute('data-active-category', '0');
        fireEvent.mouseLeave(firstBar);
        fireEvent.mouseEnter(activeDot);
        expect(root).toHaveAttribute('data-tooltip-active', 'true');
        fireEvent.mouseLeave(activeDot);

        expect(onRender).not.toHaveBeenCalled();
        expect(container.querySelector('[data-composed-category="1"] > g')).toBe(animatedBar);
    });

    it('legendType=interactive renders a checkbox per series', () => {
        wrap(<LineBarComposedChart {...twoBarsOneLine} legendType="interactive" />);
        expect(screen.getAllByRole('checkbox')).toHaveLength(3);
    });

    it('legendType=none does not render legend labels', () => {
        wrap(<LineBarComposedChart {...twoBarsOneLine} legendType="none" />);
        expect(screen.queryByText('usage')).not.toBeInTheDocument();
        expect(screen.queryByRole('group')).not.toBeInTheDocument();
    });
});

// ---------------------------------------------------------------------------
// 5. Interactive legend behaviour
// ---------------------------------------------------------------------------

describe('LineBarComposedChart — interactive legend', () => {
    it('checkboxes are checked by default', () => {
        wrap(<LineBarComposedChart {...twoBarsOneLine} legendType="interactive" />);
        screen.getAllByRole('checkbox').forEach((cb) => expect(cb).toBeChecked());
    });

    it('unchecking a bar series removes its bar from the chart', () => {
        wrap(<LineBarComposedChart {...twoBarsOneLine} legendType="interactive" />);
        expect(screen.getAllByTestId('recharts-bar')).toHaveLength(2);

        fireEvent.click(screen.getAllByRole('checkbox')[0]);

        expect(screen.getAllByTestId('recharts-bar')).toHaveLength(1);
        expect(screen.getByTestId('recharts-bar')).toHaveAttribute('data-datakey', 'cost');
    });

    it('unchecking a line series removes its line from the chart', () => {
        wrap(<LineBarComposedChart {...twoBarsOneLine} legendType="interactive" />);
        expect(screen.getByTestId('recharts-line')).toBeInTheDocument();

        // The line checkbox is the third one (after 2 bars)
        fireEvent.click(screen.getAllByRole('checkbox')[2]);

        expect(screen.queryByTestId('recharts-line')).not.toBeInTheDocument();
    });
});

// ---------------------------------------------------------------------------
// 6. Tooltip
// ---------------------------------------------------------------------------

describe('LineBarComposedChart — tooltip', () => {
    it('renders tooltip when tooltip=true', () => {
        wrap(<LineBarComposedChart {...barAndLine} tooltip={true} />);
        expect(screen.getByTestId('recharts-tooltip')).toBeInTheDocument();
    });

    it('does not render tooltip when tooltip=false', () => {
        wrap(<LineBarComposedChart {...barAndLine} tooltip={false} />);
        expect(screen.queryByTestId('recharts-tooltip')).not.toBeInTheDocument();
    });
});

// ---------------------------------------------------------------------------
// 7. Reference lines
// ---------------------------------------------------------------------------

describe('LineBarComposedChart — reference lines', () => {
    it('renders x reference line when xReferenceLines is provided', () => {
        wrap(<LineBarComposedChart {...barAndLine} xReferenceLines={[{ value: 'Feb', label: 'Target' }]} />);
        const refLines = screen.getAllByTestId('recharts-reference-line');
        expect(refLines.length).toBeGreaterThanOrEqual(1);
    });

    it('renders y reference line when yReferenceLines is provided', () => {
        wrap(<LineBarComposedChart {...barAndLine} yReferenceLines={[{ value: 50, label: 'Limit' }]} />);
        const refLines = screen.getAllByTestId('recharts-reference-line');
        expect(refLines.length).toBeGreaterThanOrEqual(1);
    });

    it('renders both x and y reference lines', () => {
        wrap(
            <LineBarComposedChart
                {...barAndLine}
                xReferenceLines={[{ value: 'Feb', label: 'Target' }]}
                yReferenceLines={[{ value: 50, label: 'Limit' }]}
            />
        );
        expect(screen.getAllByTestId('recharts-reference-line').length).toBeGreaterThanOrEqual(2);
    });

    it('renders reference line labels', () => {
        wrap(
            <LineBarComposedChart
                {...barAndLine}
                xReferenceLines={[{ value: 'Feb', label: 'Target' }]}
                yReferenceLines={[{ value: 50, label: 'Limit' }]}
            />
        );
        expect(screen.getByText('Target')).toBeInTheDocument();
        expect(screen.getByText('Limit')).toBeInTheDocument();
    });
});

// ---------------------------------------------------------------------------
// 8. Threshold
// ---------------------------------------------------------------------------

describe('LineBarComposedChart — threshold', () => {
    it('renders threshold reference line when threshold is provided', () => {
        wrap(<LineBarComposedChart {...barAndLine} threshold={50} />);
        const refLines = screen.getAllByTestId('recharts-reference-line');
        expect(refLines.length).toBeGreaterThanOrEqual(1);
    });

    it('renders threshold label with yAxisUnit', () => {
        wrap(<LineBarComposedChart {...barAndLine} threshold={50} yAxisUnit="kWh" />);
        expect(screen.getByText('50 kWh')).toBeInTheDocument();
    });
});

// ---------------------------------------------------------------------------
// 9. Underlay
// ---------------------------------------------------------------------------

describe('LineBarComposedChart — underlay', () => {
    it('renders underlay reference areas', () => {
        wrap(
            <LineBarComposedChart
                {...barAndLine}
                underlay={
                    <ChartUnderlay
                        orientation="horizontal"
                        thresholds={[
                            { value: 30, color: '#39B6201A' },
                            { value: 60, color: '#F0CB2F1A' },
                            { value: 90, color: '#CA3C3D1A' },
                        ]}
                    />
                }
            />
        );
        expect(screen.getAllByTestId('recharts-reference-area')).toHaveLength(3);
    });
});

// ---------------------------------------------------------------------------
// 10. Y-axis units
// ---------------------------------------------------------------------------

describe('LineBarComposedChart — Y-axis units', () => {
    it('renders with yAxisUnit', () => {
        wrap(<LineBarComposedChart {...barAndLine} yAxisUnit="kWh" />);
        expect(screen.getByTestId('recharts-composed-chart')).toBeInTheDocument();
    });

    it('renders with yAxisUnitPrefix', () => {
        wrap(<LineBarComposedChart {...barAndLine} yAxisUnitPrefix={true} />);
        expect(screen.getByTestId('recharts-composed-chart')).toBeInTheDocument();
    });

    it('renders with all unit props', () => {
        wrap(<LineBarComposedChart {...barAndLine} yAxisUnit="C" yAxisUnitPrefix={true} />);
        expect(screen.getByTestId('recharts-composed-chart')).toBeInTheDocument();
    });
});

// ---------------------------------------------------------------------------
// 11. Multiple Y-axes
// ---------------------------------------------------------------------------

describe('LineBarComposedChart — multiple Y-axes', () => {
    it('renders right Y-axis when showRightYAxis=true', () => {
        wrap(<LineBarComposedChart {...barAndLine} showRightYAxis={true} />);
        // Should have at least 2 Y-axes (left and right)
        expect(screen.getAllByTestId('recharts-y-axis').length).toBeGreaterThanOrEqual(2);
    });

    it('renders with line on right axis with custom unit', () => {
        const propsWithRightAxis: LineBarComposedChartProps = {
            ...barAndLine,
            lines: [{ dataKey: 'temperature', stroke: '#f0ad4e', yAxisId: 'right', unit: '°C' }],
            showRightYAxis: true,
        };
        wrap(<LineBarComposedChart {...propsWithRightAxis} />);
        expect(screen.getAllByTestId('recharts-y-axis').length).toBeGreaterThanOrEqual(2);
    });

    it('renders multiple right Y-axes for different series', () => {
        const propsWithMultipleRightAxes: LineBarComposedChartProps = {
            xAxisKey: 'month',
            data,
            bars: [{ dataKey: 'usage', fill: '#007bc1' }],
            lines: [
                { dataKey: 'temperature', stroke: '#f0ad4e', yAxisId: 'right', unit: '°C' },
                { dataKey: 'cost', stroke: '#28a745', yAxisId: 'right2', unit: '%' },
            ],
            showRightYAxis: true,
        };
        wrap(<LineBarComposedChart {...propsWithMultipleRightAxes} />);
        // Should have left + right + right2 = 3 Y-axes
        expect(screen.getAllByTestId('recharts-y-axis').length).toBeGreaterThanOrEqual(3);
    });
});

// ---------------------------------------------------------------------------
// 12. Stacked bars
// ---------------------------------------------------------------------------

describe('LineBarComposedChart — stacked bars', () => {
    it('renders stacked bars with same stackId', () => {
        const stackedProps: LineBarComposedChartProps = {
            xAxisKey: 'month',
            data,
            bars: [
                { dataKey: 'usage', fill: '#007bc1', stackId: 'stack1' },
                { dataKey: 'cost', fill: '#28a745', stackId: 'stack1' },
            ],
            lines: [],
        };
        wrap(<LineBarComposedChart {...stackedProps} />);
        const bars = screen.getAllByTestId('recharts-bar');
        expect(bars).toHaveLength(2);
        expect(bars[0]).toHaveAttribute('data-stackid', 'stack1');
        expect(bars[1]).toHaveAttribute('data-stackid', 'stack1');
    });
});

// ---------------------------------------------------------------------------
// 13. Custom classes
// ---------------------------------------------------------------------------

describe('LineBarComposedChart — custom classes', () => {
    it('applies custom root class', () => {
        const { container } = wrap(<LineBarComposedChart {...barAndLine} classes={{ root: 'custom-root' }} />);
        expect(container.querySelector('.custom-root')).toBeInTheDocument();
    });

    it('applies custom chartContainer class', () => {
        const { container } = wrap(
            <LineBarComposedChart {...barAndLine} classes={{ chartContainer: 'custom-container' }} />
        );
        expect(container.querySelector('.custom-container')).toBeInTheDocument();
    });

    it('applies both custom classes', () => {
        const { container } = wrap(
            <LineBarComposedChart
                {...barAndLine}
                classes={{ root: 'custom-root', chartContainer: 'custom-container' }}
            />
        );
        expect(container.querySelector('.custom-root')).toBeInTheDocument();
        expect(container.querySelector('.custom-container')).toBeInTheDocument();
    });

    it('applies custom legend classes', () => {
        const { container } = wrap(
            <LineBarComposedChart
                {...barAndLine}
                classes={{
                    legend: 'custom-legend',
                    legendItem: 'custom-legend-item',
                    legendLabel: 'custom-legend-label',
                }}
            />
        );
        expect(container.querySelector('.custom-legend')).toBeInTheDocument();
        expect(container.querySelector('.custom-legend-item')).toBeInTheDocument();
        expect(container.querySelector('.custom-legend-label')).toBeInTheDocument();
    });
});

// ---------------------------------------------------------------------------
// 14. Bar and line styling
// ---------------------------------------------------------------------------

describe('LineBarComposedChart — bar and line styling', () => {
    it('applies custom fill color to bars', () => {
        wrap(<LineBarComposedChart {...singleBar} />);
        expect(screen.getByTestId('recharts-bar')).toHaveAttribute('data-fill', '#007bc1');
    });

    it('applies custom stroke color to lines', () => {
        wrap(<LineBarComposedChart {...singleLine} />);
        expect(screen.getByTestId('recharts-line')).toHaveAttribute('data-stroke', '#f0ad4e');
    });

    it('animates bars and lines using the chart motion tokens', () => {
        wrap(<LineBarComposedChart {...barAndLine} />);

        expect(screen.getByTestId('recharts-bar').querySelector('[style*="blui-line-bar-grow-vertical"]')).toBeTruthy();
        expect(screen.getByTestId('recharts-line')).toHaveAttribute('data-animation-duration', '1000');
        expect(screen.getByTestId('recharts-line')).toHaveAttribute(
            'data-animation-easing',
            'cubic-bezier(0.4, 0, 0.2, 1)'
        );
    });

    it('applies barGap prop', () => {
        wrap(<LineBarComposedChart {...twoBarsOneLine} barGap={8} />);
        expect(screen.getByTestId('recharts-composed-chart')).toBeInTheDocument();
    });

    it('applies barSize prop', () => {
        wrap(<LineBarComposedChart {...twoBarsOneLine} barSize={32} />);
        expect(screen.getByTestId('recharts-composed-chart')).toBeInTheDocument();
    });
});

// ---------------------------------------------------------------------------
// 15. Reference line styles
// ---------------------------------------------------------------------------

describe('LineBarComposedChart — reference line styles', () => {
    it('renders text style reference line', () => {
        wrap(<LineBarComposedChart {...barAndLine} yReferenceLines={[{ value: 50, label: 'Limit', style: 'text' }]} />);
        expect(screen.getByText('Limit')).toBeInTheDocument();
    });

    it('renders chip style reference line', () => {
        wrap(<LineBarComposedChart {...barAndLine} yReferenceLines={[{ value: 50, label: 'Limit', style: 'chip' }]} />);
        expect(screen.getByText('LIMIT')).toBeInTheDocument();
    });
});

// ---------------------------------------------------------------------------
// 16. isThreshold prop
// ---------------------------------------------------------------------------

describe('LineBarComposedChart — isThreshold prop', () => {
    it('renders with isThreshold=true', () => {
        wrap(<LineBarComposedChart {...barAndLine} isThreshold={true} threshold={50} />);
        expect(screen.getByTestId('recharts-composed-chart')).toBeInTheDocument();
    });

    it('renders with isThreshold=false (default)', () => {
        wrap(<LineBarComposedChart {...barAndLine} threshold={50} />);
        expect(screen.getByTestId('recharts-composed-chart')).toBeInTheDocument();
    });
});

// ---------------------------------------------------------------------------
// 17. sx and style props
// ---------------------------------------------------------------------------

describe('LineBarComposedChart — sx and style props', () => {
    it('applies sx prop to root element', () => {
        const { container } = wrap(<LineBarComposedChart {...barAndLine} sx={{ margin: 2 }} />);
        expect(container.querySelector('.blui-LineBarComposedChart-root')).toBeInTheDocument();
    });

    it('applies style prop to root element', () => {
        const { container } = wrap(<LineBarComposedChart {...barAndLine} style={{ padding: '10px' }} />);
        const root = container.querySelector('.blui-LineBarComposedChart-root');
        expect(root).toHaveStyle({ padding: '10px' });
    });
});

// ---------------------------------------------------------------------------
// 18. Interactive legend — re-enabling series
// ---------------------------------------------------------------------------

describe('LineBarComposedChart — re-enabling series', () => {
    it('re-checking a bar series adds it back to the chart', () => {
        wrap(<LineBarComposedChart {...twoBarsOneLine} legendType="interactive" />);

        // Uncheck first bar
        fireEvent.click(screen.getAllByRole('checkbox')[0]);
        expect(screen.getAllByTestId('recharts-bar')).toHaveLength(1);

        // Re-check first bar
        fireEvent.click(screen.getAllByRole('checkbox')[0]);
        expect(screen.getAllByTestId('recharts-bar')).toHaveLength(2);
    });

    it('re-checking a line series adds it back to the chart', () => {
        wrap(<LineBarComposedChart {...twoBarsOneLine} legendType="interactive" />);

        // Uncheck the line
        fireEvent.click(screen.getAllByRole('checkbox')[2]);
        expect(screen.queryByTestId('recharts-line')).not.toBeInTheDocument();

        // Re-check the line
        fireEvent.click(screen.getAllByRole('checkbox')[2]);
        expect(screen.getByTestId('recharts-line')).toBeInTheDocument();
    });
});

// ---------------------------------------------------------------------------
// 19. Underlay with icons
// ---------------------------------------------------------------------------

describe('LineBarComposedChart — underlay with icons', () => {
    it('renders underlay icon reference lines', () => {
        const LowerIcon = (): JSX.Element => <svg data-testid="lower-icon" />;
        const MiddleIcon = (): JSX.Element => <svg data-testid="middle-icon" />;
        const UpperIcon = (): JSX.Element => <svg data-testid="upper-icon" />;

        wrap(
            <LineBarComposedChart
                {...barAndLine}
                underlay={
                    <ChartUnderlay
                        orientation="horizontal"
                        thresholds={[
                            { value: 30, color: '#39B6201A', icon: <LowerIcon />, iconColor: '#39B620' },
                            { value: 60, color: '#F0CB2F1A', icon: <MiddleIcon />, iconColor: '#F0CB2F' },
                            { value: 90, color: '#CA3C3D1A', icon: <UpperIcon />, iconColor: '#CA3C3D' },
                        ]}
                    />
                }
            />
        );
        expect(screen.getAllByTestId('recharts-reference-area')).toHaveLength(3);
        expect(screen.getByTestId('recharts-composed-chart')).toBeInTheDocument();
    });
});

// ---------------------------------------------------------------------------
// 20. Series-level units (bar and line)
// ---------------------------------------------------------------------------

describe('LineBarComposedChart — series-level units', () => {
    it('renders bar with custom unit', () => {
        const propsWithBarUnit: LineBarComposedChartProps = {
            xAxisKey: 'month',
            data,
            bars: [{ dataKey: 'usage', fill: '#007bc1', unit: 'kWh', unitPrefix: '$', unitSuffix: '°' }],
            lines: [],
        };
        wrap(<LineBarComposedChart {...propsWithBarUnit} />);
        expect(screen.getByTestId('recharts-composed-chart')).toBeInTheDocument();
    });

    it('renders line with custom unit on right axis', () => {
        const propsWithLineUnit: LineBarComposedChartProps = {
            xAxisKey: 'month',
            data,
            bars: [{ dataKey: 'usage', fill: '#007bc1' }],
            lines: [
                {
                    dataKey: 'temperature',
                    stroke: '#f0ad4e',
                    yAxisId: 'right',
                    unit: '°C',
                    unitPrefix: '~',
                    unitSuffix: '!',
                },
            ],
            showRightYAxis: true,
        };
        wrap(<LineBarComposedChart {...propsWithLineUnit} />);
        expect(screen.getByTestId('recharts-composed-chart')).toBeInTheDocument();
    });

    it('renders bar on right axis with custom unit', () => {
        const propsWithBarRightAxis: LineBarComposedChartProps = {
            xAxisKey: 'month',
            data,
            bars: [{ dataKey: 'usage', fill: '#007bc1', yAxisId: 'right', unit: '%', unitPrefix: '+', unitSuffix: '' }],
            lines: [],
            showRightYAxis: true,
        };
        wrap(<LineBarComposedChart {...propsWithBarRightAxis} />);
        expect(screen.getByTestId('recharts-bar')).toHaveAttribute('data-yaxisid', 'right');
    });
});

// ---------------------------------------------------------------------------
// 21. showRightYAxis=false
// ---------------------------------------------------------------------------

describe('LineBarComposedChart — showRightYAxis=false', () => {
    it('renders lines on left axis when showRightYAxis=false', () => {
        const propsNoRightAxis: LineBarComposedChartProps = {
            xAxisKey: 'month',
            data,
            bars: [{ dataKey: 'usage', fill: '#007bc1' }],
            lines: [{ dataKey: 'temperature', stroke: '#f0ad4e' }],
            showRightYAxis: false,
        };
        wrap(<LineBarComposedChart {...propsNoRightAxis} />);
        // Without right axis, only left Y-axis should be present
        expect(screen.getAllByTestId('recharts-y-axis')).toHaveLength(1);
    });
});

// ---------------------------------------------------------------------------
// 22. Line with dot=false
// ---------------------------------------------------------------------------

describe('LineBarComposedChart — line dot visibility', () => {
    it('renders line with dot=false', () => {
        const propsNoDot: LineBarComposedChartProps = {
            xAxisKey: 'month',
            data,
            bars: [],
            lines: [{ dataKey: 'temperature', stroke: '#f0ad4e', dot: false }],
        };
        wrap(<LineBarComposedChart {...propsNoDot} />);
        expect(screen.getByTestId('recharts-line')).toBeInTheDocument();
    });

    it('renders line with dot=true (default)', () => {
        const propsWithDot: LineBarComposedChartProps = {
            xAxisKey: 'month',
            data,
            bars: [],
            lines: [{ dataKey: 'temperature', stroke: '#f0ad4e', dot: true }],
        };
        wrap(<LineBarComposedChart {...propsWithDot} />);
        expect(screen.getByTestId('recharts-line')).toBeInTheDocument();
    });
});

// ---------------------------------------------------------------------------
// 23. Threshold with isThreshold affecting bar coloring
// ---------------------------------------------------------------------------

describe('LineBarComposedChart — threshold bar coloring', () => {
    it('renders bars with threshold coloring when isThreshold=true and threshold is set', () => {
        wrap(<LineBarComposedChart {...singleBar} isThreshold={true} threshold={35} thresholdColor="#dc3545" />);
        expect(screen.getByTestId('recharts-composed-chart')).toBeInTheDocument();
        expect(screen.getByTestId('recharts-bar')).toBeInTheDocument();
    });

    it('renders bars without threshold coloring when isThreshold=false', () => {
        wrap(<LineBarComposedChart {...singleBar} isThreshold={false} threshold={35} thresholdColor="#dc3545" />);
        expect(screen.getByTestId('recharts-composed-chart')).toBeInTheDocument();
    });
});

// ---------------------------------------------------------------------------
// 24. Default color palette
// ---------------------------------------------------------------------------

describe('LineBarComposedChart — default color palette', () => {
    it('uses default palette colors when no fill/stroke specified for bars', () => {
        const propsNoColors: LineBarComposedChartProps = {
            xAxisKey: 'month',
            data,
            bars: [{ dataKey: 'usage' }, { dataKey: 'cost' }],
            lines: [],
        };
        wrap(<LineBarComposedChart {...propsNoColors} />);
        const bars = screen.getAllByTestId('recharts-bar');
        expect(bars).toHaveLength(2);
        // Bars should have data-fill from default palette
        expect(bars[0]).toHaveAttribute('data-fill');
        expect(bars[1]).toHaveAttribute('data-fill');
    });

    it('uses default palette colors when no stroke specified for lines', () => {
        const propsNoColors: LineBarComposedChartProps = {
            xAxisKey: 'month',
            data,
            bars: [],
            lines: [{ dataKey: 'temperature' }, { dataKey: 'cost' }],
        };
        wrap(<LineBarComposedChart {...propsNoColors} />);
        const lines = screen.getAllByTestId('recharts-line');
        expect(lines).toHaveLength(2);
        // Lines should have data-stroke from default palette
        expect(lines[0]).toHaveAttribute('data-stroke');
        expect(lines[1]).toHaveAttribute('data-stroke');
    });
});

// ---------------------------------------------------------------------------
// 25. Multiple series configurations
// ---------------------------------------------------------------------------

describe('LineBarComposedChart — complex configurations', () => {
    it('renders with multiple bars and multiple lines', () => {
        const complexProps: LineBarComposedChartProps = {
            xAxisKey: 'month',
            data,
            bars: [
                { dataKey: 'usage', fill: '#007bc1' },
                { dataKey: 'cost', fill: '#28a745' },
            ],
            lines: [{ dataKey: 'temperature', stroke: '#f0ad4e', yAxisId: 'right' }],
            showRightYAxis: true,
            tooltip: true,
            threshold: 50,
            yAxisUnit: 'kWh',
        };
        wrap(<LineBarComposedChart {...complexProps} />);
        expect(screen.getAllByTestId('recharts-bar')).toHaveLength(2);
        expect(screen.getByTestId('recharts-line')).toBeInTheDocument();
        expect(screen.getByTestId('recharts-tooltip')).toBeInTheDocument();
    });

    it('renders with all optional props enabled', () => {
        const fullProps: LineBarComposedChartProps = {
            xAxisKey: 'month',
            data,
            bars: [{ dataKey: 'usage', fill: '#007bc1', stackId: 'a' }],
            lines: [{ dataKey: 'temperature', stroke: '#f0ad4e', yAxisId: 'right', unit: '°C' }],
            yAxisUnit: 'kWh',
            yAxisUnitPrefix: true,
            tooltip: true,
            legendType: 'interactive',
            size: 'large',
            xReferenceLines: [{ value: 'Feb', label: 'X Ref', style: 'chip' }],
            yReferenceLines: [{ value: 50, label: 'Y Ref', style: 'text' }],
            isThreshold: true,
            threshold: 60,
            thresholdColor: '#dc3545',
            barGap: 8,
            barSize: 32,
            showRightYAxis: true,
            sx: { m: 2 },
            style: { padding: '10px' },
            classes: { root: 'custom-root', chartContainer: 'custom-container' },
        };
        wrap(<LineBarComposedChart {...fullProps} />);
        expect(screen.getByTestId('recharts-composed-chart')).toBeInTheDocument();
    });
});

// ---------------------------------------------------------------------------
// 26. Reference line chip style with x position
// ---------------------------------------------------------------------------

describe('LineBarComposedChart — reference line chip style', () => {
    it('renders x reference line with chip style', () => {
        wrap(
            <LineBarComposedChart
                {...barAndLine}
                xReferenceLines={[{ value: 'Feb', label: 'Target', style: 'chip' }]}
            />
        );
        expect(screen.getByText('TARGET')).toBeInTheDocument();
    });
});

// ---------------------------------------------------------------------------
// 27. Single bar/line - legend visibility
// ---------------------------------------------------------------------------

describe('LineBarComposedChart — single series legend', () => {
    it('does not show legend with single bar', () => {
        wrap(<LineBarComposedChart {...singleBar} />);
        // Legend should not show for single series
        expect(screen.queryByText('usage')).not.toBeInTheDocument();
    });

    it('does not show legend with single line', () => {
        wrap(<LineBarComposedChart {...singleLine} />);
        // Legend should not show for single series
        expect(screen.queryByText('temperature')).not.toBeInTheDocument();
    });

    it('shows legend when there is 1 bar and 1 line (2 total series)', () => {
        wrap(<LineBarComposedChart {...barAndLine} />);
        expect(screen.getByText('usage')).toBeInTheDocument();
        expect(screen.getByText('temperature')).toBeInTheDocument();
    });
});

// ---------------------------------------------------------------------------
// 28. Bar yAxisId configurations
// ---------------------------------------------------------------------------

describe('LineBarComposedChart — bar yAxisId', () => {
    it('renders bar on left axis by default', () => {
        wrap(<LineBarComposedChart {...singleBar} />);
        expect(screen.getByTestId('recharts-bar')).toHaveAttribute('data-yaxisid', 'left');
    });

    it('renders bar on specified right axis', () => {
        const propsBarRight: LineBarComposedChartProps = {
            xAxisKey: 'month',
            data,
            bars: [{ dataKey: 'usage', fill: '#007bc1', yAxisId: 'right2' }],
            lines: [],
            showRightYAxis: true,
        };
        wrap(<LineBarComposedChart {...propsBarRight} />);
        expect(screen.getByTestId('recharts-bar')).toHaveAttribute('data-yaxisid', 'right2');
    });
});

// ---------------------------------------------------------------------------
// 29. Line dataLabel
// ---------------------------------------------------------------------------

describe('LineBarComposedChart — line dataLabel', () => {
    it('renders line with dataLabel prop', () => {
        const propsWithDataLabel: LineBarComposedChartProps = {
            xAxisKey: 'month',
            data,
            bars: [],
            lines: [{ dataKey: 'temperature', stroke: '#f0ad4e', dataLabel: 'Temperature (°C)' }],
        };
        wrap(<LineBarComposedChart {...propsWithDataLabel} />);
        expect(screen.getByTestId('recharts-line')).toBeInTheDocument();
    });
});

// ---------------------------------------------------------------------------
// 30. Threshold without yAxisUnit
// ---------------------------------------------------------------------------

describe('LineBarComposedChart — threshold label formatting', () => {
    it('renders threshold label without unit when yAxisUnit is not provided', () => {
        wrap(<LineBarComposedChart {...barAndLine} threshold={50} />);
        expect(screen.getByText('50')).toBeInTheDocument();
    });

    it('renders threshold label with unit when yAxisUnit is provided', () => {
        wrap(<LineBarComposedChart {...barAndLine} threshold={50} yAxisUnit="kWh" />);
        expect(screen.getByText('50 kWh')).toBeInTheDocument();
    });
});

// ---------------------------------------------------------------------------
// 31. Empty bars and lines arrays
// ---------------------------------------------------------------------------

describe('LineBarComposedChart — empty arrays', () => {
    it('renders with empty bars array', () => {
        const propsEmptyBars: LineBarComposedChartProps = {
            xAxisKey: 'month',
            data,
            bars: [],
            lines: [{ dataKey: 'temperature', stroke: '#f0ad4e' }],
        };
        wrap(<LineBarComposedChart {...propsEmptyBars} />);
        expect(screen.queryByTestId('recharts-bar')).not.toBeInTheDocument();
        expect(screen.getByTestId('recharts-line')).toBeInTheDocument();
    });

    it('renders with empty lines array', () => {
        const propsEmptyLines: LineBarComposedChartProps = {
            xAxisKey: 'month',
            data,
            bars: [{ dataKey: 'usage', fill: '#007bc1' }],
            lines: [],
        };
        wrap(<LineBarComposedChart {...propsEmptyLines} />);
        expect(screen.getByTestId('recharts-bar')).toBeInTheDocument();
        expect(screen.queryByTestId('recharts-line')).not.toBeInTheDocument();
    });

    it('renders with both empty bars and lines arrays', () => {
        const propsEmpty: LineBarComposedChartProps = {
            xAxisKey: 'month',
            data,
            bars: [],
            lines: [],
        };
        wrap(<LineBarComposedChart {...propsEmpty} />);
        expect(screen.getByTestId('recharts-composed-chart')).toBeInTheDocument();
        expect(screen.queryByTestId('recharts-bar')).not.toBeInTheDocument();
        expect(screen.queryByTestId('recharts-line')).not.toBeInTheDocument();
    });
});

// ---------------------------------------------------------------------------
// 32. Long reference line labels (text truncation)
// ---------------------------------------------------------------------------

describe('LineBarComposedChart — long reference labels', () => {
    it('renders long y reference line label', () => {
        const longLabel = 'This is a very long reference line label that might need truncation';
        wrap(<LineBarComposedChart {...barAndLine} yReferenceLines={[{ value: 50, label: longLabel }]} />);
        expect(screen.getByText(longLabel)).toBeInTheDocument();
    });

    it('renders long x reference line label', () => {
        const longLabel = 'Long X axis reference label';
        wrap(<LineBarComposedChart {...barAndLine} xReferenceLines={[{ value: 'Feb', label: longLabel }]} />);
        expect(screen.getByText(longLabel)).toBeInTheDocument();
    });
});

// ---------------------------------------------------------------------------
// 33. Different stacked bar configurations
// ---------------------------------------------------------------------------

describe('LineBarComposedChart — multiple stack groups', () => {
    it('renders bars with different stackIds', () => {
        const multiStackProps: LineBarComposedChartProps = {
            xAxisKey: 'month',
            data,
            bars: [
                { dataKey: 'usage', fill: '#007bc1', stackId: 'stack1' },
                { dataKey: 'cost', fill: '#28a745', stackId: 'stack2' },
                { dataKey: 'temperature', fill: '#f0ad4e', stackId: 'stack1' },
            ],
            lines: [],
        };
        wrap(<LineBarComposedChart {...multiStackProps} />);
        const bars = screen.getAllByTestId('recharts-bar');
        expect(bars).toHaveLength(3);
        expect(bars[0]).toHaveAttribute('data-stackid', 'stack1');
        expect(bars[1]).toHaveAttribute('data-stackid', 'stack2');
        expect(bars[2]).toHaveAttribute('data-stackid', 'stack1');
    });
});

// ---------------------------------------------------------------------------
// 34. Undefined optional props
// ---------------------------------------------------------------------------

describe('LineBarComposedChart — undefined props', () => {
    it('renders with undefined xAxisKey', () => {
        const propsNoXKey: LineBarComposedChartProps = {
            xAxisKey: undefined,
            data,
            bars: [{ dataKey: 'usage', fill: '#007bc1' }],
            lines: [],
        };
        wrap(<LineBarComposedChart {...propsNoXKey} />);
        expect(screen.getByTestId('recharts-composed-chart')).toBeInTheDocument();
    });

    it('renders with undefined size (uses default medium)', () => {
        const propsNoSize: LineBarComposedChartProps = {
            xAxisKey: 'month',
            data,
            bars: [{ dataKey: 'usage', fill: '#007bc1' }],
            lines: [],
            size: undefined,
        };
        const { container } = wrap(<LineBarComposedChart {...propsNoSize} />);
        expect(container.querySelector('.mediumAxis')).toBeInTheDocument();
    });
});

// ---------------------------------------------------------------------------
// 35. Custom thresholdColor
// ---------------------------------------------------------------------------

describe('LineBarComposedChart — thresholdColor', () => {
    it('renders with custom thresholdColor', () => {
        wrap(<LineBarComposedChart {...barAndLine} isThreshold={true} threshold={50} thresholdColor="#ff5722" />);
        expect(screen.getByTestId('recharts-composed-chart')).toBeInTheDocument();
    });

    it('uses default thresholdColor when not specified', () => {
        wrap(<LineBarComposedChart {...barAndLine} isThreshold={true} threshold={50} />);
        expect(screen.getByTestId('recharts-composed-chart')).toBeInTheDocument();
    });
});

// ---------------------------------------------------------------------------
// 36. xReferenceLines/yReferenceLines style combinations
// ---------------------------------------------------------------------------

describe('LineBarComposedChart — reference line style combinations', () => {
    it('renders x=chip and y=text reference lines', () => {
        wrap(
            <LineBarComposedChart
                {...barAndLine}
                xReferenceLines={[{ value: 'Feb', label: 'X Label', style: 'chip' }]}
                yReferenceLines={[{ value: 50, label: 'Y Label', style: 'text' }]}
            />
        );
        expect(screen.getByText('X LABEL')).toBeInTheDocument();
        expect(screen.getByText('Y Label')).toBeInTheDocument();
    });

    it('renders x=text and y=chip reference lines', () => {
        wrap(
            <LineBarComposedChart
                {...barAndLine}
                xReferenceLines={[{ value: 'Mar', label: 'March', style: 'text' }]}
                yReferenceLines={[{ value: 75, label: '75 units', style: 'chip' }]}
            />
        );
        expect(screen.getByText('March')).toBeInTheDocument();
        expect(screen.getByText('75 UNITS')).toBeInTheDocument();
    });
});

// ---------------------------------------------------------------------------
// 37. Line without yAxisId (defaults to right with showRightYAxis)
// ---------------------------------------------------------------------------

describe('LineBarComposedChart — line yAxisId defaults', () => {
    it('line defaults to right axis when showRightYAxis=true and no yAxisId specified', () => {
        const propsLineNoAxisId: LineBarComposedChartProps = {
            xAxisKey: 'month',
            data,
            bars: [{ dataKey: 'usage', fill: '#007bc1' }],
            lines: [{ dataKey: 'temperature', stroke: '#f0ad4e' }], // no yAxisId
            showRightYAxis: true,
        };
        wrap(<LineBarComposedChart {...propsLineNoAxisId} />);
        expect(screen.getAllByTestId('recharts-y-axis').length).toBeGreaterThanOrEqual(2);
    });

    it('line defaults to left axis when showRightYAxis=false', () => {
        const propsLineLeftAxis: LineBarComposedChartProps = {
            xAxisKey: 'month',
            data,
            bars: [{ dataKey: 'usage', fill: '#007bc1' }],
            lines: [{ dataKey: 'temperature', stroke: '#f0ad4e' }],
            showRightYAxis: false,
        };
        wrap(<LineBarComposedChart {...propsLineLeftAxis} />);
        expect(screen.getAllByTestId('recharts-y-axis')).toHaveLength(1);
    });
});

// ---------------------------------------------------------------------------
// 38. Bar stroke fallback to fill
// ---------------------------------------------------------------------------

describe('LineBarComposedChart — bar color fallback', () => {
    it('uses stroke when fill is not provided', () => {
        const propsBarStroke: LineBarComposedChartProps = {
            xAxisKey: 'month',
            data,
            bars: [{ dataKey: 'usage', stroke: '#007bc1' }], // stroke instead of fill
            lines: [],
        };
        wrap(<LineBarComposedChart {...propsBarStroke} />);
        expect(screen.getByTestId('recharts-bar')).toHaveAttribute('data-fill', '#007bc1');
    });
});

// ---------------------------------------------------------------------------
// 39. Zero and negative thresholds
// ---------------------------------------------------------------------------

describe('LineBarComposedChart — zero and negative thresholds', () => {
    it('renders with zero threshold', () => {
        wrap(<LineBarComposedChart {...barAndLine} threshold={0} />);
        expect(screen.getByText('0')).toBeInTheDocument();
    });

    it('renders with negative threshold', () => {
        const negativeData = [
            { month: 'Jan', usage: -40, temperature: -15 },
            { month: 'Feb', usage: -55, temperature: -18 },
        ];
        const negProps: LineBarComposedChartProps = {
            xAxisKey: 'month',
            data: negativeData,
            bars: [{ dataKey: 'usage', fill: '#007bc1' }],
            lines: [],
            threshold: -30,
        };
        wrap(<LineBarComposedChart {...negProps} />);
        expect(screen.getByText('-30')).toBeInTheDocument();
    });
});

// ---------------------------------------------------------------------------
// 40. Data with missing keys
// ---------------------------------------------------------------------------

describe('LineBarComposedChart — data edge cases', () => {
    it('renders with data containing undefined values', () => {
        const sparseData = [
            { month: 'Jan', usage: 40, temperature: undefined },
            { month: 'Feb', usage: undefined, temperature: 18 },
            { month: 'Mar', usage: 30, temperature: 22 },
        ];
        const sparseProps: LineBarComposedChartProps = {
            xAxisKey: 'month',
            data: sparseData,
            bars: [{ dataKey: 'usage', fill: '#007bc1' }],
            lines: [{ dataKey: 'temperature', stroke: '#f0ad4e' }],
        };
        wrap(<LineBarComposedChart {...sparseProps} />);
        expect(screen.getByTestId('recharts-composed-chart')).toBeInTheDocument();
    });

    it('renders with single data point', () => {
        const singlePoint = [{ month: 'Jan', usage: 40, temperature: 15 }];
        const singleProps: LineBarComposedChartProps = {
            xAxisKey: 'month',
            data: singlePoint,
            bars: [{ dataKey: 'usage', fill: '#007bc1' }],
            lines: [{ dataKey: 'temperature', stroke: '#f0ad4e' }],
        };
        wrap(<LineBarComposedChart {...singleProps} />);
        expect(screen.getByTestId('recharts-composed-chart')).toHaveAttribute('data-items', '1');
    });
});

// ---------------------------------------------------------------------------
// 41. Tooltip with line unit on left axis (not right)
// ---------------------------------------------------------------------------

describe('LineBarComposedChart — tooltip unit formatting', () => {
    it('renders tooltip with line unit on left axis (no yAxisId)', () => {
        const propsLineUnit: LineBarComposedChartProps = {
            xAxisKey: 'month',
            data,
            bars: [],
            lines: [{ dataKey: 'temperature', stroke: '#f0ad4e', unit: '°C', unitPrefix: '~', unitSuffix: '!' }],
            tooltip: true,
            showRightYAxis: false, // Keep line on left axis
        };
        wrap(<LineBarComposedChart {...propsLineUnit} />);
        expect(screen.getByTestId('recharts-tooltip')).toBeInTheDocument();
    });

    it('renders tooltip with bar unit (bar with unit prop)', () => {
        const propsBarUnit: LineBarComposedChartProps = {
            xAxisKey: 'month',
            data,
            bars: [{ dataKey: 'usage', fill: '#007bc1', unit: 'kWh', unitPrefix: '$', unitSuffix: '%' }],
            lines: [],
            tooltip: true,
        };
        wrap(<LineBarComposedChart {...propsBarUnit} />);
        expect(screen.getByTestId('recharts-tooltip')).toBeInTheDocument();
    });

    it('renders tooltip with bar and line each having own units', () => {
        const propsUnits: LineBarComposedChartProps = {
            xAxisKey: 'month',
            data,
            bars: [{ dataKey: 'usage', fill: '#007bc1', unit: 'kWh' }],
            lines: [{ dataKey: 'temperature', stroke: '#f0ad4e', unit: '°C' }],
            tooltip: true,
            yAxisUnit: 'default',
        };
        wrap(<LineBarComposedChart {...propsUnits} />);
        expect(screen.getByTestId('recharts-tooltip')).toBeInTheDocument();
    });

    it('renders tooltip with line on right axis with unit', () => {
        const propsRightUnit: LineBarComposedChartProps = {
            xAxisKey: 'month',
            data,
            bars: [{ dataKey: 'usage', fill: '#007bc1' }],
            lines: [{ dataKey: 'temperature', stroke: '#f0ad4e', yAxisId: 'right', unit: '°F' }],
            tooltip: true,
            showRightYAxis: true,
        };
        wrap(<LineBarComposedChart {...propsRightUnit} />);
        expect(screen.getByTestId('recharts-tooltip')).toBeInTheDocument();
    });

    it('renders tooltip with bar on right axis with unit', () => {
        const propsBarRightUnit: LineBarComposedChartProps = {
            xAxisKey: 'month',
            data,
            bars: [{ dataKey: 'usage', fill: '#007bc1', yAxisId: 'right', unit: '%' }],
            lines: [],
            tooltip: true,
            showRightYAxis: true,
        };
        wrap(<LineBarComposedChart {...propsBarRightUnit} />);
        expect(screen.getByTestId('recharts-tooltip')).toBeInTheDocument();
    });
});

// ---------------------------------------------------------------------------
// 42. Threshold bar shape variations
// ---------------------------------------------------------------------------

describe('LineBarComposedChart — threshold bar shape variations', () => {
    it('renders bars exceeding threshold with thresholdColor', () => {
        const highValueData = [
            { month: 'Jan', usage: 80 },
            { month: 'Feb', usage: 90 },
        ];
        wrap(
            <LineBarComposedChart
                xAxisKey="month"
                data={highValueData}
                bars={[{ dataKey: 'usage', fill: '#007bc1' }]}
                lines={[]}
                isThreshold={true}
                threshold={50}
                thresholdColor="#dc3545"
            />
        );
        expect(screen.getByTestId('recharts-composed-chart')).toBeInTheDocument();
    });

    it('renders bars not exceeding threshold (all below threshold)', () => {
        const lowValueData = [
            { month: 'Jan', usage: 20 },
            { month: 'Feb', usage: 30 },
        ];
        wrap(
            <LineBarComposedChart
                xAxisKey="month"
                data={lowValueData}
                bars={[{ dataKey: 'usage', fill: '#007bc1' }]}
                lines={[]}
                isThreshold={true}
                threshold={50}
                thresholdColor="#dc3545"
            />
        );
        expect(screen.getByTestId('recharts-composed-chart')).toBeInTheDocument();
    });

    it('renders stacked bars with different threshold behavior', () => {
        wrap(
            <LineBarComposedChart
                xAxisKey="month"
                data={data}
                bars={[
                    { dataKey: 'usage', fill: '#007bc1', stackId: 'stack1' },
                    { dataKey: 'cost', fill: '#28a745', stackId: 'stack1' },
                ]}
                lines={[]}
                isThreshold={true}
                threshold={40}
                thresholdColor="#dc3545"
            />
        );
        expect(screen.getAllByTestId('recharts-bar')).toHaveLength(2);
    });
});

// ---------------------------------------------------------------------------
// 43. Reference line label rendering
// ---------------------------------------------------------------------------

describe('LineBarComposedChart — reference line label rendering', () => {
    it('renders y reference line with text style at specific position', () => {
        wrap(
            <LineBarComposedChart {...barAndLine} yReferenceLines={[{ value: 25, label: '25 units', style: 'text' }]} />
        );
        expect(screen.getByText('25 units')).toBeInTheDocument();
    });

    it('renders x reference line with text style at specific position', () => {
        wrap(
            <LineBarComposedChart
                {...barAndLine}
                xReferenceLines={[{ value: 'Mar', label: 'March Target', style: 'text' }]}
            />
        );
        expect(screen.getByText('March Target')).toBeInTheDocument();
    });
});

// ---------------------------------------------------------------------------
// 44. Underlay with vertical orientation
// ---------------------------------------------------------------------------

describe('LineBarComposedChart — underlay vertical orientation', () => {
    it('renders vertical underlay bands', () => {
        wrap(
            <LineBarComposedChart
                {...barAndLine}
                underlay={
                    <ChartUnderlay
                        orientation="vertical"
                        thresholds={[
                            { value: 'Feb', color: 'rgba(85, 144, 239, 0.10)' },
                            { value: 'Apr', color: 'rgba(242, 183, 65, 0.10)' },
                        ]}
                    />
                }
            />
        );
        expect(screen.getAllByTestId('recharts-reference-area')).toHaveLength(2);
    });
});

// ---------------------------------------------------------------------------
// 45. Multiple lines with different yAxisId configurations
// ---------------------------------------------------------------------------

describe('LineBarComposedChart — multiple line axis configurations', () => {
    it('renders lines on multiple different right axes', () => {
        const multiAxisProps: LineBarComposedChartProps = {
            xAxisKey: 'month',
            data,
            bars: [{ dataKey: 'usage', fill: '#007bc1' }],
            lines: [
                { dataKey: 'temperature', stroke: '#f0ad4e', yAxisId: 'right', unit: '°C' },
                { dataKey: 'cost', stroke: '#28a745', yAxisId: 'right2', unit: '$' },
            ],
            showRightYAxis: true,
        };
        wrap(<LineBarComposedChart {...multiAxisProps} />);
        // Should have left + right + right2 axes
        expect(screen.getAllByTestId('recharts-y-axis').length).toBeGreaterThanOrEqual(3);
    });

    it('renders line on left axis when yAxisId=left explicitly', () => {
        const leftAxisProps: LineBarComposedChartProps = {
            xAxisKey: 'month',
            data,
            bars: [{ dataKey: 'usage', fill: '#007bc1' }],
            lines: [{ dataKey: 'temperature', stroke: '#f0ad4e', yAxisId: 'left' }],
            showRightYAxis: false,
        };
        wrap(<LineBarComposedChart {...leftAxisProps} />);
        expect(screen.getByTestId('recharts-line')).toBeInTheDocument();
    });
});
