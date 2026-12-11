import React, { JSX } from 'react';
import { ReferenceArea, useXAxisScale, useYAxisScale, usePlotArea } from 'recharts';
import { Box } from '@mui/material';
import { CheckCircle } from '@mui/icons-material';

type Threshold = {
    value: number | string;
    color?: string;
    icon?: JSX.Element;
    iconColor?: string;
};

export type ChartUnderlayProps = {
    // Direction of the threshold bands
    orientation: 'horizontal' | 'vertical';

    // The thresholds with optional icons for each zone
    thresholds?: Threshold[];
};

type ChartUnderlayContext = {
    chartType?: 'bar';
    categories?: Array<number | string>;
};

// Builds the small icon shown in a zone's top-left corner
const refAreaIcon =
    (iconColor: string, icon: JSX.Element) =>
    ({ viewBox }: { viewBox?: { x?: number; y?: number; height?: number } }): JSX.Element => {
        const x = viewBox?.x || 0;
        const y = viewBox?.y || 0;
        const bandHeight = viewBox?.height;
        const bandBottom = bandHeight === undefined ? y : Math.max(y, y + bandHeight);
        const iconY = bandHeight !== undefined && Math.abs(bandHeight) < 20 ? bandBottom - 20 : y + 4;

        return (
            <foreignObject x={x + 4} y={iconY} width={16} height={16}>
                <Box
                    sx={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: iconColor,
                        '& svg': { width: 14, height: 14 },
                    }}
                >
                    {icon}
                </Box>
            </foreignObject>
        );
    };

// Renders ReferenceArea zones dynamically from the thresholdsWithIcons prop. Entries are
// sorted by value, and each entry colors/icons the zone from its value down to the previous
// entry's value (the lowest entry is open below), so a single entry renders one zone from
// its value to the bottom of the chart, and any number of entries can be provided.
const renderRefAreas = ({
    orientation,
    thresholds,
}: {
    orientation: 'horizontal' | 'vertical';
    thresholds: Threshold[];
}): JSX.Element => {
    const sorted = [...thresholds].sort((a, b) => Number(a.value) - Number(b.value));

    return (
        <>
            {sorted.map((zone, index) => {
                const lowerBound = index === 0 ? undefined : sorted[index - 1].value;
                const upperBound = zone.value;
                const icon = zone.icon ?? <CheckCircle fontSize="small" />;

                return orientation === 'horizontal' ? (
                    <ReferenceArea
                        key={`ref-area-${index}`}
                        fill={zone.color}
                        fillOpacity="1"
                        y1={upperBound}
                        y2={lowerBound}
                        label={refAreaIcon(zone.iconColor ?? '', icon)}
                    />
                ) : (
                    <ReferenceArea
                        key={`ref-area-${index}`}
                        fill={zone.color}
                        fillOpacity="1"
                        x1={lowerBound}
                        x2={upperBound}
                        label={refAreaIcon(zone.iconColor ?? '', icon)}
                    />
                );
            })}
        </>
    );
};

// Draws band-aligned zones for a vertical BarChart (categories on the x-axis), with edges
// centered on each matched category, mirroring BarChartCenteredZones for any number of zones.
const BandRefAreasX = ({
    zones,
    centers,
}: {
    zones: Threshold[];
    centers: Array<number | string>;
}): JSX.Element | null => {
    const mapX = useXAxisScale();
    const plotArea = usePlotArea();

    if (!mapX || !plotArea) return null;

    const { x: left, y: top, width: plotWidth, height } = plotArea;
    if (left === undefined || top === undefined || plotWidth === undefined || height === undefined) return null;

    const pixelCenters = centers.map((category) => mapX(category, { position: 'middle' }));
    if (pixelCenters.some((center) => center === undefined)) return null;

    return (
        <>
            {zones.map((zone, index) => {
                const start = index === 0 ? left : pixelCenters[index - 1]!;
                const end = pixelCenters[index]!;
                const width = end - start;
                if (width <= 0) return null;
                const icon = zone.icon ?? <CheckCircle fontSize="small" />;

                return (
                    <g key={`bar-ref-area-x-${index}`}>
                        <rect x={start} y={top} width={width} height={height} fill={zone.color} fillOpacity="1" />
                        {refAreaIcon(zone.iconColor ?? '', icon)({ viewBox: { x: start, y: top } })}
                    </g>
                );
            })}
        </>
    );
};

