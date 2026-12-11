import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { HeatmapLegend, HeatmapLegendProps } from '../components/HeatmapLegend/HeatmapLegend';
import { dataVisLightPalette } from '../tokens';

const colors = ['#AAAAAA', '#555555', '#111111'];
const renderLegend = (props: Partial<HeatmapLegendProps> = {}): ReturnType<typeof render> =>
    render(<HeatmapLegend variant="row" colors={colors} textColor="#222222" {...props} />);

// jsdom does not provide PointerEvent, so supply the pointer fields React's handlers read.
const pointer = (element: HTMLElement, type: string, pointerType = 'mouse', clientY = 0): void => {
    const event = new MouseEvent(type, { bubbles: true, clientY });
    Object.defineProperties(event, {
        pointerType: { value: pointerType },
        pointerId: { value: 7 },
    });
    fireEvent(element, event);
};

const gradientBounds = (slider: HTMLElement, height = 100): void => {
    jest.spyOn(slider, 'getBoundingClientRect').mockReturnValue({
        x: 0,
        y: 20,
        top: 20,
        bottom: 20 + height,
        left: 0,
        right: 8,
        width: 8,
        height,
        toJSON: () => ({}),
    });
};

describe('HeatmapLegend row', () => {
    it('reverses colors, provides fallback labels, and applies caller styles', () => {
        const { container } = renderLegend({ className: 'custom-legend', sx: { marginTop: '12px' } });
        expect(container.firstChild).toHaveClass('custom-legend');
        expect(container.firstChild).toHaveStyle({ marginTop: '12px' });
        const buttons = screen.getAllByRole('button');
        buttons.forEach((button, index) => {
            expect(button).toHaveAccessibleName(`Legend category ${index + 1}`);
            expect(button).not.toHaveAttribute('aria-pressed');
            expect(button.querySelector('div > div')).toHaveStyle({ backgroundColor: [...colors].reverse()[index] });
        });
    });

    it('highlights on mouse hover but does not select on mouse click', () => {
        const onBucketHover = jest.fn();
        renderLegend({ labels: ['High', 'Medium', 'Low'], onBucketHover });
        const high = screen.getByRole('button', { name: 'High' });
        const low = screen.getByRole('button', { name: 'Low' });
        pointer(high, 'pointerover');
        expect(onBucketHover).toHaveBeenLastCalledWith(0);
        expect(low).toHaveStyle({ opacity: '0.5' });
        pointer(high, 'pointerdown');
        fireEvent.click(high, { detail: 1 });
        expect(high).not.toHaveAttribute('aria-pressed');
        pointer(high, 'pointerout');
        expect(onBucketHover).toHaveBeenLastCalledWith(null);
        expect(low).toHaveStyle({ opacity: '1' });
    });

    it('does not select a bucket on touch enter, focus, click, or leave', () => {
        const onBucketHover = jest.fn();
        renderLegend({ onBucketHover });
        const [high, , low] = screen.getAllByRole('button');
        pointer(high, 'pointerover', 'touch');
        fireEvent.focus(high);
        pointer(high, 'pointerout', 'touch');
        expect(onBucketHover).not.toHaveBeenCalled();
        pointer(high, 'pointerdown', 'touch');
        fireEvent.click(high, { detail: 1 });
        expect(high).not.toHaveAttribute('aria-pressed');
        expect(onBucketHover).not.toHaveBeenCalled();
        expect(low).toHaveStyle({ opacity: '1' });
    });

    it('highlights on focus without persisting selection on keyboard-generated clicks', () => {
        const onBucketHover = jest.fn();
        renderLegend({ onBucketHover });
        const [high] = screen.getAllByRole('button');
        fireEvent.focus(high);
        expect(onBucketHover).toHaveBeenLastCalledWith(0);
        fireEvent.blur(high);
        expect(onBucketHover).toHaveBeenLastCalledWith(null);
        fireEvent.click(high, { detail: 0 });
        expect(high).not.toHaveAttribute('aria-pressed');
        fireEvent.click(high, { detail: 0 });
        expect(high).not.toHaveAttribute('aria-pressed');
        expect(onBucketHover).toHaveBeenCalledTimes(2);
    });

    it('supports row interactions without a callback', () => {
        renderLegend();
        const [button] = screen.getAllByRole('button');
        fireEvent.focus(button);
        fireEvent.click(button);
        expect(button).not.toHaveAttribute('aria-pressed');
        fireEvent.blur(button);
    });
});

