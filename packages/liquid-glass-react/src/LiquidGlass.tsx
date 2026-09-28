import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  type ElementType,
  type ReactNode,
} from "react";

import { createLiquidGlass, defaultOptions } from "mizuui-liquid-glass-core";

export interface LiquidGlassHandle {
  refresh(): void;
}

export interface LiquidGlassProps {
  /** Element or component to render as the glass surface. */
  as?: ElementType;
  radius?: number;
  depth?: number;
  strength?: number;
  falloff?: number;
  chromaticAberration?: number;
  blur?: number;
  saturation?: number;
  brightness?: number;
  specular?: number;
  resolution?: number;
  fallbackBlur?: number;
  children?: ReactNode;
}

const LiquidGlass = forwardRef<LiquidGlassHandle, LiquidGlassProps>(
  (
    {
      as: Component = "div",
      radius = defaultOptions.radius,
      depth = defaultOptions.depth,
      strength = defaultOptions.strength,
      falloff = defaultOptions.falloff,
      chromaticAberration = defaultOptions.chromaticAberration,
      blur = defaultOptions.blur,
      saturation = defaultOptions.saturation,
      brightness = defaultOptions.brightness,
      specular = defaultOptions.specular,
      resolution = defaultOptions.resolution,
      fallbackBlur = defaultOptions.fallbackBlur,
      children,
    },
    ref,
  ) => {
    const rootRef = useRef<HTMLElement | null>(null);

    const glassRef = useRef<{
      update(options: unknown): void;
      refresh(): void;
      destroy(): void;
    } | null>(null);

    const options = useMemo(
      () => ({
        radius,
        depth,
        strength,
        falloff,
        chromaticAberration,
        blur,
        saturation,
        brightness,
        specular,
        resolution,
        fallbackBlur,
      }),
      [
        radius,
        depth,
        strength,
        falloff,
        chromaticAberration,
        blur,
        saturation,
        brightness,
        specular,
        resolution,
        fallbackBlur,
      ],
    );

    useEffect(() => {
      const element = rootRef.current;

      if (element instanceof HTMLElement) {
        glassRef.current = createLiquidGlass(element, options);
      }

      return () => {
        glassRef.current?.destroy();
        glassRef.current = null;
      };
    }, []);

    useEffect(() => {
      glassRef.current?.update(options);
    }, [options]);

    useImperativeHandle(
      ref,
      () => ({
        refresh: () => {
          glassRef.current?.refresh();
        },
      }),
      [],
    );

    return <Component ref={rootRef}>{children}</Component>;
  },
);

LiquidGlass.displayName = "LiquidGlass";

export default LiquidGlass;
