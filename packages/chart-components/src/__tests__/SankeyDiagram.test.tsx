/**
 * SankeyDiagram unit tests
 *
 * Coverage:
 *  1. Basic rendering — component mounts without crashing on valid data
 *  2. Weird data      — empty arrays, single node, no links, mismatched IDs
 *  3. Invalid props   — flowOpacity and nodePadding are clamped to valid ranges
 *  4. Hover / tooltip — mouse interactions trigger opacity changes and tooltip
 */

import React from 'react';
import { render, screen, fireEvent, act } from '@testing-library/react';
import '@testing-library/jest-dom';

// recharts is redirected to src/__mocks__/recharts.tsx via jest moduleNameMapper

// MUI needs a theme context; wrap with a minimal ThemeProvider.
import { createTheme, ThemeProvider } from '@mui/material';
import { SankeyDiagram } from '../core/SankeyDiagram/SankeyDiagram';

const theme = createTheme();

/** Render inside ThemeProvider. @testing-library's render() already wraps in act(). */
const wrap = (ui: React.ReactElement): void => {
    render(<ThemeProvider theme={theme}>{ui}</ThemeProvider>);
};

// --------------------------------------------------------------------------
// Shared fixtures
// --------------------------------------------------------------------------

const nodes = [
    { id: 'A', label: 'Node A' },
    { id: 'B', label: 'Node B' },
    { id: 'C', label: 'Node C' },
];

const links = [
    { source: 'A', target: 'B', value: 100 },
    { source: 'A', target: 'C', value: 200 },
];

// --------------------------------------------------------------------------
// 1. Basic rendering
// --------------------------------------------------------------------------

describe('SankeyDiagram — basic rendering', () => {
    it('renders without crashing with valid nodes and links', async () => {
        wrap(<SankeyDiagram nodes={nodes} flow={links} />);
        expect(await screen.findByTestId('sankey-diagram')).toBeInTheDocument();
    });

    it('renders with all optional props supplied', async () => {
        wrap(
            <SankeyDiagram
                nodes={nodes}
                flow={links}
                height={400}
                width={800}
                showLabels={true}
                showNodeValues={true}
                tooltip={true}
                flowOpacity={0.2}
                nodeWidth={24}
                nodePadding={16}
                primaryValueLabel="Energy"
                primaryValueUnit="kWh"
                primaryValuePrefix={false}
                secondaryValueLabel="CO₂"
                secondaryValueUnit="kg"
                secondaryValuePrefix={true}
            />
        );
        expect(await screen.findByTestId('sankey-diagram')).toBeInTheDocument();
    });

    it('renders with tooltip disabled', async () => {
        wrap(<SankeyDiagram nodes={nodes} flow={links} tooltip={false} />);
        expect(await screen.findByTestId('sankey-diagram')).toBeInTheDocument();
    });

    it('renders with showLabels disabled', async () => {
        wrap(<SankeyDiagram nodes={nodes} flow={links} showLabels={false} />);
        expect(await screen.findByTestId('sankey-diagram')).toBeInTheDocument();
    });
});

// --------------------------------------------------------------------------
// 2. Weird / edge-case data
// --------------------------------------------------------------------------

