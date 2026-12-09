import { Box, unstable_composeClasses as composeClasses } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import React, { JSX } from 'react';
import { cx } from '@emotion/css';
import pieChartClasses, { getPieChartUtilityClass, PieChartClasses } from './PieChartClasses';
import { PieChartData } from './types';

type EnrichedPieChartData = PieChartData & { fill: string };

export type RightSideLegendProps = {
    data: EnrichedPieChartData[];
    size: 'small' | 'medium' | 'large';
    height: number;
    legendColumnCount: number;
    legendValueOrientation: 'horizontal' | 'vertical' | null;
    showLegendValue: boolean;
    showLegendPercentage: boolean;
    classes?: PieChartClasses;
    formatLegendLabel: (item: EnrichedPieChartData, index: number) => React.ReactNode;
    formatLegendValue: (item: EnrichedPieChartData, index: number) => string | null;
    formatLegendPercentage: (item: EnrichedPieChartData, index: number) => string | null;
    onLegendHover?: (name: string) => void;
    onLegendLeave?: () => void;
};

const useUtilityClasses = (classes?: PieChartClasses): Record<string, string> =>
    composeClasses(
        {
            legend: ['legend'],
            legendItem: ['legendItem'],
            legendIcon: ['legendIcon'],
            legendLabel: ['legendLabel'],
            legendValue: ['legendValue'],
            legendUnits: ['legendUnits'],
        },
        getPieChartUtilityClass,
        { classes: classes ?? {} } as any
    ) as Record<string, string>;