// Draws band-aligned zones for a horizontal BarChart (categories on the y-axis), with edges
// centered on each matched category, mirroring HorizontalBarChartCenteredZones for any number
// of zones.
const BandRefAreasY = ({
    zones,
    centers,
}: {
    zones: Threshold[];
    centers: Array<number | string>;
}): JSX.Element | null => {
    const mapY = useYAxisScale();
    const plotArea = usePlotArea();

    if (!mapY || !plotArea) return null;

    const { x: left, y: top, width, height: plotHeight } = plotArea;
    if (left === undefined || top === undefined || width === undefined || plotHeight === undefined) return null;
    const bottom = top + plotHeight;

    const pixelCenters = centers.map((category) => mapY(category, { position: 'middle' }));
    if (pixelCenters.some((center) => center === undefined)) return null;

    return (
        <>
            {zones.map((zone, index) => {
                const start = index === 0 ? bottom : pixelCenters[index - 1]!;
                const end = pixelCenters[index]!;
                const y = Math.min(start, end);
                const zoneHeight = Math.abs(start - end);
                if (zoneHeight <= 0) return null;
                const icon = zone.icon ?? <CheckCircle fontSize="small" />;

                return (
                    <g key={`bar-ref-area-y-${index}`}>
                        <rect x={left} y={y} width={width} height={zoneHeight} fill={zone.color} fillOpacity="1" />
                        {refAreaIcon(zone.iconColor ?? '', icon)({ viewBox: { x: left, y } })}
                    </g>
                );
            })}
        </>
    );
};

// Renders ReferenceArea zones for BarChart from the thresholdsWithIcons prop, generalizing
// renderBarChartAreas (kept above for backward compatibility) to accept any number of threshold
// entries — the same behavior renderRefAreas provides for non-bar charts. When the chart's band
// axis (x for vertical BarChart, y for horizontal BarChart) resolves the threshold values to
// categories, zone edges are centered on the matched category (mirroring BarChartCenteredZones /
// HorizontalBarChartCenteredZones); otherwise zones fall back to the raw threshold values on a
// numeric axis.
const renderBarRefAreas = ({
    orientation,
    thresholds,
    categories,
}: {
    orientation: 'horizontal' | 'vertical';
    thresholds: Threshold[];
    categories?: Array<number | string>;
}): JSX.Element => {
    const sorted = [...thresholds].sort((a, b) => Number(a.value) - Number(b.value));
    const normalize = (value: number | string): string => String(value).toLowerCase();
    const resolvedCategories = categories
        ? sorted.map((zone) => categories.find((category) => normalize(category) === normalize(zone.value)))
        : [];
    const allResolved = categories && resolvedCategories.every((category) => category !== undefined);

    if (allResolved) {
        return orientation === 'horizontal' ? (
            <BandRefAreasY zones={sorted} centers={resolvedCategories} />
        ) : (
            <BandRefAreasX zones={sorted} centers={resolvedCategories} />
        );
    }

    return (
        <>
            {sorted.map((zone, index) => {
                const lowerBound = index === 0 ? undefined : sorted[index - 1].value;
                const upperBound = zone.value;
                const icon = zone.icon ?? <CheckCircle fontSize="small" />;

                return orientation === 'horizontal' ? (
                    <ReferenceArea
                        key={`bar-ref-area-${index}`}
                        fill={zone.color}
                        fillOpacity="1"
                        y1={upperBound}
                        y2={lowerBound}
                        label={refAreaIcon(zone.iconColor ?? '', icon)}
                    />
                ) : (
                    <ReferenceArea
                        key={`bar-ref-area-${index}`}
                        fill={zone.color}
                        fillOpacity="1"
                        x1={lowerBound}
                        x2={upperBound}
                        label={refAreaIcon(zone.iconColor ?? '', icon)}
                    />
                );
            })}
        </>
    );
};

// Builds the recharts <ReferenceArea> bands for generic chart underlay usage.
export const renderChartUnderlay = (
    { orientation, thresholds }: ChartUnderlayProps,
    { chartType, categories }: ChartUnderlayContext = {}
): JSX.Element => {
    if (chartType === 'bar') {
        if (thresholds && thresholds.length > 0) {
            return renderBarRefAreas({ orientation, thresholds, categories });
        }
    }

    if (thresholds && thresholds.length > 0) {
        return renderRefAreas({ orientation, thresholds });
    }

    return <></>;
};

// Declarative configuration element for generic charts
export const ChartUnderlay = (props: ChartUnderlayProps): JSX.Element => renderChartUnderlay(props);
