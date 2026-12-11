import React, { JSX } from 'react';
import { ToggleButton, ToggleButtonGroup, Box } from '@mui/material';
import { useColorScheme, useTheme } from '@mui/material/styles';
import { chartUILight, dataVisLightPalette } from '../../tokens';
import { TimeSelectorProps } from './types';

const lightThemeColors = {
    border: dataVisLightPalette.primaryBlue,
    selectedBackground: dataVisLightPalette.primaryBlue,
    selectedText: chartUILight.tooltipBg,
    selectedHoverBackground: '#146BBE',
    unselectedBackground: chartUILight.tooltipBg,
    unselectedText: dataVisLightPalette.primaryBlue,
    unselectedHoverBackground: 'rgba(58, 69, 74, 0.08)',
};

const darkThemeColors = {
    border: '#ABC7FF',
    selectedBackground: '#D7E2FF',
    selectedText: '#002550',
    selectedHoverBackground: '#BCD2FF',
    unselectedBackground: '#11171D',
    unselectedText: '#ABC7FF',
    unselectedHoverBackground: 'rgba(221, 223, 224, 0.08)',
};

export const TimeSelector: React.FC<TimeSelectorProps> = (props) => {
    const { graphWidth = 900, searchCurrent = false, setSearchCurrent, granularity, setGranularity } = props;
    const theme = useTheme();
    const { mode, systemMode } = useColorScheme();
    const isDarkMode = ((mode === 'system' ? systemMode : mode) ?? theme.palette.mode) === 'dark';
    const colors = isDarkMode ? darkThemeColors : lightThemeColors;

    const handleGranularityChange = (
        _: React.MouseEvent<HTMLElement>,
        newGranularity: 'day' | 'week' | 'month' | 'year' | null
    ): void => {
        if (newGranularity !== null) {
            setGranularity?.(newGranularity);
        }
    };

    const handleCurrentChange = (_: React.MouseEvent<HTMLElement>, newCurrent: boolean | null): void => {
        if (newCurrent !== null) {
            setSearchCurrent?.(newCurrent);
        }
    };

    const renderToggleButton = (value: string | boolean, label: string, isLast = false): JSX.Element => (
        <ToggleButton
            value={value}
            aria-label={label.toLowerCase()}
            sx={{
                padding: '8.5px 12px',
                textTransform: 'capitalize',
                fontFamily: 'Open Sans',
                fontStyle: 'normal',
                fontWeight: 400,
                fontSize: '14px',
                lineHeight: '19px',
                backgroundColor: colors.unselectedBackground,
                border: `1px solid ${colors.border}`,
                borderWidth: isLast ? '0 0 0 1px' : '0 1px 0 0',
                borderRadius: '0',
                '&&': {
                    borderColor: colors.border,
                    color: colors.unselectedText,
                },
                '&&:hover': {
                    backgroundColor: colors.unselectedHoverBackground,
                    color: colors.unselectedText,
                },
                '&&.Mui-selected': {
                    backgroundColor: colors.selectedBackground,
                    color: colors.selectedText,
                },
                '&&.Mui-selected:hover': {
                    backgroundColor: colors.selectedHoverBackground,
                    color: colors.selectedText,
                },
            }}
        >
            {label}
        </ToggleButton>
    );

    return (
        <Box sx={{ display: 'flex' }}>
            <Box>
                <ToggleButtonGroup
                    value={searchCurrent}
                    exclusive
                    onChange={handleCurrentChange}
                    aria-label="current selection"
                    sx={{
                        border: `1px solid ${colors.border}`,
                        borderRadius: '4px',
                        boxSizing: 'border-box',
                        height: '40px',
                        overflow: 'hidden',
                    }}
                >
                    {renderToggleButton(false, 'Full')}
                    {renderToggleButton(true, 'Partial', true)}
                </ToggleButtonGroup>
            </Box>
            <Box
                sx={{
                    width: graphWidth - 315,
                    display: 'flex',
                    justifyContent: 'flex-end',
                }}
            >
                <ToggleButtonGroup
                    value={granularity}
                    exclusive
                    onChange={handleGranularityChange}
                    aria-label="granularity selection"
                    sx={{
                        border: `1px solid ${colors.border}`,
                        borderRadius: '4px',
                        boxSizing: 'border-box',
                        height: '40px',
                        overflow: 'hidden',
                    }}
                >
                    {['day', 'week', 'month', 'year'].map((value, index, array) =>
                        renderToggleButton(
                            value,
                            value.charAt(0).toUpperCase() + value.slice(1),
                            index === array.length - 1
                        )
                    )}
                </ToggleButtonGroup>
            </Box>
        </Box>
    );
};
