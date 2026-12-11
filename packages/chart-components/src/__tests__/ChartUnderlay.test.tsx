import React, { JSX } from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';

jest.mock('recharts', (): Record<string, unknown> => ({
    ReferenceArea: ({
        y1,
        y2,
        x1,
        x2,
        fill,
        label,
    }: {
        y1?: number;
        y2?: number;
        x1?: number;
        x2?: number;
        fill?: string;
        label?: (props: { viewBox: { x: number; y: number; height: number } }) => React.ReactNode;
    }): JSX.Element => {
        const labelNode = typeof label === 'function' ? label({ viewBox: { x: 10, y: 20, height: 2 } }) : null;

        return (
            <g
                data-testid="recharts-reference-area"
                data-y1={y1}
                data-y2={y2}
                data-x1={x1}
                data-x2={x2}
                data-fill={fill}
            >
                {React.isValidElement(labelNode)
                    ? React.cloneElement(labelNode as React.ReactElement<{ 'data-testid'?: string }>, {
                          'data-testid': 'underlay-icon',
                      })
                    : labelNode}
            </g>
        );
    },
}));

import { ChartUnderlay } from '../components/ChartUnderlay/ChartUnderlay';

const customLowerIcon = <svg data-testid="custom-lower-icon" />;
const customMiddleIcon = <svg data-testid="custom-middle-icon" />;
const customUpperIcon = <svg data-testid="custom-upper-icon" />;

describe('ChartUnderlay', () => {
    it('renders nothing when no thresholds are provided', () => {
        const { container } = render(<ChartUnderlay orientation="horizontal" />);

        expect(container).toBeEmptyDOMElement();
    });

    it('renders horizontal zones and custom icons', () => {
        render(
            <ChartUnderlay
                orientation="horizontal"
                thresholds={[
                    { value: 30, color: '#39B6201A', icon: customLowerIcon, iconColor: '#39B620' },
                    { value: 60, color: '#F0CB2F1A', icon: customMiddleIcon, iconColor: '#F0CB2F' },
                    { value: 90, color: '#CA3C3D1A', icon: customUpperIcon, iconColor: '#CA3C3D' },
                ]}
            />
        );

        const referenceAreas = screen.getAllByTestId('recharts-reference-area');

        expect(referenceAreas).toHaveLength(3);
        expect(referenceAreas[0]).toHaveAttribute('data-y1', '30');
        expect(referenceAreas[1]).toHaveAttribute('data-y1', '60');
        expect(referenceAreas[1]).toHaveAttribute('data-y2', '30');
        expect(referenceAreas[2]).toHaveAttribute('data-y1', '90');
        expect(referenceAreas[2]).toHaveAttribute('data-y2', '60');
        expect(screen.getByTestId('custom-lower-icon')).toBeInTheDocument();
        expect(screen.getByTestId('custom-middle-icon')).toBeInTheDocument();
        expect(screen.getByTestId('custom-upper-icon')).toBeInTheDocument();
    });

    it('renders vertical zones with default icons', () => {
        render(
            <ChartUnderlay
                orientation="vertical"
                thresholds={[
                    { value: 'Feb', color: 'rgba(85, 144, 239, 0.10)' },
                    { value: 'Apr', color: 'rgba(242, 183, 65, 0.10)' },
                ]}
            />
        );

        const referenceAreas = screen.getAllByTestId('recharts-reference-area');

        expect(referenceAreas).toHaveLength(2);
        expect(referenceAreas[0]).toHaveAttribute('data-x2', 'Feb');
        expect(referenceAreas[1]).toHaveAttribute('data-x1', 'Feb');
        expect(referenceAreas[1]).toHaveAttribute('data-x2', 'Apr');
    });

    it('keeps icons inside a short threshold band', () => {
        render(
            <ChartUnderlay
                orientation="horizontal"
                thresholds={[{ value: 1, color: '#39B6201A', icon: customLowerIcon }]}
            />
        );

        expect(screen.getByTestId('underlay-icon')).toHaveAttribute('y', '2');
    });
});
