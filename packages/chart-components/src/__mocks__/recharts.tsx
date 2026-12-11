import React, { JSX } from 'react';

// Manual mock for recharts used in tests.
// ResponsiveContainer in jsdom never fires ResizeObserver, so children
// always get width=0. This mock passes a real size so layout runs properly.
export const ResponsiveContainer = ({
    children,
    height,
}: {
    children: React.ReactNode;
    height?: number;
}): JSX.Element => <div style={{ width: 800, height: height ?? 400 }}>{children}</div>;

// Minimal stubs for recharts components used by PieChart.
// They render lightweight DOM nodes so React does not throw on missing exports.
export const PieChart = ({ children }: { children?: React.ReactNode }): JSX.Element => (
    <svg data-testid="recharts-pie-chart">{children}</svg>
);

export const Pie = ({
    children,
    data,
    onMouseOver,
    onMouseLeave,
}: {
    children?: React.ReactNode;
    data?: unknown[];
    onMouseOver?: (event: unknown, index: number) => void;
    onMouseLeave?: () => void;
}): JSX.Element => (
    <g
        data-testid="recharts-pie"
        data-items={(data as any[])?.length ?? 0}
        onMouseOver={(event) => onMouseOver?.(event, 1)}
        onMouseLeave={onMouseLeave}
    >
        {children}
    </g>
);

export const Cell = ({ fill, ...props }: { fill?: string } & Record<string, unknown>): JSX.Element => (
    <rect data-testid="recharts-cell" fill={fill} {...(props as React.SVGProps<SVGRectElement>)} />
);

export const Tooltip = ({ content }: { content?: React.ReactElement }): JSX.Element => {
    // Provide payload items matching different bar/line configurations to exercise tooltip unit formatting branches
    const payload = [
        {
            dataKey: 'usage',
            name: 'Usage', // Keep capitalized for LineChart compatibility
            value: 40,
            color: '#007bc1',
            payload: { month: 'Jan', usage: 40, temperature: 15 },
            stroke: '#007bc1',
        },
        {
            dataKey: 'temperature',
            name: 'Temperature',
            value: 15,
            color: '#f0ad4e',
            payload: { month: 'Jan', usage: 40, temperature: 15 },
            stroke: '#f0ad4e',
        },
        {
            dataKey: 'cost',
            name: 'Cost',
            value: 20,
            color: '#28a745',
            payload: { month: 'Jan', cost: 20 },
            stroke: '#28a745',
        },
    ];

    if (!content || !React.isValidElement(content)) {
        return <g data-testid="recharts-tooltip" />;
    }

    return (
        <g data-testid="recharts-tooltip">
            {React.cloneElement(content, {
                active: true,
                payload,
            } as Record<string, unknown>)}
        </g>
    );
};

export const Sector = (props: Record<string, unknown>): JSX.Element => (
    <path data-testid="recharts-sector" {...(props as React.SVGProps<SVGPathElement>)} />
);

// -------------------------------------------------------------------------
// Minimal stubs for recharts components used by LineChart.
// ResponsiveContainer above already gives children a real size. These stubs
// render lightweight DOM nodes (and expose a few props via data-* attributes)
// so tests can assert what LineChart rendered without pulling in real recharts
// layout/animation which does not run in jsdom.
// -------------------------------------------------------------------------

export const LineChart = ({ children, data }: { children?: React.ReactNode; data?: unknown[] }): JSX.Element => (
    <svg data-testid="recharts-line-chart" data-items={(data as any[])?.length ?? 0}>
        {children}
    </svg>
);

