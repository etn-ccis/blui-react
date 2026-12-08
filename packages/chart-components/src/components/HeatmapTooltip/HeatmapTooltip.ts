import { HeatmapValueFormatOptions } from '../../core/shared/heatmap';

export type HeatmapTooltipContent = {
    title: string;
    subtitle: string;
    value: number;
    color: string;
    valueLabel?: string;
};

export type HeatmapTooltipStyle = {
    fontFamily: string;
};

export const escapeHeatmapTooltipHtml = (value: string): string =>
    value
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');

export const buildHeatmapTooltipHtml = (
    content: HeatmapTooltipContent,
    valueFormat: HeatmapValueFormatOptions,
    style: HeatmapTooltipStyle
): string => {
    const unit = valueFormat.unit ?? '';
    const unitPrefix = valueFormat.unitPrefix ?? false;
    const safeUnit = escapeHeatmapTooltipHtml(unit);
    const prefix = unit && unitPrefix ? `<span style="font-weight:300;margin-right:2px">${safeUnit}</span>` : '';
    const suffix = unit && !unitPrefix ? `<span style="font-weight:300;margin-left:2px">${safeUnit}</span>` : '';
    return (
        `<div style="min-width:196px;font-family:${style.fontFamily}">` +
        `<div style="display:flex;justify-content:space-between;gap:24px;font-weight:600;font-size:16px;margin-bottom:12px">` +
        `<span>${escapeHeatmapTooltipHtml(content.title)}</span><span>${escapeHeatmapTooltipHtml(content.subtitle)}</span></div>` +
        `<div style="display:flex;justify-content:space-between;align-items:center;gap:24px">` +
        `<span style="display:flex;align-items:center;gap:8px">` +
        `<span style="width:12px;height:12px;border-radius:50%;background:${escapeHeatmapTooltipHtml(content.color)};display:inline-block"></span>` +
        `${content.valueLabel ? `<span style="font-size:16px">${escapeHeatmapTooltipHtml(content.valueLabel)}</span>` : ''}` +
        `</span>` +
        `<span style="font-size:16px">${prefix}<span style="font-weight:600">${content.value.toLocaleString('en-US')}</span>${suffix}</span>` +
        `</div></div>`
    );
};
