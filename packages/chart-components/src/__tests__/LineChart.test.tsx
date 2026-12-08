/**
 * LineChart unit tests
 *
 * Coverage:
 *  1. Basic rendering    — component mounts, renders the chart and one <Line> per series
 *  2. Empty / missing data — renders the "No Data Available" empty state
 *  3. Sizes              — small / medium / large apply the `${size}Axis` className, don't crash
 *  4. Legend types       — none / standard / interactive render the right legend
 *  5. Interactive legend — unchecking a series hides its line
 *  6. Legend labels      — dataLabel is preferred over dataKey
 *  7. tooltipType        — none / single / multiple render without crashing
 *  8. Reference lines    — x / y reference lines render
 *  9. Thresholds         — a threshold gradient def is emitted for the line
 * 10. Predictive charts  — each predictive series renders an actual + predicted line
 * 11. Optional props     — dots / domain / gridLineCount / chartWidth smoke render
 * 12. Default palette    — omitted line stroke falls back to dataVis palette colors
 *
 * recharts is redirected to src/__mocks__/recharts.tsx via jest moduleNameMapper,
 * so the assertions target the lightweight stub DOM (data-testid="recharts-*").
 */

import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { createTheme, ThemeProvider } from '@mui/material';

import { LineChart } from '../core/LineChart/LineChart';
import { LineChartProps } from '../core/LineChart/types';
import { dataVisLightColors } from '../tokens';

const theme = createTheme();

/** Render inside ThemeProvider so MUI hooks (useTheme / useColorScheme) resolve. */
const wrap = (ui: React.ReactElement): ReturnType<typeof render> =>
    render(<ThemeProvider theme={theme}>{ui}</ThemeProvider>);

// ---------------------------------------------------------------------------
// Shared fixtures
// ---------------------------------------------------------------------------

const data = [
    { month: 'Jan', usage: 40, cost: 20 },
    { month: 'Feb', usage: 55, cost: 25 },
    { month: 'Mar', usage: 30, cost: 18 },
    { month: 'Apr', usage: 70, cost: 32 },
];

const singleLine: LineChartProps = {
    type: 'standard',
    xAxisKey: 'month',
    data,
    lines: [{ dataKey: 'usage', stroke: '#007bc1', dataLabel: 'Usage' }],
};

const twoLines: LineChartProps = {
    type: 'standard',
    xAxisKey: 'month',
    data,
    lines: [
        { dataKey: 'usage', stroke: '#007bc1', dataLabel: 'Usage' },
        { dataKey: 'cost', stroke: '#f0ad4e', dataLabel: 'Cost' },
    ],
};

describe('LineChart hover isolation', () => {
    it('updates legend and active-dot hover without committing the chart', () => {
        const onRender = jest.fn();
        wrap(
            <React.Profiler id="line-hover" onRender={onRender}>
                <LineChart {...twoLines} legendType="standard" tooltipType="none" />
            </React.Profiler>
        );
        const legend = screen.getByText('Cost').closest('[data-line-legend-index]')!;
        const root = legend.closest('[class*="BluiLineChart-root"]')!;
        const originalLine = screen.getAllByTestId('recharts-line')[0];
        onRender.mockClear();

        fireEvent.mouseEnter(legend);
        expect(root).toHaveAttribute('data-hovered-line', '1');
        fireEvent.mouseLeave(legend);
        expect(root).not.toHaveAttribute('data-hovered-line');
        fireEvent.mouseOver(screen.getAllByTestId('recharts-active-dot')[0]);
        expect(root).toHaveAttribute('data-hovered-line', '0');
        fireEvent.mouseLeave(root);
        expect(root).not.toHaveAttribute('data-hovered-line');
        expect(onRender).not.toHaveBeenCalled();
        expect(screen.getAllByTestId('recharts-line')[0]).toBe(originalLine);
    });

    it('updates the single-series tooltip without replacing the line', () => {
        wrap(<LineChart {...twoLines} tooltipType="single" />);
        const originalLine = screen.getAllByTestId('recharts-line')[0];
        fireEvent.mouseOver(screen.getAllByTestId('recharts-active-dot')[0]);
        expect(screen.getByTestId('recharts-tooltip')).toHaveTextContent('Usage');
        expect(screen.getAllByTestId('recharts-line')[0]).toBe(originalLine);
        fireEvent.mouseLeave(screen.getAllByTestId('recharts-active-dot')[0]);
        expect(screen.getByTestId('recharts-tooltip')).not.toHaveTextContent('Usage');
    });
});

