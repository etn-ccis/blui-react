import { Box, unstable_composeClasses as composeClasses } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import React, { JSX } from 'react';
import { cx } from '@emotion/css';
import pieChartClasses, { getPieChartUtilityClass, PieChartClasses } from './PieChartClasses';
import { PieChartData } from './types';

type EnrichedPieChartData = PieChartData & { fill: string };

export type LeftSideLegendProps = {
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

export const LeftSideLegend: React.FC<LeftSideLegendProps> = ({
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
    const contentHeightBySize = { large: 272, medium: 220, small: 176 } as const;
    const maxItemsPerColumn = Math.floor((contentHeightBySize[size] + 24) / 48);
    const justifyContent = data.length > maxItemsPerColumn ? 'flex-start' : 'center';

    const renderValue = (value: string, unit?: string): JSX.Element => (
        <Box style={{ display: 'flex', alignItems: 'center' }}>
            <span
                className={cx(pieChartClasses.legendValue, generatedClasses.legendValue)}
                style={{ color: textColor, fontSize: '16px', fontWeight: 600, whiteSpace: 'nowrap' }}
            >
                {value}
            </span>
            {unit && (
                <>
                    <Box style={{ width: '4px', height: '4px', flexShrink: 0 }} />
                    <span
                        className={cx(pieChartClasses.legendUnits, generatedClasses.legendUnits)}
                        style={{ color: textColor, fontSize: '16px', fontWeight: 300, whiteSpace: 'nowrap' }}
                    >
                        {unit}
                    </span>
                </>
            )}
        </Box>
    );

    const itemLabel = (item: EnrichedPieChartData, index: number): JSX.Element => (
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
                style={{ color: textColor, fontSize: '16px', fontWeight: 400, maxWidth: '160px', whiteSpace: 'nowrap' }}
            >
                {formatLegendLabel(item, index)}
            </span>
        </Box>
    );

    const itemValues = (item: EnrichedPieChartData, index: number): JSX.Element[] => {
        const values: JSX.Element[] = [];
        if (showLegendValue) {
            const value = formatLegendValue(item, index);
            if (value !== null)
                values.push(<React.Fragment key="value">{renderValue(value, item.unit)}</React.Fragment>);
        }
        if (showLegendPercentage) {
            const percentage = formatLegendPercentage(item, index);
            if (percentage !== null)
                values.push(<React.Fragment key="percentage">{renderValue(percentage, '%')}</React.Fragment>);
        }
        return values;
    };

    const renderItem = (item: EnrichedPieChartData, index: number): JSX.Element => {
        const itemHoverProps = {
            style: {
                cursor: onLegendHover ? 'pointer' : undefined,
            },
            onMouseEnter: (): void => onLegendHover?.(item.name),
            onMouseLeave: (): void => onLegendLeave?.(),
        };
        if (isVertical) {
            return (
                <Box
                    key={`legend-left-${item.name}`}
                    data-pie-legend-index={index}
                    className={cx(pieChartClasses.legendItem, generatedClasses.legendItem)}
                    onMouseEnter={itemHoverProps.onMouseEnter}
                    onMouseLeave={itemHoverProps.onMouseLeave}
                    style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '2px',
                        alignItems: 'flex-start',
                        width: '120px',
                        ...itemHoverProps.style,
                    }}
                >
                    {itemLabel(item, index)}
                    {itemValues(item, index).map((value, valueIndex) => (
                        <Box
                            key={valueIndex}
                            style={{
                                display: 'flex',
                                height: '24px',
                                paddingLeft: '16px',
                                alignItems: 'center',
                                alignSelf: 'stretch',
                            }}
                        >
                            {value}
                        </Box>
                    ))}
                </Box>
            );
        }
        return (
            <Box
                key={`legend-left-${item.name}`}
                data-pie-legend-index={index}
                className={cx(pieChartClasses.legendItem, generatedClasses.legendItem)}
                onMouseEnter={itemHoverProps.onMouseEnter}
                onMouseLeave={itemHoverProps.onMouseLeave}
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: isHorizontal ? '24px' : '8px',
                    minHeight: '24px',
                    ...itemHoverProps.style,
                }}
            >
                {itemLabel(item, index)}
                {itemValues(item, index).map((value, valueIndex) => (
                    <Box
                        key={valueIndex}
                        style={
                            isHorizontal
                                ? {
                                      flexShrink: 0,
                                      width: valueIndex === 0 && showLegendValue ? '88px' : '56px',
                                      display: 'flex',
                                      justifyContent: 'flex-end',
                                  }
                                : undefined
                        }
                    >
                        {value}
                    </Box>
                ))}
            </Box>
        );
    };

    const layoutStyle: React.CSSProperties = isVertical
        ? {
              display: 'grid',
              gridTemplateColumns: `repeat(${legendColumnCount}, 120px)`,
              columnGap: '36px',
              rowGap: '36px',
          }
        : legendColumnCount === 3
          ? {
                display: 'grid',
                gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                gap: '24px',
                alignContent: 'flex-start',
                width: '100%',
            }
          : {
                display: 'flex',
                flexDirection: 'column',
                flexWrap: 'wrap',
                gap: isHorizontal ? '32px 40px' : '24px',
                alignContent: 'flex-start',
                alignItems: 'flex-start',
                alignSelf: 'stretch',
                justifyContent,
            };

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
            <Box style={layoutStyle}>{data.map(renderItem)}</Box>
        </Box>
    );
};
