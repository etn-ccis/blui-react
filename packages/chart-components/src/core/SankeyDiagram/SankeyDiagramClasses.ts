import generateUtilityClass from '@mui/material/generateUtilityClass';
import generateUtilityClasses from '@mui/material/generateUtilityClasses';

export type SankeyDiagramClassKey = 'root' | 'node' | 'flow' | 'tooltip' | 'emptyState';

export type SankeyDiagramClasses = Record<SankeyDiagramClassKey, string>;

export function getSankeyDiagramUtilityClass(slot: string): string {
    return generateUtilityClass('BluiSankeyDiagram', slot);
}

const sankeyDiagramClasses: SankeyDiagramClasses = generateUtilityClasses('BluiSankeyDiagram', [
    'root',
    'node',
    'flow',
    'tooltip',
    'emptyState',
]);

export default sankeyDiagramClasses;
