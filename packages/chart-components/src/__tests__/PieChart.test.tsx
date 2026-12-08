/**
 * PieChart unit tests
 *
 * Coverage:
 *  1. Basic rendering      — component mounts without crashing
 *  2. Variants             — pie vs ring, ring center label logic
 *  3. Legend visibility    — left / right / none
 *  4. legendValueOrientation + showLegendValue/showLegendPercentage
 *  5. Legend item display  — names, values, percentages shown correctly
 *  6. maxSlices            — cap + clamp negatives to 0
 *  7. maxLegendItems       — cap legend independently of slices, clamp negatives
 *  8. formatLegendLabel    — custom label / undefined fallback
 *  9. formatLegendValue    — custom value / null hides value
 * 10. formatLegendPercentage — custom pct / null hides percentage
 * 11. sliceValueAccessor   — total re-computed from accessor
 * 12. Ring center overrides — centralValue / centralUnit / centralUnitPrefix / hideCentralValue
 * 13. Sizes               — small / medium / large don't crash
 * 14. Edge cases          — empty data, single item
 */

import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { createTheme, ThemeProvider } from '@mui/material';

import { PieChart } from '../core/PieChart/PieChart';

const theme = createTheme();

/** Render inside ThemeProvider so MUI hooks resolve. */
const wrap = (ui: React.ReactElement): ReturnType<typeof render> =>
    render(<ThemeProvider theme={theme}>{ui}</ThemeProvider>);

// ---------------------------------------------------------------------------
// Shared fixtures
// ---------------------------------------------------------------------------

const data = [
    { name: 'Electric Grid', value: 5520, unit: 'kWh' },
    { name: 'Solar Panels', value: 3000, unit: 'kWh' },
    { name: 'xStorage', value: 1920, unit: 'kWh' },
    { name: 'EV Chargers', value: 1200, unit: 'kWh' },
    { name: 'Other Loads', value: 360, unit: 'kWh' },
];

const singleItem = [{ name: 'Only One', value: 100, unit: 'W' }];
const manyItems = Array.from({ length: 13 }, (_, i) => ({
    name: `Source ${i + 1}`,
    value: 1000 - i * 10,
    unit: 'kWh',
}));

// ---------------------------------------------------------------------------
// 1. Basic rendering
// ---------------------------------------------------------------------------

describe('PieChart — basic rendering', () => {
    it('renders without crashing with minimal data', async () => {
        wrap(<PieChart data={data} />);
        expect(await screen.findByTestId('pie-chart')).toBeInTheDocument();
    });

    it('renders with all optional pie props supplied', async () => {
        wrap(
            <PieChart
                data={data}
                size="large"
                legendPosition="right"
                variant="pie"
                legendValueOrientation="horizontal"
                tooltip={true}
            />
        );
        expect(await screen.findByTestId('pie-chart')).toBeInTheDocument();
    });

    it('renders with all optional ring props supplied', async () => {
        wrap(
            <PieChart
                data={data}
                size="large"
                legendPosition="right"
                variant="ring"
                legendValueOrientation="vertical"
                showLegendPercentage={true}
                tooltip={false}
                centralValue="Custom"
                centralUnit="kWh"
                centralUnitPrefix={true}
            />
        );
        expect(await screen.findByTestId('pie-chart')).toBeInTheDocument();
    });

    it('renders without tooltip when tooltip=false', async () => {
        wrap(<PieChart data={data} tooltip={false} />);
        expect(await screen.findByTestId('pie-chart')).toBeInTheDocument();
    });
});

