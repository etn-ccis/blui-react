import React, { JSX } from 'react';

export const ThresholdIcon = ({
    color,
    size = 'small',
}: {
    color: string;
    size?: 'small' | 'medium' | 'large';
}): JSX.Element => {
    const sizeMap = {
        small: { width: 12, height: 14 },
        medium: { width: 16, height: 18 },
        large: { width: 20, height: 22 },
    };

    const { width, height } = sizeMap[size];
    const scaleFactor = width / 12;

    return (
        <svg width={width} height={height} viewBox="0 0 14 14">
            <path
                strokeWidth={2 * scaleFactor}
                fill="none"
                stroke={color}
                d={`M0,7h${14 / 4}A${14 / 4},${14 / 4},0,1,1,${(3 * 14) / 4},7H14M${(3 * 14) / 4},7A${14 / 4},${14 / 4},0,1,1,${14 / 4},7`}
            />
        </svg>
    );
};
