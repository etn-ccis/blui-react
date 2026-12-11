import React, { Fragment, JSX, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Box, useTheme, unstable_composeClasses as composeClasses } from '@mui/material';
import { useColorScheme } from '@mui/material/styles';
import {
    LineChart as RechartsLineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ReferenceLine,
    ResponsiveContainer,
    Dot,
} from 'recharts';
import { LineChartProps } from './types';
import { renderChartUnderlay } from '../../components';
import { LineChartClassKey, LineChartClasses, getLineChartUtilityClass } from './LineChartClasses';
import { chartMotion, dataVisDarkColors, dataVisLightColors } from '../../tokens';
import { CustomReferenceLineLabel } from './CustomReferenceLineLabel';
import { XChannelValueLabel } from './XAxisLabel';
import { YChannelValueLabel } from './YAxisLabel';
import { EmptyState } from '@brightlayer-ui/react-components';
import { Description } from '@mui/icons-material';
import { findMinAndMaxYAxisValues } from './LineChartUtils';
import { SinglePointTooltipWithHeading } from './SinglePointTooltipWithHeading';
import { MultiPointTooltipWithHeading } from './MultiPointTooltipWithHeading';
import { DotLegend } from './DotLegend';
import { CheckboxLegend } from './CheckboxLegend';

type ActiveTooltipLine = { dataKey?: string; name?: string; stroke?: string };
type LineTooltipHandle = { setLines: (lines: ActiveTooltipLine[]) => void };

const HoverLineTooltip = React.forwardRef<
    LineTooltipHandle,
    React.ComponentProps<typeof SinglePointTooltipWithHeading>
>((props, ref) => {
    const [activeLines, setLines] = useState<ActiveTooltipLine[]>([]);
    React.useImperativeHandle(ref, () => ({ setLines }), []);
    return <SinglePointTooltipWithHeading {...props} lines={activeLines} />;
});
HoverLineTooltip.displayName = 'HoverLineTooltip';

const useUtilityClasses = (ownerState: { classes?: LineChartClasses }): Record<LineChartClassKey, string> => {
    const { classes } = ownerState;

    const slots = {
        root: ['root'],
        legend: ['legend'],
        legendItem: ['legendItem'],
        legendLabel: ['legendLabel'],
        xAxisLabel: ['xAxisLabel'],
        yAxisLabel: ['yAxisLabel'],
        tooltip: ['tooltip'],
        tooltipHeading: ['tooltipHeading'],
        tooltipLabel: ['tooltipLabel'],
        tooltipValue: ['tooltipValue'],
        referenceLabel: ['referenceLabel'],
    };

    return composeClasses(slots, getLineChartUtilityClass, classes);
};

