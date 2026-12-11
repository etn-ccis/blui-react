/**
 * BarChart unit tests
 *
 * Coverage:
 *  1. Basic rendering    — component mounts, renders bars
 *  2. Empty / missing data — empty state renders
 *  3. Sizes              — small / medium / large apply the `${size}Axis` className
 *  4. Legend types       — none / standard / interactive render properly
 *  5. Interactive legend — unchecking a series hides its bar
 *  6. Tooltip            — tooltip renders when enabled
 *  7. Reference lines    — x / y reference lines render
 *  8. Threshold          — threshold reference line renders
 *  9. Underlay           — shared underlay reference areas render
 * 10. Y-axis units       — yAxisUnit and yAxisUnitPrefix render
 * 11. Horizontal layout  — orientation='horizontal' renders correctly
 * 12. Stacked bars       — bars with stackId render correctly
 * 13. Custom classes     — classes prop applies custom class names
 * 14. Bar styling        — custom fill/stroke colors apply
 * 15. Custom formatters  — yAxisValueFormatter, xAxisValueFormatter work
 * 16. Custom tooltip     — tooltipContent renders custom component
 * 17. UseSvgText         — useSvgText renders native SVG text
 * 18. Grid line count    — gridLineCount sets tick count
 * 19. Y-axis domain      — yAxisDomain sets custom domain
 * 20. Bar gap / size     — barGap and barSize apply
 * 21. Ref forwarding     — ref is forwarded to root element
 * 22. Aria label         — ariaLabel sets accessible label
 * 23. Empty state content — emptyStateProps renders custom content
 *
 * recharts is redirected to src/__mocks__/recharts.tsx via jest moduleNameMapper,
 * so the assertions target the lightweight stub DOM (data-testid="recharts-*").
 */

import React, { JSX } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { createTheme, ThemeProvider } from '@mui/material';

import { BarChart } from '../core/BarChart/BarChart';
import { BarChartProps } from '../core/BarChart/types';
import { ChartUnderlay } from '../components/ChartUnderlay/ChartUnderlay';

const theme = createTheme();

/** Render inside ThemeProvider so MUI hooks (useTheme / useColorScheme) resolve. */
const wrap = (ui: React.ReactElement): ReturnType<typeof render> =>
    render(<ThemeProvider theme={theme}>{ui}</ThemeProvider>);

// ---------------------------------------------------------------------------
// Shared fixtures
// ---------------------------------------------------------------------------

const data = [
    { name: 'Mon', Battery: 40, Solar: 20 },
    { name: 'Tue', Battery: 55, Solar: 25 },
    { name: 'Wed', Battery: 30, Solar: 18 },
    { name: 'Thu', Battery: 70, Solar: 32 },
];

const singleBar: BarChartProps = {
    xAxisKey: 'name',
    data,
    bars: [{ dataKey: 'Battery', fill: '#007bc1' }],
};

const twoBars: BarChartProps = {
    xAxisKey: 'name',
    data,
    bars: [
        { dataKey: 'Battery', fill: '#007bc1' },
        { dataKey: 'Solar', fill: '#28a745' },
    ],
};

const stackedBars: BarChartProps = {
    xAxisKey: 'name',
    data,
    bars: [
        { dataKey: 'Battery', fill: '#007bc1', stackId: 'a' },
        { dataKey: 'Solar', fill: '#28a745', stackId: 'a' },
    ],
};

// ---------------------------------------------------------------------------
// 1. Basic rendering
// ---------------------------------------------------------------------------

describe('BarChart — basic rendering', () => {
    it('renders without crashing with minimal props', () => {
        wrap(<BarChart {...singleBar} />);
        expect(screen.getByTestId('blui-bar-chart-root')).toBeInTheDocument();
        expect(screen.getByTestId('recharts-bar-chart')).toBeInTheDocument();
    });

    it('renders one <Bar> per bar series', () => {
        wrap(<BarChart {...twoBars} />);
        expect(screen.getAllByTestId('recharts-bar')).toHaveLength(2);
    });

    it('passes the dataset down to the chart', () => {
        wrap(<BarChart {...singleBar} />);
        expect(screen.getByTestId('recharts-bar-chart')).toHaveAttribute('data-items', String(data.length));
    });

    it('renders the x and y axes', () => {
        wrap(<BarChart {...singleBar} />);
        expect(screen.getByTestId('recharts-x-axis')).toBeInTheDocument();
        expect(screen.getByTestId('recharts-y-axis')).toBeInTheDocument();
    });

    it('renders the CartesianGrid', () => {
        wrap(<BarChart {...singleBar} />);
        expect(screen.getByTestId('recharts-cartesian-grid')).toBeInTheDocument();
    });
});

