/**
 * GaugeChart unit tests
 *
 * Coverage:
 *  1. Basic rendering    — component mounts without crashing, exposes root test id
 *  2. Value display      — normalized value shown, clamped to [min, max]
 *  3. showValue          — value text hidden when showValue=false
 *  4. Unit               — suffix / prefix placement, unit omitted when not provided
 *  5. above / below      — custom aboveValue and belowValue content render
 *  6. Thresholds         — scale variant renders boundary labels; info variant renders the icon
 *  7. showUnitInScaleLabels — unit appended to boundary labels in scale variant
 *  8. Angle clamping     — out-of-range startAngle still renders (smoke)
 */

import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { createTheme, ThemeProvider } from '@mui/material';

jest.mock('@mui/icons-material/InfoOutlined', () => {
    const mockModule = {
        default: ((): React.ForwardRefExoticComponent<Record<string, unknown>> =>
            React.forwardRef((props: Record<string, unknown>, ref: unknown) =>
                React.createElement('svg', { 'data-testid': 'InfoOutlinedIcon', ref, ...props })
            ))(),
    };
    Object.defineProperty(mockModule, '__esModule', { value: true });
    return mockModule;
});

import GaugeChart from '../core/GaugeChart/GaugeChart';
import { GaugeThreshold } from '../core/GaugeChart/types';

const theme = createTheme();

/** Render inside ThemeProvider so MUI hooks (useTheme) resolve. */
const wrap = (ui: React.ReactElement): ReturnType<typeof render> =>
    render(<ThemeProvider theme={theme}>{ui}</ThemeProvider>);

// ---------------------------------------------------------------------------
// Shared fixtures
// ---------------------------------------------------------------------------

const thresholds: GaugeThreshold[] = [
    { ifBelow: 60, color: '#ca3c3d' },
    { ifBelow: 80, color: '#f0ad4e' },
    { color: '#39a24a' },
];

// ---------------------------------------------------------------------------
// 1. Basic rendering
// ---------------------------------------------------------------------------

describe('GaugeChart — basic rendering', () => {
    it('renders without crashing with minimal props', () => {
        wrap(<GaugeChart value={75} />);
        expect(screen.getByTestId('blui-gauge-chart-root')).toBeInTheDocument();
    });

    it('renders with a full set of optional props', () => {
        wrap(
            <GaugeChart
                value={45}
                min={0}
                max={100}
                unit="kW"
                color="#007bc1"
                arcBackgroundColor="#e0e0e0"
                arcThickness={20}
                startAngle={200}
            />
        );
        expect(screen.getByTestId('blui-gauge-chart-root')).toBeInTheDocument();
    });
});

// ---------------------------------------------------------------------------
// 2. Value display + clamping
// ---------------------------------------------------------------------------

describe('GaugeChart — value display', () => {
    it('shows the value text', () => {
        wrap(<GaugeChart value={45} />);
        expect(screen.getByText('45')).toBeInTheDocument();
    });

    it('clamps a value above max down to max', () => {
        wrap(<GaugeChart value={150} min={0} max={100} />);
        expect(screen.getByText('100')).toBeInTheDocument();
        expect(screen.queryByText('150')).not.toBeInTheDocument();
    });

    it('clamps a value below min up to min', () => {
        wrap(<GaugeChart value={-20} min={0} max={100} />);
        expect(screen.getByText('0')).toBeInTheDocument();
        expect(screen.queryByText('-20')).not.toBeInTheDocument();
    });

    it('formats large values with locale separators', () => {
        wrap(<GaugeChart value={3452} min={0} max={5000} />);
        expect(screen.getByText('3,452')).toBeInTheDocument();
    });
});

// ---------------------------------------------------------------------------
// 3. showValue
// ---------------------------------------------------------------------------

describe('GaugeChart — showValue', () => {
    it('hides the value text when showValue=false', () => {
        wrap(<GaugeChart value={45} showValue={false} />);
        expect(screen.queryByText('45')).not.toBeInTheDocument();
    });
});

