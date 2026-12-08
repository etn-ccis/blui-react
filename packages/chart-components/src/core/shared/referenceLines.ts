/** Presentation style for a chart reference-line label. */
export type ReferenceLineStyle = 'text' | 'chip';

/** Configuration for a reference line on a categorical or numeric chart axis. */
export type ChartReferenceLine = {
    /** Axis value where the reference line is rendered. */
    value: string | number;
    /** Optional label rendered with the reference line. */
    label?: string;
    /** Label presentation. Defaults to `'text'`. */
    style?: ReferenceLineStyle;
};

/** Normalize an optional reference-line collection for chart rendering. */
export const normalizeReferenceLines = (referenceLines?: ChartReferenceLine[]): ChartReferenceLine[] =>
    referenceLines ?? [];
