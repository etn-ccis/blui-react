import { normalizeReferenceLines } from '../core/shared/referenceLines';

describe('reference-line utilities', () => {
    it('normalizes missing reference lines to an empty array', () => {
        expect(normalizeReferenceLines()).toEqual([]);
    });

    it('preserves reference-line configuration', () => {
        const referenceLines = [{ value: 'Tue', label: 'Peak', style: 'chip' as const }];

        expect(normalizeReferenceLines(referenceLines)).toBe(referenceLines);
    });
});