export const LineChart: React.FC<LineChartProps> = (props) => {
    const {
        type,
        lines,
        lineType,
        xAxisKey,
        xAxisInterval,
        data,
        yAxisUnit,
        yAxisUnitPrefix,
        tooltipType = 'none',
        dots = false,
        legendType = 'none',
        size = 'medium',
        yAxisKey,
        underlay,
        useMinMaxDomain = false,
        yAxisDomain,
        gridLineCount,
        lineWidth,
        chartWidth,
        thresholds,
        xReferenceLines,
        yReferenceLines,
        classes = {},
        emptyStateProps,
    } = props;
    const generatedClasses = useUtilityClasses({ classes });

    const base = useTheme();
    const theme = { ...base, palette: base.vars?.palette ?? base.palette };
    const { mode, systemMode } = useColorScheme();
    // Resolve the active color scheme (accounting for `system`). Used to re-detect the chart's
    // surface color whenever the theme mode flips, since a CSS-variables theme keeps the same
    // `theme` object reference across light/dark and would otherwise never trigger re-detection.
    const resolvedMode = (mode === 'system' ? systemMode : mode) ?? base.palette.mode;
    const colorPalette = resolvedMode === 'dark' ? dataVisDarkColors : dataVisLightColors;
    const channelFont = size === 'large' ? 16 : size === 'medium' ? 14 : 12;
    const isPredictiveData = type === 'predictive' && data?.[0]?.[lines[0]?.dataKey1]?.[0]?.[xAxisKey] !== undefined;
    const [disable, setDisable] = useState<string[]>([]);
    const lineStroke = lineWidth ?? Number(size === 'large' ? 3 : size === 'medium' ? 2 : 2);
    const lineAnimationDuration = 1000;
    const wrapperRef = useRef<HTMLDivElement>(null);
    const tooltipRef = useRef<LineTooltipHandle>(null);
    const setActiveLine = (activeLines: ActiveTooltipLine[]): void => {
        const active = activeLines[0];
        const index = active
            ? lines.findIndex((line) =>
                  'dataKey1' in line
                      ? line.dataLabel1 === active.name || line.dataLabel2 === active.name
                      : line.dataKey === active.dataKey
              )
            : -1;
        if (index >= 0) wrapperRef.current?.setAttribute('data-hovered-line', String(index));
        else wrapperRef.current?.removeAttribute('data-hovered-line');
        tooltipRef.current?.setLines(activeLines);
    };
    const clearLineHover = (): void => {
        wrapperRef.current?.removeAttribute('data-hovered-line');
        tooltipRef.current?.setLines([]);
    };
    const hoverStyles = Object.fromEntries(
        lines.flatMap((_, index) => [
            [
                `&[data-hovered-line="${index}"] .line-hover:not(.line-hover-${index})`,
                { opacity: chartMotion.hover.line.unselectedOpacity },
            ],
            [
                `&[data-hovered-line="${index}"] [data-line-legend-index]:not([data-line-legend-index="${index}"])`,
                { opacity: chartMotion.hover.legend.unselectedOpacity },
            ],
        ])
    );
    const maxHeight = size === 'large' ? 520 : size === 'medium' ? 355 : 255;
    const [checked, setChecked] = useState(lines.map(() => true));

    // Reset checked/disable state when the number of lines changes (e.g. switching between
    // standard and predictive in the playground reuses the same component instance, so the
    // checked array from the previous line count would leave indices beyond its length as
    // undefined — causing inverted checkbox behaviour for the new lines).
    useEffect(() => {
        setChecked(lines.map(() => true));
        setDisable([]);
    }, [lines.length]);

    // Compute the y-axis min/max once (only when needed) instead of calling FindMinAndMaxYAxisValues
    // twice per render. Returns null when auto min/max isn't requested or there's no data.
    const yAxisMinMaxDomain = useMemo(
        () =>
            useMinMaxDomain && data && data.length > 0
                ? findMinAndMaxYAxisValues({ array: data, lines, isPredictive: isPredictiveData, yAxisKey })
                : null,
        [useMinMaxDomain, data, lines, isPredictiveData, yAxisKey]
    );

    // Detect the chart's actual surface color by walking up from the container to the first ancestor
    // with an opaque background. Reference line labels paint this color behind themselves so they read
    // as a clean gap in the reference/data lines on any background (per the Figma design).
    const [surfaceColor, setSurfaceColor] = useState<string | undefined>(undefined);

    useLayoutEffect(() => {
        const findSurfaceNode = (element: any): any => {
            let node: any = element;
            while (node?.ownerDocument) {
                const view = node.ownerDocument.defaultView;
                const bg: string = view ? view.getComputedStyle(node).backgroundColor : '';
                if (bg && bg !== 'transparent' && !/rgba\(\s*0,\s*0,\s*0,\s*0\s*\)/.test(bg)) {
                    return node;
                }
                node = node.parentElement;
            }
            return undefined;
        };

        const surfaceNode = findSurfaceNode(wrapperRef.current);
        const view: any = (surfaceNode ?? wrapperRef.current)?.ownerDocument?.defaultView;
        const readColor = (): string | undefined => {
            if (!surfaceNode || !view) return undefined;
            return view.getComputedStyle(surfaceNode).backgroundColor;
        };

        // The surface `background-color` usually animates via a CSS transition when the theme mode
        // flips, so a single read can capture a stale mid-transition color and the mask would only
        // settle seconds later on an unrelated re-render. Poll on each animation frame and update the
        // mask color as it changes, stopping once the color has stayed stable for a few frames (or a
        // safety timeout elapses) — this makes the mask follow the transition and land immediately.
        if (!view) {
            setSurfaceColor(readColor());
            return undefined;
        }

        let rafId = 0;
        let lastColor: string | undefined;
        let stableFrames = 0;
        const now = (): number => (view.performance?.now ? view.performance.now() : Date.now());
        const start = now();

        const tick = (): void => {
            const color = readColor();
            if (color !== lastColor) {
                lastColor = color;
                setSurfaceColor(color);
                stableFrames = 0;
            } else {
                stableFrames += 1;
            }
            if (stableFrames < 3 && now() - start < 1000) {
                rafId = view.requestAnimationFrame(tick);
            }
        };

        // Update synchronously first so the very next paint is correct, then keep polling.
        setSurfaceColor(readColor());
        rafId = view.requestAnimationFrame(tick);
        return (): void => view.cancelAnimationFrame(rafId);
    }, [resolvedMode]);

    // Guard against empty/undefined data: the predictive path and the XAxis `data.some(...)` check
    // both dereference `data`, so render a simple empty state instead of crashing.
    if (!data || data.length === 0) {
        return (
            <EmptyState
                title={'No Data Available'}
                description="There is no data to display for this chart."
                icon={<Description />}
                {...emptyStateProps}
            />
        );
    }

    const tooltipCursor = { stroke: theme.palette.text.primary, strokeWidth: 1, strokeDasharray: '6 6' };
    const tooltipon: JSX.Element | null =
        tooltipType === 'single' ? (
            <Tooltip
                wrapperStyle={{ outline: 'none' }}
                content={
                    <HoverLineTooltip
                        ref={tooltipRef}
                        xAxisKey={xAxisKey}
                        yAxisUnit={yAxisUnit ?? ''}
                        yAxisUnitPrefix={yAxisUnitPrefix}
                        lines={[]}
                        generatedClasses={generatedClasses}
                    />
                }
                cursor={tooltipCursor}
            />
        ) : tooltipType === 'multiple' ? (
            <Tooltip
                wrapperStyle={{ outline: 'none' }}
                content={
                    <MultiPointTooltipWithHeading
                        xAxisKey={xAxisKey}
                        yAxisUnit={yAxisUnit ?? ''}
                        yAxisUnitPrefix={yAxisUnitPrefix}
                        lines={lines}
                        generatedClasses={generatedClasses}
                    />
                }
                cursor={tooltipCursor}
            />
        ) : null;

    const legendPayload = lines?.map((line, index) => ({
        dataKey: line.dataKey,
        color: line.stroke ?? colorPalette[index % colorPalette.length],
        value: 'dataLabel' in line ? (line.dataLabel ?? line.dataKey) : line.dataKey,
    }));

    const handleLegendChange = (index: number): void => {
        setChecked((prevChecked) => {
            const newStateCheck = [...prevChecked];
            newStateCheck[index] = !prevChecked[index];
            return newStateCheck;
        });
    };

    return (
        <Box
            className={`${generatedClasses.root} ${size}Axis`}
            ref={wrapperRef}
            onMouseLeave={clearLineHover}
            sx={{
                ...hoverStyles,
                maxWidth: chartWidth ?? (size === 'large' ? '1080px' : size === 'medium' ? '540px' : '440px'),
            }}
        >
            {legendType &&
                (legendType === 'standard' ? (
                    <DotLegend
                        payload={legendPayload}
                        disable={disable}
                        generatedClasses={generatedClasses}
                        onLegendHover={(dataKey) => {
                            wrapperRef.current?.setAttribute(
                                'data-hovered-line',
                                String(lines.findIndex((line) => line.dataKey === dataKey))
                            );
                        }}
                        onLegendLeave={clearLineHover}
                    />
                ) : (
                    legendType === 'interactive' && (
                        <CheckboxLegend
                            payload={legendPayload}
                            disable={disable}
                            setDisable={setDisable}
                            checked={checked}
                            handleLegendChange={handleLegendChange}
                            generatedClasses={generatedClasses}
                        />
                    )
                ))}
            <ResponsiveContainer height={maxHeight}>
                <RechartsLineChart
                    data={isPredictiveData ? undefined : data}
                    margin={{
                        left: size === 'large' ? 16 : 8,
                        right: size === 'large' ? 24 : 16,
                        top: 18,
                    }}
                    style={{ cursor: 'pointer' }}
                >
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={theme.palette.divider} />
                    <XAxis
                        tickLine={false}
                        dataKey={xAxisKey}
                        allowDuplicatedCategory={false}
                        scale={isPredictiveData ? 'auto' : undefined}
                        interval={xAxisInterval ?? (isPredictiveData ? 'preserveStartEnd' : 0)}
                        minTickGap={isPredictiveData ? 60 : undefined}
                        tick={(tickProps) => (
                            <XChannelValueLabel
                                {...tickProps}
                                x={typeof tickProps.x === 'string' ? parseFloat(tickProps.x) : tickProps.x}
                                y={typeof tickProps.y === 'string' ? parseFloat(tickProps.y) : tickProps.y}
                                channelFont={channelFont}
                                generatedClasses={generatedClasses}
                            />
                        )}
                        strokeDasharray={
                            data.some((item) => lines.some((line) => item[line.dataKey] < 0)) ? '3 3' : undefined
                        }
                        axisLine={false}
                    />
                    <YAxis
                        tickLine={false}
                        tickMargin={10}
                        interval={0}
                        {...(gridLineCount !== undefined && { tickCount: gridLineCount })}
                        tick={(tickProps) => (
                            <YChannelValueLabel
                                {...tickProps}
                                y={typeof tickProps.y === 'string' ? parseFloat(tickProps.y) : tickProps.y}
                                yAxisUnit={yAxisUnit ?? ''}
                                yAxisUnitPrefix={yAxisUnitPrefix}
                                channelFont={channelFont}
                                generatedClasses={generatedClasses}
                            />
                        )}
                        {...(yAxisDomain
                            ? { domain: yAxisDomain }
                            : yAxisMinMaxDomain
                              ? { domain: [yAxisMinMaxDomain.min, yAxisMinMaxDomain.max] }
                              : {})}
                        axisLine={false}
                    />
                    {tooltipon}
                    {underlay && renderChartUnderlay(underlay.props)}
                    {lines.map((line, originalIndex) => {
                        const isDisabled = disable.includes(line.dataKey);
                        const defaultLineColor = colorPalette[originalIndex % colorPalette.length];
                        const lineColor = line.stroke ?? defaultLineColor;
                        if (isPredictiveData && 'dataKey1' in line && 'dataKey2' in line) {
                            // Use the line's original index so the correct data element is read even
                            // when earlier lines have been filtered out via the interactive legend.
                            const { [line.dataKey1]: actual, [line.dataKey2]: predict } = data[originalIndex];
                            return (
                                <Fragment key={`${line.dataLabel1}-${line.dataLabel2}`}>
                                    <Line
                                        type={lineType ?? 'monotone'}
                                        key={`${line.dataLabel1}`}
                                        name={line.dataLabel1}
                                        data={actual}
                                        dataKey={yAxisKey}
                                        stroke={lineColor}
                                        hide={isDisabled}
                                        className={`line-hover line-hover-${originalIndex}`}
                                        dot={
                                            dots && {
                                                fill: lineColor,
                                            }
                                        }
                                        strokeWidth={lineStroke}
                                        animationDuration={chartMotion.duration.dataEntry}
                                        animationEasing={chartMotion.easing.dataEntry}
                                        activeDot={{
                                            r: 5,
                                            fill: lineColor,
                                            stroke: theme.palette.background.paper,
                                            onMouseOver: (): void => {
                                                setActiveLine([{ name: line.dataLabel1, stroke: lineColor }]);
                                            },
                                            onMouseLeave: (): void => {
                                                setActiveLine([]);
                                            },
                                        }}
                                    />
                                    <Line
                                        name={line.dataLabel2}
                                        key={`${line.dataLabel2}`}
                                        type={lineType ?? 'monotone'}
                                        data={predict}
                                        dataKey={yAxisKey}
                                        stroke={lineColor}
                                        hide={isDisabled}
                                        className={`line-hover line-hover-${originalIndex}`}
                                        animationBegin={lineAnimationDuration}
                                        dot={
                                            dots && {
                                                fill: lineColor,
                                            }
                                        }
                                        strokeDasharray="3 3"
                                        strokeWidth={lineStroke}
                                        animationDuration={chartMotion.duration.dataEntry}
                                        animationEasing={chartMotion.easing.dataEntry}
                                        activeDot={{
                                            r: 5,
                                            fill: lineColor,
                                            stroke: theme.palette.background.paper,
                                            onMouseOver: (): void => {
                                                setActiveLine([{ name: line.dataLabel2, stroke: lineColor }]);
                                            },
                                            onMouseLeave: (): void => {
                                                setActiveLine([]);
                                            },
                                        }}
                                    />
                                </Fragment>
                            );
                        }

                        let strokeValue: string | undefined = lineColor;
                        let gradientDef: JSX.Element | null = null;

                        // Thresholds (with a numeric `ifAbove`) sorted ascending. The line stroke color is
                        // driven by these: below the lowest threshold the line keeps its own `stroke` color,
                        // and at/above each threshold's `ifAbove` value it takes that threshold's `color`.
                        const sortedThresholds = [...(thresholds ?? [])]
                            .filter((t) => !Number.isNaN(Number(t.ifAbove)))
                            .sort((a, b) => Number(a.ifAbove) - Number(b.ifAbove));

                        // Resolve the stroke color for a single value from the thresholds prop: the color of
                        // the highest threshold whose `ifAbove` the value meets or exceeds, else the base stroke.
                        const getThresholdColor = (value: number): string | undefined => {
                            let color = lineColor;
                            sortedThresholds.forEach((t) => {
                                if (value >= Number(t.ifAbove)) {
                                    color = t.color ?? color;
                                }
                            });
                            return color;
                        };

                        if (sortedThresholds.length > 0) {
                            const lineValues = data
                                .map((item) => item[line.dataKey])
                                .filter((value): value is number => typeof value === 'number');
                            const dataMin = Math.min(...lineValues);
                            const dataMax = Math.max(...lineValues);
                            const range = dataMax - dataMin || 1;
                            const clamp = (value: number): number => Math.max(0, Math.min(1, value));
                            // Sanitize the dataKey for use as an SVG element id. Keys like "Legend 1"
                            // contain spaces/special characters which produce an invalid `url(#id)`
                            // reference, causing the line stroke (the gradient) to not render at all.
                            const safeDataKey = String(line.dataKey).replace(/[^a-zA-Z0-9_-]/g, '-');
                            const gradientId = `lineThresholdGradient-${safeDataKey}`;
                            strokeValue = `url(#${gradientId})`;

                            // Build hard-edged gradient stops from the thresholds (top = dataMax, bottom = dataMin).
                            // Colors run top-to-bottom from the highest threshold color down to the base stroke.
                            const descThresholds = [...sortedThresholds].reverse();
                            const stops: Array<{ offset: number; color?: string }> = [
                                { offset: 0, color: descThresholds[0].color ?? lineColor },
                            ];
                            descThresholds.forEach((t, index) => {
                                const offset = clamp((dataMax - Number(t.ifAbove)) / range);
                                const nextColor =
                                    index + 1 < descThresholds.length
                                        ? (descThresholds[index + 1].color ?? lineColor)
                                        : lineColor;
                                stops.push({ offset, color: t.color ?? lineColor });
                                stops.push({ offset, color: nextColor });
                            });

                            gradientDef = (
                                <defs key={`${gradientId}-defs`}>
                                    <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                                        {stops.map((stop, index) => (
                                            <stop
                                                key={`${gradientId}-stop-${index}`}
                                                offset={stop.offset}
                                                stopColor={stop.color}
                                            />
                                        ))}
                                    </linearGradient>
                                </defs>
                            );
                        }
                        return (
                            <Fragment key={`${line.dataKey}${disable.length}`}>
                                {gradientDef}
                                <Line
                                    key={line.dataKey}
                                    type={lineType ?? 'linear'}
                                    dataKey={line.dataKey}
                                    stroke={strokeValue}
                                    hide={isDisabled}
                                    className={`line-hover line-hover-${originalIndex}`}
                                    dot={
                                        dots && {
                                            fill: lineColor,
                                        }
                                    }
                                    strokeWidth={lineStroke}
                                    animationDuration={chartMotion.duration.dataEntry}
                                    animationEasing={chartMotion.easing.dataEntry}
                                    activeDot={
                                        sortedThresholds.length > 0
                                            ? (dotProps: any): JSX.Element => {
                                                  // Resolve the active dot color from the
                                                  // threshold the hovered value falls into so it
                                                  // matches the line's gradient color at that point.
                                                  const dotValue = dotProps?.payload?.[line.dataKey];
                                                  const fillColor =
                                                      typeof dotValue === 'number'
                                                          ? getThresholdColor(dotValue)
                                                          : lineColor;
                                                  return (
                                                      <Dot
                                                          cx={dotProps.cx}
                                                          cy={dotProps.cy}
                                                          r={5}
                                                          fill={fillColor}
                                                          stroke={theme.palette.background.paper}
                                                          onMouseOver={() => {
                                                              setActiveLine([
                                                                  { dataKey: line.dataKey, stroke: fillColor },
                                                              ]);
                                                          }}
                                                          onMouseLeave={() => {
                                                              setActiveLine([]);
                                                          }}
                                                      />
                                                  );
                                              }
                                            : {
                                                  r: 5,
                                                  fill: lineColor,
                                                  stroke: theme.palette.background.paper,
                                                  onMouseOver: (): void => {
                                                      setActiveLine([{ ...line, stroke: lineColor }]);
                                                  },
                                                  onMouseLeave: (): void => {
                                                      setActiveLine([]);
                                                  },
                                              }
                                    }
                                />
                            </Fragment>
                        );
                    })}
                    {/* Reference lines */}
                    {xReferenceLines?.map((refLine) => (
                        <ReferenceLine
                            key={refLine.value}
                            x={refLine.value}
                            stroke="transparent"
                            label={
                                <CustomReferenceLineLabel
                                    pos="x"
                                    size={size}
                                    refLineStyle={refLine.style ?? 'text'}
                                    xRefLabelText={refLine.label}
                                    width="100%"
                                    surfaceColor={surfaceColor}
                                    generatedClasses={generatedClasses}
                                />
                            }
                        />
                    ))}
                    {yReferenceLines?.map((refLine) => (
                        <ReferenceLine
                            key={refLine.value}
                            y={refLine.value}
                            stroke="transparent"
                            label={
                                <CustomReferenceLineLabel
                                    pos="y"
                                    size={size}
                                    width="100%"
                                    surfaceColor={surfaceColor}
                                    refLineStyle={refLine.style ?? 'text'}
                                    yRefLabelText={refLine.label}
                                    generatedClasses={generatedClasses}
                                />
                            }
                        />
                    ))}
                </RechartsLineChart>
            </ResponsiveContainer>
        </Box>
    );
};
