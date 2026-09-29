import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  type ElementType,
  type ReactNode,
} from "react";

import {
  createLiquidGlass,
  defaultOptions,
  type LiquidGlassOptions,
} from "@mizuui/liquid-glass-core";

export interface LiquidGlassHandle {
  refresh(): void;
}

export interface LiquidGlassProps extends LiquidGlassOptions {
  /** Element or component to render as the glass surface. */
  as?: ElementType;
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
      shadow = defaultOptions.shadow,
      children,
    },
    ref,
  ) => {
    const rootRef = useRef<any>(null);

    const glassRef = useRef<{
      update(options: LiquidGlassOptions): void;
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
        shadow,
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
        shadow,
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
