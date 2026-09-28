import type {
  ElementType,
  ReactNode,
  RefAttributes,
  ForwardRefExoticComponent,
} from 'react';

import type {
  LiquidGlassOptions,
} from '@mizuui/liquid-glass-core';

export interface LiquidGlassProps extends LiquidGlassOptions {
  as?: ElementType;
  children?: ReactNode;
}

export interface LiquidGlassHandle {
  refresh(): void;
}

export declare const LiquidGlass:
  ForwardRefExoticComponent<
    LiquidGlassProps &
    RefAttributes<LiquidGlassHandle>
  >;

export default LiquidGlass;