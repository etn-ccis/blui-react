export type TimeSelectorProps = {
    graphWidth?: number;
    searchCurrent?: boolean;
    setSearchCurrent?: (value: boolean) => void;
    granularity?: 'day' | 'week' | 'month' | 'year';
    setGranularity?: (value: 'day' | 'week' | 'month' | 'year') => void;
};