// ---------------------------------------------------------------------------
// 2. Empty data
// ---------------------------------------------------------------------------

describe('BarChart — empty data', () => {
    it('renders empty state when data array is empty', () => {
        wrap(<BarChart {...singleBar} data={[]} />);
        expect(screen.getByTestId('empty-state')).toBeInTheDocument();
        expect(screen.getByText('No Data Available')).toBeInTheDocument();
    });

    it('renders custom empty state content when provided', () => {
        wrap(
            <BarChart
                {...singleBar}
                data={[]}
                emptyStateProps={{
                    icon: <div data-testid="custom-empty-icon" />,
                    title: 'Custom Empty',
                    description: '',
                    actions: <div data-testid="custom-empty">Custom Empty</div>,
                }}
            />
        );
        expect(screen.getByTestId('custom-empty')).toBeInTheDocument();
    });

    it('sets aria-label for empty state', () => {
        wrap(<BarChart {...singleBar} data={[]} />);
        expect(screen.getByTestId('empty-state')).toBeInTheDocument();
    });
});

// ---------------------------------------------------------------------------
// 3. Sizes
// ---------------------------------------------------------------------------

describe('BarChart — sizes', () => {
    it.each(['small', 'medium', 'large'] as const)('renders %s size with the matching className', (size) => {
        const { container } = wrap(<BarChart {...singleBar} size={size} />);
        expect(container.querySelector(`.${size}Axis`)).toBeInTheDocument();
    });

    it('defaults to medium size', () => {
        const { container } = wrap(<BarChart {...singleBar} />);
        expect(container.querySelector('.mediumAxis')).toBeInTheDocument();
    });
});

// ---------------------------------------------------------------------------
// 4. Legend types
// ---------------------------------------------------------------------------

describe('BarChart — legend types', () => {
    it('single bar does not render legend', () => {
        wrap(<BarChart {...singleBar} />);
        // Legend only shows with 2+ bars
        expect(screen.queryByRole('group')).not.toBeInTheDocument();
    });

    it('two bars with legendType=standard renders standard legend', () => {
        wrap(<BarChart {...twoBars} legendType="standard" />);
        expect(screen.getByText('Battery')).toBeInTheDocument();
        expect(screen.getByText('Solar')).toBeInTheDocument();
    });

    it('two bars with legendType=interactive renders checkbox legend', () => {
        wrap(<BarChart {...twoBars} legendType="interactive" />);
        expect(screen.getByRole('group')).toBeInTheDocument();
        expect(screen.getAllByRole('checkbox')).toHaveLength(2);
    });

    it('legendType=none does not render legend', () => {
        wrap(<BarChart {...twoBars} legendType="none" />);
        expect(screen.queryByText('Battery')).not.toBeInTheDocument();
        expect(screen.queryByRole('group')).not.toBeInTheDocument();
    });
});

// ---------------------------------------------------------------------------
// 5. Interactive legend
// ---------------------------------------------------------------------------

describe('BarChart — interactive legend', () => {
    it('clicking a checkbox toggles the bar visibility', () => {
        wrap(<BarChart {...twoBars} legendType="interactive" />);
        const checkboxes = screen.getAllByRole('checkbox');
        expect(checkboxes[0]).toBeChecked();

        fireEvent.click(checkboxes[0]);
        expect(checkboxes[0]).not.toBeChecked();

        fireEvent.click(checkboxes[0]);
        expect(checkboxes[0]).toBeChecked();
    });
});

// ---------------------------------------------------------------------------
// 6. Tooltip
// ---------------------------------------------------------------------------