describe('PieChart hover isolation', () => {
    it.each(['pie', 'ring'] as const)('does not rerender the %s chart for slice hover', (variant) => {
        const onRender = jest.fn();
        const { container } = wrap(
            <React.Profiler id={`pie-hover-${variant}`} onRender={onRender}>
                <PieChart data={data} variant={variant} />
            </React.Profiler>
        );
        const root = screen.getByTestId('pie-chart');
        const chartNode = screen.getByTestId('recharts-pie');
        const slices = screen.getAllByTestId('recharts-cell');
        const legendItem = screen.getByText('Electric Grid').closest('[data-pie-legend-index]')!;
        onRender.mockClear();

        fireEvent.mouseOver(chartNode);
        expect(root).toHaveAttribute('data-hovered-slice', '1');
        fireEvent.mouseLeave(chartNode);
        expect(root).not.toHaveAttribute('data-hovered-slice');

        fireEvent.mouseEnter(legendItem);
        expect(root).toHaveAttribute('data-hovered-slice', '0');
        fireEvent.mouseLeave(legendItem);
        expect(root).not.toHaveAttribute('data-hovered-slice');

        expect(onRender).not.toHaveBeenCalled();
        expect(screen.getAllByTestId('recharts-cell')).toEqual(slices);
        expect(container.querySelectorAll('[data-pie-legend-index]')).toHaveLength(data.length);
    });

    it.each(['left', 'right'] as const)('isolates legend hover with %s-side legend', (legendPosition) => {
        const onRender = jest.fn();
        const { container } = wrap(
            <React.Profiler id={`pie-legend-${legendPosition}`} onRender={onRender}>
                <PieChart data={data} legendPosition={legendPosition} />
            </React.Profiler>
        );
        const root = screen.getByTestId('pie-chart');
        const legendItem = screen.getByText('Solar Panels').closest('[data-pie-legend-index]')!;
        const originalSlice = container.querySelector('[data-pie-slice="2"]');
        onRender.mockClear();

        fireEvent.mouseEnter(legendItem);
        expect(root).toHaveAttribute('data-hovered-slice', '1');
        expect(onRender).not.toHaveBeenCalled();
        expect(container.querySelector('[data-pie-slice="2"]')).toBe(originalSlice);
    });
});

// ---------------------------------------------------------------------------
// 2. Variants — pie vs ring
// ---------------------------------------------------------------------------

describe('PieChart — variants', () => {
    it('pie variant: does not render ring center label', () => {
        const total = data.reduce((s, d) => s + d.value, 0);
        wrap(<PieChart data={data} variant="pie" />);
        expect(screen.queryByText(total.toLocaleString())).not.toBeInTheDocument();
    });

    it('ring variant: counts up to the auto-computed total as center label', async () => {
        const total = data.reduce((s, d) => s + d.value, 0);
        wrap(<PieChart data={data} variant="ring" />);
        expect(await screen.findByText(total.toLocaleString(), {}, { timeout: 2000 })).toBeInTheDocument();
    });

    it('ring variant: renders unit from data[0].unit in center', () => {
        wrap(<PieChart data={data} variant="ring" />);
        // unit appears at least once (may also appear in legend rows)
        expect(screen.getAllByText('kWh').length).toBeGreaterThan(0);
    });
});

// ---------------------------------------------------------------------------
// 3. Legend visibility
// ---------------------------------------------------------------------------

describe('PieChart — legend visibility', () => {
    it('legend=right shows item names', () => {
        wrap(<PieChart data={data} legendPosition="right" />);
        expect(screen.getByText('Electric Grid')).toBeInTheDocument();
    });

    it('legend=left shows item names', () => {
        wrap(<PieChart data={data} legendPosition="left" />);
        expect(screen.getByText('Electric Grid')).toBeInTheDocument();
    });

    it('legend=none hides all item names', () => {
        wrap(<PieChart data={data} legendPosition="none" />);
        expect(screen.queryByText('Electric Grid')).not.toBeInTheDocument();
    });

    it('all data names appear in legend by default', () => {
        wrap(<PieChart data={data} />);
        data.forEach(({ name }) => expect(screen.getByText(name)).toBeInTheDocument());
    });
});

// ---------------------------------------------------------------------------
// 4. legendValueOrientation + showLegendValue/showLegendPercentage
// ---------------------------------------------------------------------------

