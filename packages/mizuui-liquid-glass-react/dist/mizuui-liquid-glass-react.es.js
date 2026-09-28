import ne, { forwardRef as ae, useRef as W, useMemo as oe, useEffect as q, useImperativeHandle as se } from "react";
import { defaultOptions as u, createLiquidGlass as ue } from "@mizuui/liquid-glass-core";
var j = { exports: {} }, A = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var D;
function le() {
  if (D) return A;
  D = 1;
  var l = Symbol.for("react.transitional.element"), _ = Symbol.for("react.fragment");
  function i(f, o, s) {
    var m = null;
    if (s !== void 0 && (m = "" + s), o.key !== void 0 && (m = "" + o.key), "key" in o) {
      s = {};
      for (var d in o)
        d !== "key" && (s[d] = o[d]);
    } else s = o;
    return o = s.ref, {
      $$typeof: l,
      type: f,
      key: m,
      ref: o !== void 0 ? o : null,
      props: s
    };
  }
  return A.Fragment = _, A.jsx = i, A.jsxs = i, A;
}
var w = {};
/**
 * @license React
 * react-jsx-runtime.development.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var U;
function ce() {
  return U || (U = 1, process.env.NODE_ENV !== "production" && function() {
    function l(e) {
      if (e == null) return null;
      if (typeof e == "function")
        return e.$$typeof === ee ? null : e.displayName || e.name || null;
      if (typeof e == "string") return e;
      switch (e) {
        case v:
          return "Fragment";
        case J:
          return "Profiler";
        case x:
          return "StrictMode";
        case H:
          return "Suspense";
        case B:
          return "SuspenseList";
        case Q:
          return "Activity";
        case K:
          return "ViewTransition";
      }
      if (typeof e == "object")
        switch (typeof e.tag == "number" && console.error(
          "Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."
        ), e.$$typeof) {
          case R:
            return "Portal";
          case z:
            return e.displayName || "Context";
          case V:
            return (e._context.displayName || "Context") + ".Consumer";
          case X:
            var r = e.render;
            return e = e.displayName, e || (e = r.displayName || r.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
          case Z:
            return r = e.displayName || null, r !== null ? r : l(e.type) || "Memo";
          case h:
            r = e._payload, e = e._init;
            try {
              return l(e(r));
            } catch {
            }
        }
      return null;
    }
    function _(e) {
      return "" + e;
    }
    function i(e) {
      try {
        _(e);
        var r = !1;
      } catch {
        r = !0;
      }
      if (r) {
        r = console;
        var t = r.error, n = typeof Symbol == "function" && Symbol.toStringTag && e[Symbol.toStringTag] || e.constructor.name || "Object";
        return t.call(
          r,
          "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.",
          n
        ), _(e);
      }
    }
    function f(e) {
      if (e === v) return "<>";
      if (typeof e == "object" && e !== null && e.$$typeof === h)
        return "<...>";
      try {
        var r = l(e);
        return r ? "<" + r + ">" : "<...>";
      } catch {
        return "<...>";
      }
    }
    function o() {
      var e = g.A;
      return e === null ? null : e.getOwner();
    }
    function s() {
      return Error("react-stack-top-frame");
    }
    function m(e) {
      if (L.call(e, "key")) {
        var r = Object.getOwnPropertyDescriptor(e, "key").get;
        if (r && r.isReactWarning) return !1;
      }
      return e.key !== void 0;
    }
    function d(e, r) {
      function t() {
        Y || (Y = !0, console.error(
          "%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)",
          r
        ));
      }
      t.isReactWarning = !0, Object.defineProperty(e, "key", {
        get: t,
        configurable: !0
      });
    }
    function y() {
      var e = l(this.type);
      return I[e] || (I[e] = !0, console.error(
        "Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release."
      )), e = this.props.ref, e !== void 0 ? e : null;
    }
    function P(e, r, t, n, E, c) {
      var a = t.ref;
      return e = {
        $$typeof: O,
        type: e,
        key: r,
        props: t,
        _owner: n
      }, (a !== void 0 ? a : null) !== null ? Object.defineProperty(e, "ref", {
        enumerable: !1,
        get: y
      }) : Object.defineProperty(e, "ref", { enumerable: !1, value: null }), e._store = {}, Object.defineProperty(e._store, "validated", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: 0
      }), Object.defineProperty(e, "_debugInfo", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: null
      }), Object.defineProperty(e, "_debugStack", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: E
      }), Object.defineProperty(e, "_debugTask", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: c
      }), Object.freeze && (Object.freeze(e.props), Object.freeze(e)), e;
    }
    function b(e, r, t, n, E, c) {
      var a = r.children;
      if (a !== void 0)
        if (n)
          if (re(a)) {
            for (n = 0; n < a.length; n++)
              k(a[n]);
            Object.freeze && Object.freeze(a);
          } else
            console.error(
              "React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead."
            );
        else k(a);
      if (L.call(r, "key")) {
        a = l(e);
        var p = Object.keys(r).filter(function(te) {
          return te !== "key";
        });
        n = 0 < p.length ? "{key: someKey, " + p.join(": ..., ") + ": ...}" : "{key: someKey}", M[a + n] || (p = 0 < p.length ? "{" + p.join(": ..., ") + ": ...}" : "{}", console.error(
          `A props object containing a "key" prop is being spread into JSX:
  let props = %s;
  <%s {...props} />
React keys must be passed directly to JSX without using spread:
  let props = %s;
  <%s key={someKey} {...props} />`,
          n,
          a,
          p,
          a
        ), M[a + n] = !0);
      }
      if (a = null, t !== void 0 && (i(t), a = "" + t), m(r) && (i(r.key), a = "" + r.key), "key" in r) {
        t = {};
        for (var C in r)
          C !== "key" && (t[C] = r[C]);
      } else t = r;
      return a && d(
        t,
        typeof e == "function" ? e.displayName || e.name || "Unknown" : e
      ), P(
        e,
        a,
        t,
        o(),
        E,
        c
      );
    }
    function k(e) {
      S(e) ? e._store && (e._store.validated = 1) : typeof e == "object" && e !== null && e.$$typeof === h && (e._payload.status === "fulfilled" ? S(e._payload.value) && e._payload.value._store && (e._payload.value._store.validated = 1) : e._store && (e._store.validated = 1));
    }
    function S(e) {
      return typeof e == "object" && e !== null && e.$$typeof === O;
    }
    var T = ne, O = Symbol.for("react.transitional.element"), R = Symbol.for("react.portal"), v = Symbol.for("react.fragment"), x = Symbol.for("react.strict_mode"), J = Symbol.for("react.profiler"), V = Symbol.for("react.consumer"), z = Symbol.for("react.context"), X = Symbol.for("react.forward_ref"), H = Symbol.for("react.suspense"), B = Symbol.for("react.suspense_list"), Z = Symbol.for("react.memo"), h = Symbol.for("react.lazy"), Q = Symbol.for("react.activity"), K = Symbol.for("react.view_transition"), ee = Symbol.for("react.client.reference"), g = T.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, L = Object.prototype.hasOwnProperty, re = Array.isArray, N = console.createTask ? console.createTask : function() {
      return null;
    };
    T = {
      react_stack_bottom_frame: function(e) {
        return e();
      }
    };
    var Y, I = {}, $ = T.react_stack_bottom_frame.bind(
      T,
      s
    )(), F = N(f(s)), M = {};
    w.Fragment = v, w.jsx = function(e, r, t) {
      var n = 1e4 > g.recentlyCreatedOwnerStacks++;
      if (n) {
        var E = Error.stackTraceLimit;
        Error.stackTraceLimit = 10;
        var c = Error("react-stack-top-frame");
        Error.stackTraceLimit = E;
      } else c = $;
      return b(
        e,
        r,
        t,
        !1,
        c,
        n ? N(f(e)) : F
      );
    }, w.jsxs = function(e, r, t) {
      var n = 1e4 > g.recentlyCreatedOwnerStacks++;
      if (n) {
        var E = Error.stackTraceLimit;
        Error.stackTraceLimit = 10;
        var c = Error("react-stack-top-frame");
        Error.stackTraceLimit = E;
      } else c = $;
      return b(
        e,
        r,
        t,
        !0,
        c,
        n ? N(f(e)) : F
      );
    };
  }()), w;
}
var G;
function ie() {
  return G || (G = 1, process.env.NODE_ENV === "production" ? j.exports = le() : j.exports = ce()), j.exports;
}
var fe = ie();
const me = ae(
  ({
    as: l = "div",
    radius: _ = u.radius,
    depth: i = u.depth,
    strength: f = u.strength,
    falloff: o = u.falloff,
    chromaticAberration: s = u.chromaticAberration,
    blur: m = u.blur,
    saturation: d = u.saturation,
    brightness: y = u.brightness,
    specular: P = u.specular,
    resolution: b = u.resolution,
    fallbackBlur: k = u.fallbackBlur,
    children: S
  }, T) => {
    const O = W(null), R = W(null), v = oe(
      () => ({
        radius: _,
        depth: i,
        strength: f,
        falloff: o,
        chromaticAberration: s,
        blur: m,
        saturation: d,
        brightness: y,
        specular: P,
        resolution: b,
        fallbackBlur: k
      }),
      [
        _,
        i,
        f,
        o,
        s,
        m,
        d,
        y,
        P,
        b,
        k
      ]
    );
    return q(() => {
      const x = O.current;
      return x instanceof HTMLElement && (R.current = ue(x, v)), () => {
        R.current?.destroy(), R.current = null;
      };
    }, []), q(() => {
      R.current?.update(v);
    }, [v]), se(
      T,
      () => ({
        refresh: () => {
          R.current?.refresh();
        }
      }),
      []
    ), /* @__PURE__ */ fe.jsx(l, { ref: O, children: S });
  }
);
me.displayName = "LiquidGlass";
export {
  me as LiquidGlass
};
