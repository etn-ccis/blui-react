import React from 'react';
import { render } from '@testing-library/react';
import '@testing-library/jest-dom';

import { ThresholdIcon } from '../components/ThresholdIcon/ThresholdIcon';

describe('ThresholdIcon', () => {
    it('renders the default small icon size', () => {
        const { container } = render(<ThresholdIcon color="#007bc1" />);

        const svg = container.querySelector('svg');
        const path = container.querySelector('path');

        expect(svg).toBeInTheDocument();
        expect(svg).toHaveAttribute('width', '12');
        expect(svg).toHaveAttribute('height', '14');
        expect(svg).toHaveAttribute('viewBox', '0 0 14 14');
        expect(path).toHaveAttribute('stroke', '#007bc1');
        expect(path).toHaveAttribute('fill', 'none');
        expect(path).toHaveAttribute('stroke-width', '2');
    });

    it.each([
        ['small', '12', '14', '2'],
        ['medium', '16', '18', '2.6666666666666665'],
        ['large', '20', '22', '3.3333333333333335'],
    ] as const)('renders the %s size with the expected dimensions', (size, width, height, strokeWidth) => {
        const { container } = render(<ThresholdIcon color="#28a745" size={size} />);

        const svg = container.querySelector('svg');
        const path = container.querySelector('path');

        expect(svg).toHaveAttribute('width', width);
        expect(svg).toHaveAttribute('height', height);
        expect(path).toHaveAttribute('stroke-width', strokeWidth);
    });
});