describe('PieChart — legend value/percentage controls', () => {
    it('showLegendValue=false + legendValueOrientation=null + showLegendPercentage=false: item values are not shown', () => {
        wrap(
            <PieChart data={data} showLegendValue={false} legendValueOrientation={null} showLegendPercentage={false} />
        );
        // item values like '5,520' should not be in the DOM
        expect(screen.queryByText('5,520')).not.toBeInTheDocument();
    });

    it('legendValueOrientation omitted: item values are not shown', () => {
        wrap(<PieChart data={data} />);
        // item values like '5,520' should not be in the DOM
        expect(screen.queryByText('5,520')).not.toBeInTheDocument();
    });

    it('legendValueOrientation=horizontal: item values are shown', () => {
        wrap(<PieChart data={data} legendValueOrientation="horizontal" showLegendValue={true} />);
        expect(screen.getByText('5,520')).toBeInTheDocument();
    });

    it('legendValueOrientation=vertical: item values are shown', () => {
        wrap(<PieChart data={data} legendValueOrientation="vertical" showLegendValue={true} />);
        expect(screen.getByText('5,520')).toBeInTheDocument();
    });

    it('legendValueOrientation=horizontal: percentage is shown', () => {
        wrap(<PieChart data={data} legendValueOrientation="horizontal" showLegendPercentage={true} />);
        // 5520 / 12000 ≈ 46%
        expect(screen.getByText('46')).toBeInTheDocument();
        expect(screen.getAllByText('%').length).toBeGreaterThan(0);
    });

    it('showLegendPercentage=true: percentage row is shown in vertical mode', () => {
        wrap(<PieChart data={data} legendValueOrientation="vertical" showLegendPercentage={true} />);
        expect(screen.getAllByText('%').length).toBeGreaterThan(0);
    });

    it('showLegendPercentage=false: no percentage shown in vertical mode', () => {
        wrap(<PieChart data={data} legendValueOrientation="vertical" showLegendPercentage={false} />);
        expect(screen.queryAllByText('%')).toHaveLength(0);
    });
});

// ---------------------------------------------------------------------------
// 5. Legend item display — values and percentages
// ---------------------------------------------------------------------------

