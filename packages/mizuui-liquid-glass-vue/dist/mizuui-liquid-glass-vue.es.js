import { ref as E, onMounted as P, watch as R, onBeforeUnmount as _, createBlock as F, openBlock as H, resolveDynamicComponent as I, withCtx as z, renderSlot as O } from "vue";
const y = (e, r, t) => e < r ? r : e > t ? t : e;
function T(e, r, t, n, a) {
  const f = Math.abs(e) - (t - a), s = Math.abs(r) - (n - a), i = Math.max(f, 0), c = Math.max(s, 0), l = Math.hypot(i, c), u = Math.min(Math.max(f, s), 0) + l - a, o = e < 0 ? -1 : 1, d = r < 0 ? -1 : 1;
  let h, g;
  return l > 0 ? (h = o * i / l, g = d * c / l) : f > s ? (h = o, g = 0) : (h = 0, g = d), { distance: u, nx: h, ny: g };
}
function j({
  width: e,
  height: r,
  radius: t = 24,
  depth: n = 8,
  falloff: a = 2,
  resolution: f = 512
}) {
  const s = Math.min(1, f / Math.max(e, r, 1)), i = Math.max(1, Math.round(e * s)), c = Math.max(1, Math.round(r * s)), l = document.createElement("canvas");
  l.width = i, l.height = c;
  const u = l.getContext("2d"), o = u.createImageData(i, c), d = o.data, h = i / 2, g = c / 2, B = y(t * s, 0, Math.min(h, g)), N = y(n * s, 0.5, Math.min(h, g)), A = Math.max(0.1, a);
  for (let x = 0; x < c; x++)
    for (let v = 0; v < i; v++) {
      const $ = v + 0.5 - h, q = x + 0.5 - g, { distance: S, nx: G, ny: L } = T($, q, h, g, B);
      let k = 0;
      if (S < 0) {
        const D = -S;
        k = Math.pow(1 - y(D / N, 0, 1), A);
      }
      const w = (x * i + v) * 4;
      d[w] = y(Math.round(128 + G * k * 127), 0, 255), d[w + 1] = y(Math.round(128 + L * k * 127), 0, 255), d[w + 2] = 128, d[w + 3] = 255;
    }
  return u.putImageData(o, 0, 0), { href: l.toDataURL(), width: i, height: c };
}
const M = "http://www.w3.org/2000/svg", U = "http://www.w3.org/1999/xlink";
let b = null;
function W() {
  return b && b.isConnected || (b = document.createElementNS(M, "svg"), b.setAttribute("aria-hidden", "true"), b.setAttribute("focusable", "false"), b.dataset.liquidGlass = "filters", b.style.cssText = "position:absolute;width:0;height:0;overflow:hidden;pointer-events:none;", document.body.appendChild(b)), b;
}
function m(e, r) {
  const t = document.createElementNS(M, e);
  for (const n in r) t.setAttribute(n, r[n]);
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
    update({ map: t, scale: n, aberration: a, blur: f }) {
      r.replaceChildren();
      const s = m("feImage", {
        result: "map",
        preserveAspectRatio: "none",
        x: "0",
        y: "0",
        width: String(t.displayWidth),
        height: String(t.displayHeight)
      });
      s.setAttribute("href", t.href), s.setAttributeNS(U, "xlink:href", t.href), r.appendChild(s);
      const i = (l, u) => m("feDisplacementMap", {
        in: "SourceGraphic",
        in2: "map",
        scale: String(l),
        xChannelSelector: "R",
        yChannelSelector: "G",
        result: u
      });
      let c = "refracted";
      a > 0 ? ([
        ["r", n + a],
        ["g", n],
        ["b", n - a]
      ].forEach(([u, o], d) => {
        r.appendChild(i(o, `pass-${u}`)), r.appendChild(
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
      )) : r.appendChild(i(n, "refracted")), f > 0 && (r.appendChild(
        m("feGaussianBlur", { in: c, stdDeviation: String(f), result: "blurred" })
      ), c = "blurred");
    },
    destroy() {
      r.remove();
    }
  };
}
const C = "mizuui-liquid-glass-core-styles", X = `
.liquid-glass {
  position: relative;
  isolation: isolate;
  border-radius: var(--lg-radius, 24px);
  -webkit-backdrop-filter: var(--lg-backdrop, none);
  backdrop-filter: var(--lg-backdrop, none);
  transform: translateZ(0);
  box-shadow: var(--lg-shadow, none);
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
  if (typeof document > "u" || document.getElementById(C)) return;
  const e = document.createElement("style");
  e.id = C, e.textContent = X, document.head.appendChild(e);
}
const p = {
  /** Corner radius in px. Keep in sync with any border-radius you set yourself. */
  radius: 30,
  /** Thickness of the refracting bevel in px. */
  depth: 100,
  /** Maximum backdrop displacement in px. This is the strength of the lensing. */
  strength: 15,
  /** Falloff curve of the bevel. Higher = the bend is pushed closer to the edge. */
  falloff: 2,
  /** Per-channel offset in px. Gives the prism fringe real glass has. */
  chromaticAberration: 0,
  /** Backdrop blur in px. Leave at 0 — blur is frosted glass, not liquid glass. */
  blur: 3,
  /** Backdrop saturation multiplier. */
  saturation: 1,
  /** Backdrop brightness multiplier. */
  brightness: 1,
  /** Specular rim intensity, 0 disables it. */
  specular: 0.2,
  /** Max pixel size of the generated displacement map. */
  resolution: 512,
  /** Blur used when the browser cannot run SVG filters in a backdrop-filter. */
  fallbackBlur: 8,
  /** Whether to show a shadow around the glass pane. */
  shadow: !0
};
let Z = 0;
function J() {
  return typeof CSS > "u" || !CSS.supports ? !1 : CSS.supports("backdrop-filter", "url(#x)") && !/\bGecko\/\b/.test(navigator.userAgent ?? "");
}
function Q(e, r = {}) {
  Y();
  let t = { ...p, ...r }, n = !1, a = 0;
  const s = J() ? V(`liquid-glass-${++Z}`) : null;
  e.classList.add("liquid-glass");
  function i() {
    const o = [];
    t.brightness !== 1 && o.push(`brightness(${t.brightness})`), t.saturation !== 1 && o.push(`saturate(${t.saturation})`), s ? (t.blur > 0 && o.push(`blur(${t.blur}px)`), o.push(s.url)) : t.fallbackBlur > 0 && o.push(`blur(${t.fallbackBlur}px)`), e.style.setProperty("--lg-backdrop", o.join(" ") || "none"), e.style.setProperty("--lg-radius", `${t.radius}px`), e.style.setProperty("--lg-specular", String(t.specular)), e.style.setProperty(
      "--lg-shadow",
      t.shadow ? "0 0 40px rgba(8, 7, 16, 0.6)" : "none"
    );
  }
  function c() {
    if (a = 0, n || !s) return;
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
    s.update({
      map: { ...h, displayWidth: o, displayHeight: d },
      scale: t.strength,
      aberration: t.chromaticAberration,
      blur: 0
    });
  }
  function l() {
    n || a || (a = requestAnimationFrame(c));
  }
  const u = typeof ResizeObserver < "u" ? new ResizeObserver(l) : null;
  return u?.observe(e), i(), l(), {
    get options() {
      return { ...t };
    },
    update(o = {}) {
      t = { ...t, ...o }, i(), l();
    },
    refresh: l,
    destroy() {
      n || (n = !0, a && cancelAnimationFrame(a), u?.disconnect(), s?.destroy(), e.classList.remove("liquid-glass"), e.style.removeProperty("--lg-backdrop"), e.style.removeProperty("--lg-radius"), e.style.removeProperty("--lg-specular"), e.style.removeProperty("--lg-shadow"));
    }
  };
}
const tt = {
  __name: "LiquidGlass",
  props: {
    /** Element or component to render as the glass surface. */
    as: { type: [String, Object], default: "div" },
    radius: { type: Number, default: p.radius },
    depth: { type: Number, default: p.depth },
    strength: { type: Number, default: p.strength },
    falloff: { type: Number, default: p.falloff },
    chromaticAberration: { type: Number, default: p.chromaticAberration },
    blur: { type: Number, default: p.blur },
    saturation: { type: Number, default: p.saturation },
    brightness: { type: Number, default: p.brightness },
    specular: { type: Number, default: p.specular },
    resolution: { type: Number, default: p.resolution },
    fallbackBlur: { type: Number, default: p.fallbackBlur },
    shadow: { type: Boolean, default: p.shadow }
  },
  setup(e, { expose: r }) {
    const t = e, n = E(null);
    let a = null;
    const f = () => ({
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
      fallbackBlur: t.fallbackBlur,
      shadow: t.shadow
    });
    return P(() => {
      const s = n.value instanceof HTMLElement ? n.value : n.value?.$el;
      s instanceof HTMLElement && (a = Q(s, f()));
    }), R(f, (s) => a?.update(s)), _(() => {
      a?.destroy(), a = null;
    }), r({
      refresh: () => a?.refresh()
    }), (s, i) => (H(), F(I(e.as), {
      ref_key: "root",
      ref: n
    }, {
      default: z(() => [
        O(s.$slots, "default")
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
