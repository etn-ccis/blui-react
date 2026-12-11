import { TooltipProps } from 'recharts';

export type LineConfig = {
    dataKey: string;
    stroke: string;
    strokeDasharray?: string;
};

export type DataManipulationProps = {
    label?: string;
    lines: LineConfig[];
    xAxisKey: string;
    data: {
        partial: Record<string, any>;
        full: Record<string, any>;
    };
    legend?: boolean;
    tooltip?: boolean;
    dots?: boolean;
    graphWidth: number;
    graphHeight: number;
};

export type CustomLegendProps = {
    payload: ReadonlyArray<{ value?: string | number; color?: string }>;
};

export type TooltipDataGranularityPayload = {
    name?: string | number;
    payload: Record<string, any>;
};

export type TooltipDataGranularityProps = TooltipProps<number, string> & {
    active?: boolean;
    payload?: TooltipDataGranularityPayload[];
    xAxisKey: string;
    lines: LineConfig[];
    granularity: string;
};