describe('PieChart — legend item display', () => {
    it('displays all item values in horizontal mode', () => {
        wrap(<PieChart data={data} legendValueOrientation="horizontal" showLegendValue={true} />);
        expect(screen.getByText('5,520')).toBeInTheDocument();
        expect(screen.getByText('3,000')).toBeInTheDocument();
        expect(screen.getByText('1,920')).toBeInTheDocument();
        expect(screen.getByText('1,200')).toBeInTheDocument();
        expect(screen.getByText('360')).toBeInTheDocument();
    });

    it('displays unit for each value in horizontal mode', () => {
        wrap(<PieChart data={data} legendValueOrientation="horizontal" showLegendValue={true} />);
        const units = screen.getAllByText('kWh');
        // 5 data items × 1 kWh each
        expect(units.length).toBeGreaterThanOrEqual(5);
    });

    it('left + vertical + percentage-only: shows percentage and hides values', () => {
        wrap(
            <PieChart
                data={data}
                legendPosition="left"
                legendValueOrientation="vertical"
                showLegendPercentage={true}
                showLegendValue={false}
            />
        );
        expect(screen.queryByText('5,520')).not.toBeInTheDocument();
        expect(screen.getByText('46')).toBeInTheDocument();
    });

    it('left + vertical + value-only: shows values and hides percentage', () => {
        wrap(
            <PieChart
                data={data}
                legendPosition="left"
                legendValueOrientation="vertical"
                showLegendValue={true}
                showLegendPercentage={false}
            />
        );
        expect(screen.getByText('5,520')).toBeInTheDocument();
        expect(screen.queryAllByText('%')).toHaveLength(0);
    });

    it('left + vertical + labels-only uses default vertical legend branch', () => {
        wrap(
            <PieChart
                data={data}
                legendPosition="left"
                legendValueOrientation="vertical"
                showLegendValue={false}
                showLegendPercentage={false}
            />
        );
        expect(screen.getByText('Electric Grid')).toBeInTheDocument();
        expect(screen.queryByText('5,520')).not.toBeInTheDocument();
    });

    it('left + vertical + value and percentage renders both metadata rows', () => {
        wrap(
            <PieChart
                data={data}
                legendPosition="left"
                legendValueOrientation="vertical"
                showLegendValue={true}
                showLegendPercentage={true}
            />
        );
        expect(screen.getByText('5,520')).toBeInTheDocument();
        expect(screen.getByText('46')).toBeInTheDocument();
        expect(screen.getAllByText('%').length).toBeGreaterThan(0);
    });

    it('left + horizontal + many items uses grid path and renders percentage-only', () => {
        wrap(
            <PieChart
                data={manyItems}
                legendPosition="left"
                legendValueOrientation="horizontal"
                showLegendPercentage={true}
                showLegendValue={false}
            />
        );
        expect(screen.getByText('Source 1')).toBeInTheDocument();
        expect(screen.queryByText('1,000')).not.toBeInTheDocument();
        expect(screen.getAllByText('%').length).toBeGreaterThan(0);
    });

    it('left + horizontal + many items uses grid path and renders value-only', () => {
        wrap(
            <PieChart
                data={manyItems}
                legendPosition="left"
                legendValueOrientation="horizontal"
                showLegendValue={true}
                showLegendPercentage={false}
            />
        );
        expect(screen.getByText('1,000')).toBeInTheDocument();
        expect(screen.queryAllByText('%')).toHaveLength(0);
    });

    it('left + horizontal + small data uses wrap path and renders percentage-only', () => {
        wrap(
            <PieChart
                data={data}
                legendPosition="left"
                legendValueOrientation="horizontal"
                showLegendPercentage={true}
                showLegendValue={false}
            />
        );
        expect(screen.queryByText('5,520')).not.toBeInTheDocument();
        expect(screen.getByText('46')).toBeInTheDocument();
    });

    it('left + horizontal + small data uses wrap path and renders value-only', () => {
        wrap(
            <PieChart
                data={data}
                legendPosition="left"
                legendValueOrientation="horizontal"
                showLegendValue={true}
                showLegendPercentage={false}
            />
        );
        expect(screen.getByText('5,520')).toBeInTheDocument();
        expect(screen.queryAllByText('%')).toHaveLength(0);
    });

    it('left + label-only + many items renders labels in multi-column default branch', () => {
        wrap(<PieChart data={manyItems} legendPosition="left" />);
        expect(screen.getByText('Source 1')).toBeInTheDocument();
        expect(screen.getByText('Source 13')).toBeInTheDocument();
    });

    it('right + vertical + percentage-only hides value row and still renders percentages', () => {
        wrap(
            <PieChart
                data={data}
                legendPosition="right"
                legendValueOrientation="vertical"
                showLegendPercentage={true}
                showLegendValue={false}
            />
        );
        expect(screen.queryByText('5,520')).not.toBeInTheDocument();
        expect(screen.getByText('46')).toBeInTheDocument();
    });

    it('right + vertical + value and percentage renders both rows', () => {
        wrap(
            <PieChart
                data={data}
                legendPosition="right"
                legendValueOrientation="vertical"
                showLegendValue={true}
                showLegendPercentage={true}
            />
        );
        expect(screen.getByText('5,520')).toBeInTheDocument();
        expect(screen.getByText('46')).toBeInTheDocument();
    });
});

// ---------------------------------------------------------------------------
// 6. maxSlices
// ---------------------------------------------------------------------------

describe('PieChart — maxSlices', () => {
    it('without maxSlices: all items appear in legend', () => {
        wrap(<PieChart data={data} />);
        data.forEach(({ name }) => expect(screen.getByText(name)).toBeInTheDocument());
    });

    it('maxSlices=2: only first 2 items appear in legend', () => {
        wrap(<PieChart data={data} maxSlices={2} />);
        expect(screen.getByText('Electric Grid')).toBeInTheDocument();
        expect(screen.getByText('Solar Panels')).toBeInTheDocument();
        expect(screen.queryByText('xStorage')).not.toBeInTheDocument();
        expect(screen.queryByText('EV Chargers')).not.toBeInTheDocument();
    });

    it('maxSlices=0: no items appear in legend', () => {
        wrap(<PieChart data={data} maxSlices={0} />);
        data.forEach(({ name }) => expect(screen.queryByText(name)).not.toBeInTheDocument());
    });

    it('maxSlices=-5: clamped to 0, no items appear in legend', () => {
        wrap(<PieChart data={data} maxSlices={-5} />);
        data.forEach(({ name }) => expect(screen.queryByText(name)).not.toBeInTheDocument());
    });

    it('maxSlices larger than data length: all items still appear', () => {
        wrap(<PieChart data={data} maxSlices={100} />);
        data.forEach(({ name }) => expect(screen.getByText(name)).toBeInTheDocument());
    });
});

