/**
 * Helper function to create an SVG path for a rectangle with only top corners rounded (vertical)
 * or only right corners rounded (horizontal).
 */
export const getRoundedRectPath = (
    x: number,
    y: number,
    width: number,
    height: number,
    radius: number,
    isHorizontal: boolean
): string => {
    const r = Math.min(radius, width / 2, height / 2);
    if (isHorizontal) {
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
