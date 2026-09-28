// src/index.ts

import type {
  ComponentType,
  ElementType,
  ReactNode,
} from 'react';

import type {
  LiquidGlassOptions,
} from 'mizuui-liquid-glass-core';

export interface LiquidGlassProps extends LiquidGlassOptions {
  as?: ElementType;
  children?: ReactNode;
}

export interface LiquidGlassHandle {
  refresh(): void;
}

export declare const LiquidGlass: ComponentType<LiquidGlassProps>;

export default LiquidGlass;