// ---------------------------------------------------------------------------
// 7. maxLegendItems
// ---------------------------------------------------------------------------

describe('PieChart — maxLegendItems', () => {
    it('maxLegendItems=3: only first 3 names appear in legend', () => {
        wrap(<PieChart data={data} maxLegendItems={3} />);
        expect(screen.getByText('Electric Grid')).toBeInTheDocument();
        expect(screen.getByText('Solar Panels')).toBeInTheDocument();
        expect(screen.getByText('xStorage')).toBeInTheDocument();
        expect(screen.queryByText('EV Chargers')).not.toBeInTheDocument();
        expect(screen.queryByText('Other Loads')).not.toBeInTheDocument();
    });

    it('maxLegendItems=0: no legend items shown', () => {
        wrap(<PieChart data={data} maxLegendItems={0} />);
        data.forEach(({ name }) => expect(screen.queryByText(name)).not.toBeInTheDocument());
    });

    it('maxLegendItems=-3: clamped to 0, no legend items shown', () => {
        wrap(<PieChart data={data} maxLegendItems={-3} />);
        data.forEach(({ name }) => expect(screen.queryByText(name)).not.toBeInTheDocument());
    });

    it('maxLegendItems can cap legend below maxSlices count', () => {
        // 4 slices, but only 2 legend entries
        wrap(<PieChart data={data} maxSlices={4} maxLegendItems={2} />);
        expect(screen.getByText('Electric Grid')).toBeInTheDocument();
        expect(screen.getByText('Solar Panels')).toBeInTheDocument();
        expect(screen.queryByText('xStorage')).not.toBeInTheDocument();
    });
});

// ---------------------------------------------------------------------------
// 8. formatLegendLabel
// ---------------------------------------------------------------------------

describe('PieChart — formatLegendLabel', () => {
    it('renders custom label returned by formatLegendLabel', () => {
        const formatLegendLabel = ({ item }: { item: { name: string } }): string => item.name.toUpperCase();
        wrap(<PieChart data={data} formatLegendLabel={formatLegendLabel} />);
        expect(screen.getByText('ELECTRIC GRID')).toBeInTheDocument();
        expect(screen.queryByText('Electric Grid')).not.toBeInTheDocument();
    });

    it('falls back to item.name when formatLegendLabel returns undefined', () => {
        const formatLegendLabel = (): undefined => undefined;
        wrap(<PieChart data={data} formatLegendLabel={formatLegendLabel} />);
        expect(screen.getByText('Electric Grid')).toBeInTheDocument();
    });

    it('renders custom ReactNode label (with-index format)', () => {
        const formatLegendLabel = ({ item, index }: { item: { name: string }; index: number }): string =>
            `#${index + 1} ${item.name}`;
        wrap(<PieChart data={data} formatLegendLabel={formatLegendLabel} />);
        expect(screen.getByText('#1 Electric Grid')).toBeInTheDocument();
        expect(screen.getByText('#2 Solar Panels')).toBeInTheDocument();
    });
});

// ---------------------------------------------------------------------------
// 9. formatLegendValue
// ---------------------------------------------------------------------------

describe('PieChart — formatLegendValue', () => {
    it('renders custom value string', () => {
        const formatLegendValue = ({ item }: { item: { value: number } }): string =>
            `${(item.value / 1000).toFixed(1)} MWh`;
        wrap(
            <PieChart
                data={data}
                legendValueOrientation="horizontal"
                showLegendValue={true}
                formatLegendValue={formatLegendValue}
            />
        );
        expect(screen.getByText('5.5 MWh')).toBeInTheDocument();
    });

    it('hides value for items where formatLegendValue returns null', () => {
        // Return null for first item, normal for rest
        const formatLegendValue = ({ item }: { item: { value: number; name: string } }): string | null =>
            item.name === 'Electric Grid' ? null : item.value.toLocaleString();
        wrap(
            <PieChart
                data={data}
                legendValueOrientation="horizontal"
                showLegendValue={true}
                formatLegendValue={formatLegendValue}
            />
        );
        expect(screen.queryByText('5,520')).not.toBeInTheDocument();
        expect(screen.getByText('3,000')).toBeInTheDocument();
    });
});

