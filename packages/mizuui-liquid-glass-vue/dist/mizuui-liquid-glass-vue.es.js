import { ref as E, onMounted as R, watch as _, onBeforeUnmount as F, createBlock as H, openBlock as I, resolveDynamicComponent as P, withCtx as z, renderSlot as O } from "vue";
const y = (e, r, t) => e < r ? r : e > t ? t : e;
function T(e, r, t, s, a) {
  const p = Math.abs(e) - (t - a), n = Math.abs(r) - (s - a), l = Math.max(p, 0), c = Math.max(n, 0), i = Math.hypot(l, c), u = Math.min(Math.max(p, n), 0) + i - a, o = e < 0 ? -1 : 1, d = r < 0 ? -1 : 1;
  let h, g;
  return i > 0 ? (h = o * l / i, g = d * c / i) : p > n ? (h = o, g = 0) : (h = 0, g = d), { distance: u, nx: h, ny: g };
}
function j({
  width: e,
  height: r,
  radius: t = 24,
  depth: s = 8,
  falloff: a = 2,
  resolution: p = 512
}) {
  const n = Math.min(1, p / Math.max(e, r, 1)), l = Math.max(1, Math.round(e * n)), c = Math.max(1, Math.round(r * n)), i = document.createElement("canvas");
  i.width = l, i.height = c;
  const u = i.getContext("2d"), o = u.createImageData(l, c), d = o.data, h = l / 2, g = c / 2, N = y(t * n, 0, Math.min(h, g)), B = y(s * n, 0.5, Math.min(h, g)), A = Math.max(0.1, a);
  for (let x = 0; x < c; x++)
    for (let v = 0; v < l; v++) {
      const $ = v + 0.5 - h, q = x + 0.5 - g, { distance: C, nx: G, ny: L } = T($, q, h, g, N);
      let S = 0;
      if (C < 0) {
        const D = -C;
        S = Math.pow(1 - y(D / B, 0, 1), A);
      }
      const k = (x * l + v) * 4;
      d[k] = y(Math.round(128 + G * S * 127), 0, 255), d[k + 1] = y(Math.round(128 + L * S * 127), 0, 255), d[k + 2] = 128, d[k + 3] = 255;
    }
  return u.putImageData(o, 0, 0), { href: i.toDataURL(), width: l, height: c };
}
const w = "http://www.w3.org/2000/svg", U = "http://www.w3.org/1999/xlink";
let b = null;
function W() {
  return b && b.isConnected || (b = document.createElementNS(w, "svg"), b.setAttribute("aria-hidden", "true"), b.setAttribute("focusable", "false"), b.dataset.liquidGlass = "filters", b.style.cssText = "position:absolute;width:0;height:0;overflow:hidden;pointer-events:none;", document.body.appendChild(b)), b;
}
function m(e, r) {
  const t = document.createElementNS(w, e);
  for (const s in r) t.setAttribute(s, r[s]);
  return t;
}
function K(e, r) {
  return `${{
    r: "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0",
    g: "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0",
    b: "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0"
  }[e]}  0 0 0 ${r ? 1 : 0} 0`;
}
function V(e) {
  const r = m("filter", {
    id: e,
    "color-interpolation-filters": "sRGB",
    x: "0",
    y: "0",
    width: "100%",
    height: "100%"
  });
  return W().appendChild(r), {
    url: `url(#${e})`,
    update({ map: t, scale: s, aberration: a, blur: p }) {
      r.replaceChildren();
      const n = m("feImage", {
        result: "map",
        preserveAspectRatio: "none",
        x: "0",
        y: "0",
        width: String(t.displayWidth),
        height: String(t.displayHeight)
      });
      n.setAttribute("href", t.href), n.setAttributeNS(U, "xlink:href", t.href), r.appendChild(n);
      const l = (i, u) => m("feDisplacementMap", {
        in: "SourceGraphic",
        in2: "map",
        scale: String(i),
        xChannelSelector: "R",
        yChannelSelector: "G",
        result: u
      });
      let c = "refracted";
      a > 0 ? ([
        ["r", s + a],
        ["g", s],
        ["b", s - a]
      ].forEach(([u, o], d) => {
        r.appendChild(l(o, `pass-${u}`)), r.appendChild(
          m("feColorMatrix", {
            in: `pass-${u}`,
            type: "matrix",
            values: K(u, d === 0),
            result: `channel-${u}`
          })
        );
      }), r.appendChild(
        m("feComposite", {
          in: "channel-r",
          in2: "channel-g",
          operator: "arithmetic",
          k2: "1",
          k3: "1",
          result: "rg"
        })
      ), r.appendChild(
        m("feComposite", {
          in: "rg",
          in2: "channel-b",
          operator: "arithmetic",
          k2: "1",
          k3: "1",
          result: "refracted"
        })
      )) : r.appendChild(l(s, "refracted")), p > 0 && (r.appendChild(
        m("feGaussianBlur", { in: c, stdDeviation: String(p), result: "blurred" })
      ), c = "blurred");
    },
    destroy() {
      r.remove();
    }
  };
}
const M = "mizuui-liquid-glass-core-styles", X = `
.liquid-glass {
  position: relative;
  isolation: isolate;
  border-radius: var(--lg-radius, 24px);
  -webkit-backdrop-filter: var(--lg-backdrop, none);
  backdrop-filter: var(--lg-backdrop, none);
  transform: translateZ(0);
}

.liquid-glass::after {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 1;
  border-radius: inherit;
  pointer-events: none;
  box-shadow:
    inset 2px 2px 1px -2px rgba(255, 255, 255, calc(0.9 * var(--lg-specular, 1))),
    inset -1.5px -1.5px 1px -1.5px rgba(255, 255, 255, calc(0.6 * var(--lg-specular, 1))),
    inset 0 0 6px 1px rgba(255, 255, 255, calc(0.25 * var(--lg-specular, 1)));
}
`;
function Y() {
  if (typeof document > "u" || document.getElementById(M)) return;
  const e = document.createElement("style");
  e.id = M, e.textContent = X, document.head.appendChild(e);
}
const f = {
  /** Corner radius in px. Keep in sync with any border-radius you set yourself. */
  radius: 30,
  /** Thickness of the refracting bevel in px. */
  depth: 35,
  /** Maximum backdrop displacement in px. This is the strength of the lensing. */
  strength: 120,
  /** Falloff curve of the bevel. Higher = the bend is pushed closer to the edge. */
  falloff: 2,
  /** Per-channel offset in px. Gives the prism fringe real glass has. */
  chromaticAberration: 0,
  /** Backdrop blur in px. Leave at 0 — blur is frosted glass, not liquid glass. */
  blur: 15,
  /** Backdrop saturation multiplier. */
  saturation: 3,
  /** Backdrop brightness multiplier. */
  brightness: 1.04,
  /** Specular rim intensity, 0 disables it. */
  specular: 1,
  /** Max pixel size of the generated displacement map. */
  resolution: 512,
  /** Blur used when the browser cannot run SVG filters in a backdrop-filter. */
  fallbackBlur: 8
};
let Z = 0;
function J() {
  return typeof CSS > "u" || !CSS.supports ? !1 : CSS.supports("backdrop-filter", "url(#x)") && !/\bGecko\/\b/.test(navigator.userAgent ?? "");
}
function Q(e, r = {}) {
  Y();
  let t = { ...f, ...r }, s = !1, a = 0;
  const n = J() ? V(`liquid-glass-${++Z}`) : null;
  e.classList.add("liquid-glass");
  function l() {
    const o = [];
    t.brightness !== 1 && o.push(`brightness(${t.brightness})`), t.saturation !== 1 && o.push(`saturate(${t.saturation})`), n ? (t.blur > 0 && o.push(`blur(${t.blur}px)`), o.push(n.url)) : t.fallbackBlur > 0 && o.push(`blur(${t.fallbackBlur}px)`), e.style.setProperty("--lg-backdrop", o.join(" ") || "none"), e.style.setProperty("--lg-radius", `${t.radius}px`), e.style.setProperty("--lg-specular", String(t.specular));
  }
  function c() {
    if (a = 0, s || !n) return;
    const { width: o, height: d } = e.getBoundingClientRect();
    if (o < 1 || d < 1) return;
    const h = j({
      width: o,
      height: d,
      radius: t.radius,
      depth: t.depth,
      falloff: t.falloff,
      resolution: t.resolution
    });
    n.update({
      map: { ...h, displayWidth: o, displayHeight: d },
      scale: t.strength,
      aberration: t.chromaticAberration,
      blur: 0
    });
  }
  function i() {
    s || a || (a = requestAnimationFrame(c));
  }
  const u = typeof ResizeObserver < "u" ? new ResizeObserver(i) : null;
  return u?.observe(e), l(), i(), {
    get options() {
      return { ...t };
    },
    update(o = {}) {
      t = { ...t, ...o }, l(), i();
    },
    refresh: i,
    destroy() {
      s || (s = !0, a && cancelAnimationFrame(a), u?.disconnect(), n?.destroy(), e.classList.remove("liquid-glass"), e.style.removeProperty("--lg-backdrop"), e.style.removeProperty("--lg-radius"), e.style.removeProperty("--lg-specular"));
    }
  };
}
const tt = {
  __name: "LiquidGlass",
  props: {
    /** Element or component to render as the glass surface. */
    as: { type: [String, Object], default: "div" },
    radius: { type: Number, default: f.radius },
    depth: { type: Number, default: f.depth },
    strength: { type: Number, default: f.strength },
    falloff: { type: Number, default: f.falloff },
    chromaticAberration: { type: Number, default: f.chromaticAberration },
    blur: { type: Number, default: f.blur },
    saturation: { type: Number, default: f.saturation },
    brightness: { type: Number, default: f.brightness },
    specular: { type: Number, default: f.specular },
    resolution: { type: Number, default: f.resolution },
    fallbackBlur: { type: Number, default: f.fallbackBlur }
  },
  setup(e, { expose: r }) {
    const t = e, s = E(null);
    let a = null;
    const p = () => ({
      radius: t.radius,
      depth: t.depth,
      strength: t.strength,
      falloff: t.falloff,
      chromaticAberration: t.chromaticAberration,
      blur: t.blur,
      saturation: t.saturation,
      brightness: t.brightness,
      specular: t.specular,
      resolution: t.resolution,
      fallbackBlur: t.fallbackBlur
    });
    return R(() => {
      const n = s.value instanceof HTMLElement ? s.value : s.value?.$el;
      n instanceof HTMLElement && (a = Q(n, p()));
    }), _(p, (n) => a?.update(n)), F(() => {
      a?.destroy(), a = null;
    }), r({
      refresh: () => a?.refresh()
    }), (n, l) => (I(), H(P(e.as), {
      ref_key: "root",
      ref: s
    }, {
      default: z(() => [
        O(n.$slots, "default")
      ]),
      _: 3
    }, 512));
  }
}, rt = {
  install(e, r = {}) {
    e.component(r.name ?? "LiquidGlass", tt);
  }
};
export {
  tt as LiquidGlass,
  rt as default
};