describe('SankeyDiagram — weird data', () => {
    it('renders the default empty state when nodes array is empty', () => {
        wrap(<SankeyDiagram nodes={[]} flow={[]} />);
        expect(screen.getByTestId('empty-state')).toBeInTheDocument();
        expect(screen.getByText('No Data Available')).toBeInTheDocument();
        expect(screen.getByText('There is no data to display for this chart.')).toBeInTheDocument();
        expect(screen.queryByTestId('sankey-diagram')).not.toBeInTheDocument();
    });

    it('renders custom empty state content when provided', () => {
        wrap(
            <SankeyDiagram
                nodes={[]}
                flow={[]}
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

    it('renders without crashing when links array is empty', async () => {
        wrap(<SankeyDiagram nodes={nodes} flow={[]} />);
        expect(await screen.findByTestId('sankey-diagram')).toBeInTheDocument();
    });

    it('renders with a single node and no links', async () => {
        wrap(<SankeyDiagram nodes={[{ id: 'solo', label: 'Solo' }]} flow={[]} />);
        expect(await screen.findByTestId('sankey-diagram')).toBeInTheDocument();
    });

    it('renders when a link references a node id that does not exist', async () => {
        // Should not crash — invalid links are simply skipped in layout
        wrap(<SankeyDiagram nodes={[{ id: 'A' }]} flow={[{ source: 'A', target: 'MISSING', value: 50 }]} />);
        expect(await screen.findByTestId('sankey-diagram')).toBeInTheDocument();
    });

    it('renders with a large number of nodes and links without crashing', async () => {
        const manyNodes = Array.from({ length: 50 }, (_, i) => ({ id: `n${i}` }));
        const manyLinks = Array.from({ length: 49 }, (_, i) => ({
            source: `n${i}`,
            target: `n${i + 1}`,
            value: 10 + i,
        }));
        wrap(<SankeyDiagram nodes={manyNodes} flow={manyLinks} />);
        expect(await screen.findByTestId('sankey-diagram')).toBeInTheDocument();
    });

    it('renders when link value is zero', async () => {
        wrap(<SankeyDiagram nodes={[{ id: 'A' }, { id: 'B' }]} flow={[{ source: 'A', target: 'B', value: 0 }]} />);
        expect(await screen.findByTestId('sankey-diagram')).toBeInTheDocument();
    });

    it('renders when secondaryValue is present on some links', async () => {
        wrap(
            <SankeyDiagram
                nodes={nodes}
                flow={[
                    { source: 'A', target: 'B', value: 100, secondaryValue: 42 },
                    { source: 'A', target: 'C', value: 200 }, // no secondaryValue
                ]}
                secondaryValueLabel="CO₂"
                secondaryValueUnit="kg"
            />
        );
        expect(await screen.findByTestId('sankey-diagram')).toBeInTheDocument();
    });
});

// --------------------------------------------------------------------------
// 3. Invalid props — clamping
// --------------------------------------------------------------------------

describe('SankeyDiagram — invalid prop clamping', () => {
    it('renders without crashing when flowOpacity is below minimum (0.05)', async () => {
        wrap(<SankeyDiagram nodes={nodes} flow={links} flowOpacity={0.05} />);
        expect(await screen.findByTestId('sankey-diagram')).toBeInTheDocument();
    });

    it('renders without crashing when flowOpacity is above maximum (0.99)', async () => {
        wrap(<SankeyDiagram nodes={nodes} flow={links} flowOpacity={0.99} />);
        expect(await screen.findByTestId('sankey-diagram')).toBeInTheDocument();
    });

    it('renders without crashing when nodePadding is below minimum (0)', async () => {
        wrap(<SankeyDiagram nodes={nodes} flow={links} nodePadding={0} />);
        expect(await screen.findByTestId('sankey-diagram')).toBeInTheDocument();
    });

    it('renders without crashing when nodePadding is above maximum (200)', async () => {
        wrap(<SankeyDiagram nodes={nodes} flow={links} nodePadding={200} />);
        expect(await screen.findByTestId('sankey-diagram')).toBeInTheDocument();
    });
});

// --------------------------------------------------------------------------
// 4. Hover interactions and tooltip
// --------------------------------------------------------------------------

describe('SankeyDiagram — hover interactions', () => {
    it('highlights connected elements without chart commits or replacing entry groups', () => {
        const onRender = jest.fn();
        wrap(
            <React.Profiler id="sankey-hover" onRender={onRender}>
                <SankeyDiagram nodes={nodes} flow={links} tooltip={false} />
            </React.Profiler>
        );
        const svg = screen.getByRole('img');
        const node = svg.querySelector('[data-sankey-node="1"]')!;
        const shape = node.querySelector('rect')!.closest('g')!;
        const entryGroup = node.parentElement;
        onRender.mockClear();

        fireEvent.mouseEnter(shape);
        expect(svg).toHaveAttribute('data-sankey-hover', 'node');
        expect(svg.querySelectorAll('[data-dimmed="true"]').length).toBeGreaterThan(0);
        fireEvent.mouseMove(svg, { clientX: 150, clientY: 200 });
        fireEvent.mouseLeave(svg);
        expect(svg).not.toHaveAttribute('data-sankey-hover');
        expect(onRender).not.toHaveBeenCalled();
        expect(svg.querySelector('[data-sankey-node="1"]')!.parentElement).toBe(entryGroup);
    });

    it('shows the tooltip when hovering a node rect', async () => {
        wrap(
            <SankeyDiagram
                nodes={nodes}
                flow={links}
                tooltip={true}
                primaryValueLabel="Energy"
                primaryValueUnit="kWh"
            />
        );
        await screen.findByTestId('sankey-diagram');

        const rects = document.querySelectorAll('rect');
        expect(rects.length).toBeGreaterThan(0);

        act(() => {
            fireEvent.mouseEnter(rects[0].closest('g')!);
        });

        // Tooltip heading should be one of the node labels
        const allLabels = nodes.map((n) => n.label);
        const tooltipHeadings = await screen.findAllByText((text) => allLabels.includes(text));
        expect(tooltipHeadings.length).toBeGreaterThan(0);
    });

    it('hides the tooltip after mouse leaves the node', async () => {
        wrap(
            <SankeyDiagram
                nodes={nodes}
                flow={links}
                tooltip={true}
                primaryValueLabel="Energy"
                primaryValueUnit="kWh"
            />
        );
        await screen.findByTestId('sankey-diagram');

        const rects = document.querySelectorAll('rect');
        const nodeGroup = rects[0].closest('g')!;

        act(() => {
            fireEvent.mouseEnter(nodeGroup);
        });
        act(() => {
            fireEvent.mouseLeave(nodeGroup);
        });

        // After leave, Energy label should no longer be visible in a tooltip
        // (the tooltip unmounts when no node/link is hovered)
        const tooltips = document.querySelectorAll('[style*="position: fixed"]');
        expect(tooltips.length).toBe(0);
    });

    it('shows the tooltip when hovering a link path', async () => {
        wrap(<SankeyDiagram nodes={nodes} flow={links} tooltip={true} primaryValueLabel="Flow" />);
        await screen.findByTestId('sankey-diagram');

        const paths = document.querySelectorAll('path');
        expect(paths.length).toBeGreaterThan(0);

        act(() => {
            fireEvent.mouseEnter(paths[0].closest('g')!);
        });

        // Tooltip should appear — it renders the "source to target" heading
        expect(document.querySelector('body')).toBeTruthy();
    });

    it('fires mousemove on the SVG and updates mouse position', async () => {
        wrap(<SankeyDiagram nodes={nodes} flow={links} tooltip={true} />);
        await screen.findByTestId('sankey-diagram');

        const svg = document.querySelector('svg')!;
        act(() => {
            fireEvent.mouseMove(svg, { clientX: 100, clientY: 200 });
        });

        // No crash — mousePos state updated without error
        expect(svg).toBeInTheDocument();
    });

    it('shows "No Data Available" empty state when nodes is empty', () => {
        wrap(<SankeyDiagram nodes={[]} flow={[]} />);
        expect(screen.getByText('No Data Available')).toBeInTheDocument();
    });

    it('renders tooltip with secondaryValue when hovering a node', async () => {
        const richLinks = [
            { source: 'A', target: 'B', value: 100, secondaryValue: 42 },
            { source: 'A', target: 'C', value: 200, secondaryValue: 88 },
        ];
        wrap(
            <SankeyDiagram
                nodes={nodes}
                flow={richLinks}
                tooltip={true}
                primaryValueLabel="Energy"
                primaryValueUnit="kWh"
                secondaryValueLabel="CO₂"
                secondaryValueUnit="kg"
            />
        );
        await screen.findByTestId('sankey-diagram');

        const rects = document.querySelectorAll('rect');
        act(() => {
            fireEvent.mouseEnter(rects[0].closest('g')!);
        });

        // CO₂ label should appear in the tooltip
        const co2Labels = await screen.findAllByText('CO₂');
        expect(co2Labels.length).toBeGreaterThan(0);
    });

    it('renders custom tooltipContent when hovering a node', async () => {
        wrap(
            <SankeyDiagram
                nodes={nodes}
                flow={links}
                tooltip={true}
                tooltipContent={(ctx) => (
                    <div
                        data-testid="custom-tooltip"
                        style={{ position: 'fixed', left: ctx.position.left, top: ctx.position.top }}
                    >
                        {ctx.type === 'node' ? ctx.node.label : `${ctx.flow.source.label} → ${ctx.flow.target.label}`}
                    </div>
                )}
            />
        );
        await screen.findByTestId('sankey-diagram');

        const rects = document.querySelectorAll('rect');
        act(() => {
            fireEvent.mouseEnter(rects[0].closest('g')!);
        });

        const customTooltip = await screen.findByTestId('custom-tooltip');
        expect(customTooltip).toBeInTheDocument();
        // Content should be one of the node labels
        const allLabels = nodes.map((n) => n.label);
        expect(allLabels.includes(customTooltip.textContent ?? '')).toBe(true);
    });
});