// ---------------------------------------------------------------------------
// 10. formatLegendPercentage
// ---------------------------------------------------------------------------

describe('PieChart — formatLegendPercentage', () => {
    it('renders custom percentage string', () => {
        const formatLegendPercentage = ({ item, total }: { item: { value: number }; total: number }): string =>
            `${((item.value / total) * 100).toFixed(1)}%`;
        wrap(
            <PieChart
                data={data}
                legendValueOrientation="horizontal"
                showLegendPercentage={true}
                formatLegendPercentage={formatLegendPercentage}
            />
        );
        // 5520/12000 = 46.0%
        expect(screen.getByText('46.0%')).toBeInTheDocument();
    });

    it('hides percentage for items where formatLegendPercentage returns null', () => {
        const formatLegendPercentage = ({ item }: { item: { name: string } }): string | null =>
            item.name === 'Electric Grid' ? null : '50';
        wrap(
            <PieChart
                data={data}
                legendValueOrientation="horizontal"
                showLegendPercentage={true}
                formatLegendPercentage={formatLegendPercentage}
            />
        );
        // The first item's percentage is suppressed; others show '50'
        const fifties = screen.getAllByText('50');
        expect(fifties.length).toBe(data.length - 1);
    });
});

// ---------------------------------------------------------------------------
// 11. sliceValueAccessor
// ---------------------------------------------------------------------------

describe('PieChart — sliceValueAccessor', () => {
    it('uses accessor result for total when computing ring center', async () => {
        // Double every item's value → total = 24000
        const sliceValueAccessor = (item: { value: number }): number => item.value * 2;
        wrap(<PieChart data={data} variant="ring" sliceValueAccessor={sliceValueAccessor} />);
        expect(await screen.findByText('24,000', {}, { timeout: 2000 })).toBeInTheDocument();
    });

    it('does not crash when accessor returns 0 for all items', () => {
        const sliceValueAccessor = (): number => 0;
        wrap(<PieChart data={data} variant="ring" sliceValueAccessor={sliceValueAccessor} />);
        expect(screen.getByTestId('pie-chart')).toBeInTheDocument();
    });
});

// ---------------------------------------------------------------------------
// 12. Ring center overrides
// ---------------------------------------------------------------------------

describe('PieChart — ring center overrides', () => {
    it('centralValue: renders provided string value in center', () => {
        wrap(<PieChart data={data} variant="ring" centralValue="MAX" />);
        expect(screen.getByText('MAX')).toBeInTheDocument();
    });

    it('centralValue: counts up to provided number and adds separators', async () => {
        wrap(<PieChart data={data} variant="ring" centralValue={9999} />);
        expect(await screen.findByText('9,999', {}, { timeout: 2000 })).toBeInTheDocument();
    });

    it('centralValue=null: hides ring center entirely', () => {
        const total = data.reduce((s, d) => s + d.value, 0);
        wrap(<PieChart data={data} variant="ring" centralValue={null} />);
        expect(screen.queryByText(total.toLocaleString())).not.toBeInTheDocument();
    });

    it('hideCentralValue=true: hides ring center', () => {
        const total = data.reduce((s, d) => s + d.value, 0);
        wrap(<PieChart data={data} variant="ring" hideCentralValue={true} />);
        expect(screen.queryByText(total.toLocaleString())).not.toBeInTheDocument();
    });

    it('centralUnit: renders overridden unit in ring center', () => {
        wrap(<PieChart data={data} variant="ring" legendPosition="none" centralUnit="MW" />);
        // With legend off, 'MW' can only come from the center
        expect(screen.getByText('MW')).toBeInTheDocument();
    });

    it('centralUnitPrefix=true: renders unit above the center value', async () => {
        const { container } = wrap(
            <PieChart data={data} variant="ring" legendPosition="none" centralUnit="kWh" centralUnitPrefix={true} />
        );
        // The prefix unit span should appear before the value span in DOM order
        await screen.findByText('12,000', {}, { timeout: 2000 });
        const spans = container.querySelectorAll('span');
        const total = data.reduce((acc, d) => acc + d.value, 0);
        const unitIdx = Array.from(spans).findIndex((s) => s.textContent === 'kWh');
        const valueIdx = Array.from(spans).findIndex((s) => s.textContent === total.toLocaleString());
        expect(unitIdx).toBeLessThan(valueIdx);
    });

    it('centralUnitPrefix=false (default): renders unit below the center value', async () => {
        const { container } = wrap(
            <PieChart data={data} variant="ring" legendPosition="none" centralUnit="kWh" centralUnitPrefix={false} />
        );
        const spans = container.querySelectorAll('span');
        const total = data.reduce((acc, d) => acc + d.value, 0);
        await screen.findByText(total.toLocaleString(), {}, { timeout: 2000 });
        const unitIdx = Array.from(spans).findIndex((s) => s.textContent === 'kWh');
        const valueIdx = Array.from(spans).findIndex((s) => s.textContent === total.toLocaleString());
        expect(unitIdx).toBeGreaterThan(valueIdx);
    });
});