// ---------------------------------------------------------------------------
// 1. Basic rendering
// ---------------------------------------------------------------------------

describe('LineChart — basic rendering', () => {
    it('renders without crashing with minimal props', () => {
        wrap(<LineChart {...singleLine} />);
        expect(screen.getByTestId('recharts-line-chart')).toBeInTheDocument();
    });

    it('renders one <Line> per data series', () => {
        wrap(<LineChart {...twoLines} />);
        expect(screen.getAllByTestId('recharts-line')).toHaveLength(2);
    });

    it('passes the dataset down to the chart', () => {
        wrap(<LineChart {...singleLine} />);
        expect(screen.getByTestId('recharts-line-chart')).toHaveAttribute('data-items', String(data.length));
    });

    it('renders the x and y axes', () => {
        wrap(<LineChart {...singleLine} />);
        expect(screen.getByTestId('recharts-x-axis')).toBeInTheDocument();
        expect(screen.getByTestId('recharts-y-axis')).toBeInTheDocument();
    });
});

// ---------------------------------------------------------------------------
// 2. Empty / missing data
// ---------------------------------------------------------------------------

describe('LineChart — empty state', () => {
    it('renders "No Data Available" when data is an empty array', () => {
        wrap(<LineChart {...singleLine} data={[]} />);
        expect(screen.getByText('No Data Available')).toBeInTheDocument();
        expect(screen.queryByTestId('recharts-line-chart')).not.toBeInTheDocument();
    });

    it('renders "No Data Available" when data is undefined', () => {
        wrap(<LineChart {...singleLine} data={undefined as unknown as typeof data} />);
        expect(screen.getByText('No Data Available')).toBeInTheDocument();
    });
});

// ---------------------------------------------------------------------------
// 3. Sizes
// ---------------------------------------------------------------------------

describe('LineChart — sizes', () => {
    it.each(['small', 'medium', 'large'] as const)('renders %s size with the matching className', (size) => {
        const { container } = wrap(<LineChart {...singleLine} size={size} />);
        expect(container.querySelector(`.${size}Axis`)).toBeInTheDocument();
        expect(screen.getByTestId('recharts-line-chart')).toBeInTheDocument();
    });
});

// ---------------------------------------------------------------------------
// 4. Legend types
// ---------------------------------------------------------------------------

describe('LineChart — legend types', () => {
    it('legendType=none does not render legend labels', () => {
        wrap(<LineChart {...twoLines} legendType="none" />);
        expect(screen.queryByText('Usage')).not.toBeInTheDocument();
        expect(screen.queryByText('Cost')).not.toBeInTheDocument();
    });

    it('legendType=standard renders legend labels', () => {
        wrap(<LineChart {...twoLines} legendType="standard" />);
        expect(screen.getByText('Usage')).toBeInTheDocument();
        expect(screen.getByText('Cost')).toBeInTheDocument();
    });

    it('legendType=interactive renders a checkbox per series', () => {
        wrap(<LineChart {...twoLines} legendType="interactive" />);
        expect(screen.getAllByRole('checkbox')).toHaveLength(2);
        expect(screen.getByText('Usage')).toBeInTheDocument();
        expect(screen.getByText('Cost')).toBeInTheDocument();
    });
});

// ---------------------------------------------------------------------------
// 5. Interactive legend behaviour
// ---------------------------------------------------------------------------