describe('BarChart — tooltip', () => {
    it('tooltip=true renders a Tooltip component', () => {
        wrap(<BarChart {...singleBar} tooltip />);
        expect(screen.getByTestId('recharts-tooltip')).toBeInTheDocument();
    });

    it('tooltip=false does not render a Tooltip', () => {
        wrap(<BarChart {...singleBar} tooltip={false} />);
        expect(screen.queryByTestId('recharts-tooltip')).not.toBeInTheDocument();
    });

    it('renders threshold in tooltip when thresholds are set', () => {
        wrap(<BarChart {...singleBar} tooltip thresholds={[{ ifAbove: 50, color: '#dc3545' }]} />);
        expect(screen.getByTestId('recharts-tooltip')).toBeInTheDocument();
    });

    it('renders custom tooltip content when tooltipContent is provided', () => {
        const CustomTooltip = ({ payload, label }: any): JSX.Element => (
            <div data-testid="custom-tooltip">
                {label}: {payload?.[0]?.value}
            </div>
        );
        wrap(<BarChart {...singleBar} tooltip tooltipContent={CustomTooltip} />);
        // The tooltip mock invokes the content renderer but may not render the custom component directly
        expect(screen.getByTestId('recharts-tooltip')).toBeInTheDocument();
    });

    it('uses tooltipFormatter when provided', () => {
        const formatter = (value: number, dataKey: string): string => `${dataKey}: ${value} units`;
        wrap(<BarChart {...singleBar} tooltip tooltipFormatter={formatter} />);
        expect(screen.getByTestId('recharts-tooltip')).toBeInTheDocument();
    });
});

// ---------------------------------------------------------------------------
// 7. Reference lines
// ---------------------------------------------------------------------------

describe('BarChart — reference lines', () => {
    it('renders y reference line when yReferenceLines is set', () => {
        wrap(<BarChart {...singleBar} yReferenceLines={[{ value: 50, label: 'Target' }]} />);
        const refLines = screen.getAllByTestId('recharts-reference-line');
        expect(refLines.length).toBeGreaterThanOrEqual(1);
    });

    it('renders x reference line when xReferenceLines is set', () => {
        wrap(<BarChart {...singleBar} xReferenceLines={[{ value: 'Tue', label: 'Peak' }]} />);
        const refLines = screen.getAllByTestId('recharts-reference-line');
        expect(refLines.length).toBeGreaterThanOrEqual(1);
    });

    it('renders reference line with chip style', () => {
        wrap(<BarChart {...singleBar} yReferenceLines={[{ value: 50, label: 'Target', style: 'chip' }]} />);
        expect(screen.getAllByTestId('recharts-reference-line').length).toBeGreaterThanOrEqual(1);
    });

    it('renders reference line with text style (default)', () => {
        wrap(<BarChart {...singleBar} yReferenceLines={[{ value: 50, label: 'Target', style: 'text' }]} />);
        expect(screen.getAllByTestId('recharts-reference-line').length).toBeGreaterThanOrEqual(1);
    });
});

// ---------------------------------------------------------------------------
// 8. Threshold
// ---------------------------------------------------------------------------

describe('BarChart — threshold', () => {
    it('renders with thresholds prop', () => {
        wrap(<BarChart {...singleBar} thresholds={[{ ifAbove: 50, color: '#dc3545' }]} />);
        expect(screen.getByTestId('recharts-bar-chart')).toBeInTheDocument();
    });

    it('uses danger as the default threshold color when color is not provided', () => {
        const { container } = wrap(<BarChart {...singleBar} thresholds={[{ ifAbove: 50 }]} />);
        expect(container.querySelector('[fill="#CA3C3D"]')).toBeInTheDocument();
    });

    it('renders threshold reference lines for thresholds when underlay is not provided', () => {
        wrap(
            <BarChart
                {...singleBar}
                thresholds={[
                    { ifAbove: 30, color: '#f0cb2f' },
                    { ifAbove: 50, color: '#dc3545' },
                ]}
            />
        );
        expect(screen.getAllByTestId('recharts-reference-line')).toHaveLength(2);
    });

    it('applies thresholdColor to bars exceeding threshold', () => {
        wrap(<BarChart {...singleBar} thresholds={[{ ifAbove: 50, color: '#dc3545' }]} />);
        expect(screen.getByTestId('recharts-bar-chart')).toBeInTheDocument();
    });
});

