import React, { JSX } from 'react';

// Manual mock for @brightlayer-ui/react-components — the package is a peer
// dependency that is not installed in this workspace, so tests map its imports
// here. Only ChannelValue and EmptyState are used by the chart components.
export const ChannelValue = ({
    value,
    units,
    prefix,
    fontSize,
}: {
    value?: React.ReactNode;
    units?: string;
    prefix?: boolean;
    fontSize?: number | string;
    [key: string]: unknown;
}): JSX.Element => (
    <span data-testid="channel-value" data-font-size={fontSize ?? ''}>
        {prefix && units ? units : null}
        {value}
        {!prefix && units ? units : null}
    </span>
);

export const EmptyState = ({
    title,
    description,
    icon,
    actions,
}: {
    title?: React.ReactNode;
    description?: React.ReactNode;
    icon?: React.ReactNode;
    actions?: React.ReactNode;
    [key: string]: unknown;
}): JSX.Element => (
    <div data-testid="empty-state">
        {icon}
        <span data-testid="empty-state-title">{title}</span>
        {description ? <span data-testid="empty-state-description">{description}</span> : null}
        {actions}
    </div>
);
