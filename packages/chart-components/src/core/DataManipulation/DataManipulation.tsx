import React, { JSX, useEffect, useRef, useState } from 'react';
import { Line, XAxis, YAxis, CartesianGrid, Legend, Tooltip, LineChart } from 'recharts';
import { Box, Typography } from '@mui/material';
import { ChannelValue } from '@brightlayer-ui/react-components';
import { TimeSelector } from '../TimeSelector';
import { CustomLegendProps, DataManipulationProps, TooltipDataGranularityProps } from './types';

const CustomLegend = ({ payload }: CustomLegendProps): JSX.Element => (
    <>
        {payload.map((item) => (
            <Box key={item.value} sx={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px' }}>
                <Box
                    sx={{
                        width: '14px',
                        height: '14px',
                        backgroundColor: `${item.color}`,
                        borderRadius: '10%',
                    }}
                />
                <Typography variant="body2" sx={{ fontFamily: 'Open Sans' }}>
                    {item.value}
                </Typography>
            </Box>
        ))}
    </>
);

const TooltipDataGranularity = ({
    active,
    payload = [],
    xAxisKey,
    lines,
    granularity,
}: TooltipDataGranularityProps): JSX.Element | null => {
    if (active && payload.length > 0) {
        let time = '';
        switch (granularity) {
            case 'day':
                time = `${new Date(payload[0].payload[xAxisKey]).toLocaleString('en-GB', {
                    hour: '2-digit',
                    minute: '2-digit',
                })}`;
                break;
            case 'week':
                time = payload[0].payload[xAxisKey];
                break;
            case 'month':
                time = payload[0].payload[xAxisKey] + payload[0].payload.monthName;
                break;
            default:
                time = ((): string => {
                    const currentYear = new Date().getFullYear();
                    const initialDate = new Date(currentYear, 0);
                    const date = new Date(initialDate.setDate(payload[0].payload[xAxisKey])).toLocaleString('en-GB', {
                        day: '2-digit',
                        month: 'short',
                    });
                    return date;
                })();
        }

        const t = time;

        return (
            <Box
                className="tooltip"
                sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    p: '16px',
                    gap: '8px',
                    backgroundColor: '#ffffff',
                    boxShadow:
                        '0px 2px 1px -1px rgba(0, 0, 0, 0.2), 0px 1px 1px rgba(0, 0, 0, 0.14), 0px 1px 3px rgba(0, 0, 0, 0.12)',
                    borderRadius: '4px',
                    fontFamily: 'Open Sans',
                    fontStyle: 'normal',
                    fontWeight: 400,
                    fontSize: '14px',
                    lineHeight: '20px',
                    color: '#424e54',
                }}
            >
                {t}
                {lines.map((line, index) => (
                    <Box
                        key={line.stroke}
                        className="tooltip2"
                        sx={{ display: 'flex', flexDirection: 'row', p: '5px 0' }}
                    >
                        <Box
                            sx={{
                                width: '14px',
                                height: '14px',
                                backgroundColor: `${line.stroke}`,
                                borderRadius: '50%',
                            }}
                        />
                        <Typography variant="body2" sx={{ left: '10px', bottom: '3px', position: 'relative' }}>
                            {payload[index]?.name}
                        </Typography>
                        <Box
                            sx={{
                                pl: '50px',
                                bottom: '3px',
                                position: 'relative',
                                float: 'right',
                                ml: 'auto',
                                mr: 0,
                            }}
                        >
                            <ChannelValue
                                key={line.dataKey}
                                value={payload[0].payload[line.dataKey]}
                                unitSpace="hide"
                                color="#424E54"
                                placeholder={undefined}
                                onPointerEnterCapture={undefined}
                                onPointerLeaveCapture={undefined}
                            />
                        </Box>
                    </Box>
                ))}
            </Box>
        );
    }
    return null;
};

const getDaysInMonth = (date: Date): number => new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();

