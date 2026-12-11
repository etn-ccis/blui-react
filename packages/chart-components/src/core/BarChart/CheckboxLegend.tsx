import React, { JSX } from 'react';
import { Box, Checkbox, Typography } from '@mui/material';
import { BarChartClassKey } from './BarChartClasses';
import { CheckboxLegendProps } from './types';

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

export const CheckboxLegend = ({
    payload,
    disable,
    checked,
    handleLegendChange,
    setDisable,
    generatedClasses,
}: CheckboxLegendProps & {
    generatedClasses: Record<BarChartClassKey, string>;
}): JSX.Element => (
    <Box
        role="group"
        aria-label="Chart legend - toggle bar visibility"
        sx={{ display: 'flex', flexDirection: 'row', alignItems: 'flex-start', paddingBottom: '30px' }}
        className={generatedClasses.legend}
    >
        {payload.map((entry, index) => {
            const { dataKey, color } = entry;
            return (
                <Box
                    key={dataKey}
                    sx={{
                        display: 'flex',
                        flexDirection: 'row',
                        lineHeight: '20px',
                        height: '20px',
                        paddingRight: '30px',
                    }}
                    className={generatedClasses.legendItem}
                >
                    <Checkbox
                        checked={checked ? checked[index] : false}
                        name={dataKey}
                        aria-label={`Toggle ${dataKey} visibility`}
                        sx={{
                            color,
                            '&.Mui-checked': {
                                color,
                            },
                            '&:hover': {
                                backgroundColor: 'transparent',
                            },
                        }}
                        onChange={() => {
                            handleLegendClick(dataKey, disable, setDisable);
                            if (handleLegendChange) {
                                handleLegendChange(index);
                            }
                        }}
                    />
                    <Typography sx={{ fontWeight: 400, fontSize: '16px' }} className={generatedClasses.legendLabel}>
                        {dataKey}
                    </Typography>
                </Box>
            );
        })}
    </Box>
);
