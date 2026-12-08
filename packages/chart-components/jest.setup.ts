// Tell React 18 that this is a test environment (required for act() to work synchronously)
(globalThis as any).IS_REACT_ACT_ENVIRONMENT = true;

// jsdom drives requestAnimationFrame off a real ~16ms clock, so JS-driven animations
// (useCountUp) would still be mid-flight when assertions run. Run frames synchronously with a
// large clock step so animations settle immediately and tests can assert final values.
const FRAME_STEP_MS = 1_000_000;
const MAX_SYNCHRONOUS_FRAMES = 1000;
let frameTime = 0;
let frameDepth = 0;
global.requestAnimationFrame = ((callback: FrameRequestCallback): number => {
    if (frameDepth >= MAX_SYNCHRONOUS_FRAMES) return 0;
    frameDepth += 1;
    frameTime += FRAME_STEP_MS;
    try {
        callback(frameTime);
    } finally {
        frameDepth -= 1;
    }
    return frameTime;
}) as typeof requestAnimationFrame;
global.cancelAnimationFrame = ((): void => {}) as typeof cancelAnimationFrame;

// Polyfill ResizeObserver — not available in jsdom
global.ResizeObserver = class ResizeObserver {
    observe(): void {}
    unobserve(): void {}
    disconnect(): void {}
};

// Polyfill matchMedia — required by some MUI internals
Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: (query: string) => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: (): void => {},
        removeListener: (): void => {},
        addEventListener: (): void => {},
        removeEventListener: (): void => {},
        dispatchEvent: (): boolean => false,
    }),
});