export const Line = ({
    dataKey,
    name,
    className,
    stroke,
    data,
    hide,
    activeDot,
    opacity,
    animationDuration,
    animationEasing,
}: {
    dataKey?: string;
    name?: string;
    className?: string;
    stroke?: string;
    data?: Array<Record<string, unknown>>;
    hide?: boolean;
    opacity?: number;
    animationDuration?: number;
    animationEasing?: string;
    activeDot?:
        | (React.SVGProps<SVGCircleElement> & { onMouseEnter?: () => void; onMouseLeave?: () => void })
        | ((props: Record<string, unknown>) => React.ReactElement | null);
}): JSX.Element | null => {
    let activeDotNode: React.ReactNode = null;

    if (typeof activeDot === 'function') {
        const first = data?.[0] ?? {};
        const dotValue = typeof dataKey === 'string' ? (first[dataKey] ?? 0) : 0;
        activeDotNode = activeDot({
            cx: 0,
            cy: 0,
            payload: dataKey ? { [dataKey]: dotValue } : {},
        });
    } else if (activeDot && typeof activeDot === 'object') {
        const { onMouseEnter, onMouseLeave, ...dotProps } = activeDot;
        activeDotNode = (
            <circle
                data-testid="recharts-active-dot"
                {...dotProps}
                onMouseEnter={onMouseEnter}
                onMouseLeave={onMouseLeave}
            />
        );
    }

    if (hide) return null;

    return (
        <g
            data-testid="recharts-line"
            className={className}
            data-datakey={dataKey}
            data-name={name}
            data-stroke={stroke}
            data-opacity={opacity}
            data-animation-duration={animationDuration}
            data-animation-easing={animationEasing}
        >
            {activeDotNode}
        </g>
    );
};

export const XAxis = ({
    tick,
    scale,
    interval,
    minTickGap,
    strokeDasharray,
}: {
    tick?: (props: Record<string, unknown>) => React.ReactNode;
    scale?: string;
    interval?: string | number;
    minTickGap?: number;
    strokeDasharray?: string;
}): JSX.Element => (
    <g
        data-testid="recharts-x-axis"
        data-scale={scale}
        data-interval={String(interval)}
        data-min-tick-gap={String(minTickGap)}
        data-stroke-dasharray={strokeDasharray}
    >
        {tick?.({ x: '10', y: '20', payload: { value: 'Jan' }, index: 0, visibleTicksCount: 4 })}
    </g>
);

export const YAxis = ({
    tick,
    tickCount,
    domain,
    hide,
}: {
    tick?: (props: Record<string, unknown>) => React.ReactNode;
    tickCount?: number;
    domain?: unknown;
    hide?: boolean;
}): JSX.Element | null =>
    hide ? null : (
        <g data-testid="recharts-y-axis" data-tick-count={String(tickCount)} data-domain={JSON.stringify(domain)}>
            {tick?.({ y: '30', payload: { value: 25 } })}
        </g>
    );

export const CartesianGrid = (): JSX.Element => <g data-testid="recharts-cartesian-grid" />;

export const ReferenceLine = ({
    x,
    y,
    label,
}: {
    x?: unknown;
    y?: unknown;
    label?:
        | React.ReactElement
        | ((props: { viewBox: { x?: number; y?: number; width?: number; height?: number } }) => React.ReactNode);
}): JSX.Element => {
    let labelNode: React.ReactNode = null;
    const viewBox = { x: 10, y: 20, width: 100, height: 50 };

    if (typeof label === 'function') {
        // Call the label render function to exercise threshold zone icon rendering
        labelNode = label({ viewBox });
    } else if (React.isValidElement(label)) {
        labelNode = React.cloneElement(label, {
            viewBox,
            isOutside: false,
        } as Record<string, unknown>);
    }

    return (
        <g data-testid="recharts-reference-line" data-x={x as string} data-y={y as string}>
            {labelNode}
        </g>
    );
};

export const Dot = (props: Record<string, unknown>): JSX.Element => (
    <circle data-testid="recharts-dot" {...(props as React.SVGProps<SVGCircleElement>)} />
);

// -------------------------------------------------------------------------
// Minimal stubs for recharts components used by LineBarComposedChart.
// -------------------------------------------------------------------------

