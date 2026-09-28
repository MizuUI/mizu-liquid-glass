import { ref as n, onMounted as i, watch as f, onBeforeUnmount as c, createBlock as d, openBlock as p, resolveDynamicComponent as m, withCtx as b, renderSlot as h } from "vue";
import { defaultOptions as t, createLiquidGlass as y } from "mizuui-liquid-glass-core";
const N = {
  __name: "LiquidGlass",
  props: {
    /** Element or component to render as the glass surface. */
    as: { type: [String, Object], default: "div" },
    radius: { type: Number, default: t.radius },
    depth: { type: Number, default: t.depth },
    strength: { type: Number, default: t.strength },
    falloff: { type: Number, default: t.falloff },
    chromaticAberration: { type: Number, default: t.chromaticAberration },
    blur: { type: Number, default: t.blur },
    saturation: { type: Number, default: t.saturation },
    brightness: { type: Number, default: t.brightness },
    specular: { type: Number, default: t.specular },
    resolution: { type: Number, default: t.resolution },
    fallbackBlur: { type: Number, default: t.fallbackBlur }
  },
  setup(l, { expose: s }) {
    const e = l, u = n(null);
    let a = null;
    const o = () => ({
      radius: e.radius,
      depth: e.depth,
      strength: e.strength,
      falloff: e.falloff,
      chromaticAberration: e.chromaticAberration,
      blur: e.blur,
      saturation: e.saturation,
      brightness: e.brightness,
      specular: e.specular,
      resolution: e.resolution,
      fallbackBlur: e.fallbackBlur
    });
    return i(() => {
      const r = u.value instanceof HTMLElement ? u.value : u.value?.$el;
      r instanceof HTMLElement && (a = y(r, o()));
    }), f(o, (r) => a?.update(r)), c(() => {
      a?.destroy(), a = null;
    }), s({
      refresh: () => a?.refresh()
    }), (r, g) => (p(), d(m(l.as), {
      ref_key: "root",
      ref: u
    }, {
      default: b(() => [
        h(r.$slots, "default")
      ]),
      _: 3
    }, 512));
  }
}, L = {
  install(l, s = {}) {
    l.component(s.name ?? "LiquidGlass", N);
  }
};
export {
  N as LiquidGlass,
  L as default
};