describe('LineChart — interactive legend', () => {
    it('checkboxes are checked by default', () => {
        wrap(<LineChart {...twoLines} legendType="interactive" />);
        screen.getAllByRole('checkbox').forEach((cb) => expect(cb).toBeChecked());
    });

    it('unchecking a series removes its line from the chart', () => {
        wrap(<LineChart {...twoLines} legendType="interactive" />);
        expect(screen.getAllByTestId('recharts-line')).toHaveLength(2);

        fireEvent.click(screen.getAllByRole('checkbox')[0]);

        expect(screen.getAllByTestId('recharts-line')).toHaveLength(1);
        expect(screen.getByTestId('recharts-line')).toHaveAttribute('data-datakey', 'cost');
    });
});

// ---------------------------------------------------------------------------
// 6. Legend labels — dataLabel preferred over dataKey
// ---------------------------------------------------------------------------

describe('LineChart — legend labels', () => {
    it('falls back to dataKey when dataLabel is not provided', () => {
        wrap(
            <LineChart
                type="standard"
                xAxisKey="month"
                data={data}
                legendType="standard"
                lines={[{ dataKey: 'usage', stroke: '#007bc1' }]}
            />
        );
        expect(screen.getByText('usage')).toBeInTheDocument();
    });
});

// ---------------------------------------------------------------------------
// 7. tooltipType
// ---------------------------------------------------------------------------

describe('LineChart — tooltipType', () => {
    it.each(['none', 'single', 'multiple'] as const)('renders with tooltipType=%s', (tooltipType) => {
        wrap(<LineChart {...twoLines} tooltipType={tooltipType} />);
        expect(screen.getByTestId('recharts-line-chart')).toBeInTheDocument();
    });
});

// ---------------------------------------------------------------------------
// 8. Reference lines
// ---------------------------------------------------------------------------

describe('LineChart — reference lines', () => {
    it('renders x and y reference lines', () => {
        wrap(
            <LineChart
                {...singleLine}
                xReferenceLines={[{ value: 'Feb', label: 'Target', style: 'text' }]}
                yReferenceLines={[{ value: 50, label: 'Limit', style: 'chip' }]}
            />
        );
        expect(screen.getAllByTestId('recharts-reference-line')).toHaveLength(2);
    });

    it('renders no reference lines by default', () => {
        wrap(<LineChart {...singleLine} />);
        expect(screen.queryByTestId('recharts-reference-line')).not.toBeInTheDocument();
    });

    it('renders text and chip reference labels', () => {
        wrap(
            <LineChart
                {...singleLine}
                xReferenceLines={[{ value: 'Feb', label: 'Target', style: 'text' }]}
                yReferenceLines={[{ value: 50, label: 'limit', style: 'chip' }]}
            />
        );

        expect(screen.getByText('Target')).toBeInTheDocument();
        expect(screen.getByText('LIMIT')).toBeInTheDocument();
    });
});

// ---------------------------------------------------------------------------
// 9. Thresholds
// ---------------------------------------------------------------------------

describe('LineChart — thresholds', () => {
    it('emits a threshold gradient definition for the line', () => {
        const { container } = wrap(<LineChart {...singleLine} thresholds={[{ ifAbove: 50, color: '#ca3c3d' }]} />);
        expect(container.querySelector('linearGradient#lineThresholdGradient-usage')).toBeInTheDocument();
    });

    it('sanitizes dataKeys with spaces in the gradient id', () => {
        const spaced = [
            { month: 'Jan', 'Legend 1': 40 },
            { month: 'Feb', 'Legend 1': 60 },
        ];
        const { container } = wrap(
            <LineChart
                type="standard"
                xAxisKey="month"
                data={spaced}
                thresholds={[{ ifAbove: 50, color: '#ca3c3d' }]}
                lines={[{ dataKey: 'Legend 1', stroke: '#007bc1' }]}
            />
        );
        expect(container.querySelector('linearGradient#lineThresholdGradient-Legend-1')).toBeInTheDocument();
    });

    it('uses a gradient stroke URL and renders a threshold active dot', () => {
        wrap(<LineChart {...singleLine} thresholds={[{ ifAbove: 50, color: '#ca3c3d' }]} />);

        const line = screen.getByTestId('recharts-line');
        expect(line).toHaveAttribute('data-stroke', 'url(#lineThresholdGradient-usage)');
        expect(screen.getByTestId('recharts-dot')).toBeInTheDocument();
    });
});

