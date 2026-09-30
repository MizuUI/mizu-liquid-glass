import ne, { forwardRef as ae, useRef as q, useMemo as oe, useEffect as D, useImperativeHandle as se } from "react";
import { defaultOptions as u, createLiquidGlass as ue } from "@mizuui/liquid-glass-core";
var h = { exports: {} }, A = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var U;
function le() {
  if (U) return A;
  U = 1;
  var l = Symbol.for("react.transitional.element"), R = Symbol.for("react.fragment");
  function f(m, o, s) {
    var d = null;
    if (s !== void 0 && (d = "" + s), o.key !== void 0 && (d = "" + o.key), "key" in o) {
      s = {};
      for (var E in o)
        E !== "key" && (s[E] = o[E]);
    } else s = o;
    return o = s.ref, {
      $$typeof: l,
      type: m,
      key: d,
      ref: o !== void 0 ? o : null,
      props: s
    };
  }
  return A.Fragment = R, A.jsx = f, A.jsxs = f, A;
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
var G;
function ce() {
  return G || (G = 1, process.env.NODE_ENV !== "production" && function() {
    function l(e) {
      if (e == null) return null;
      if (typeof e == "function")
        return e.$$typeof === ee ? null : e.displayName || e.name || null;
      if (typeof e == "string") return e;
      switch (e) {
        case c:
          return "Fragment";
        case j:
          return "Profiler";
        case O:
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
          case x:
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
          case g:
            r = e._payload, e = e._init;
            try {
              return l(e(r));
            } catch {
            }
        }
      return null;
    }
    function R(e) {
      return "" + e;
    }
    function f(e) {
      try {
        R(e);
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
        ), R(e);
      }
    }
    function m(e) {
      if (e === c) return "<>";
      if (typeof e == "object" && e !== null && e.$$typeof === g)
        return "<...>";
      try {
        var r = l(e);
        return r ? "<" + r + ">" : "<...>";
      } catch {
        return "<...>";
      }
    }
    function o() {
      var e = N.A;
      return e === null ? null : e.getOwner();
    }
    function s() {
      return Error("react-stack-top-frame");
    }
    function d(e) {
      if (Y.call(e, "key")) {
        var r = Object.getOwnPropertyDescriptor(e, "key").get;
        if (r && r.isReactWarning) return !1;
      }
      return e.key !== void 0;
    }
    function E(e, r) {
      function t() {
        I || (I = !0, console.error(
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
      return $[e] || ($[e] = !0, console.error(
        "Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release."
      )), e = this.props.ref, e !== void 0 ? e : null;
    }
    function P(e, r, t, n, _, i) {
      var a = t.ref;
      return e = {
        $$typeof: S,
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
        value: _
      }), Object.defineProperty(e, "_debugTask", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: i
      }), Object.freeze && (Object.freeze(e.props), Object.freeze(e)), e;
    }
    function p(e, r, t, n, _, i) {
      var a = r.children;
      if (a !== void 0)
        if (n)
          if (re(a)) {
            for (n = 0; n < a.length; n++)
              b(a[n]);
            Object.freeze && Object.freeze(a);
          } else
            console.error(
              "React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead."
            );
        else b(a);
      if (Y.call(r, "key")) {
        a = l(e);
        var T = Object.keys(r).filter(function(te) {
          return te !== "key";
        });
        n = 0 < T.length ? "{key: someKey, " + T.join(": ..., ") + ": ...}" : "{key: someKey}", W[a + n] || (T = 0 < T.length ? "{" + T.join(": ..., ") + ": ...}" : "{}", console.error(
          `A props object containing a "key" prop is being spread into JSX:
  let props = %s;
  <%s {...props} />
React keys must be passed directly to JSX without using spread:
  let props = %s;
  <%s key={someKey} {...props} />`,
          n,
          a,
          T,
          a
        ), W[a + n] = !0);
      }
      if (a = null, t !== void 0 && (f(t), a = "" + t), d(r) && (f(r.key), a = "" + r.key), "key" in r) {
        t = {};
        for (var L in r)
          L !== "key" && (t[L] = r[L]);
      } else t = r;
      return a && E(
        t,
        typeof e == "function" ? e.displayName || e.name || "Unknown" : e
      ), P(
        e,
        a,
        t,
        o(),
        _,
        i
      );
    }
    function b(e) {
      k(e) ? e._store && (e._store.validated = 1) : typeof e == "object" && e !== null && e.$$typeof === g && (e._payload.status === "fulfilled" ? k(e._payload.value) && e._payload.value._store && (e._payload.value._store.validated = 1) : e._store && (e._store.validated = 1));
    }
    function k(e) {
      return typeof e == "object" && e !== null && e.$$typeof === S;
    }
    var v = ne, S = Symbol.for("react.transitional.element"), x = Symbol.for("react.portal"), c = Symbol.for("react.fragment"), O = Symbol.for("react.strict_mode"), j = Symbol.for("react.profiler"), V = Symbol.for("react.consumer"), z = Symbol.for("react.context"), X = Symbol.for("react.forward_ref"), H = Symbol.for("react.suspense"), B = Symbol.for("react.suspense_list"), Z = Symbol.for("react.memo"), g = Symbol.for("react.lazy"), Q = Symbol.for("react.activity"), K = Symbol.for("react.view_transition"), ee = Symbol.for("react.client.reference"), N = v.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Y = Object.prototype.hasOwnProperty, re = Array.isArray, C = console.createTask ? console.createTask : function() {
      return null;
    };
    v = {
      react_stack_bottom_frame: function(e) {
        return e();
      }
    };
    var I, $ = {}, F = v.react_stack_bottom_frame.bind(
      v,
      s
    )(), M = C(m(s)), W = {};
    w.Fragment = c, w.jsx = function(e, r, t) {
      var n = 1e4 > N.recentlyCreatedOwnerStacks++;
      if (n) {
        var _ = Error.stackTraceLimit;
        Error.stackTraceLimit = 10;
        var i = Error("react-stack-top-frame");
        Error.stackTraceLimit = _;
      } else i = F;
      return p(
        e,
        r,
        t,
        !1,
        i,
        n ? C(m(e)) : M
      );
    }, w.jsxs = function(e, r, t) {
      var n = 1e4 > N.recentlyCreatedOwnerStacks++;
      if (n) {
        var _ = Error.stackTraceLimit;
        Error.stackTraceLimit = 10;
        var i = Error("react-stack-top-frame");
        Error.stackTraceLimit = _;
      } else i = F;
      return p(
        e,
        r,
        t,
        !0,
        i,
        n ? C(m(e)) : M
      );
    };
  }()), w;
}
var J;
function ie() {
  return J || (J = 1, process.env.NODE_ENV === "production" ? h.exports = le() : h.exports = ce()), h.exports;
}
var fe = ie();
const me = ae(
  ({
    as: l = "div",
    radius: R = u.radius,
    depth: f = u.depth,
    strength: m = u.strength,
    falloff: o = u.falloff,
    chromaticAberration: s = u.chromaticAberration,
    blur: d = u.blur,
    saturation: E = u.saturation,
    brightness: y = u.brightness,
    specular: P = u.specular,
    resolution: p = u.resolution,
    fallbackBlur: b = u.fallbackBlur,
    shadow: k = u.shadow,
    children: v
  }, S) => {
    const x = q(null), c = q(null), O = oe(
      () => ({
        radius: R,
        depth: f,
        strength: m,
        falloff: o,
        chromaticAberration: s,
        blur: d,
        saturation: E,
        brightness: y,
        specular: P,
        resolution: p,
        fallbackBlur: b,
        shadow: k
      }),
      [
        R,
        f,
        m,
        o,
        s,
        d,
        E,
        y,
        P,
        p,
        b,
        k
      ]
    );
    return D(() => {
      const j = x.current;
      return j instanceof HTMLElement && (c.current = ue(j, O)), () => {
        c.current?.destroy(), c.current = null;
      };
    }, []), D(() => {
      c.current?.update(O);
    }, [O]), se(
      S,
      () => ({
        refresh: () => {
          c.current?.refresh();
        }
      }),
      []
    ), /* @__PURE__ */ fe.jsx(l, { ref: x, children: v });
  }
);
me.displayName = "LiquidGlass";
export {
  me as LiquidGlass,
  me as default
};