const isLeapYear = (year: number): boolean => new Date(year, 1, 29).getMonth() === 1;

export const DataManipulation: React.FC<DataManipulationProps> = (props) => {
    const {
        lines,
        xAxisKey,
        data,
        legend = true,
        tooltip = true,
        dots = true,
        graphWidth = 900,
        graphHeight = 500,
    } = props;
    const wrapperRef = useRef<HTMLDivElement>(null);
    const chartRef = useRef<any>(null);
    const [graphData, setGraphData] = useState<any[]>([]);
    const [searchCurrent, setSearchCurrent] = useState(true);
    const [granularity, setGranularity] = useState<'day' | 'week' | 'month' | 'year'>('day');

    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

    const tickArrayMedium = [
        data[searchCurrent ? 'partial' : 'full'].day[0][xAxisKey],
        data[searchCurrent ? 'partial' : 'full'].day[0][xAxisKey] + 4 * 3600000,
        data[searchCurrent ? 'partial' : 'full'].day[0][xAxisKey] + 8 * 3600000,
        data[searchCurrent ? 'partial' : 'full'].day[0][xAxisKey] + 12 * 3600000,
        data[searchCurrent ? 'partial' : 'full'].day[0][xAxisKey] + 16 * 3600000,
        data[searchCurrent ? 'partial' : 'full'].day[0][xAxisKey] + 20 * 3600000,
        data[searchCurrent ? 'partial' : 'full'].day[0][xAxisKey] + 23 * 3600000,
    ];

    // function to convert epoch timestamp to tick value for day week month year
    const xAxistimeFormatter = (tick: any): string => {
        if (granularity === 'day') {
            const thisDate = (num = tick): string =>
                `${new Date(num).toLocaleString('en-GB', {
                    hour: '2-digit',
                    minute: '2-digit',
                })}`;

            return thisDate();
        }
        if (granularity === 'year') {
            const date = new Date(new Date().getFullYear(), 0, tick);
            return new Intl.DateTimeFormat('en-GB', { month: 'short' }).format(date);
        }
        if (granularity === 'week' && tick.length > 0) return tick.substring(0, 3);
        return tick;
    };

    const legendOn = legend ? (
        <Legend
            verticalAlign="top"
            height={48}
            align="left"
            content={(contentProps) => <CustomLegend payload={contentProps.payload || []} />}
        />
    ) : (
        <div />
    );

    /* function adds dummy data to the end if the time period is not
   complete also conevrt data to required format */
    const modifyData = (): void => {
        const deepDataCopy = JSON.parse(JSON.stringify(data[searchCurrent ? 'partial' : 'full'][granularity]));

        let startOfPadding = 0;
        // get month Name for tooltip
        const monthName =
            granularity === 'month'
                ? new Date(deepDataCopy[0][xAxisKey]).toLocaleString('default', {
                      month: 'short',
                  })
                : '';
        switch (granularity) {
            case 'day': {
                const timeInterval = deepDataCopy[1][xAxisKey] - deepDataCopy[0][xAxisKey];
                const noOfPoints = 86400000 / (deepDataCopy[1][xAxisKey] - deepDataCopy[0][xAxisKey]);
                startOfPadding = deepDataCopy[0][xAxisKey] - timeInterval;

                for (let i = deepDataCopy.length - 1; i < noOfPoints; i += 1) {
                    const emptyElement: Record<string, any> = {};
                    const timestamp = deepDataCopy[deepDataCopy.length - 1][xAxisKey] + timeInterval;
                    emptyElement[xAxisKey] = timestamp;
                    if (deepDataCopy[i] === undefined) {
                        deepDataCopy.push(emptyElement);
                    }
                }
                break;
            }
            case 'week': {
                for (let i = 0; i < 7; i += 1) {
                    const emptyElement: Record<string, any> = {};
                    emptyElement[xAxisKey] = days[i];
                    if (deepDataCopy[i] === undefined) {
                        deepDataCopy.push(emptyElement);
                    } else if (deepDataCopy[i][xAxisKey] !== days[i]) {
                        deepDataCopy[i][xAxisKey] = days[i];
                    }
                }
                break;
            }
            default: {
                // year or month
                let daysInPeriod = 0;
                const referenceDate = new Date();
                referenceDate.setDate(referenceDate.getDate() - 1);
                if (granularity === 'month') {
                    daysInPeriod = getDaysInMonth(referenceDate);
                } else {
                    daysInPeriod = isLeapYear(referenceDate.getFullYear()) ? 366 : 365;
                }
                for (let i = 0; i < daysInPeriod; i += 1) {
                    const emptyElement: Record<string, any> = {};

                    emptyElement[xAxisKey] = i + 1;
                    // @ts-ignore
                    emptyElement.monthName = monthName;
                    if (deepDataCopy[i] === undefined) {
                        deepDataCopy.push(emptyElement);
                    } else if (deepDataCopy[i][xAxisKey] !== i + 1) {
                        deepDataCopy[i][xAxisKey] = i + 1;
                        deepDataCopy[i].monthName = monthName;
                    }
                }
                break;
            }
        }

        // pad either end of week and month data so first entry shows.
        if (granularity !== 'year') {
            const addFirst = JSON.parse(JSON.stringify(deepDataCopy[0]));
            addFirst[xAxisKey] = granularity === 'day' ? startOfPadding : '';
            addFirst.monthName = monthName;
            deepDataCopy.unshift(addFirst);

            const addLast = JSON.parse(JSON.stringify(deepDataCopy[deepDataCopy.length - 1]));
            addLast[xAxisKey] = '';
            deepDataCopy.push(addLast);
        }

        setGraphData(deepDataCopy);
    };

    useEffect(() => {
        modifyData();
    }, [data, searchCurrent, granularity]);

    return (
        <Box ref={wrapperRef} sx={{ fontFamily: 'Open Sans', fontStyle: 'normal', fontWeight: 400 }}>
            <TimeSelector
                granularity={granularity}
                setGranularity={setGranularity}
                graphWidth={graphWidth}
                searchCurrent={searchCurrent}
                setSearchCurrent={setSearchCurrent}
            />
            <LineChart
                ref={chartRef}
                width={graphWidth}
                height={graphHeight}
                data={graphData}
                margin={{
                    top: 33,
                    right: 75,
                    left: 25,
                    bottom: 5,
                }}
            >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis
                    dataKey={xAxisKey}
                    allowDataOverflow
                    tickFormatter={xAxistimeFormatter}
                    ticks={granularity === 'day' ? tickArrayMedium : undefined}
                    tickMargin={16}
                    interval={
                        granularity === 'week'
                            ? 0
                            : granularity === 'month'
                              ? 3
                              : granularity === 'year'
                                ? 30
                                : 'preserveEnd'
                    }
                    stroke="black"
                    tickLine={false}
                />
                <YAxis stroke="black" tickLine={false} />
                {tooltip && (
                    <Tooltip
                        cursor={{
                            stroke: '#E8EAEA',
                            strokeWidth: 1,
                            strokeDasharray: '6 6',
                        }}
                        wrapperStyle={{ outline: 'none' }}
                        content={<TooltipDataGranularity granularity={granularity} lines={lines} xAxisKey={xAxisKey} />}
                    />
                )}
                {legendOn}
                {lines.map((line) => (
                    <Line
                        key={line.dataKey}
                        type="linear"
                        dataKey={line.dataKey}
                        stroke={line.stroke}
                        strokeWidth={3}
                        strokeDasharray={line.strokeDasharray}
                        dot={
                            dots && {
                                fill: line.stroke,
                            }
                        }
                        isAnimationActive={false}
                    />
                ))}
            </LineChart>
        </Box>
    );
};