// ---------------------------------------------------------------------------
// 10. Predictive charts
// ---------------------------------------------------------------------------

describe('LineChart — predictive', () => {
    const predictiveData = [
        {
            actual: [
                { time: 'Mon', value: 10 },
                { time: 'Tue', value: 20 },
            ],
            predicted: [
                { time: 'Tue', value: 20 },
                { time: 'Wed', value: 28 },
            ],
        },
    ];

    const predictiveProps: LineChartProps = {
        type: 'predictive',
        xAxisKey: 'time',
        yAxisKey: 'value',
        data: predictiveData,
        lines: [
            {
                dataKey: 'value',
                dataKey1: 'actual',
                dataKey2: 'predicted',
                dataLabel1: 'Actual',
                dataLabel2: 'Predicted',
                stroke: '#007bc1',
            },
        ],
    };

    it('renders an actual and a predicted line per predictive series', () => {
        wrap(<LineChart {...predictiveProps} />);
        expect(screen.getAllByTestId('recharts-line')).toHaveLength(2);
    });

    it('names the two predictive lines after their data labels', () => {
        wrap(<LineChart {...predictiveProps} />);
        const names = screen.getAllByTestId('recharts-line').map((n) => n.getAttribute('data-name'));
        expect(names).toEqual(expect.arrayContaining(['Actual', 'Predicted']));
    });
});

// ---------------------------------------------------------------------------
// 11. Optional props — smoke renders
// ---------------------------------------------------------------------------

describe('LineChart — optional props', () => {
    it('renders with dots enabled', () => {
        wrap(<LineChart {...singleLine} dots={true} />);
        expect(screen.getByTestId('recharts-line-chart')).toBeInTheDocument();
    });

    it('renders with an explicit yAxisDomain', () => {
        wrap(<LineChart {...singleLine} yAxisDomain={[0, 100]} />);
        expect(screen.getByTestId('recharts-line-chart')).toBeInTheDocument();
    });

    it('renders with useMinMaxDomain', () => {
        wrap(<LineChart {...singleLine} useMinMaxDomain={true} />);
        expect(screen.getByTestId('recharts-line-chart')).toBeInTheDocument();
    });

    it('renders with a custom gridLineCount', () => {
        wrap(<LineChart {...singleLine} gridLineCount={6} />);
        expect(screen.getByTestId('recharts-line-chart')).toBeInTheDocument();
    });

    it('renders with a custom chartWidth', () => {
        wrap(<LineChart {...singleLine} chartWidth={640} />);
        expect(screen.getByTestId('recharts-line-chart')).toBeInTheDocument();
    });

    it('renders with a custom lineWidth and yAxisUnit', () => {
        wrap(<LineChart {...singleLine} lineWidth={4} yAxisUnit="kWh" />);
        expect(screen.getByTestId('recharts-line-chart')).toBeInTheDocument();
    });

    it('passes explicit yAxisDomain to YAxis', () => {
        wrap(<LineChart {...singleLine} yAxisDomain={[0, 100]} />);
        expect(screen.getByTestId('recharts-y-axis')).toHaveAttribute('data-domain', '[0,100]');
    });

    it('uses computed min/max domain when useMinMaxDomain=true', () => {
        wrap(<LineChart {...singleLine} useMinMaxDomain={true} />);
        expect(screen.getByTestId('recharts-y-axis')).toHaveAttribute('data-domain', '[30,70]');
    });

    it('passes gridLineCount as y-axis tickCount', () => {
        wrap(<LineChart {...singleLine} gridLineCount={6} />);
        expect(screen.getByTestId('recharts-y-axis')).toHaveAttribute('data-tick-count', '6');
    });

    it('uses dashed x-axis when any line has a negative value', () => {
        const negativeData = [
            { month: 'Jan', usage: 10 },
            { month: 'Feb', usage: -5 },
        ];

        wrap(
            <LineChart
                type="standard"
                xAxisKey="month"
                data={negativeData}
                lines={[{ dataKey: 'usage', stroke: '#007bc1', dataLabel: 'Usage' }]}
            />
        );

        expect(screen.getByTestId('recharts-x-axis')).toHaveAttribute('data-stroke-dasharray', '3 3');
    });
});

