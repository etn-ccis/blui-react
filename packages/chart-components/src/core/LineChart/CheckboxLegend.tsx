import React from 'react';
import { LineChartClassKey } from '../../core';
import { Box, Checkbox, FormControlLabel } from '@mui/material';

type CheckboxLegendProps = {
    payload: Array<{ dataKey: string; color: string; value: string }>;
    disable: string[];
    setDisable: React.Dispatch<React.SetStateAction<string[]>>;
    checked: boolean[];
    handleLegendChange?: (index: number) => void;
    generatedClasses: Record<LineChartClassKey, string>;
};

const handleLegendClick = (
    dataKey: string,
    disable: string[],
    setDisable: React.Dispatch<React.SetStateAction<string[]>>
): void => {
    if (disable.includes(dataKey)) {
        setDisable([...disable.filter((obj) => obj !== dataKey)]);
    } else {
        setDisable([...disable, dataKey]);
    }
};

export const CheckboxLegend: React.FC<CheckboxLegendProps> = ({
    payload,
    disable,
    setDisable,
    checked,
    handleLegendChange,
    generatedClasses,
}) => (
    <Box
        sx={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '8px', paddingBottom: '16px' }}
        className={generatedClasses.legend}
    >
        {payload.map((entry, index) => {
            const { dataKey, color, value } = entry;
            return (
                <FormControlLabel
                    className={generatedClasses.legendItem}
                    key={dataKey}
                    control={
                        <Checkbox
                            checked={checked[index]}
                            name={dataKey}
                            sx={{
                                color,
                                padding: '4px',
                                '& .MuiSvgIcon-root': {
                                    color,
                                },
                                '&.Mui-checked': {
                                    color,
                                },
                            }}
                            onClick={() => {
                                handleLegendClick(dataKey, disable, setDisable);
                                handleLegendChange?.(index);
                            }}
                            value={dataKey}
                        />
                    }
                    label={value}
                />
            );
        })}
    </Box>
);