export const ComposedChart = ({
    children,
    data,
    onMouseMove,
    onMouseLeave,
}: {
    children?: React.ReactNode;
    data?: unknown[];
    onMouseMove?: (state: { isTooltipActive?: boolean; activeTooltipIndex?: number | null }) => void;
    onMouseLeave?: () => void;
}): JSX.Element => (
    <svg
        data-testid="recharts-composed-chart"
        data-items={(data as any[])?.length ?? 0}
        onMouseMove={() => onMouseMove?.({ isTooltipActive: true, activeTooltipIndex: 1 })}
        onMouseLeave={onMouseLeave}
    >
        {children}
    </svg>
);

export const Bar = ({
    dataKey,
    fill,
    stackId,
    yAxisId,
    children,
    radius,
    shape,
    onMouseEnter,
    onMouseLeave,
}: {
    dataKey?: string;
    fill?: string;
    stackId?: string;
    yAxisId?: string;
    children?: React.ReactNode;
    radius?: [number, number, number, number];
    shape?: (props: Record<string, unknown>) => React.ReactNode;
    onMouseEnter?: (data?: unknown, index?: number) => void;
    onMouseLeave?: () => void;
}): JSX.Element => {
    // Call the shape function multiple times with different configurations to exercise ThresholdBarShape branches
    const shapeNodes: React.ReactNode[] = [];
    if (shape) {
        // 1. Bar not exceeding threshold, no radius (topRadius === 0)
        shapeNodes.push(
            <React.Fragment key="shape-1">
                {shape({
                    x: 50,
                    index: 0,
                    y: 100,
                    width: 30,
                    height: 80,
                    fill: fill || '#007bc1',
                    value: 30, // Below threshold of 50
                    payload: { [dataKey || '']: 30 },
                })}
            </React.Fragment>
        );
        // 2. Bar exceeding threshold (value > threshold)
        shapeNodes.push(
            <React.Fragment key="shape-2">
                {shape({
                    x: 100,
                    index: 1,
                    y: 50,
                    width: 30,
                    height: 120,
                    fill: fill || '#007bc1',
                    value: 80, // Exceeds threshold of 50
                    payload: { [dataKey || '']: 80 },
                })}
            </React.Fragment>
        );
        // 3. Bar not exceeding threshold with topRadius > 0 (to test the path branch)
        // This needs radius to be passed - the component passes radius from parent
        shapeNodes.push(
            <React.Fragment key="shape-3">
                {shape({
                    x: 150,
                    index: 2,
                    y: 100,
                    width: 30,
                    height: 80,
                    fill: fill || '#007bc1',
                    value: 20, // Below threshold
                    payload: { [dataKey || '']: 20 },
                    radius: radius || [4, 4, 0, 0], // Top rounded corners
                })}
            </React.Fragment>
        );
    }

    return (
        <g
            data-testid="recharts-bar"
            onMouseEnter={() => onMouseEnter?.({}, 0)}
            onMouseLeave={onMouseLeave}
            data-datakey={dataKey}
            data-fill={fill}
            data-stackid={stackId}
            data-yaxisid={yAxisId}
        >
            {shapeNodes}
            {children}
        </g>
    );
};

export const ReferenceArea = ({
    y1,
    y2,
    x1,
    x2,
    fill,
}: {
    y1?: number;
    y2?: number;
    x1?: number;
    x2?: number;
    fill?: string;
}): JSX.Element => (
    <rect data-testid="recharts-reference-area" data-y1={y1} data-y2={y2} data-x1={x1} data-x2={x2} data-fill={fill} />
);

// Note: CartesianAxis is used internally by recharts but not directly by our components
export const CartesianAxis = (): JSX.Element => <g data-testid="recharts-cartesian-axis" />;

// -------------------------------------------------------------------------
// Minimal stubs for recharts components used by BarChart.
// -------------------------------------------------------------------------

export const BarChart = ({
    children,
    data,
    layout,
}: {
    children?: React.ReactNode;
    data?: unknown[];
    layout?: string;
}): JSX.Element => (
    <svg data-testid="recharts-bar-chart" data-items={(data as any[])?.length ?? 0} data-layout={layout}>
        {children}
    </svg>
);