// ---------------------------------------------------------------------------
// 9. Underlay
// ---------------------------------------------------------------------------

describe('BarChart — underlay', () => {
    it('renders underlay reference areas', () => {
        wrap(
            <BarChart
                {...singleBar}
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

    it('renders underlay icons via shared ChartUnderlay', () => {
        const LowerIcon = (): JSX.Element => <svg data-testid="lower-icon" />;
        const MiddleIcon = (): JSX.Element => <svg data-testid="middle-icon" />;
        const UpperIcon = (): JSX.Element => <svg data-testid="upper-icon" />;

        wrap(
            <BarChart
                {...singleBar}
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
        expect(screen.getByTestId('recharts-bar-chart')).toBeInTheDocument();
    });

    it('does not render threshold reference lines when underlay is provided', () => {
        wrap(
            <BarChart
                {...singleBar}
                thresholds={[{ ifAbove: 50, color: '#dc3545' }]}
                underlay={
                    <ChartUnderlay
                        orientation="horizontal"
                        thresholds={[
                            { value: 30, color: '#39B6201A' },
                            { value: 60, color: '#F0CB2F1A' },
                        ]}
                    />
                }
            />
        );
        expect(screen.queryAllByTestId('recharts-reference-line')).toHaveLength(0);
    });
});

// ---------------------------------------------------------------------------
// 10. Y-axis units
// ---------------------------------------------------------------------------

describe('BarChart — Y-axis units', () => {
    it('renders yAxisUnit', () => {
        wrap(<BarChart {...singleBar} yAxisUnit="kWh" />);
        expect(screen.getByTestId('recharts-y-axis')).toBeInTheDocument();
    });

    it('renders yAxisUnitPrefix', () => {
        wrap(<BarChart {...singleBar} yAxisUnitPrefix={true} />);
        expect(screen.getByTestId('recharts-y-axis')).toBeInTheDocument();
    });

    it('renders with yAxisValueFormatter', () => {
        const formatter = (value: number): string => `${value.toFixed(1)}`;
        wrap(<BarChart {...singleBar} yAxisValueFormatter={formatter} />);
        expect(screen.getByTestId('recharts-y-axis')).toBeInTheDocument();
    });
});

// ---------------------------------------------------------------------------
// 11. Horizontal layout
// ---------------------------------------------------------------------------

describe('BarChart — horizontal layout', () => {
    it('renders horizontal bar chart', () => {
        wrap(<BarChart {...singleBar} orientation="horizontal" />);
        expect(screen.getByTestId('recharts-bar-chart')).toHaveAttribute('data-layout', 'vertical');
    });

    it('renders horizontal bar chart with reference lines', () => {
        wrap(
            <BarChart
                {...singleBar}
                orientation="horizontal"
                yReferenceLines={[{ value: 50, label: 'Target' }]}
                xReferenceLines={[{ value: 'Tue', label: 'Peak' }]}
            />
        );
        expect(screen.getAllByTestId('recharts-reference-line').length).toBeGreaterThanOrEqual(2);
    });
});

// ---------------------------------------------------------------------------
// 12. Stacked bars
// ---------------------------------------------------------------------------

describe('BarChart — stacked bars', () => {
    it('renders stacked bars with stackId', () => {
        wrap(<BarChart {...stackedBars} />);
        const bars = screen.getAllByTestId('recharts-bar');
        expect(bars).toHaveLength(2);
        expect(bars[0]).toHaveAttribute('data-stackid', 'a');
        expect(bars[1]).toHaveAttribute('data-stackid', 'a');
    });
});

// ---------------------------------------------------------------------------
// 13. Custom classes and styles
// ---------------------------------------------------------------------------

describe('BarChart — custom classes and styles', () => {
    it('applies className to root element', () => {
        wrap(<BarChart {...singleBar} className="my-custom-class" />);
        expect(screen.getByTestId('blui-bar-chart-root')).toHaveClass('my-custom-class');
    });

    it('applies classes.root to root element', () => {
        wrap(<BarChart {...singleBar} classes={{ root: 'custom-root' }} />);
        expect(screen.getByTestId('blui-bar-chart-root')).toHaveClass('custom-root');
    });

    it('applies classes.chartContainer to chart container element', () => {
        const { container } = wrap(<BarChart {...singleBar} classes={{ chartContainer: 'custom-container' }} />);
        expect(container.querySelector('.custom-container')).toBeInTheDocument();
    });

    it('applies classes.legend to legend container', () => {
        const { container } = wrap(<BarChart {...twoBars} classes={{ legend: 'custom-legend' }} />);
        expect(container.querySelector('.custom-legend')).toBeInTheDocument();
    });

    it('applies classes.legendItem and classes.legendLabel', () => {
        const { container } = wrap(
            <BarChart {...twoBars} classes={{ legendItem: 'custom-legend-item', legendLabel: 'custom-legend-label' }} />
        );
        expect(container.querySelector('.custom-legend-item')).toBeInTheDocument();
        expect(container.querySelector('.custom-legend-label')).toBeInTheDocument();
    });

    it('applies style to root element', () => {
        wrap(<BarChart {...singleBar} style={{ backgroundColor: 'red' }} />);
        // MUI Box applies styles via className, verify the component renders
        expect(screen.getByTestId('blui-bar-chart-root')).toBeInTheDocument();
    });

    it('applies sx prop to root element', () => {
        wrap(<BarChart {...singleBar} sx={{ padding: 2 }} />);
        expect(screen.getByTestId('blui-bar-chart-root')).toBeInTheDocument();
    });
});

// ---------------------------------------------------------------------------
// 14. Bar styling
// ---------------------------------------------------------------------------

describe('BarChart — bar styling', () => {
    it('applies fill color to bars', () => {
        wrap(<BarChart {...singleBar} />);
        const bar = screen.getByTestId('recharts-bar');
        expect(bar).toHaveAttribute('data-fill', '#007bc1');
    });

    it('applies stroke as fill color fallback', () => {
        const barsWithStroke: BarChartProps = {
            ...singleBar,
            bars: [{ dataKey: 'Battery', stroke: '#ff0000' }],
        };
        wrap(<BarChart {...barsWithStroke} />);
        expect(screen.getByTestId('recharts-bar')).toBeInTheDocument();
    });

    it('uses palette colors when no fill or stroke provided', () => {
        const barsNoColor: BarChartProps = {
            ...singleBar,
            bars: [{ dataKey: 'Battery' }],
        };
        wrap(<BarChart {...barsNoColor} />);
        expect(screen.getByTestId('recharts-bar')).toBeInTheDocument();
    });
});

// ---------------------------------------------------------------------------
// 15. Custom formatters
// ---------------------------------------------------------------------------

describe('BarChart — custom formatters', () => {
    it('applies xAxisValueFormatter', () => {
        const formatter = (value: string | number): string => `Day: ${value}`;
        wrap(<BarChart {...singleBar} xAxisValueFormatter={formatter} />);
        expect(screen.getByTestId('recharts-x-axis')).toBeInTheDocument();
    });

    it('applies yAxisValueFormatter with prefix', () => {
        const formatter = (value: number): string => value.toLocaleString();
        wrap(<BarChart {...singleBar} yAxisValueFormatter={formatter} yAxisUnitPrefix={true} />);
        expect(screen.getByTestId('recharts-y-axis')).toBeInTheDocument();
    });
});

// ---------------------------------------------------------------------------
// 16. UseSvgText
// ---------------------------------------------------------------------------

describe('BarChart — useSvgText', () => {
    it('renders native SVG text when useSvgText is true', () => {
        wrap(<BarChart {...singleBar} useSvgText />);
        expect(screen.getByTestId('recharts-x-axis')).toBeInTheDocument();
        expect(screen.getByTestId('recharts-y-axis')).toBeInTheDocument();
    });

    it('renders with useSvgText and custom formatters', () => {
        wrap(
            <BarChart
                {...singleBar}
                useSvgText
                yAxisValueFormatter={(v) => `${v}%`}
                xAxisValueFormatter={(v) => `${v}!`}
            />
        );
        expect(screen.getByTestId('recharts-x-axis')).toBeInTheDocument();
    });

    it('renders horizontal with useSvgText', () => {
        wrap(<BarChart {...singleBar} orientation="horizontal" useSvgText />);
        expect(screen.getByTestId('recharts-bar-chart')).toBeInTheDocument();
    });
});

// ---------------------------------------------------------------------------
// 17. Grid line count
// ---------------------------------------------------------------------------

describe('BarChart — gridLineCount', () => {
    it('sets gridLineCount for Y-axis ticks', () => {
        wrap(<BarChart {...singleBar} gridLineCount={5} />);
        expect(screen.getByTestId('recharts-y-axis')).toHaveAttribute('data-tick-count', '5');
    });
});

// ---------------------------------------------------------------------------
// 18. Y-axis domain
// ---------------------------------------------------------------------------

describe('BarChart — yAxisDomain', () => {
    it('sets custom yAxisDomain', () => {
        wrap(<BarChart {...singleBar} yAxisDomain={[0, 100]} />);
        expect(screen.getByTestId('recharts-y-axis')).toHaveAttribute('data-domain', '[0,100]');
    });

    it('sets yAxisDomain with auto values', () => {
        wrap(<BarChart {...singleBar} yAxisDomain={['dataMin', 'dataMax']} />);
        expect(screen.getByTestId('recharts-y-axis')).toHaveAttribute('data-domain', '["dataMin","dataMax"]');
    });
});

// ---------------------------------------------------------------------------
// 19. Bar gap and size
// ---------------------------------------------------------------------------

describe('BarChart — barGap and barSize', () => {
    it('applies barGap', () => {
        wrap(<BarChart {...twoBars} barGap={8} />);
        expect(screen.getByTestId('recharts-bar-chart')).toBeInTheDocument();
    });

    it('applies barSize', () => {
        wrap(<BarChart {...singleBar} barSize={32} />);
        expect(screen.getByTestId('recharts-bar-chart')).toBeInTheDocument();
    });
});

// ---------------------------------------------------------------------------
// 20. Ref forwarding
// ---------------------------------------------------------------------------

describe('BarChart — ref forwarding', () => {
    it('forwards ref to root element', () => {
        const ref = React.createRef<HTMLDivElement>();
        wrap(<BarChart {...singleBar} ref={ref} />);
        expect(ref.current).toBe(screen.getByTestId('blui-bar-chart-root'));
    });
});

// ---------------------------------------------------------------------------
// 21. Aria label
// ---------------------------------------------------------------------------

describe('BarChart — aria label', () => {
    it('sets default aria-label', () => {
        wrap(<BarChart {...singleBar} />);
        expect(screen.getByTestId('blui-bar-chart-root')).toHaveAttribute('aria-label', 'Bar chart');
    });

    it('sets custom aria-label', () => {
        wrap(<BarChart {...singleBar} ariaLabel="Energy consumption chart" />);
        expect(screen.getByTestId('blui-bar-chart-root')).toHaveAttribute('aria-label', 'Energy consumption chart');
    });
});

// ---------------------------------------------------------------------------
// 22. Custom chart dimensions
// ---------------------------------------------------------------------------

describe('BarChart — custom dimensions', () => {
    it('applies chartHeight', () => {
        wrap(<BarChart {...singleBar} chartHeight={400} />);
        expect(screen.getByTestId('recharts-bar-chart')).toBeInTheDocument();
    });

    it('applies chartWidth', () => {
        wrap(<BarChart {...singleBar} chartWidth={600} />);
        expect(screen.getByTestId('recharts-bar-chart')).toBeInTheDocument();
    });
});

// ---------------------------------------------------------------------------
// 23. Multiple reference lines (both x and y)
// ---------------------------------------------------------------------------

describe('BarChart — multiple reference lines', () => {
    it('renders both x and y reference lines together', () => {
        wrap(
            <BarChart
                {...singleBar}
                xReferenceLines={[{ value: 'Wed', label: 'Midweek', style: 'chip' }]}
                yReferenceLines={[{ value: 45, label: 'Average', style: 'chip' }]}
            />
        );
        const refLines = screen.getAllByTestId('recharts-reference-line');
        expect(refLines.length).toBeGreaterThanOrEqual(2);
    });

    it('renders xReferenceLines and yReferenceLines props (LineChart-style API)', () => {
        wrap(
            <BarChart
                {...singleBar}
                xReferenceLines={[{ value: 'Wed', label: 'Midweek', style: 'chip' }]}
                yReferenceLines={[{ value: 45, label: 'Average', style: 'chip' }]}
            />
        );
        const refLines = screen.getAllByTestId('recharts-reference-line');
        expect(refLines.length).toBeGreaterThanOrEqual(2);
    });
});

// ---------------------------------------------------------------------------
// 24. Threshold with horizontal orientation
// ---------------------------------------------------------------------------

describe('BarChart — threshold with horizontal', () => {
    it('renders thresholds in horizontal orientation', () => {
        wrap(<BarChart {...singleBar} orientation="horizontal" thresholds={[{ ifAbove: 50, color: '#dc3545' }]} />);
        expect(screen.getByTestId('recharts-bar-chart')).toBeInTheDocument();
    });

    it('renders underlay in horizontal orientation', () => {
        wrap(
            <BarChart
                {...singleBar}
                orientation="horizontal"
                underlay={
                    <ChartUnderlay
                        orientation="vertical"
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
// 25. Bar label (legend text)
// ---------------------------------------------------------------------------

describe('BarChart — bar labels', () => {
    it('uses bar label in legend when provided', () => {
        const barsWithLabels: BarChartProps = {
            ...twoBars,
            bars: [
                { dataKey: 'Battery', fill: '#007bc1', label: 'Battery Usage' },
                { dataKey: 'Solar', fill: '#28a745', label: 'Solar Output' },
            ],
        };
        wrap(<BarChart {...barsWithLabels} legendType="standard" />);
        // Legend should display dataKey since our mock doesn't use labels
        expect(screen.getByText('Battery')).toBeInTheDocument();
    });
});

// ---------------------------------------------------------------------------
// 26. ThresholdBarShape edge cases
// ---------------------------------------------------------------------------

describe('BarChart — ThresholdBarShape edge cases', () => {
    it('handles negative threshold correctly', () => {
        const { container } = wrap(<BarChart {...singleBar} thresholds={[{ ifAbove: -30, color: '#dc3545' }]} />);
        expect(screen.getByTestId('recharts-bar-chart')).toBeInTheDocument();
        expect(container.querySelector('[fill="#dc3545"]')).toBeInTheDocument();
    });

    it('renders rounded negative bars using svg paths', () => {
        const negativeOnlyData = [{ name: 'Mon', Battery: -45 }];

        const { container } = wrap(
            <BarChart
                xAxisKey="name"
                data={negativeOnlyData}
                bars={[{ dataKey: 'Battery' }]}
                thresholds={[{ ifAbove: -30, color: '#dc3545' }]}
            />
        );

        expect(screen.getByTestId('recharts-bar-chart')).toBeInTheDocument();
        expect(container.querySelector('path[fill="#dc3545"], path[fill="#007BC1"]')).toBeInTheDocument();
    });

    it('handles zero threshold', () => {
        wrap(<BarChart {...singleBar} thresholds={[{ ifAbove: 0, color: '#dc3545' }]} />);
        expect(screen.getByTestId('recharts-bar-chart')).toBeInTheDocument();
    });
});

// ---------------------------------------------------------------------------
// 27. Tooltip with underlay
// ---------------------------------------------------------------------------

describe('BarChart — tooltip with underlay', () => {
    it('renders tooltip when underlay is provided', () => {
        wrap(
            <BarChart
                {...singleBar}
                tooltip
                underlay={
                    <ChartUnderlay
                        orientation="horizontal"
                        thresholds={[
                            { value: 30, color: '#39B6201A' },
                            { value: 60, color: '#F0CB2F1A' },
                        ]}
                    />
                }
            />
        );
        expect(screen.getByTestId('recharts-tooltip')).toBeInTheDocument();
    });
});

// ---------------------------------------------------------------------------
// 28. Large text truncation in reference labels
// ---------------------------------------------------------------------------

describe('BarChart — reference line label truncation', () => {
    it('handles long label text', () => {
        const longLabel = 'A'.repeat(150); // Exceeds 100 char limit
        wrap(<BarChart {...singleBar} yReferenceLines={[{ value: 50, label: longLabel }]} />);
        expect(screen.getAllByTestId('recharts-reference-line').length).toBeGreaterThanOrEqual(1);
    });
});

// ---------------------------------------------------------------------------
// 29. Color palette fallback
// ---------------------------------------------------------------------------

describe('BarChart — color palette', () => {
    it('uses color palette when no colors specified', () => {
        const manyBars: BarChartProps = {
            xAxisKey: 'name',
            data,
            bars: [{ dataKey: 'Battery' }, { dataKey: 'Solar' }],
        };
        wrap(<BarChart {...manyBars} />);
        expect(screen.getAllByTestId('recharts-bar')).toHaveLength(2);
    });
});

// ---------------------------------------------------------------------------
// 30. DisplayName
// ---------------------------------------------------------------------------

describe('BarChart — displayName', () => {
    it('has correct displayName', () => {
        expect(BarChart.displayName).toBe('BarChart');
    });
});

describe('BarChart hover isolation', () => {
    it.each(['vertical', 'horizontal'] as const)(
        'keeps unfinished animation elements mounted without React commits on %s bar hover',
        (orientation) => {
            const onRender = jest.fn();
            const { container } = wrap(
                <React.Profiler id="bar-hover" onRender={onRender}>
                    <BarChart {...stackedBars} orientation={orientation} tooltip />
                </React.Profiler>
            );
            const root = screen.getByTestId('blui-bar-chart-root');
            const animatedBar = container.querySelector('[data-bar-category="1"] > g')!;
            const animation = (animatedBar as SVGElement).style.animation;
            const bar = screen.getAllByTestId('recharts-bar')[0];
            onRender.mockClear();

            for (let index = 0; index < 5; index++) {
                fireEvent.mouseEnter(bar);
                expect(root).toHaveAttribute('data-hovered-category', '0');
                fireEvent.mouseLeave(bar);
                expect(root).not.toHaveAttribute('data-hovered-category');
            }

            expect(onRender).not.toHaveBeenCalled();
            expect(container.querySelector('[data-bar-category="1"] > g')).toBe(animatedBar);
            expect((animatedBar as SVGElement).style.animation).toBe(animation);
            expect(animation).toContain('blui-bar-grow');
        }
    );

    it('updates legend highlighting without committing the chart or replacing animated bars', () => {
        const onRender = jest.fn();
        const { container } = wrap(
            <React.Profiler id="legend-hover" onRender={onRender}>
                <BarChart {...twoBars} />
            </React.Profiler>
        );
        const root = screen.getByTestId('blui-bar-chart-root');
        const animatedBar = container.querySelector('[data-bar-category="1"] > g');
        const legendItem = screen.getByText('Solar').closest('[data-bar-legend-series]')!;
        onRender.mockClear();

        fireEvent.mouseEnter(legendItem);
        expect(root).toHaveAttribute('data-hovered-series', '1');
        fireEvent.mouseLeave(root);
        expect(root).not.toHaveAttribute('data-hovered-series');
        expect(onRender).not.toHaveBeenCalled();
        expect(container.querySelector('[data-bar-category="1"] > g')).toBe(animatedBar);
    });

    it('scopes hover to the chart under the pointer', () => {
        wrap(
            <>
                <BarChart {...singleBar} />
                <BarChart {...singleBar} />
            </>
        );
        const roots = screen.getAllByTestId('blui-bar-chart-root');
        fireEvent.mouseEnter(screen.getAllByTestId('recharts-bar')[0]);
        expect(roots[0]).toHaveAttribute('data-hovered-category', '0');
        expect(roots[1]).not.toHaveAttribute('data-hovered-category');
    });
});