// ---------------------------------------------------------------------------
// 4. Unit prefix / suffix
// ---------------------------------------------------------------------------

describe('GaugeChart — unit', () => {
    it('renders the unit as a suffix by default', () => {
        wrap(<GaugeChart value={45} unit="kW" />);
        expect(screen.getByText('45')).toBeInTheDocument();
        expect(screen.getByText('kW')).toBeInTheDocument();
    });

    it('renders the unit as a prefix when unitPrefix is true', () => {
        wrap(<GaugeChart value={45} unit="$" unitPrefix />);
        expect(screen.getByText('45')).toBeInTheDocument();
        expect(screen.getByText('$')).toBeInTheDocument();
    });

    it('does not render a unit element when unit is omitted', () => {
        wrap(<GaugeChart value={45} />);
        expect(screen.queryByText('kW')).not.toBeInTheDocument();
    });
});

// ---------------------------------------------------------------------------
// 5. above / below value content
// ---------------------------------------------------------------------------

describe('GaugeChart — above / below value', () => {
    it('renders aboveValue content', () => {
        wrap(<GaugeChart value={45} aboveValue={<span>Above</span>} />);
        expect(screen.getByText('Above')).toBeInTheDocument();
    });

    it('renders belowValue content', () => {
        wrap(<GaugeChart value={45} belowValue={<span>Below</span>} />);
        expect(screen.getByText('Below')).toBeInTheDocument();
    });
});

// ---------------------------------------------------------------------------
// 6. Thresholds
// ---------------------------------------------------------------------------

describe('GaugeChart — thresholds', () => {
    it('scale variant renders boundary labels (min, boundaries, max)', () => {
        wrap(<GaugeChart value={45} min={0} max={100} thresholds={thresholds} thresholdLabelVariant="scale" />);
        expect(screen.getByText('60')).toBeInTheDocument();
        expect(screen.getByText('80')).toBeInTheDocument();
        expect(screen.getByText('100')).toBeInTheDocument();
    });

    it('info variant renders the info icon when tooltipText is provided', () => {
        wrap(<GaugeChart value={45} thresholds={thresholds} thresholdLabelVariant="info" tooltipText="Zone details" />);
        expect(screen.getByTestId('InfoOutlinedIcon')).toBeInTheDocument();
    });

    it('info variant does not render boundary labels', () => {
        wrap(
            <GaugeChart
                value={45}
                min={0}
                max={100}
                thresholds={thresholds}
                thresholdLabelVariant="info"
                tooltipText="Zone details"
            />
        );
        expect(screen.queryByText('60')).not.toBeInTheDocument();
        expect(screen.queryByText('80')).not.toBeInTheDocument();
    });
});

// ---------------------------------------------------------------------------
// 7. showUnitInScaleLabels
// ---------------------------------------------------------------------------

describe('GaugeChart — showUnitInScaleLabels', () => {
    it('appends the unit to boundary labels when enabled', () => {
        wrap(
            <GaugeChart
                value={45}
                min={0}
                max={100}
                unit="kW"
                showUnitInScaleLabels
                thresholds={thresholds}
                thresholdLabelVariant="scale"
            />
        );
        expect(screen.getByText('60 kW')).toBeInTheDocument();
        expect(screen.getByText('80 kW')).toBeInTheDocument();
    });

    it('leaves boundary labels unitless when disabled', () => {
        wrap(
            <GaugeChart value={45} min={0} max={100} unit="kW" thresholds={thresholds} thresholdLabelVariant="scale" />
        );
        expect(screen.getByText('60')).toBeInTheDocument();
        expect(screen.queryByText('60 kW')).not.toBeInTheDocument();
    });
});

// ---------------------------------------------------------------------------
// 8. Angle clamping (smoke)
// ---------------------------------------------------------------------------

describe('GaugeChart — angle clamping', () => {
    it('renders without crashing when startAngle is out of range', () => {
        wrap(<GaugeChart value={45} startAngle={300} />);
        expect(screen.getByTestId('blui-gauge-chart-root')).toBeInTheDocument();
    });
});
