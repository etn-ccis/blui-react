/**
 * Helper function to create an SVG path for a rectangle with rounded terminal corners.
 * For vertical bars this rounds either the top or bottom edge; for horizontal bars this
 * rounds either the right or left edge.
 */
export const getRoundedRectPath = (
    x: number,
    y: number,
    width: number,
    height: number,
    radius: number,
    isHorizontal = false,
    roundLeadingEdge = false
): string => {
    const r = Math.min(radius, width / 2, height / 2);
    if (isHorizontal) {
        if (roundLeadingEdge) {
            // Round only left corners (topLeft, bottomLeft)
            return `
                M ${x + width},${y}
                L ${x + r},${y}
                Q ${x},${y} ${x},${y + r}
                L ${x},${y + height - r}
                Q ${x},${y + height} ${x + r},${y + height}
                L ${x + width},${y + height}
                L ${x + width},${y}
                Z
            `;
        }
        // Round only right corners (topRight, bottomRight)
        return `
            M ${x},${y}
            L ${x + width - r},${y}
            Q ${x + width},${y} ${x + width},${y + r}
            L ${x + width},${y + height - r}
            Q ${x + width},${y + height} ${x + width - r},${y + height}
            L ${x},${y + height}
            L ${x},${y}
            Z
        `;
    }
    if (roundLeadingEdge) {
        // Round only bottom corners (bottomLeft, bottomRight)
        return `
            M ${x},${y}
            L ${x},${y + height - r}
            Q ${x},${y + height} ${x + r},${y + height}
            L ${x + width - r},${y + height}
            Q ${x + width},${y + height} ${x + width},${y + height - r}
            L ${x + width},${y}
            L ${x},${y}
            Z
        `;
    }
    // Round only top corners (topLeft, topRight)
    return `
        M ${x},${y + height}
        L ${x},${y + r}
        Q ${x},${y} ${x + r},${y}
        L ${x + width - r},${y}
        Q ${x + width},${y} ${x + width},${y + r}
        L ${x + width},${y + height}
        L ${x},${y + height}
        Z
    `;
};
