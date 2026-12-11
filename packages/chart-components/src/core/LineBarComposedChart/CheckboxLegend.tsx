import React, { JSX } from 'react';
import { Box, Checkbox, Typography } from '@mui/material';
import { LineBarComposedChartClassKey } from './LineBarComposedChartClasses';
import { LegendPayloadItem } from './types';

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

type CheckboxLegendProps = {
    payload: LegendPayloadItem[];
    disable: string[];
    setDisable: React.Dispatch<React.SetStateAction<string[]>>;
    checked: boolean[];
    handleLegendChange: (index: number) => void;
};

export const CheckboxLegend = ({
    payload,
    disable,
    checked,
    handleLegendChange,
    setDisable,
    generatedClasses,
}: CheckboxLegendProps & {
    generatedClasses: Record<LineBarComposedChartClassKey, string>;
}): JSX.Element => (
    <Box
        sx={{ display: 'flex', flexDirection: 'row', alignItems: 'flex-start', paddingBottom: '30px' }}
        className={generatedClasses.legend}
    >
        {payload.map((entry, index) => {
            const { dataKey, color, icon } = entry;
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
                        sx={{
                            color,
                            '&.Mui-checked': {
                                color: color,
                            },
                            '&:hover': {
                                backgroundColor: 'transparent',
                            },
                        }}
                        onClick={() => {
                            handleLegendClick(dataKey, disable, setDisable);
                            handleLegendChange(index);
                        }}
                    />
                    {icon ? (
                        <Box
                            sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', marginRight: '8px' }}
                        >
                            {icon}
                        </Box>
                    ) : null}
                    <Typography sx={{ fontWeight: 400, fontSize: '16px' }} className={generatedClasses.legendLabel}>
                        {dataKey}
                    </Typography>
                </Box>
            );
        })}
    </Box>
);