describe('HeatmapLegend gradient', () => {
    it.each(['before', 'after'] as const)(
        'shows the highlighted value with an opaque background %s the bar',
        (labelPosition) => {
            renderLegend({
                variant: 'gradient',
                min: 0,
                max: 2000,
                indicatorValue: 1850,
                indicatorColor: 'rgba(20, 40, 60, 0.25)',
                indicatorBorderColor: '#1D2529',
                unit: 'kW',
                labelPosition,
            });
            const slider = screen.getByRole('slider');
            gradientBounds(slider);
            pointer(slider, 'pointermove', 'mouse', 20);
            const label = slider.querySelector('[data-heatmap-hover-value]');
            expect(label).toHaveTextContent('1,850kW');
            expect(label).toHaveStyle({
                backgroundColor: '#1D2529',
                top: '0%',
                [labelPosition === 'after' ? 'left' : 'right']: 'calc(100% + 6px)',
            });
            expect(slider).toHaveAttribute('aria-valuenow', '1850');
            expect(slider.querySelector('[aria-hidden="true"]')).toHaveStyle({
                backgroundColor: '#1D2529',
                backgroundImage: 'linear-gradient(rgba(20, 40, 60, 0.25), rgba(20, 40, 60, 0.25))',
            });
            pointer(slider, 'pointermove', 'mouse', 120);
            expect(label).toHaveStyle({ top: '100%' });
            pointer(slider, 'pointerout');
            expect(slider.querySelector('[data-heatmap-hover-value]')).not.toBeInTheDocument();
        }
    );

    it('uses default scale, dimensions, and indicator color', () => {
        renderLegend({ variant: 'gradient' });
        const slider = screen.getByRole('slider');
        expect(slider).toHaveAttribute('aria-valuemin', '0');
        expect(slider).toHaveAttribute('aria-valuemax', '0');
        expect(slider).toHaveAttribute('aria-valuenow', '0');
        expect(slider).toHaveAttribute('aria-orientation', 'vertical');
        expect(slider).toHaveAttribute('tabindex', '0');
        expect(slider).toHaveStyle({ width: '8px', borderRadius: '4px', cursor: 'pointer' });
        fireEvent.pointerMove(slider);
        expect(slider.querySelector('[aria-hidden="true"]')).toHaveStyle({
            backgroundImage: `linear-gradient(${dataVisLightPalette.primaryBlue}, ${dataVisLightPalette.primaryBlue})`,
            top: '0%',
        });
        fireEvent.keyDown(slider, { key: 'ArrowDown' });
        fireEvent.blur(slider);
        expect(slider.querySelector('[aria-hidden="true"]')).not.toBeInTheDocument();
    });

    it.each(['before', 'after'] as const)('places formatted labels %s the customized bar', (labelPosition) => {
        const { container } = renderLegend({
            variant: 'gradient',
            min: 1000,
            max: 2500,
            unit: '$',
            unitPrefix: true,
            labelPosition,
            barWidth: 12,
            indicatorColor: '#FF0000',
            indicatorBorderColor: '#123456',
            className: 'gradient-legend',
            sx: { height: '100px' },
        });
        const slider = screen.getByRole('slider');
        const root = container.firstElementChild;
        expect(root).toHaveClass('gradient-legend');
        expect(root).toHaveStyle({ height: '100px' });
        expect(labelPosition === 'before' ? root?.lastElementChild : root?.firstElementChild).toBe(slider);
        expect(screen.getAllByTestId('channel-value').map((label) => label.textContent)).toEqual(['$2,500', '$1,000']);
        expect(slider).toHaveStyle({ width: '12px', borderRadius: '6px' });
        expect(screen.getAllByTestId('channel-value')[0].parentElement?.parentElement).toHaveStyle({
            textAlign: labelPosition === 'before' ? 'right' : 'left',
            color: '#222222',
        });
        gradientBounds(slider);
        pointer(slider, 'pointerover', 'mouse', 70);
        expect(slider.querySelector('[aria-hidden="true"]')).toHaveStyle({
            backgroundColor: '#123456',
            backgroundImage: 'linear-gradient(#FF0000, #FF0000)',
            border: '2px solid #123456',
            top: '50%',
        });
    });

    it.each(['before', 'after'] as const)('can hide the bar with labels positioned %s', (labelPosition) => {
        renderLegend({ variant: 'gradient', min: 10, max: 20, unit: 'kW', showBar: false, labelPosition });
        expect(screen.queryByRole('slider')).not.toBeInTheDocument();
        expect(screen.getAllByTestId('channel-value').map((label) => label.textContent)).toEqual(['20kW', '10kW']);
    });

    it('maps pointer coordinates to values, clamps outside the bar, and clears on mouse exit', () => {
        const onGradientHover = jest.fn();
        renderLegend({ variant: 'gradient', min: 20, max: 120, onGradientHover });
        const slider = screen.getByRole('slider');
        gradientBounds(slider);
        pointer(slider, 'pointerover', 'mouse', 45);
        expect(onGradientHover).toHaveBeenLastCalledWith(95);
        expect(slider).toHaveAttribute('aria-valuenow', '95');
        pointer(slider, 'pointermove', 'mouse', -10);
        expect(onGradientHover).toHaveBeenLastCalledWith(120);
        pointer(slider, 'pointermove', 'mouse', 200);
        expect(onGradientHover).toHaveBeenLastCalledWith(20);
        pointer(slider, 'pointerout');
        expect(onGradientHover).toHaveBeenLastCalledWith(null);
        expect(slider.querySelector('[aria-hidden="true"]')).not.toBeInTheDocument();
        expect(slider).toHaveAttribute('aria-valuenow', '120');
    });

    it('chooses the closest value in overlapping snap zones and measures the radius in pixels', () => {
        const onGradientHover = jest.fn();
        renderLegend({
            variant: 'gradient',
            max: 100,
            plottedValues: new Set([0, 50, 56, 100]),
            onGradientHover,
        });
        const slider = screen.getByRole('slider');
        gradientBounds(slider);
        pointer(slider, 'pointermove', 'mouse', 66);
        expect(onGradientHover).toHaveBeenLastCalledWith(56);
        pointer(slider, 'pointermove', 'mouse', 68);
        expect(onGradientHover).toHaveBeenLastCalledWith(50);

        slider.getBoundingClientRect = jest.fn(() => new DOMRect(0, 20, 8, 200));
        pointer(slider, 'pointermove', 'mouse', 112);
        expect(onGradientHover).toHaveBeenLastCalledWith(56);
        pointer(slider, 'pointermove', 'mouse', 113);
        expect(onGradientHover).toHaveBeenLastCalledWith(53.5);
        expect(slider).toHaveAttribute('aria-valuenow', '54');
    });

    it('handles a zero-height bar without dividing by zero', () => {
        const onGradientHover = jest.fn();
        renderLegend({ variant: 'gradient', min: 10, max: 50, onGradientHover });
        const slider = screen.getByRole('slider');
        gradientBounds(slider, 0);
        pointer(slider, 'pointermove', 'mouse', 100);
        expect(onGradientHover).toHaveBeenLastCalledWith(50);
        expect(slider).toHaveAttribute('aria-valuenow', '50');
    });

    it.each([true, false])(
        'retains touch highlights until blur with pointer capture available: %s',
        (captureAvailable) => {
            const onGradientHover = jest.fn();
            renderLegend({ variant: 'gradient', max: 100, onGradientHover });
            const slider = screen.getByRole('slider');
            const capture = jest.fn();
            if (captureAvailable) Object.defineProperty(slider, 'setPointerCapture', { value: capture });
            gradientBounds(slider);
            pointer(slider, 'pointerdown', 'touch', 70);
            expect(onGradientHover).toHaveBeenLastCalledWith(50);
            if (captureAvailable) expect(capture).toHaveBeenCalledWith(7);
            onGradientHover.mockClear();
            pointer(slider, 'pointerout', 'touch');
            expect(onGradientHover).not.toHaveBeenCalled();
            expect(slider.querySelector('[aria-hidden="true"]')).toBeInTheDocument();
            fireEvent.blur(slider);
            expect(onGradientHover).toHaveBeenLastCalledWith(null);
            expect(slider.querySelector('[aria-hidden="true"]')).not.toBeInTheDocument();
        }
    );

    it.each([
        ['ArrowUp', 55],
        ['ArrowDown', 45],
    ])('starts keyboard highlighting at the midpoint with %s', (key, value) => {
        const onGradientHover = jest.fn();
        renderLegend({ variant: 'gradient', max: 100, onGradientHover });
        const slider = screen.getByRole('slider');
        fireEvent.keyDown(slider, { key });
        expect(onGradientHover).toHaveBeenCalledTimes(1);
        expect(onGradientHover.mock.calls[0][0]).toBeCloseTo(value);
        expect(slider).toHaveAttribute('aria-valuenow', String(value));
    });

    it('ignores unrelated keys and clamps repeated keyboard movement at both endpoints', () => {
        const onGradientHover = jest.fn();
        renderLegend({ variant: 'gradient', max: 100, onGradientHover });
        const slider = screen.getByRole('slider');
        fireEvent.keyDown(slider, { key: 'Enter' });
        expect(onGradientHover).not.toHaveBeenCalled();
        expect(slider.querySelector('[aria-hidden="true"]')).not.toBeInTheDocument();
        for (let index = 0; index < 25; index += 1) fireEvent.keyDown(slider, { key: 'ArrowDown' });
        expect(onGradientHover).toHaveBeenLastCalledWith(0);
        expect(slider).toHaveAttribute('aria-valuenow', '0');
        for (let index = 0; index < 25; index += 1) fireEvent.keyDown(slider, { key: 'ArrowUp' });
        expect(onGradientHover).toHaveBeenLastCalledWith(100);
        expect(slider).toHaveAttribute('aria-valuenow', '100');
    });
});