export const RightSideLegend: React.FC<RightSideLegendProps> = ({
    data,
    size,
    height,
    legendColumnCount,
    legendValueOrientation,
    showLegendValue,
    showLegendPercentage,
    classes,
    formatLegendLabel,
    formatLegendValue,
    formatLegendPercentage,
    onLegendHover,
    onLegendLeave,
}) => {
    const themeBase = useTheme();
    const theme = { ...themeBase, palette: themeBase.vars?.palette ?? themeBase.palette };
    const generatedClasses = useUtilityClasses(classes);
    const textColor = theme.palette.text.primary;
    const isVertical = legendValueOrientation === 'vertical';
    const isHorizontal = legendValueOrientation === 'horizontal';
    const fontSize = '16px';

    const getItemHoverProps = (
        item: EnrichedPieChartData
    ): { style: React.CSSProperties; onMouseEnter: () => void; onMouseLeave: () => void } => ({
        style: {
            cursor: onLegendHover ? 'pointer' : undefined,
        },
        onMouseEnter: () => onLegendHover?.(item.name),
        onMouseLeave: () => onLegendLeave?.(),
    });

    const verticalLegendGridStyle: React.CSSProperties = {
        display: 'inline-grid',
        gridTemplateColumns: `repeat(${legendColumnCount}, 120px)`,
        columnGap: '36px',
        rowGap: '36px',
    };
    const verticalLegendItemWidth = '120px';
    const contentHeightBySize = { large: 272, medium: 220, small: 176 } as const;
    const defaultLegendItemHeight = 24;
    const defaultLegendItemGap = 24;
    const maxDefaultLegendItemsPerColumn = Math.floor(
        (contentHeightBySize[size] + defaultLegendItemGap) / (defaultLegendItemHeight + defaultLegendItemGap)
    );
    const willDefaultLegendWrap = data.length > maxDefaultLegendItemsPerColumn;
    const defaultLegendJustifyContent = willDefaultLegendWrap ? 'flex-start' : 'center';

    const renderChannelValue = (value: string, unit?: string): JSX.Element => (
        <Box style={{ display: 'flex', alignItems: 'center' }}>
            <span
                className={cx(pieChartClasses.legendValue, generatedClasses.legendValue)}
                style={{
                    color: textColor,
                    fontSize,
                    fontStyle: 'normal',
                    fontWeight: 600,
                    lineHeight: 'normal',
                    fontFeatureSettings: "'liga' off, 'clig' off",
                    whiteSpace: 'nowrap',
                }}
            >
                {value}
            </span>
            {unit && (
                <>
                    <Box style={{ width: '4px', height: '4px', flexShrink: 0 }} />
                    <span
                        className={cx(pieChartClasses.legendUnits, generatedClasses.legendUnits)}
                        style={{
                            color: textColor,
                            fontSize,
                            fontStyle: 'normal',
                            fontWeight: 300,
                            lineHeight: 'normal',
                            fontFeatureSettings: "'liga' off, 'clig' off",
                            whiteSpace: 'nowrap',
                        }}
                    >
                        {unit}
                    </span>
                </>
            )}
        </Box>
    );

    return (
        <Box
            className={cx(pieChartClasses.legend, generatedClasses.legend)}
            style={{
                display: 'flex',
                alignItems: 'flex-start',
                height: `${height}px`,
                minWidth: '332px',
                gap: '24px',
                alignSelf: 'stretch',
                justifyContent: 'flex-start',
            }}
        >
            {isVertical ? (
                showLegendPercentage ? (
                    <Box style={verticalLegendGridStyle}>
                        {data.map((item, index) => (
                            <Box
                                key={`legend-right-${item.name}`}
                                data-pie-legend-index={index}
                                className={cx(pieChartClasses.legendItem, generatedClasses.legendItem)}
                                onMouseEnter={getItemHoverProps(item).onMouseEnter}
                                onMouseLeave={getItemHoverProps(item).onMouseLeave}
                                style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '2px',
                                    alignItems: 'flex-start',
                                    width: verticalLegendItemWidth,
                                    ...getItemHoverProps(item).style,
                                }}
                            >
                                <Box
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '8px',
                                        height: '24px',
                                        width: '100%',
                                    }}
                                >
                                    <Box
                                        className={cx(pieChartClasses.legendIcon, generatedClasses.legendIcon)}
                                        style={{
                                            width: '12px',
                                            height: '12px',
                                            borderRadius: '50%',
                                            backgroundColor: item.fill,
                                            flexShrink: 0,
                                        }}
                                    />
                                    <span
                                        className={cx(pieChartClasses.legendLabel, generatedClasses.legendLabel)}
                                        style={{
                                            color: textColor,
                                            fontSize,
                                            fontStyle: 'normal',
                                            fontWeight: 400,
                                            lineHeight: 'normal',
                                            fontFeatureSettings: "'liga' off, 'clig' off",
                                            whiteSpace: 'nowrap',
                                            maxWidth: '160px',
                                            flexShrink: 0,
                                        }}
                                    >
                                        {formatLegendLabel(item, index)}
                                    </span>
                                </Box>
                                {((): JSX.Element | null => {
                                    if (!showLegendValue) return null;
                                    const value = formatLegendValue(item, index);
                                    return value !== null ? (
                                        <Box
                                            style={{
                                                display: 'flex',
                                                height: '24px',
                                                paddingLeft: '16px',
                                                alignItems: 'center',
                                                alignSelf: 'stretch',
                                            }}
                                        >
                                            {renderChannelValue(value, item.unit)}
                                        </Box>
                                    ) : null;
                                })()}
                                {((): JSX.Element | null => {
                                    if (!showLegendPercentage) return null;
                                    const percentage = formatLegendPercentage(item, index);
                                    return percentage !== null ? (
                                        <Box
                                            style={{
                                                display: 'flex',
                                                height: '24px',
                                                paddingLeft: '16px',
                                                alignItems: 'center',
                                                alignSelf: 'stretch',
                                            }}
                                        >
                                            {renderChannelValue(percentage, '%')}
                                        </Box>
                                    ) : null;
                                })()}
                            </Box>
                        ))}
                    </Box>
                ) : showLegendValue ? (
                    <Box style={verticalLegendGridStyle}>
                        {data.map((item, index) => (
                            <Box
                                key={`legend-right-${item.name}`}
                                data-pie-legend-index={index}
                                className={cx(pieChartClasses.legendItem, generatedClasses.legendItem)}
                                onMouseEnter={getItemHoverProps(item).onMouseEnter}
                                onMouseLeave={getItemHoverProps(item).onMouseLeave}
                                style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '2px',
                                    alignItems: 'flex-start',
                                    width: verticalLegendItemWidth,
                                    ...getItemHoverProps(item).style,
                                }}
                            >
                                <Box
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '8px',
                                        height: '24px',
                                        width: '100%',
                                    }}
                                >
                                    <Box
                                        className={cx(pieChartClasses.legendIcon, generatedClasses.legendIcon)}
                                        style={{
                                            width: '12px',
                                            height: '12px',
                                            borderRadius: '50%',
                                            backgroundColor: item.fill,
                                            flexShrink: 0,
                                        }}
                                    />
                                    <span
                                        className={cx(pieChartClasses.legendLabel, generatedClasses.legendLabel)}
                                        style={{
                                            color: textColor,
                                            fontSize,
                                            fontStyle: 'normal',
                                            fontWeight: 400,
                                            lineHeight: 'normal',
                                            fontFeatureSettings: "'liga' off, 'clig' off",
                                            whiteSpace: 'nowrap',
                                            maxWidth: '160px',
                                            flexShrink: 0,
                                        }}
                                    >
                                        {formatLegendLabel(item, index)}
                                    </span>
                                </Box>
                                {((): JSX.Element | null => {
                                    const value = formatLegendValue(item, index);
                                    return value !== null ? (
                                        <Box
                                            style={{
                                                display: 'flex',
                                                height: '24px',
                                                paddingLeft: '16px',
                                                alignItems: 'center',
                                                alignSelf: 'stretch',
                                            }}
                                        >
                                            {renderChannelValue(value, item.unit)}
                                        </Box>
                                    ) : null;
                                })()}
                            </Box>
                        ))}
                    </Box>
                ) : (
                    <Box
                        style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '24px',
                            alignItems: 'flex-start',
                            alignSelf: 'stretch',
                            justifyContent: defaultLegendJustifyContent,
                        }}
                    >
                        {data.map((item, index) => (
                            <Box
                                key={`legend-right-${item.name}`}
                                data-pie-legend-index={index}
                                className={cx(pieChartClasses.legendItem, generatedClasses.legendItem)}
                                onMouseEnter={getItemHoverProps(item).onMouseEnter}
                                onMouseLeave={getItemHoverProps(item).onMouseLeave}
                                style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '2px',
                                    alignItems: 'flex-start',
                                    ...getItemHoverProps(item).style,
                                }}
                            >
                                <Box style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <Box
                                        className={cx(pieChartClasses.legendIcon, generatedClasses.legendIcon)}
                                        style={{
                                            width: '12px',
                                            height: '12px',
                                            borderRadius: '50%',
                                            backgroundColor: item.fill,
                                            flexShrink: 0,
                                        }}
                                    />
                                    <span
                                        className={cx(pieChartClasses.legendLabel, generatedClasses.legendLabel)}
                                        style={{
                                            color: textColor,
                                            fontSize,
                                            fontStyle: 'normal',
                                            fontWeight: 400,
                                            lineHeight: 'normal',
                                            fontFeatureSettings: "'liga' off, 'clig' off",
                                            maxWidth: '160px',
                                        }}
                                    >
                                        {formatLegendLabel(item, index)}
                                    </span>
                                </Box>
                            </Box>
                        ))}
                    </Box>
                )
            ) : isHorizontal ? (
                <Box
                    style={{
                        display: 'flex',
                        flexDirection: 'column',
                        flexWrap: 'wrap',
                        rowGap: '32px',
                        columnGap: '40px',
                        alignContent: 'flex-start',
                        alignItems: 'flex-start',
                        alignSelf: 'stretch',
                        justifyContent: 'flex-start',
                    }}
                >
                    {data.map((item, index) => (
                        <Box
                            key={`legend-right-${item.name}`}
                            data-pie-legend-index={index}
                            className={cx(pieChartClasses.legendItem, generatedClasses.legendItem)}
                            onMouseEnter={getItemHoverProps(item).onMouseEnter}
                            onMouseLeave={getItemHoverProps(item).onMouseLeave}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '24px',
                                height: '24px',
                                ...getItemHoverProps(item).style,
                            }}
                        >
                            <Box
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '8px',
                                    width: '140px',
                                    flexShrink: 0,
                                }}
                            >
                                <Box
                                    className={cx(pieChartClasses.legendIcon, generatedClasses.legendIcon)}
                                    style={{
                                        width: '12px',
                                        height: '12px',
                                        borderRadius: '50%',
                                        backgroundColor: item.fill,
                                        flexShrink: 0,
                                    }}
                                />
                                <span
                                    className={cx(pieChartClasses.legendLabel, generatedClasses.legendLabel)}
                                    style={{
                                        color: textColor,
                                        fontSize,
                                        fontStyle: 'normal',
                                        fontWeight: 400,
                                        lineHeight: 'normal',
                                        fontFeatureSettings: "'liga' off, 'clig' off",
                                        whiteSpace: 'nowrap',
                                        overflow: 'hidden',
                                        textOverflow: 'ellipsis',
                                    }}
                                >
                                    {formatLegendLabel(item, index)}
                                </span>
                            </Box>
                            {((): JSX.Element | null => {
                                if (!showLegendValue) return null;
                                const value = formatLegendValue(item, index);
                                return value !== null ? (
                                    <Box
                                        style={{
                                            flexShrink: 0,
                                            width: '88px',
                                            display: 'flex',
                                            justifyContent: 'flex-end',
                                        }}
                                    >
                                        {renderChannelValue(value, item.unit)}
                                    </Box>
                                ) : null;
                            })()}
                            {((): JSX.Element | null => {
                                if (!showLegendPercentage) return null;
                                const percentage = formatLegendPercentage(item, index);
                                return percentage !== null ? (
                                    <Box
                                        style={{
                                            flexShrink: 0,
                                            width: '56px',
                                            display: 'flex',
                                            justifyContent: 'flex-end',
                                        }}
                                    >
                                        {renderChannelValue(percentage, '%')}
                                    </Box>
                                ) : null;
                            })()}
                        </Box>
                    ))}
                </Box>
            ) : (
                <Box
                    style={{
                        display: 'flex',
                        flexDirection: 'column',
                        flexWrap: 'wrap',
                        gap: '24px',
                        alignContent: 'flex-start',
                        alignItems: 'flex-start',
                        alignSelf: 'stretch',
                        justifyContent: defaultLegendJustifyContent,
                    }}
                >
                    {data.map((item, index) => (
                        <Box
                            key={`legend-right-${item.name}`}
                            data-pie-legend-index={index}
                            className={cx(pieChartClasses.legendItem, generatedClasses.legendItem)}
                            onMouseEnter={getItemHoverProps(item).onMouseEnter}
                            onMouseLeave={getItemHoverProps(item).onMouseLeave}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px',
                                minHeight: '24px',
                                ...getItemHoverProps(item).style,
                            }}
                        >
                            <Box
                                className={cx(pieChartClasses.legendIcon, generatedClasses.legendIcon)}
                                style={{
                                    width: '12px',
                                    height: '12px',
                                    borderRadius: '50%',
                                    backgroundColor: item.fill,
                                    flexShrink: 0,
                                }}
                            />
                            <span
                                className={cx(pieChartClasses.legendLabel, generatedClasses.legendLabel)}
                                style={{
                                    color: textColor,
                                    fontSize,
                                    fontStyle: 'normal',
                                    fontWeight: 400,
                                    lineHeight: 'normal',
                                    fontFeatureSettings: "'liga' off, 'clig' off",
                                    maxWidth: '160px',
                                    whiteSpace: 'nowrap',
                                }}
                            >
                                {formatLegendLabel(item, index)}
                            </span>
                        </Box>
                    ))}
                </Box>
            )}
        </Box>
    );
};