// ---------------------------------------------------------------------------
// 12. Default palette fallback (stroke omitted)
// ---------------------------------------------------------------------------

describe('LineChart — default palette fallback', () => {
    it('uses the first light palette color when a single line omits stroke', () => {
        wrap(
            <LineChart
                type="standard"
                xAxisKey="month"
                data={data}
                lines={[{ dataKey: 'usage', dataLabel: 'Usage' }]}
            />
        );

        const line = screen.getByTestId('recharts-line');
        expect(line).toHaveAttribute('data-stroke', dataVisLightColors[0]);
    });

    it('assigns palette colors by line index when multiple lines omit stroke', () => {
        wrap(
            <LineChart
                type="standard"
                xAxisKey="month"
                data={data}
                lines={[
                    { dataKey: 'usage', dataLabel: 'Usage' },
                    { dataKey: 'cost', dataLabel: 'Cost' },
                ]}
            />
        );

        const lines = screen.getAllByTestId('recharts-line');
        expect(lines[0]).toHaveAttribute('data-stroke', dataVisLightColors[0]);
        expect(lines[1]).toHaveAttribute('data-stroke', dataVisLightColors[1]);
    });

    it('keeps explicit stroke while still using palette fallback for undefined stroke', () => {
        wrap(
            <LineChart
                type="standard"
                xAxisKey="month"
                data={data}
                lines={[
                    { dataKey: 'usage', stroke: '#111111', dataLabel: 'Usage' },
                    { dataKey: 'cost', dataLabel: 'Cost' },
                ]}
            />
        );

        const lines = screen.getAllByTestId('recharts-line');
        expect(lines[0]).toHaveAttribute('data-stroke', '#111111');
        expect(lines[1]).toHaveAttribute('data-stroke', dataVisLightColors[1]);
    });
});

// ---------------------------------------------------------------------------
// 13. Additional behavior coverage
// ---------------------------------------------------------------------------

describe('LineChart — additional behavior coverage', () => {
    it('renders single-series tooltip content after active dot hover', () => {
        wrap(<LineChart {...singleLine} tooltipType="single" />);

        fireEvent.mouseOver(screen.getByTestId('recharts-active-dot'));

        expect(screen.getByText('Usage')).toBeInTheDocument();
        expect(screen.getAllByText('Jan').length).toBeGreaterThan(0);
    });

    it('configures predictive x-axis scale and intervals', () => {
        const predictiveData = [
            {
                actual: [
                    { time: 'Mon', value: 10 },
                    { time: 'Tue', value: 20 },
                ],
                predicted: [
                    { time: 'Tue', value: 20 },
                    { time: 'Wed', value: 28 },
                ],
            },
        ];

        wrap(
            <LineChart
                type="predictive"
                xAxisKey="time"
                yAxisKey="value"
                data={predictiveData}
                lines={[
                    {
                        dataKey: 'value',
                        dataKey1: 'actual',
                        dataKey2: 'predicted',
                        dataLabel1: 'Actual',
                        dataLabel2: 'Predicted',
                    },
                ]}
            />
        );

        const xAxis = screen.getByTestId('recharts-x-axis');
        expect(xAxis).toHaveAttribute('data-scale', 'auto');
        expect(xAxis).toHaveAttribute('data-interval', 'preserveStartEnd');
        expect(xAxis).toHaveAttribute('data-min-tick-gap', '60');
    });
});
