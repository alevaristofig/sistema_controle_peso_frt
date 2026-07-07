import { ComponentType } from 'react';

export type SvgIconComponent = ComponentType<{
    size?: number;
    className?: string;
    color?: string;
}>;