// ---------------------------------------------------------------------------
// 13. Size prop
// ---------------------------------------------------------------------------

describe('PieChart — size prop', () => {
    (['small', 'medium', 'large'] as const).forEach((size) => {
        it(`renders without crashing with size="${size}"`, async () => {
            wrap(<PieChart data={data} size={size} />);
            expect(await screen.findByTestId('pie-chart')).toBeInTheDocument();
        });
    });
});

// ---------------------------------------------------------------------------
// 14. Edge cases
// ---------------------------------------------------------------------------

describe('PieChart — edge cases', () => {
    it('renders the default empty state when data array is empty', () => {
        wrap(<PieChart data={[]} />);
        expect(screen.getByText('No Data Available')).toBeInTheDocument();
        expect(screen.getByText('There is no data to display for this chart.')).toBeInTheDocument();
        expect(screen.queryByTestId('pie-chart')).not.toBeInTheDocument();
    });

    it('renders custom empty state content', () => {
        wrap(
            <PieChart
                data={[]}
                emptyStateProps={{
                    title: 'Nothing to chart',
                    description: 'Try a different time range.',
                    icon: <span data-testid="custom-empty-state-icon" />,
                }}
            />
        );
        expect(screen.getByText('Nothing to chart')).toBeInTheDocument();
        expect(screen.getByText('Try a different time range.')).toBeInTheDocument();
        expect(screen.getByTestId('custom-empty-state-icon')).toBeInTheDocument();
    });

    it('renders with a single data item', () => {
        wrap(<PieChart data={singleItem} />);
        expect(screen.getByText('Only One')).toBeInTheDocument();
    });

    it("ring with single item: center shows that item's value", async () => {
        wrap(<PieChart data={singleItem} variant="ring" />);
        expect(await screen.findByText('100', {}, { timeout: 2000 })).toBeInTheDocument();
    });

    it('renders correctly when no unit is provided on data items', () => {
        const noUnit = [
            { name: 'Alpha', value: 400 },
            { name: 'Beta', value: 600 },
        ];
        wrap(<PieChart data={noUnit} />);
        expect(screen.getByText('Alpha')).toBeInTheDocument();
        expect(screen.getByText('Beta')).toBeInTheDocument();
    });

    it('legend items use item.color when provided', () => {
        const colored = [
            { name: 'Red item', value: 100, color: '#ff0000' },
            { name: 'Blue item', value: 200, color: '#0000ff' },
        ];
        wrap(<PieChart data={colored} />);
        expect(screen.getByText('Red item')).toBeInTheDocument();
        expect(screen.getByText('Blue item')).toBeInTheDocument();
    });

    it('renders in ring mode with all legend variants without crashing', () => {
        for (const legendValueOrientation of ['horizontal', 'vertical'] as const) {
            const { unmount } = wrap(
                <PieChart
                    data={data}
                    variant="ring"
                    legendValueOrientation={legendValueOrientation}
                    showLegendValue={true}
                />
            );
            expect(screen.getByTestId('pie-chart')).toBeInTheDocument();
            unmount();
        }
    });
});
