import { useState, useEffect, useRef, useCallback } from 'react';
import { cubicBezierEaseInOut, chartMotion } from '../../../tokens';

type UseCountUpOptions = {
    target: number;
    duration?: number;
    disabled?: boolean;
};

type UseCountUpReturn = {
    displayValue: string;
    rawValue: number;
    isAnimating: boolean;
};

const formatter = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 });

export function useCountUp({
    target,
    duration = chartMotion.duration.dataEntry,
    disabled = false,
}: UseCountUpOptions): UseCountUpReturn {
    const [rawValue, setRawValue] = useState(disabled ? target : 0);
    const [isAnimating, setIsAnimating] = useState(!disabled);
    const startTimeRef = useRef<number | null>(null);
    const rafRef = useRef<number>(0);
    const prevTargetRef = useRef(target);

    const animate = useCallback(
        (timestamp: number) => {
            if (startTimeRef.current === null) startTimeRef.current = timestamp;
            const elapsed = timestamp - startTimeRef.current;
            const progress = Math.min(elapsed / duration, 1);
            const easedProgress = cubicBezierEaseInOut(progress);

            setRawValue(Math.round(easedProgress * target));

            if (progress < 1) {
                rafRef.current = requestAnimationFrame(animate);
            } else {
                setRawValue(target);
                setIsAnimating(false);
            }
        },
        [target, duration]
    );

    useEffect((): (() => void) => {
        if (disabled) {
            setRawValue(target);
            setIsAnimating(false);
            return () => cancelAnimationFrame(rafRef.current);
        }

        // Re-trigger animation when target changes
        if (prevTargetRef.current !== target) {
            prevTargetRef.current = target;
            startTimeRef.current = null;
            setIsAnimating(true);
            rafRef.current = requestAnimationFrame(animate);
        }

        return () => cancelAnimationFrame(rafRef.current);
    }, [target, disabled, animate]);

    // Initial mount animation
    useEffect((): (() => void) => {
        if (disabled) return () => cancelAnimationFrame(rafRef.current);
        startTimeRef.current = null;
        rafRef.current = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(rafRef.current);
    }, [disabled, animate]);

    const displayValue = formatter.format(rawValue);

    return { displayValue, rawValue, isAnimating };
}
