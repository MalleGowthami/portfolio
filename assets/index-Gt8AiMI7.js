(function () {
  const t = document.createElement("link").relList;
  if (t && t.supports && t.supports("modulepreload")) return;
  for (const i of document.querySelectorAll('link[rel="modulepreload"]')) r(i);
  new MutationObserver((i) => {
    for (const s of i)
      if (s.type === "childList")
        for (const o of s.addedNodes)
          o.tagName === "LINK" && o.rel === "modulepreload" && r(o);
  }).observe(document, {
    childList: !0,
    subtree: !0,
  });
  function n(i) {
    const s = {};
    return (
      i.integrity && (s.integrity = i.integrity),
      i.referrerPolicy && (s.referrerPolicy = i.referrerPolicy),
      i.crossOrigin === "use-credentials"
        ? (s.credentials = "include")
        : i.crossOrigin === "anonymous"
          ? (s.credentials = "omit")
          : (s.credentials = "same-origin"),
      s
    );
  }
  function r(i) {
    if (i.ep) return;
    i.ep = !0;
    const s = n(i);
    fetch(i.href, s);
  }
})();
function Fm(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default")
    ? e.default
    : e;
}
var Bd = {
    exports: {},
  },
  Ps = {},
  Ud = {
    exports: {},
  },
  _ = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Zr = Symbol.for("react.element"),
  Im = Symbol.for("react.portal"),
  Om = Symbol.for("react.fragment"),
  bm = Symbol.for("react.strict_mode"),
  Bm = Symbol.for("react.profiler"),
  Um = Symbol.for("react.provider"),
  Hm = Symbol.for("react.context"),
  Km = Symbol.for("react.forward_ref"),
  $m = Symbol.for("react.suspense"),
  Wm = Symbol.for("react.memo"),
  Gm = Symbol.for("react.lazy"),
  fu = Symbol.iterator;
function Qm(e) {
  return e === null || typeof e != "object"
    ? null
    : ((e = (fu && e[fu]) || e["@@iterator"]),
      typeof e == "function" ? e : null);
}
var Hd = {
    isMounted: function () {
      return !1;
    },
    enqueueForceUpdate: function () {},
    enqueueReplaceState: function () {},
    enqueueSetState: function () {},
  },
  Kd = Object.assign,
  $d = {};
function Qn(e, t, n) {
  ((this.props = e),
    (this.context = t),
    (this.refs = $d),
    (this.updater = n || Hd));
}
Qn.prototype.isReactComponent = {};
Qn.prototype.setState = function (e, t) {
  if (typeof e != "object" && typeof e != "function" && e != null)
    throw Error(
      "setState(...): takes an object of state variables to update or a function which returns an object of state variables.",
    );
  this.updater.enqueueSetState(this, e, t, "setState");
};
Qn.prototype.forceUpdate = function (e) {
  this.updater.enqueueForceUpdate(this, e, "forceUpdate");
};
function Wd() {}
Wd.prototype = Qn.prototype;
function Ol(e, t, n) {
  ((this.props = e),
    (this.context = t),
    (this.refs = $d),
    (this.updater = n || Hd));
}
var bl = (Ol.prototype = new Wd());
bl.constructor = Ol;
Kd(bl, Qn.prototype);
bl.isPureReactComponent = !0;
var hu = Array.isArray,
  Gd = Object.prototype.hasOwnProperty,
  Bl = {
    current: null,
  },
  Qd = {
    key: !0,
    ref: !0,
    __self: !0,
    __source: !0,
  };
function Xd(e, t, n) {
  var r,
    i = {},
    s = null,
    o = null;
  if (t != null)
    for (r in (t.ref !== void 0 && (o = t.ref),
    t.key !== void 0 && (s = "" + t.key),
    t))
      Gd.call(t, r) && !Qd.hasOwnProperty(r) && (i[r] = t[r]);
  var l = arguments.length - 2;
  if (l === 1) i.children = n;
  else if (1 < l) {
    for (var a = Array(l), u = 0; u < l; u++) a[u] = arguments[u + 2];
    i.children = a;
  }
  if (e && e.defaultProps)
    for (r in ((l = e.defaultProps), l)) i[r] === void 0 && (i[r] = l[r]);
  return {
    $$typeof: Zr,
    type: e,
    key: s,
    ref: o,
    props: i,
    _owner: Bl.current,
  };
}
function Xm(e, t) {
  return {
    $$typeof: Zr,
    type: e.type,
    key: t,
    ref: e.ref,
    props: e.props,
    _owner: e._owner,
  };
}
function Ul(e) {
  return typeof e == "object" && e !== null && e.$$typeof === Zr;
}
function Ym(e) {
  var t = {
    "=": "=0",
    ":": "=2",
  };
  return (
    "$" +
    e.replace(/[=:]/g, function (n) {
      return t[n];
    })
  );
}
var pu = /\/+/g;
function $s(e, t) {
  return typeof e == "object" && e !== null && e.key != null
    ? Ym("" + e.key)
    : t.toString(36);
}
function ji(e, t, n, r, i) {
  var s = typeof e;
  (s === "undefined" || s === "boolean") && (e = null);
  var o = !1;
  if (e === null) o = !0;
  else
    switch (s) {
      case "string":
      case "number":
        o = !0;
        break;
      case "object":
        switch (e.$$typeof) {
          case Zr:
          case Im:
            o = !0;
        }
    }
  if (o)
    return (
      (o = e),
      (i = i(o)),
      (e = r === "" ? "." + $s(o, 0) : r),
      hu(i)
        ? ((n = ""),
          e != null && (n = e.replace(pu, "$&/") + "/"),
          ji(i, t, n, "", function (u) {
            return u;
          }))
        : i != null &&
          (Ul(i) &&
            (i = Xm(
              i,
              n +
                (!i.key || (o && o.key === i.key)
                  ? ""
                  : ("" + i.key).replace(pu, "$&/") + "/") +
                e,
            )),
          t.push(i)),
      1
    );
  if (((o = 0), (r = r === "" ? "." : r + ":"), hu(e)))
    for (var l = 0; l < e.length; l++) {
      s = e[l];
      var a = r + $s(s, l);
      o += ji(s, t, n, a, i);
    }
  else if (((a = Qm(e)), typeof a == "function"))
    for (e = a.call(e), l = 0; !(s = e.next()).done; )
      ((s = s.value), (a = r + $s(s, l++)), (o += ji(s, t, n, a, i)));
  else if (s === "object")
    throw (
      (t = String(e)),
      Error(
        "Objects are not valid as a React child (found: " +
          (t === "[object Object]"
            ? "object with keys {" + Object.keys(e).join(", ") + "}"
            : t) +
          "). If you meant to render a collection of children, use an array instead.",
      )
    );
  return o;
}
function ui(e, t, n) {
  if (e == null) return e;
  var r = [],
    i = 0;
  return (
    ji(e, r, "", "", function (s) {
      return t.call(n, s, i++);
    }),
    r
  );
}
function Zm(e) {
  if (e._status === -1) {
    var t = e._result;
    ((t = t()),
      t.then(
        function (n) {
          (e._status === 0 || e._status === -1) &&
            ((e._status = 1), (e._result = n));
        },
        function (n) {
          (e._status === 0 || e._status === -1) &&
            ((e._status = 2), (e._result = n));
        },
      ),
      e._status === -1 && ((e._status = 0), (e._result = t)));
  }
  if (e._status === 1) return e._result.default;
  throw e._result;
}
var xe = {
    current: null,
  },
  Li = {
    transition: null,
  },
  Jm = {
    ReactCurrentDispatcher: xe,
    ReactCurrentBatchConfig: Li,
    ReactCurrentOwner: Bl,
  };
function Yd() {
  throw Error("act(...) is not supported in production builds of React.");
}
_.Children = {
  map: ui,
  forEach: function (e, t, n) {
    ui(
      e,
      function () {
        t.apply(this, arguments);
      },
      n,
    );
  },
  count: function (e) {
    var t = 0;
    return (
      ui(e, function () {
        t++;
      }),
      t
    );
  },
  toArray: function (e) {
    return (
      ui(e, function (t) {
        return t;
      }) || []
    );
  },
  only: function (e) {
    if (!Ul(e))
      throw Error(
        "React.Children.only expected to receive a single React element child.",
      );
    return e;
  },
};
_.Component = Qn;
_.Fragment = Om;
_.Profiler = Bm;
_.PureComponent = Ol;
_.StrictMode = bm;
_.Suspense = $m;
_.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Jm;
_.act = Yd;
_.cloneElement = function (e, t, n) {
  if (e == null)
    throw Error(
      "React.cloneElement(...): The argument must be a React element, but you passed " +
        e +
        ".",
    );
  var r = Kd({}, e.props),
    i = e.key,
    s = e.ref,
    o = e._owner;
  if (t != null) {
    if (
      (t.ref !== void 0 && ((s = t.ref), (o = Bl.current)),
      t.key !== void 0 && (i = "" + t.key),
      e.type && e.type.defaultProps)
    )
      var l = e.type.defaultProps;
    for (a in t)
      Gd.call(t, a) &&
        !Qd.hasOwnProperty(a) &&
        (r[a] = t[a] === void 0 && l !== void 0 ? l[a] : t[a]);
  }
  var a = arguments.length - 2;
  if (a === 1) r.children = n;
  else if (1 < a) {
    l = Array(a);
    for (var u = 0; u < a; u++) l[u] = arguments[u + 2];
    r.children = l;
  }
  return {
    $$typeof: Zr,
    type: e.type,
    key: i,
    ref: s,
    props: r,
    _owner: o,
  };
};
_.createContext = function (e) {
  return (
    (e = {
      $$typeof: Hm,
      _currentValue: e,
      _currentValue2: e,
      _threadCount: 0,
      Provider: null,
      Consumer: null,
      _defaultValue: null,
      _globalName: null,
    }),
    (e.Provider = {
      $$typeof: Um,
      _context: e,
    }),
    (e.Consumer = e)
  );
};
_.createElement = Xd;
_.createFactory = function (e) {
  var t = Xd.bind(null, e);
  return ((t.type = e), t);
};
_.createRef = function () {
  return {
    current: null,
  };
};
_.forwardRef = function (e) {
  return {
    $$typeof: Km,
    render: e,
  };
};
_.isValidElement = Ul;
_.lazy = function (e) {
  return {
    $$typeof: Gm,
    _payload: {
      _status: -1,
      _result: e,
    },
    _init: Zm,
  };
};
_.memo = function (e, t) {
  return {
    $$typeof: Wm,
    type: e,
    compare: t === void 0 ? null : t,
  };
};
_.startTransition = function (e) {
  var t = Li.transition;
  Li.transition = {};
  try {
    e();
  } finally {
    Li.transition = t;
  }
};
_.unstable_act = Yd;
_.useCallback = function (e, t) {
  return xe.current.useCallback(e, t);
};
_.useContext = function (e) {
  return xe.current.useContext(e);
};
_.useDebugValue = function () {};
_.useDeferredValue = function (e) {
  return xe.current.useDeferredValue(e);
};
_.useEffect = function (e, t) {
  return xe.current.useEffect(e, t);
};
_.useId = function () {
  return xe.current.useId();
};
_.useImperativeHandle = function (e, t, n) {
  return xe.current.useImperativeHandle(e, t, n);
};
_.useInsertionEffect = function (e, t) {
  return xe.current.useInsertionEffect(e, t);
};
_.useLayoutEffect = function (e, t) {
  return xe.current.useLayoutEffect(e, t);
};
_.useMemo = function (e, t) {
  return xe.current.useMemo(e, t);
};
_.useReducer = function (e, t, n) {
  return xe.current.useReducer(e, t, n);
};
_.useRef = function (e) {
  return xe.current.useRef(e);
};
_.useState = function (e) {
  return xe.current.useState(e);
};
_.useSyncExternalStore = function (e, t, n) {
  return xe.current.useSyncExternalStore(e, t, n);
};
_.useTransition = function () {
  return xe.current.useTransition();
};
_.version = "18.3.1";
Ud.exports = _;
var j = Ud.exports;
const en = Fm(j);
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var qm = j,
  e0 = Symbol.for("react.element"),
  t0 = Symbol.for("react.fragment"),
  n0 = Object.prototype.hasOwnProperty,
  r0 = qm.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,
  i0 = {
    key: !0,
    ref: !0,
    __self: !0,
    __source: !0,
  };
function Zd(e, t, n) {
  var r,
    i = {},
    s = null,
    o = null;
  (n !== void 0 && (s = "" + n),
    t.key !== void 0 && (s = "" + t.key),
    t.ref !== void 0 && (o = t.ref));
  for (r in t) n0.call(t, r) && !i0.hasOwnProperty(r) && (i[r] = t[r]);
  if (e && e.defaultProps)
    for (r in ((t = e.defaultProps), t)) i[r] === void 0 && (i[r] = t[r]);
  return {
    $$typeof: e0,
    type: e,
    key: s,
    ref: o,
    props: i,
    _owner: r0.current,
  };
}
Ps.Fragment = t0;
Ps.jsx = Zd;
Ps.jsxs = Zd;
Bd.exports = Ps;
var p = Bd.exports,
  Jd = {
    exports: {},
  },
  Re = {},
  qd = {
    exports: {},
  },
  ef = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
(function (e) {
  function t(A, D) {
    var R = A.length;
    A.push(D);
    e: for (; 0 < R; ) {
      var Y = (R - 1) >>> 1,
        ie = A[Y];
      if (0 < i(ie, D)) ((A[Y] = D), (A[R] = ie), (R = Y));
      else break e;
    }
  }
  function n(A) {
    return A.length === 0 ? null : A[0];
  }
  function r(A) {
    if (A.length === 0) return null;
    var D = A[0],
      R = A.pop();
    if (R !== D) {
      A[0] = R;
      e: for (var Y = 0, ie = A.length, li = ie >>> 1; Y < li; ) {
        var Ht = 2 * (Y + 1) - 1,
          Ks = A[Ht],
          Kt = Ht + 1,
          ai = A[Kt];
        if (0 > i(Ks, R))
          Kt < ie && 0 > i(ai, Ks)
            ? ((A[Y] = ai), (A[Kt] = R), (Y = Kt))
            : ((A[Y] = Ks), (A[Ht] = R), (Y = Ht));
        else if (Kt < ie && 0 > i(ai, R)) ((A[Y] = ai), (A[Kt] = R), (Y = Kt));
        else break e;
      }
    }
    return D;
  }
  function i(A, D) {
    var R = A.sortIndex - D.sortIndex;
    return R !== 0 ? R : A.id - D.id;
  }
  if (typeof performance == "object" && typeof performance.now == "function") {
    var s = performance;
    e.unstable_now = function () {
      return s.now();
    };
  } else {
    var o = Date,
      l = o.now();
    e.unstable_now = function () {
      return o.now() - l;
    };
  }
  var a = [],
    u = [],
    c = 1,
    d = null,
    f = 3,
    v = !1,
    y = !1,
    x = !1,
    T = typeof setTimeout == "function" ? setTimeout : null,
    m = typeof clearTimeout == "function" ? clearTimeout : null,
    h = typeof setImmediate < "u" ? setImmediate : null;
  typeof navigator < "u" &&
    navigator.scheduling !== void 0 &&
    navigator.scheduling.isInputPending !== void 0 &&
    navigator.scheduling.isInputPending.bind(navigator.scheduling);
  function g(A) {
    for (var D = n(u); D !== null; ) {
      if (D.callback === null) r(u);
      else if (D.startTime <= A)
        (r(u), (D.sortIndex = D.expirationTime), t(a, D));
      else break;
      D = n(u);
    }
  }
  function w(A) {
    if (((x = !1), g(A), !y))
      if (n(a) !== null) ((y = !0), oi(S));
      else {
        var D = n(u);
        D !== null && ee(w, D.startTime - A);
      }
  }
  function S(A, D) {
    ((y = !1), x && ((x = !1), m(P), (P = -1)), (v = !0));
    var R = f;
    try {
      for (
        g(D), d = n(a);
        d !== null && (!(d.expirationTime > D) || (A && !re()));
      ) {
        var Y = d.callback;
        if (typeof Y == "function") {
          ((d.callback = null), (f = d.priorityLevel));
          var ie = Y(d.expirationTime <= D);
          ((D = e.unstable_now()),
            typeof ie == "function" ? (d.callback = ie) : d === n(a) && r(a),
            g(D));
        } else r(a);
        d = n(a);
      }
      if (d !== null) var li = !0;
      else {
        var Ht = n(u);
        (Ht !== null && ee(w, Ht.startTime - D), (li = !1));
      }
      return li;
    } finally {
      ((d = null), (f = R), (v = !1));
    }
  }
  var C = !1,
    E = null,
    P = -1,
    V = 5,
    M = -1;
  function re() {
    return !(e.unstable_now() - M < V);
  }
  function vt() {
    if (E !== null) {
      var A = e.unstable_now();
      M = A;
      var D = !0;
      try {
        D = E(!0, A);
      } finally {
        D ? Ut() : ((C = !1), (E = null));
      }
    } else C = !1;
  }
  var Ut;
  if (typeof h == "function")
    Ut = function () {
      h(vt);
    };
  else if (typeof MessageChannel < "u") {
    var qn = new MessageChannel(),
      du = qn.port2;
    ((qn.port1.onmessage = vt),
      (Ut = function () {
        du.postMessage(null);
      }));
  } else
    Ut = function () {
      T(vt, 0);
    };
  function oi(A) {
    ((E = A), C || ((C = !0), Ut()));
  }
  function ee(A, D) {
    P = T(function () {
      A(e.unstable_now());
    }, D);
  }
  ((e.unstable_IdlePriority = 5),
    (e.unstable_ImmediatePriority = 1),
    (e.unstable_LowPriority = 4),
    (e.unstable_NormalPriority = 3),
    (e.unstable_Profiling = null),
    (e.unstable_UserBlockingPriority = 2),
    (e.unstable_cancelCallback = function (A) {
      A.callback = null;
    }),
    (e.unstable_continueExecution = function () {
      y || v || ((y = !0), oi(S));
    }),
    (e.unstable_forceFrameRate = function (A) {
      0 > A || 125 < A
        ? console.error(
            "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported",
          )
        : (V = 0 < A ? Math.floor(1e3 / A) : 5);
    }),
    (e.unstable_getCurrentPriorityLevel = function () {
      return f;
    }),
    (e.unstable_getFirstCallbackNode = function () {
      return n(a);
    }),
    (e.unstable_next = function (A) {
      switch (f) {
        case 1:
        case 2:
        case 3:
          var D = 3;
          break;
        default:
          D = f;
      }
      var R = f;
      f = D;
      try {
        return A();
      } finally {
        f = R;
      }
    }),
    (e.unstable_pauseExecution = function () {}),
    (e.unstable_requestPaint = function () {}),
    (e.unstable_runWithPriority = function (A, D) {
      switch (A) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          A = 3;
      }
      var R = f;
      f = A;
      try {
        return D();
      } finally {
        f = R;
      }
    }),
    (e.unstable_scheduleCallback = function (A, D, R) {
      var Y = e.unstable_now();
      switch (
        (typeof R == "object" && R !== null
          ? ((R = R.delay), (R = typeof R == "number" && 0 < R ? Y + R : Y))
          : (R = Y),
        A)
      ) {
        case 1:
          var ie = -1;
          break;
        case 2:
          ie = 250;
          break;
        case 5:
          ie = 1073741823;
          break;
        case 4:
          ie = 1e4;
          break;
        default:
          ie = 5e3;
      }
      return (
        (ie = R + ie),
        (A = {
          id: c++,
          callback: D,
          priorityLevel: A,
          startTime: R,
          expirationTime: ie,
          sortIndex: -1,
        }),
        R > Y
          ? ((A.sortIndex = R),
            t(u, A),
            n(a) === null &&
              A === n(u) &&
              (x ? (m(P), (P = -1)) : (x = !0), ee(w, R - Y)))
          : ((A.sortIndex = ie), t(a, A), y || v || ((y = !0), oi(S))),
        A
      );
    }),
    (e.unstable_shouldYield = re),
    (e.unstable_wrapCallback = function (A) {
      var D = f;
      return function () {
        var R = f;
        f = D;
        try {
          return A.apply(this, arguments);
        } finally {
          f = R;
        }
      };
    }));
})(ef);
qd.exports = ef;
var s0 = qd.exports;
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var o0 = j,
  Me = s0;
function k(e) {
  for (
    var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1;
    n < arguments.length;
    n++
  )
    t += "&args[]=" + encodeURIComponent(arguments[n]);
  return (
    "Minified React error #" +
    e +
    "; visit " +
    t +
    " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
  );
}
var tf = new Set(),
  jr = {};
function cn(e, t) {
  (In(e, t), In(e + "Capture", t));
}
function In(e, t) {
  for (jr[e] = t, e = 0; e < t.length; e++) tf.add(t[e]);
}
var dt = !(
    typeof window > "u" ||
    typeof window.document > "u" ||
    typeof window.document.createElement > "u"
  ),
  Lo = Object.prototype.hasOwnProperty,
  l0 =
    /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,
  mu = {},
  gu = {};
function a0(e) {
  return Lo.call(gu, e)
    ? !0
    : Lo.call(mu, e)
      ? !1
      : l0.test(e)
        ? (gu[e] = !0)
        : ((mu[e] = !0), !1);
}
function u0(e, t, n, r) {
  if (n !== null && n.type === 0) return !1;
  switch (typeof t) {
    case "function":
    case "symbol":
      return !0;
    case "boolean":
      return r
        ? !1
        : n !== null
          ? !n.acceptsBooleans
          : ((e = e.toLowerCase().slice(0, 5)), e !== "data-" && e !== "aria-");
    default:
      return !1;
  }
}
function c0(e, t, n, r) {
  if (t === null || typeof t > "u" || u0(e, t, n, r)) return !0;
  if (r) return !1;
  if (n !== null)
    switch (n.type) {
      case 3:
        return !t;
      case 4:
        return t === !1;
      case 5:
        return isNaN(t);
      case 6:
        return isNaN(t) || 1 > t;
    }
  return !1;
}
function we(e, t, n, r, i, s, o) {
  ((this.acceptsBooleans = t === 2 || t === 3 || t === 4),
    (this.attributeName = r),
    (this.attributeNamespace = i),
    (this.mustUseProperty = n),
    (this.propertyName = e),
    (this.type = t),
    (this.sanitizeURL = s),
    (this.removeEmptyString = o));
}
var ce = {};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style"
  .split(" ")
  .forEach(function (e) {
    ce[e] = new we(e, 0, !1, e, null, !1, !1);
  });
[
  ["acceptCharset", "accept-charset"],
  ["className", "class"],
  ["htmlFor", "for"],
  ["httpEquiv", "http-equiv"],
].forEach(function (e) {
  var t = e[0];
  ce[t] = new we(t, 1, !1, e[1], null, !1, !1);
});
["contentEditable", "draggable", "spellCheck", "value"].forEach(function (e) {
  ce[e] = new we(e, 2, !1, e.toLowerCase(), null, !1, !1);
});
[
  "autoReverse",
  "externalResourcesRequired",
  "focusable",
  "preserveAlpha",
].forEach(function (e) {
  ce[e] = new we(e, 2, !1, e, null, !1, !1);
});
"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope"
  .split(" ")
  .forEach(function (e) {
    ce[e] = new we(e, 3, !1, e.toLowerCase(), null, !1, !1);
  });
["checked", "multiple", "muted", "selected"].forEach(function (e) {
  ce[e] = new we(e, 3, !0, e, null, !1, !1);
});
["capture", "download"].forEach(function (e) {
  ce[e] = new we(e, 4, !1, e, null, !1, !1);
});
["cols", "rows", "size", "span"].forEach(function (e) {
  ce[e] = new we(e, 6, !1, e, null, !1, !1);
});
["rowSpan", "start"].forEach(function (e) {
  ce[e] = new we(e, 5, !1, e.toLowerCase(), null, !1, !1);
});
var Hl = /[\-:]([a-z])/g;
function Kl(e) {
  return e[1].toUpperCase();
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height"
  .split(" ")
  .forEach(function (e) {
    var t = e.replace(Hl, Kl);
    ce[t] = new we(t, 1, !1, e, null, !1, !1);
  });
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type"
  .split(" ")
  .forEach(function (e) {
    var t = e.replace(Hl, Kl);
    ce[t] = new we(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  });
["xml:base", "xml:lang", "xml:space"].forEach(function (e) {
  var t = e.replace(Hl, Kl);
  ce[t] = new we(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
});
["tabIndex", "crossOrigin"].forEach(function (e) {
  ce[e] = new we(e, 1, !1, e.toLowerCase(), null, !1, !1);
});
ce.xlinkHref = new we(
  "xlinkHref",
  1,
  !1,
  "xlink:href",
  "http://www.w3.org/1999/xlink",
  !0,
  !1,
);
["src", "href", "action", "formAction"].forEach(function (e) {
  ce[e] = new we(e, 1, !1, e.toLowerCase(), null, !0, !0);
});
function $l(e, t, n, r) {
  var i = ce.hasOwnProperty(t) ? ce[t] : null;
  (i !== null
    ? i.type !== 0
    : r ||
      !(2 < t.length) ||
      (t[0] !== "o" && t[0] !== "O") ||
      (t[1] !== "n" && t[1] !== "N")) &&
    (c0(t, n, i, r) && (n = null),
    r || i === null
      ? a0(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n))
      : i.mustUseProperty
        ? (e[i.propertyName] = n === null ? (i.type === 3 ? !1 : "") : n)
        : ((t = i.attributeName),
          (r = i.attributeNamespace),
          n === null
            ? e.removeAttribute(t)
            : ((i = i.type),
              (n = i === 3 || (i === 4 && n === !0) ? "" : "" + n),
              r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
}
var gt = o0.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,
  ci = Symbol.for("react.element"),
  pn = Symbol.for("react.portal"),
  mn = Symbol.for("react.fragment"),
  Wl = Symbol.for("react.strict_mode"),
  Mo = Symbol.for("react.profiler"),
  nf = Symbol.for("react.provider"),
  rf = Symbol.for("react.context"),
  Gl = Symbol.for("react.forward_ref"),
  Do = Symbol.for("react.suspense"),
  Ro = Symbol.for("react.suspense_list"),
  Ql = Symbol.for("react.memo"),
  wt = Symbol.for("react.lazy"),
  sf = Symbol.for("react.offscreen"),
  vu = Symbol.iterator;
function er(e) {
  return e === null || typeof e != "object"
    ? null
    : ((e = (vu && e[vu]) || e["@@iterator"]),
      typeof e == "function" ? e : null);
}
var G = Object.assign,
  Ws;
function ur(e) {
  if (Ws === void 0)
    try {
      throw Error();
    } catch (n) {
      var t = n.stack.trim().match(/\n( *(at )?)/);
      Ws = (t && t[1]) || "";
    }
  return (
    `
` +
    Ws +
    e
  );
}
var Gs = !1;
function Qs(e, t) {
  if (!e || Gs) return "";
  Gs = !0;
  var n = Error.prepareStackTrace;
  Error.prepareStackTrace = void 0;
  try {
    if (t)
      if (
        ((t = function () {
          throw Error();
        }),
        Object.defineProperty(t.prototype, "props", {
          set: function () {
            throw Error();
          },
        }),
        typeof Reflect == "object" && Reflect.construct)
      ) {
        try {
          Reflect.construct(t, []);
        } catch (u) {
          var r = u;
        }
        Reflect.construct(e, [], t);
      } else {
        try {
          t.call();
        } catch (u) {
          r = u;
        }
        e.call(t.prototype);
      }
    else {
      try {
        throw Error();
      } catch (u) {
        r = u;
      }
      e();
    }
  } catch (u) {
    if (u && r && typeof u.stack == "string") {
      for (
        var i = u.stack.split(`
`),
          s = r.stack.split(`
`),
          o = i.length - 1,
          l = s.length - 1;
        1 <= o && 0 <= l && i[o] !== s[l];
      )
        l--;
      for (; 1 <= o && 0 <= l; o--, l--)
        if (i[o] !== s[l]) {
          if (o !== 1 || l !== 1)
            do
              if ((o--, l--, 0 > l || i[o] !== s[l])) {
                var a =
                  `
` + i[o].replace(" at new ", " at ");
                return (
                  e.displayName &&
                    a.includes("<anonymous>") &&
                    (a = a.replace("<anonymous>", e.displayName)),
                  a
                );
              }
            while (1 <= o && 0 <= l);
          break;
        }
    }
  } finally {
    ((Gs = !1), (Error.prepareStackTrace = n));
  }
  return (e = e ? e.displayName || e.name : "") ? ur(e) : "";
}
function d0(e) {
  switch (e.tag) {
    case 5:
      return ur(e.type);
    case 16:
      return ur("Lazy");
    case 13:
      return ur("Suspense");
    case 19:
      return ur("SuspenseList");
    case 0:
    case 2:
    case 15:
      return ((e = Qs(e.type, !1)), e);
    case 11:
      return ((e = Qs(e.type.render, !1)), e);
    case 1:
      return ((e = Qs(e.type, !0)), e);
    default:
      return "";
  }
}
function _o(e) {
  if (e == null) return null;
  if (typeof e == "function") return e.displayName || e.name || null;
  if (typeof e == "string") return e;
  switch (e) {
    case mn:
      return "Fragment";
    case pn:
      return "Portal";
    case Mo:
      return "Profiler";
    case Wl:
      return "StrictMode";
    case Do:
      return "Suspense";
    case Ro:
      return "SuspenseList";
  }
  if (typeof e == "object")
    switch (e.$$typeof) {
      case rf:
        return (e.displayName || "Context") + ".Consumer";
      case nf:
        return (e._context.displayName || "Context") + ".Provider";
      case Gl:
        var t = e.render;
        return (
          (e = e.displayName),
          e ||
            ((e = t.displayName || t.name || ""),
            (e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")),
          e
        );
      case Ql:
        return (
          (t = e.displayName || null),
          t !== null ? t : _o(e.type) || "Memo"
        );
      case wt:
        ((t = e._payload), (e = e._init));
        try {
          return _o(e(t));
        } catch {}
    }
  return null;
}
function f0(e) {
  var t = e.type;
  switch (e.tag) {
    case 24:
      return "Cache";
    case 9:
      return (t.displayName || "Context") + ".Consumer";
    case 10:
      return (t._context.displayName || "Context") + ".Provider";
    case 18:
      return "DehydratedFragment";
    case 11:
      return (
        (e = t.render),
        (e = e.displayName || e.name || ""),
        t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")
      );
    case 7:
      return "Fragment";
    case 5:
      return t;
    case 4:
      return "Portal";
    case 3:
      return "Root";
    case 6:
      return "Text";
    case 16:
      return _o(t);
    case 8:
      return t === Wl ? "StrictMode" : "Mode";
    case 22:
      return "Offscreen";
    case 12:
      return "Profiler";
    case 21:
      return "Scope";
    case 13:
      return "Suspense";
    case 19:
      return "SuspenseList";
    case 25:
      return "TracingMarker";
    case 1:
    case 0:
    case 17:
    case 2:
    case 14:
    case 15:
      if (typeof t == "function") return t.displayName || t.name || null;
      if (typeof t == "string") return t;
  }
  return null;
}
function _t(e) {
  switch (typeof e) {
    case "boolean":
    case "number":
    case "string":
    case "undefined":
      return e;
    case "object":
      return e;
    default:
      return "";
  }
}
function of(e) {
  var t = e.type;
  return (
    (e = e.nodeName) &&
    e.toLowerCase() === "input" &&
    (t === "checkbox" || t === "radio")
  );
}
function h0(e) {
  var t = of(e) ? "checked" : "value",
    n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t),
    r = "" + e[t];
  if (
    !e.hasOwnProperty(t) &&
    typeof n < "u" &&
    typeof n.get == "function" &&
    typeof n.set == "function"
  ) {
    var i = n.get,
      s = n.set;
    return (
      Object.defineProperty(e, t, {
        configurable: !0,
        get: function () {
          return i.call(this);
        },
        set: function (o) {
          ((r = "" + o), s.call(this, o));
        },
      }),
      Object.defineProperty(e, t, {
        enumerable: n.enumerable,
      }),
      {
        getValue: function () {
          return r;
        },
        setValue: function (o) {
          r = "" + o;
        },
        stopTracking: function () {
          ((e._valueTracker = null), delete e[t]);
        },
      }
    );
  }
}
function di(e) {
  e._valueTracker || (e._valueTracker = h0(e));
}
function lf(e) {
  if (!e) return !1;
  var t = e._valueTracker;
  if (!t) return !0;
  var n = t.getValue(),
    r = "";
  return (
    e && (r = of(e) ? (e.checked ? "true" : "false") : e.value),
    (e = r),
    e !== n ? (t.setValue(e), !0) : !1
  );
}
function Ki(e) {
  if (((e = e || (typeof document < "u" ? document : void 0)), typeof e > "u"))
    return null;
  try {
    return e.activeElement || e.body;
  } catch {
    return e.body;
  }
}
function Vo(e, t) {
  var n = t.checked;
  return G({}, t, {
    defaultChecked: void 0,
    defaultValue: void 0,
    value: void 0,
    checked: n ?? e._wrapperState.initialChecked,
  });
}
function yu(e, t) {
  var n = t.defaultValue == null ? "" : t.defaultValue,
    r = t.checked != null ? t.checked : t.defaultChecked;
  ((n = _t(t.value != null ? t.value : n)),
    (e._wrapperState = {
      initialChecked: r,
      initialValue: n,
      controlled:
        t.type === "checkbox" || t.type === "radio"
          ? t.checked != null
          : t.value != null,
    }));
}
function af(e, t) {
  ((t = t.checked), t != null && $l(e, "checked", t, !1));
}
function zo(e, t) {
  af(e, t);
  var n = _t(t.value),
    r = t.type;
  if (n != null)
    r === "number"
      ? ((n === 0 && e.value === "") || e.value != n) && (e.value = "" + n)
      : e.value !== "" + n && (e.value = "" + n);
  else if (r === "submit" || r === "reset") {
    e.removeAttribute("value");
    return;
  }
  (t.hasOwnProperty("value")
    ? Fo(e, t.type, n)
    : t.hasOwnProperty("defaultValue") && Fo(e, t.type, _t(t.defaultValue)),
    t.checked == null &&
      t.defaultChecked != null &&
      (e.defaultChecked = !!t.defaultChecked));
}
function xu(e, t, n) {
  if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
    var r = t.type;
    if (
      !(
        (r !== "submit" && r !== "reset") ||
        (t.value !== void 0 && t.value !== null)
      )
    )
      return;
    ((t = "" + e._wrapperState.initialValue),
      n || t === e.value || (e.value = t),
      (e.defaultValue = t));
  }
  ((n = e.name),
    n !== "" && (e.name = ""),
    (e.defaultChecked = !!e._wrapperState.initialChecked),
    n !== "" && (e.name = n));
}
function Fo(e, t, n) {
  (t !== "number" || Ki(e.ownerDocument) !== e) &&
    (n == null
      ? (e.defaultValue = "" + e._wrapperState.initialValue)
      : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
}
var cr = Array.isArray;
function Mn(e, t, n, r) {
  if (((e = e.options), t)) {
    t = {};
    for (var i = 0; i < n.length; i++) t["$" + n[i]] = !0;
    for (n = 0; n < e.length; n++)
      ((i = t.hasOwnProperty("$" + e[n].value)),
        e[n].selected !== i && (e[n].selected = i),
        i && r && (e[n].defaultSelected = !0));
  } else {
    for (n = "" + _t(n), t = null, i = 0; i < e.length; i++) {
      if (e[i].value === n) {
        ((e[i].selected = !0), r && (e[i].defaultSelected = !0));
        return;
      }
      t !== null || e[i].disabled || (t = e[i]);
    }
    t !== null && (t.selected = !0);
  }
}
function Io(e, t) {
  if (t.dangerouslySetInnerHTML != null) throw Error(k(91));
  return G({}, t, {
    value: void 0,
    defaultValue: void 0,
    children: "" + e._wrapperState.initialValue,
  });
}
function wu(e, t) {
  var n = t.value;
  if (n == null) {
    if (((n = t.children), (t = t.defaultValue), n != null)) {
      if (t != null) throw Error(k(92));
      if (cr(n)) {
        if (1 < n.length) throw Error(k(93));
        n = n[0];
      }
      t = n;
    }
    (t == null && (t = ""), (n = t));
  }
  e._wrapperState = {
    initialValue: _t(n),
  };
}
function uf(e, t) {
  var n = _t(t.value),
    r = _t(t.defaultValue);
  (n != null &&
    ((n = "" + n),
    n !== e.value && (e.value = n),
    t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)),
    r != null && (e.defaultValue = "" + r));
}
function Su(e) {
  var t = e.textContent;
  t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
}
function cf(e) {
  switch (e) {
    case "svg":
      return "http://www.w3.org/2000/svg";
    case "math":
      return "http://www.w3.org/1998/Math/MathML";
    default:
      return "http://www.w3.org/1999/xhtml";
  }
}
function Oo(e, t) {
  return e == null || e === "http://www.w3.org/1999/xhtml"
    ? cf(t)
    : e === "http://www.w3.org/2000/svg" && t === "foreignObject"
      ? "http://www.w3.org/1999/xhtml"
      : e;
}
var fi,
  df = (function (e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction
      ? function (t, n, r, i) {
          MSApp.execUnsafeLocalFunction(function () {
            return e(t, n, r, i);
          });
        }
      : e;
  })(function (e, t) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e)
      e.innerHTML = t;
    else {
      for (
        fi = fi || document.createElement("div"),
          fi.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>",
          t = fi.firstChild;
        e.firstChild;
      )
        e.removeChild(e.firstChild);
      for (; t.firstChild; ) e.appendChild(t.firstChild);
    }
  });
function Lr(e, t) {
  if (t) {
    var n = e.firstChild;
    if (n && n === e.lastChild && n.nodeType === 3) {
      n.nodeValue = t;
      return;
    }
  }
  e.textContent = t;
}
var gr = {
    animationIterationCount: !0,
    aspectRatio: !0,
    borderImageOutset: !0,
    borderImageSlice: !0,
    borderImageWidth: !0,
    boxFlex: !0,
    boxFlexGroup: !0,
    boxOrdinalGroup: !0,
    columnCount: !0,
    columns: !0,
    flex: !0,
    flexGrow: !0,
    flexPositive: !0,
    flexShrink: !0,
    flexNegative: !0,
    flexOrder: !0,
    gridArea: !0,
    gridRow: !0,
    gridRowEnd: !0,
    gridRowSpan: !0,
    gridRowStart: !0,
    gridColumn: !0,
    gridColumnEnd: !0,
    gridColumnSpan: !0,
    gridColumnStart: !0,
    fontWeight: !0,
    lineClamp: !0,
    lineHeight: !0,
    opacity: !0,
    order: !0,
    orphans: !0,
    tabSize: !0,
    widows: !0,
    zIndex: !0,
    zoom: !0,
    fillOpacity: !0,
    floodOpacity: !0,
    stopOpacity: !0,
    strokeDasharray: !0,
    strokeDashoffset: !0,
    strokeMiterlimit: !0,
    strokeOpacity: !0,
    strokeWidth: !0,
  },
  p0 = ["Webkit", "ms", "Moz", "O"];
Object.keys(gr).forEach(function (e) {
  p0.forEach(function (t) {
    ((t = t + e.charAt(0).toUpperCase() + e.substring(1)), (gr[t] = gr[e]));
  });
});
function ff(e, t, n) {
  return t == null || typeof t == "boolean" || t === ""
    ? ""
    : n || typeof t != "number" || t === 0 || (gr.hasOwnProperty(e) && gr[e])
      ? ("" + t).trim()
      : t + "px";
}
function hf(e, t) {
  e = e.style;
  for (var n in t)
    if (t.hasOwnProperty(n)) {
      var r = n.indexOf("--") === 0,
        i = ff(n, t[n], r);
      (n === "float" && (n = "cssFloat"), r ? e.setProperty(n, i) : (e[n] = i));
    }
}
var m0 = G(
  {
    menuitem: !0,
  },
  {
    area: !0,
    base: !0,
    br: !0,
    col: !0,
    embed: !0,
    hr: !0,
    img: !0,
    input: !0,
    keygen: !0,
    link: !0,
    meta: !0,
    param: !0,
    source: !0,
    track: !0,
    wbr: !0,
  },
);
function bo(e, t) {
  if (t) {
    if (m0[e] && (t.children != null || t.dangerouslySetInnerHTML != null))
      throw Error(k(137, e));
    if (t.dangerouslySetInnerHTML != null) {
      if (t.children != null) throw Error(k(60));
      if (
        typeof t.dangerouslySetInnerHTML != "object" ||
        !("__html" in t.dangerouslySetInnerHTML)
      )
        throw Error(k(61));
    }
    if (t.style != null && typeof t.style != "object") throw Error(k(62));
  }
}
function Bo(e, t) {
  if (e.indexOf("-") === -1) return typeof t.is == "string";
  switch (e) {
    case "annotation-xml":
    case "color-profile":
    case "font-face":
    case "font-face-src":
    case "font-face-uri":
    case "font-face-format":
    case "font-face-name":
    case "missing-glyph":
      return !1;
    default:
      return !0;
  }
}
var Uo = null;
function Xl(e) {
  return (
    (e = e.target || e.srcElement || window),
    e.correspondingUseElement && (e = e.correspondingUseElement),
    e.nodeType === 3 ? e.parentNode : e
  );
}
var Ho = null,
  Dn = null,
  Rn = null;
function ku(e) {
  if ((e = ei(e))) {
    if (typeof Ho != "function") throw Error(k(280));
    var t = e.stateNode;
    t && ((t = Ns(t)), Ho(e.stateNode, e.type, t));
  }
}
function pf(e) {
  Dn ? (Rn ? Rn.push(e) : (Rn = [e])) : (Dn = e);
}
function mf() {
  if (Dn) {
    var e = Dn,
      t = Rn;
    if (((Rn = Dn = null), ku(e), t)) for (e = 0; e < t.length; e++) ku(t[e]);
  }
}
function gf(e, t) {
  return e(t);
}
function vf() {}
var Xs = !1;
function yf(e, t, n) {
  if (Xs) return e(t, n);
  Xs = !0;
  try {
    return gf(e, t, n);
  } finally {
    ((Xs = !1), (Dn !== null || Rn !== null) && (vf(), mf()));
  }
}
function Mr(e, t) {
  var n = e.stateNode;
  if (n === null) return null;
  var r = Ns(n);
  if (r === null) return null;
  n = r[t];
  e: switch (t) {
    case "onClick":
    case "onClickCapture":
    case "onDoubleClick":
    case "onDoubleClickCapture":
    case "onMouseDown":
    case "onMouseDownCapture":
    case "onMouseMove":
    case "onMouseMoveCapture":
    case "onMouseUp":
    case "onMouseUpCapture":
    case "onMouseEnter":
      ((r = !r.disabled) ||
        ((e = e.type),
        (r = !(
          e === "button" ||
          e === "input" ||
          e === "select" ||
          e === "textarea"
        ))),
        (e = !r));
      break e;
    default:
      e = !1;
  }
  if (e) return null;
  if (n && typeof n != "function") throw Error(k(231, t, typeof n));
  return n;
}
var Ko = !1;
if (dt)
  try {
    var tr = {};
    (Object.defineProperty(tr, "passive", {
      get: function () {
        Ko = !0;
      },
    }),
      window.addEventListener("test", tr, tr),
      window.removeEventListener("test", tr, tr));
  } catch {
    Ko = !1;
  }
function g0(e, t, n, r, i, s, o, l, a) {
  var u = Array.prototype.slice.call(arguments, 3);
  try {
    t.apply(n, u);
  } catch (c) {
    this.onError(c);
  }
}
var vr = !1,
  $i = null,
  Wi = !1,
  $o = null,
  v0 = {
    onError: function (e) {
      ((vr = !0), ($i = e));
    },
  };
function y0(e, t, n, r, i, s, o, l, a) {
  ((vr = !1), ($i = null), g0.apply(v0, arguments));
}
function x0(e, t, n, r, i, s, o, l, a) {
  if ((y0.apply(this, arguments), vr)) {
    if (vr) {
      var u = $i;
      ((vr = !1), ($i = null));
    } else throw Error(k(198));
    Wi || ((Wi = !0), ($o = u));
  }
}
function dn(e) {
  var t = e,
    n = e;
  if (e.alternate) for (; t.return; ) t = t.return;
  else {
    e = t;
    do ((t = e), t.flags & 4098 && (n = t.return), (e = t.return));
    while (e);
  }
  return t.tag === 3 ? n : null;
}
function xf(e) {
  if (e.tag === 13) {
    var t = e.memoizedState;
    if (
      (t === null && ((e = e.alternate), e !== null && (t = e.memoizedState)),
      t !== null)
    )
      return t.dehydrated;
  }
  return null;
}
function Pu(e) {
  if (dn(e) !== e) throw Error(k(188));
}
function w0(e) {
  var t = e.alternate;
  if (!t) {
    if (((t = dn(e)), t === null)) throw Error(k(188));
    return t !== e ? null : e;
  }
  for (var n = e, r = t; ; ) {
    var i = n.return;
    if (i === null) break;
    var s = i.alternate;
    if (s === null) {
      if (((r = i.return), r !== null)) {
        n = r;
        continue;
      }
      break;
    }
    if (i.child === s.child) {
      for (s = i.child; s; ) {
        if (s === n) return (Pu(i), e);
        if (s === r) return (Pu(i), t);
        s = s.sibling;
      }
      throw Error(k(188));
    }
    if (n.return !== r.return) ((n = i), (r = s));
    else {
      for (var o = !1, l = i.child; l; ) {
        if (l === n) {
          ((o = !0), (n = i), (r = s));
          break;
        }
        if (l === r) {
          ((o = !0), (r = i), (n = s));
          break;
        }
        l = l.sibling;
      }
      if (!o) {
        for (l = s.child; l; ) {
          if (l === n) {
            ((o = !0), (n = s), (r = i));
            break;
          }
          if (l === r) {
            ((o = !0), (r = s), (n = i));
            break;
          }
          l = l.sibling;
        }
        if (!o) throw Error(k(189));
      }
    }
    if (n.alternate !== r) throw Error(k(190));
  }
  if (n.tag !== 3) throw Error(k(188));
  return n.stateNode.current === n ? e : t;
}
function wf(e) {
  return ((e = w0(e)), e !== null ? Sf(e) : null);
}
function Sf(e) {
  if (e.tag === 5 || e.tag === 6) return e;
  for (e = e.child; e !== null; ) {
    var t = Sf(e);
    if (t !== null) return t;
    e = e.sibling;
  }
  return null;
}
var kf = Me.unstable_scheduleCallback,
  Tu = Me.unstable_cancelCallback,
  S0 = Me.unstable_shouldYield,
  k0 = Me.unstable_requestPaint,
  J = Me.unstable_now,
  P0 = Me.unstable_getCurrentPriorityLevel,
  Yl = Me.unstable_ImmediatePriority,
  Pf = Me.unstable_UserBlockingPriority,
  Gi = Me.unstable_NormalPriority,
  T0 = Me.unstable_LowPriority,
  Tf = Me.unstable_IdlePriority,
  Ts = null,
  et = null;
function C0(e) {
  if (et && typeof et.onCommitFiberRoot == "function")
    try {
      et.onCommitFiberRoot(Ts, e, void 0, (e.current.flags & 128) === 128);
    } catch {}
}
var Qe = Math.clz32 ? Math.clz32 : N0,
  E0 = Math.log,
  A0 = Math.LN2;
function N0(e) {
  return ((e >>>= 0), e === 0 ? 32 : (31 - ((E0(e) / A0) | 0)) | 0);
}
var hi = 64,
  pi = 4194304;
function dr(e) {
  switch (e & -e) {
    case 1:
      return 1;
    case 2:
      return 2;
    case 4:
      return 4;
    case 8:
      return 8;
    case 16:
      return 16;
    case 32:
      return 32;
    case 64:
    case 128:
    case 256:
    case 512:
    case 1024:
    case 2048:
    case 4096:
    case 8192:
    case 16384:
    case 32768:
    case 65536:
    case 131072:
    case 262144:
    case 524288:
    case 1048576:
    case 2097152:
      return e & 4194240;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
      return e & 130023424;
    case 134217728:
      return 134217728;
    case 268435456:
      return 268435456;
    case 536870912:
      return 536870912;
    case 1073741824:
      return 1073741824;
    default:
      return e;
  }
}
function Qi(e, t) {
  var n = e.pendingLanes;
  if (n === 0) return 0;
  var r = 0,
    i = e.suspendedLanes,
    s = e.pingedLanes,
    o = n & 268435455;
  if (o !== 0) {
    var l = o & ~i;
    l !== 0 ? (r = dr(l)) : ((s &= o), s !== 0 && (r = dr(s)));
  } else ((o = n & ~i), o !== 0 ? (r = dr(o)) : s !== 0 && (r = dr(s)));
  if (r === 0) return 0;
  if (
    t !== 0 &&
    t !== r &&
    !(t & i) &&
    ((i = r & -r), (s = t & -t), i >= s || (i === 16 && (s & 4194240) !== 0))
  )
    return t;
  if ((r & 4 && (r |= n & 16), (t = e.entangledLanes), t !== 0))
    for (e = e.entanglements, t &= r; 0 < t; )
      ((n = 31 - Qe(t)), (i = 1 << n), (r |= e[n]), (t &= ~i));
  return r;
}
function j0(e, t) {
  switch (e) {
    case 1:
    case 2:
    case 4:
      return t + 250;
    case 8:
    case 16:
    case 32:
    case 64:
    case 128:
    case 256:
    case 512:
    case 1024:
    case 2048:
    case 4096:
    case 8192:
    case 16384:
    case 32768:
    case 65536:
    case 131072:
    case 262144:
    case 524288:
    case 1048576:
    case 2097152:
      return t + 5e3;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
      return -1;
    case 134217728:
    case 268435456:
    case 536870912:
    case 1073741824:
      return -1;
    default:
      return -1;
  }
}
function L0(e, t) {
  for (
    var n = e.suspendedLanes,
      r = e.pingedLanes,
      i = e.expirationTimes,
      s = e.pendingLanes;
    0 < s;
  ) {
    var o = 31 - Qe(s),
      l = 1 << o,
      a = i[o];
    (a === -1
      ? (!(l & n) || l & r) && (i[o] = j0(l, t))
      : a <= t && (e.expiredLanes |= l),
      (s &= ~l));
  }
}
function Wo(e) {
  return (
    (e = e.pendingLanes & -1073741825),
    e !== 0 ? e : e & 1073741824 ? 1073741824 : 0
  );
}
function Cf() {
  var e = hi;
  return ((hi <<= 1), !(hi & 4194240) && (hi = 64), e);
}
function Ys(e) {
  for (var t = [], n = 0; 31 > n; n++) t.push(e);
  return t;
}
function Jr(e, t, n) {
  ((e.pendingLanes |= t),
    t !== 536870912 && ((e.suspendedLanes = 0), (e.pingedLanes = 0)),
    (e = e.eventTimes),
    (t = 31 - Qe(t)),
    (e[t] = n));
}
function M0(e, t) {
  var n = e.pendingLanes & ~t;
  ((e.pendingLanes = t),
    (e.suspendedLanes = 0),
    (e.pingedLanes = 0),
    (e.expiredLanes &= t),
    (e.mutableReadLanes &= t),
    (e.entangledLanes &= t),
    (t = e.entanglements));
  var r = e.eventTimes;
  for (e = e.expirationTimes; 0 < n; ) {
    var i = 31 - Qe(n),
      s = 1 << i;
    ((t[i] = 0), (r[i] = -1), (e[i] = -1), (n &= ~s));
  }
}
function Zl(e, t) {
  var n = (e.entangledLanes |= t);
  for (e = e.entanglements; n; ) {
    var r = 31 - Qe(n),
      i = 1 << r;
    ((i & t) | (e[r] & t) && (e[r] |= t), (n &= ~i));
  }
}
var I = 0;
function Ef(e) {
  return (
    (e &= -e),
    1 < e ? (4 < e ? (e & 268435455 ? 16 : 536870912) : 4) : 1
  );
}
var Af,
  Jl,
  Nf,
  jf,
  Lf,
  Go = !1,
  mi = [],
  Et = null,
  At = null,
  Nt = null,
  Dr = new Map(),
  Rr = new Map(),
  kt = [],
  D0 =
    "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(
      " ",
    );
function Cu(e, t) {
  switch (e) {
    case "focusin":
    case "focusout":
      Et = null;
      break;
    case "dragenter":
    case "dragleave":
      At = null;
      break;
    case "mouseover":
    case "mouseout":
      Nt = null;
      break;
    case "pointerover":
    case "pointerout":
      Dr.delete(t.pointerId);
      break;
    case "gotpointercapture":
    case "lostpointercapture":
      Rr.delete(t.pointerId);
  }
}
function nr(e, t, n, r, i, s) {
  return e === null || e.nativeEvent !== s
    ? ((e = {
        blockedOn: t,
        domEventName: n,
        eventSystemFlags: r,
        nativeEvent: s,
        targetContainers: [i],
      }),
      t !== null && ((t = ei(t)), t !== null && Jl(t)),
      e)
    : ((e.eventSystemFlags |= r),
      (t = e.targetContainers),
      i !== null && t.indexOf(i) === -1 && t.push(i),
      e);
}
function R0(e, t, n, r, i) {
  switch (t) {
    case "focusin":
      return ((Et = nr(Et, e, t, n, r, i)), !0);
    case "dragenter":
      return ((At = nr(At, e, t, n, r, i)), !0);
    case "mouseover":
      return ((Nt = nr(Nt, e, t, n, r, i)), !0);
    case "pointerover":
      var s = i.pointerId;
      return (Dr.set(s, nr(Dr.get(s) || null, e, t, n, r, i)), !0);
    case "gotpointercapture":
      return (
        (s = i.pointerId),
        Rr.set(s, nr(Rr.get(s) || null, e, t, n, r, i)),
        !0
      );
  }
  return !1;
}
function Mf(e) {
  var t = Yt(e.target);
  if (t !== null) {
    var n = dn(t);
    if (n !== null) {
      if (((t = n.tag), t === 13)) {
        if (((t = xf(n)), t !== null)) {
          ((e.blockedOn = t),
            Lf(e.priority, function () {
              Nf(n);
            }));
          return;
        }
      } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
        e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
        return;
      }
    }
  }
  e.blockedOn = null;
}
function Mi(e) {
  if (e.blockedOn !== null) return !1;
  for (var t = e.targetContainers; 0 < t.length; ) {
    var n = Qo(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
    if (n === null) {
      n = e.nativeEvent;
      var r = new n.constructor(n.type, n);
      ((Uo = r), n.target.dispatchEvent(r), (Uo = null));
    } else return ((t = ei(n)), t !== null && Jl(t), (e.blockedOn = n), !1);
    t.shift();
  }
  return !0;
}
function Eu(e, t, n) {
  Mi(e) && n.delete(t);
}
function _0() {
  ((Go = !1),
    Et !== null && Mi(Et) && (Et = null),
    At !== null && Mi(At) && (At = null),
    Nt !== null && Mi(Nt) && (Nt = null),
    Dr.forEach(Eu),
    Rr.forEach(Eu));
}
function rr(e, t) {
  e.blockedOn === t &&
    ((e.blockedOn = null),
    Go ||
      ((Go = !0),
      Me.unstable_scheduleCallback(Me.unstable_NormalPriority, _0)));
}
function _r(e) {
  function t(i) {
    return rr(i, e);
  }
  if (0 < mi.length) {
    rr(mi[0], e);
    for (var n = 1; n < mi.length; n++) {
      var r = mi[n];
      r.blockedOn === e && (r.blockedOn = null);
    }
  }
  for (
    Et !== null && rr(Et, e),
      At !== null && rr(At, e),
      Nt !== null && rr(Nt, e),
      Dr.forEach(t),
      Rr.forEach(t),
      n = 0;
    n < kt.length;
    n++
  )
    ((r = kt[n]), r.blockedOn === e && (r.blockedOn = null));
  for (; 0 < kt.length && ((n = kt[0]), n.blockedOn === null); )
    (Mf(n), n.blockedOn === null && kt.shift());
}
var _n = gt.ReactCurrentBatchConfig,
  Xi = !0;
function V0(e, t, n, r) {
  var i = I,
    s = _n.transition;
  _n.transition = null;
  try {
    ((I = 1), ql(e, t, n, r));
  } finally {
    ((I = i), (_n.transition = s));
  }
}
function z0(e, t, n, r) {
  var i = I,
    s = _n.transition;
  _n.transition = null;
  try {
    ((I = 4), ql(e, t, n, r));
  } finally {
    ((I = i), (_n.transition = s));
  }
}
function ql(e, t, n, r) {
  if (Xi) {
    var i = Qo(e, t, n, r);
    if (i === null) (oo(e, t, r, Yi, n), Cu(e, r));
    else if (R0(i, e, t, n, r)) r.stopPropagation();
    else if ((Cu(e, r), t & 4 && -1 < D0.indexOf(e))) {
      for (; i !== null; ) {
        var s = ei(i);
        if (
          (s !== null && Af(s),
          (s = Qo(e, t, n, r)),
          s === null && oo(e, t, r, Yi, n),
          s === i)
        )
          break;
        i = s;
      }
      i !== null && r.stopPropagation();
    } else oo(e, t, r, null, n);
  }
}
var Yi = null;
function Qo(e, t, n, r) {
  if (((Yi = null), (e = Xl(r)), (e = Yt(e)), e !== null))
    if (((t = dn(e)), t === null)) e = null;
    else if (((n = t.tag), n === 13)) {
      if (((e = xf(t)), e !== null)) return e;
      e = null;
    } else if (n === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated)
        return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
  return ((Yi = e), null);
}
function Df(e) {
  switch (e) {
    case "cancel":
    case "click":
    case "close":
    case "contextmenu":
    case "copy":
    case "cut":
    case "auxclick":
    case "dblclick":
    case "dragend":
    case "dragstart":
    case "drop":
    case "focusin":
    case "focusout":
    case "input":
    case "invalid":
    case "keydown":
    case "keypress":
    case "keyup":
    case "mousedown":
    case "mouseup":
    case "paste":
    case "pause":
    case "play":
    case "pointercancel":
    case "pointerdown":
    case "pointerup":
    case "ratechange":
    case "reset":
    case "resize":
    case "seeked":
    case "submit":
    case "touchcancel":
    case "touchend":
    case "touchstart":
    case "volumechange":
    case "change":
    case "selectionchange":
    case "textInput":
    case "compositionstart":
    case "compositionend":
    case "compositionupdate":
    case "beforeblur":
    case "afterblur":
    case "beforeinput":
    case "blur":
    case "fullscreenchange":
    case "focus":
    case "hashchange":
    case "popstate":
    case "select":
    case "selectstart":
      return 1;
    case "drag":
    case "dragenter":
    case "dragexit":
    case "dragleave":
    case "dragover":
    case "mousemove":
    case "mouseout":
    case "mouseover":
    case "pointermove":
    case "pointerout":
    case "pointerover":
    case "scroll":
    case "toggle":
    case "touchmove":
    case "wheel":
    case "mouseenter":
    case "mouseleave":
    case "pointerenter":
    case "pointerleave":
      return 4;
    case "message":
      switch (P0()) {
        case Yl:
          return 1;
        case Pf:
          return 4;
        case Gi:
        case T0:
          return 16;
        case Tf:
          return 536870912;
        default:
          return 16;
      }
    default:
      return 16;
  }
}
var Tt = null,
  ea = null,
  Di = null;
function Rf() {
  if (Di) return Di;
  var e,
    t = ea,
    n = t.length,
    r,
    i = "value" in Tt ? Tt.value : Tt.textContent,
    s = i.length;
  for (e = 0; e < n && t[e] === i[e]; e++);
  var o = n - e;
  for (r = 1; r <= o && t[n - r] === i[s - r]; r++);
  return (Di = i.slice(e, 1 < r ? 1 - r : void 0));
}
function Ri(e) {
  var t = e.keyCode;
  return (
    "charCode" in e
      ? ((e = e.charCode), e === 0 && t === 13 && (e = 13))
      : (e = t),
    e === 10 && (e = 13),
    32 <= e || e === 13 ? e : 0
  );
}
function gi() {
  return !0;
}
function Au() {
  return !1;
}
function _e(e) {
  function t(n, r, i, s, o) {
    ((this._reactName = n),
      (this._targetInst = i),
      (this.type = r),
      (this.nativeEvent = s),
      (this.target = o),
      (this.currentTarget = null));
    for (var l in e)
      e.hasOwnProperty(l) && ((n = e[l]), (this[l] = n ? n(s) : s[l]));
    return (
      (this.isDefaultPrevented = (
        s.defaultPrevented != null ? s.defaultPrevented : s.returnValue === !1
      )
        ? gi
        : Au),
      (this.isPropagationStopped = Au),
      this
    );
  }
  return (
    G(t.prototype, {
      preventDefault: function () {
        this.defaultPrevented = !0;
        var n = this.nativeEvent;
        n &&
          (n.preventDefault
            ? n.preventDefault()
            : typeof n.returnValue != "unknown" && (n.returnValue = !1),
          (this.isDefaultPrevented = gi));
      },
      stopPropagation: function () {
        var n = this.nativeEvent;
        n &&
          (n.stopPropagation
            ? n.stopPropagation()
            : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0),
          (this.isPropagationStopped = gi));
      },
      persist: function () {},
      isPersistent: gi,
    }),
    t
  );
}
var Xn = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function (e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0,
  },
  ta = _e(Xn),
  qr = G({}, Xn, {
    view: 0,
    detail: 0,
  }),
  F0 = _e(qr),
  Zs,
  Js,
  ir,
  Cs = G({}, qr, {
    screenX: 0,
    screenY: 0,
    clientX: 0,
    clientY: 0,
    pageX: 0,
    pageY: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    getModifierState: na,
    button: 0,
    buttons: 0,
    relatedTarget: function (e) {
      return e.relatedTarget === void 0
        ? e.fromElement === e.srcElement
          ? e.toElement
          : e.fromElement
        : e.relatedTarget;
    },
    movementX: function (e) {
      return "movementX" in e
        ? e.movementX
        : (e !== ir &&
            (ir && e.type === "mousemove"
              ? ((Zs = e.screenX - ir.screenX), (Js = e.screenY - ir.screenY))
              : (Js = Zs = 0),
            (ir = e)),
          Zs);
    },
    movementY: function (e) {
      return "movementY" in e ? e.movementY : Js;
    },
  }),
  Nu = _e(Cs),
  I0 = G({}, Cs, {
    dataTransfer: 0,
  }),
  O0 = _e(I0),
  b0 = G({}, qr, {
    relatedTarget: 0,
  }),
  qs = _e(b0),
  B0 = G({}, Xn, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0,
  }),
  U0 = _e(B0),
  H0 = G({}, Xn, {
    clipboardData: function (e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    },
  }),
  K0 = _e(H0),
  $0 = G({}, Xn, {
    data: 0,
  }),
  ju = _e($0),
  W0 = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified",
  },
  G0 = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta",
  },
  Q0 = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey",
  };
function X0(e) {
  var t = this.nativeEvent;
  return t.getModifierState ? t.getModifierState(e) : (e = Q0[e]) ? !!t[e] : !1;
}
function na() {
  return X0;
}
var Y0 = G({}, qr, {
    key: function (e) {
      if (e.key) {
        var t = W0[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress"
        ? ((e = Ri(e)), e === 13 ? "Enter" : String.fromCharCode(e))
        : e.type === "keydown" || e.type === "keyup"
          ? G0[e.keyCode] || "Unidentified"
          : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: na,
    charCode: function (e) {
      return e.type === "keypress" ? Ri(e) : 0;
    },
    keyCode: function (e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function (e) {
      return e.type === "keypress"
        ? Ri(e)
        : e.type === "keydown" || e.type === "keyup"
          ? e.keyCode
          : 0;
    },
  }),
  Z0 = _e(Y0),
  J0 = G({}, Cs, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0,
  }),
  Lu = _e(J0),
  q0 = G({}, qr, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: na,
  }),
  eg = _e(q0),
  tg = G({}, Xn, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0,
  }),
  ng = _e(tg),
  rg = G({}, Cs, {
    deltaX: function (e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function (e) {
      return "deltaY" in e
        ? e.deltaY
        : "wheelDeltaY" in e
          ? -e.wheelDeltaY
          : "wheelDelta" in e
            ? -e.wheelDelta
            : 0;
    },
    deltaZ: 0,
    deltaMode: 0,
  }),
  ig = _e(rg),
  sg = [9, 13, 27, 32],
  ra = dt && "CompositionEvent" in window,
  yr = null;
dt && "documentMode" in document && (yr = document.documentMode);
var og = dt && "TextEvent" in window && !yr,
  _f = dt && (!ra || (yr && 8 < yr && 11 >= yr)),
  Mu = " ",
  Du = !1;
function Vf(e, t) {
  switch (e) {
    case "keyup":
      return sg.indexOf(t.keyCode) !== -1;
    case "keydown":
      return t.keyCode !== 229;
    case "keypress":
    case "mousedown":
    case "focusout":
      return !0;
    default:
      return !1;
  }
}
function zf(e) {
  return ((e = e.detail), typeof e == "object" && "data" in e ? e.data : null);
}
var gn = !1;
function lg(e, t) {
  switch (e) {
    case "compositionend":
      return zf(t);
    case "keypress":
      return t.which !== 32 ? null : ((Du = !0), Mu);
    case "textInput":
      return ((e = t.data), e === Mu && Du ? null : e);
    default:
      return null;
  }
}
function ag(e, t) {
  if (gn)
    return e === "compositionend" || (!ra && Vf(e, t))
      ? ((e = Rf()), (Di = ea = Tt = null), (gn = !1), e)
      : null;
  switch (e) {
    case "paste":
      return null;
    case "keypress":
      if (!(t.ctrlKey || t.altKey || t.metaKey) || (t.ctrlKey && t.altKey)) {
        if (t.char && 1 < t.char.length) return t.char;
        if (t.which) return String.fromCharCode(t.which);
      }
      return null;
    case "compositionend":
      return _f && t.locale !== "ko" ? null : t.data;
    default:
      return null;
  }
}
var ug = {
  color: !0,
  date: !0,
  datetime: !0,
  "datetime-local": !0,
  email: !0,
  month: !0,
  number: !0,
  password: !0,
  range: !0,
  search: !0,
  tel: !0,
  text: !0,
  time: !0,
  url: !0,
  week: !0,
};
function Ru(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t === "input" ? !!ug[e.type] : t === "textarea";
}
function Ff(e, t, n, r) {
  (pf(r),
    (t = Zi(t, "onChange")),
    0 < t.length &&
      ((n = new ta("onChange", "change", null, n, r)),
      e.push({
        event: n,
        listeners: t,
      })));
}
var xr = null,
  Vr = null;
function cg(e) {
  Qf(e, 0);
}
function Es(e) {
  var t = xn(e);
  if (lf(t)) return e;
}
function dg(e, t) {
  if (e === "change") return t;
}
var If = !1;
if (dt) {
  var eo;
  if (dt) {
    var to = "oninput" in document;
    if (!to) {
      var _u = document.createElement("div");
      (_u.setAttribute("oninput", "return;"),
        (to = typeof _u.oninput == "function"));
    }
    eo = to;
  } else eo = !1;
  If = eo && (!document.documentMode || 9 < document.documentMode);
}
function Vu() {
  xr && (xr.detachEvent("onpropertychange", Of), (Vr = xr = null));
}
function Of(e) {
  if (e.propertyName === "value" && Es(Vr)) {
    var t = [];
    (Ff(t, Vr, e, Xl(e)), yf(cg, t));
  }
}
function fg(e, t, n) {
  e === "focusin"
    ? (Vu(), (xr = t), (Vr = n), xr.attachEvent("onpropertychange", Of))
    : e === "focusout" && Vu();
}
function hg(e) {
  if (e === "selectionchange" || e === "keyup" || e === "keydown")
    return Es(Vr);
}
function pg(e, t) {
  if (e === "click") return Es(t);
}
function mg(e, t) {
  if (e === "input" || e === "change") return Es(t);
}
function gg(e, t) {
  return (e === t && (e !== 0 || 1 / e === 1 / t)) || (e !== e && t !== t);
}
var Ye = typeof Object.is == "function" ? Object.is : gg;
function zr(e, t) {
  if (Ye(e, t)) return !0;
  if (typeof e != "object" || e === null || typeof t != "object" || t === null)
    return !1;
  var n = Object.keys(e),
    r = Object.keys(t);
  if (n.length !== r.length) return !1;
  for (r = 0; r < n.length; r++) {
    var i = n[r];
    if (!Lo.call(t, i) || !Ye(e[i], t[i])) return !1;
  }
  return !0;
}
function zu(e) {
  for (; e && e.firstChild; ) e = e.firstChild;
  return e;
}
function Fu(e, t) {
  var n = zu(e);
  e = 0;
  for (var r; n; ) {
    if (n.nodeType === 3) {
      if (((r = e + n.textContent.length), e <= t && r >= t))
        return {
          node: n,
          offset: t - e,
        };
      e = r;
    }
    e: {
      for (; n; ) {
        if (n.nextSibling) {
          n = n.nextSibling;
          break e;
        }
        n = n.parentNode;
      }
      n = void 0;
    }
    n = zu(n);
  }
}
function bf(e, t) {
  return e && t
    ? e === t
      ? !0
      : e && e.nodeType === 3
        ? !1
        : t && t.nodeType === 3
          ? bf(e, t.parentNode)
          : "contains" in e
            ? e.contains(t)
            : e.compareDocumentPosition
              ? !!(e.compareDocumentPosition(t) & 16)
              : !1
    : !1;
}
function Bf() {
  for (var e = window, t = Ki(); t instanceof e.HTMLIFrameElement; ) {
    try {
      var n = typeof t.contentWindow.location.href == "string";
    } catch {
      n = !1;
    }
    if (n) e = t.contentWindow;
    else break;
    t = Ki(e.document);
  }
  return t;
}
function ia(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return (
    t &&
    ((t === "input" &&
      (e.type === "text" ||
        e.type === "search" ||
        e.type === "tel" ||
        e.type === "url" ||
        e.type === "password")) ||
      t === "textarea" ||
      e.contentEditable === "true")
  );
}
function vg(e) {
  var t = Bf(),
    n = e.focusedElem,
    r = e.selectionRange;
  if (
    t !== n &&
    n &&
    n.ownerDocument &&
    bf(n.ownerDocument.documentElement, n)
  ) {
    if (r !== null && ia(n)) {
      if (
        ((t = r.start),
        (e = r.end),
        e === void 0 && (e = t),
        "selectionStart" in n)
      )
        ((n.selectionStart = t),
          (n.selectionEnd = Math.min(e, n.value.length)));
      else if (
        ((e = ((t = n.ownerDocument || document) && t.defaultView) || window),
        e.getSelection)
      ) {
        e = e.getSelection();
        var i = n.textContent.length,
          s = Math.min(r.start, i);
        ((r = r.end === void 0 ? s : Math.min(r.end, i)),
          !e.extend && s > r && ((i = r), (r = s), (s = i)),
          (i = Fu(n, s)));
        var o = Fu(n, r);
        i &&
          o &&
          (e.rangeCount !== 1 ||
            e.anchorNode !== i.node ||
            e.anchorOffset !== i.offset ||
            e.focusNode !== o.node ||
            e.focusOffset !== o.offset) &&
          ((t = t.createRange()),
          t.setStart(i.node, i.offset),
          e.removeAllRanges(),
          s > r
            ? (e.addRange(t), e.extend(o.node, o.offset))
            : (t.setEnd(o.node, o.offset), e.addRange(t)));
      }
    }
    for (t = [], e = n; (e = e.parentNode); )
      e.nodeType === 1 &&
        t.push({
          element: e,
          left: e.scrollLeft,
          top: e.scrollTop,
        });
    for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++)
      ((e = t[n]),
        (e.element.scrollLeft = e.left),
        (e.element.scrollTop = e.top));
  }
}
var yg = dt && "documentMode" in document && 11 >= document.documentMode,
  vn = null,
  Xo = null,
  wr = null,
  Yo = !1;
function Iu(e, t, n) {
  var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
  Yo ||
    vn == null ||
    vn !== Ki(r) ||
    ((r = vn),
    "selectionStart" in r && ia(r)
      ? (r = {
          start: r.selectionStart,
          end: r.selectionEnd,
        })
      : ((r = (
          (r.ownerDocument && r.ownerDocument.defaultView) ||
          window
        ).getSelection()),
        (r = {
          anchorNode: r.anchorNode,
          anchorOffset: r.anchorOffset,
          focusNode: r.focusNode,
          focusOffset: r.focusOffset,
        })),
    (wr && zr(wr, r)) ||
      ((wr = r),
      (r = Zi(Xo, "onSelect")),
      0 < r.length &&
        ((t = new ta("onSelect", "select", null, t, n)),
        e.push({
          event: t,
          listeners: r,
        }),
        (t.target = vn))));
}
function vi(e, t) {
  var n = {};
  return (
    (n[e.toLowerCase()] = t.toLowerCase()),
    (n["Webkit" + e] = "webkit" + t),
    (n["Moz" + e] = "moz" + t),
    n
  );
}
var yn = {
    animationend: vi("Animation", "AnimationEnd"),
    animationiteration: vi("Animation", "AnimationIteration"),
    animationstart: vi("Animation", "AnimationStart"),
    transitionend: vi("Transition", "TransitionEnd"),
  },
  no = {},
  Uf = {};
dt &&
  ((Uf = document.createElement("div").style),
  "AnimationEvent" in window ||
    (delete yn.animationend.animation,
    delete yn.animationiteration.animation,
    delete yn.animationstart.animation),
  "TransitionEvent" in window || delete yn.transitionend.transition);
function As(e) {
  if (no[e]) return no[e];
  if (!yn[e]) return e;
  var t = yn[e],
    n;
  for (n in t) if (t.hasOwnProperty(n) && n in Uf) return (no[e] = t[n]);
  return e;
}
var Hf = As("animationend"),
  Kf = As("animationiteration"),
  $f = As("animationstart"),
  Wf = As("transitionend"),
  Gf = new Map(),
  Ou =
    "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
      " ",
    );
function It(e, t) {
  (Gf.set(e, t), cn(t, [e]));
}
for (var ro = 0; ro < Ou.length; ro++) {
  var io = Ou[ro],
    xg = io.toLowerCase(),
    wg = io[0].toUpperCase() + io.slice(1);
  It(xg, "on" + wg);
}
It(Hf, "onAnimationEnd");
It(Kf, "onAnimationIteration");
It($f, "onAnimationStart");
It("dblclick", "onDoubleClick");
It("focusin", "onFocus");
It("focusout", "onBlur");
It(Wf, "onTransitionEnd");
In("onMouseEnter", ["mouseout", "mouseover"]);
In("onMouseLeave", ["mouseout", "mouseover"]);
In("onPointerEnter", ["pointerout", "pointerover"]);
In("onPointerLeave", ["pointerout", "pointerover"]);
cn(
  "onChange",
  "change click focusin focusout input keydown keyup selectionchange".split(
    " ",
  ),
);
cn(
  "onSelect",
  "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
    " ",
  ),
);
cn("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
cn(
  "onCompositionEnd",
  "compositionend focusout keydown keypress keyup mousedown".split(" "),
);
cn(
  "onCompositionStart",
  "compositionstart focusout keydown keypress keyup mousedown".split(" "),
);
cn(
  "onCompositionUpdate",
  "compositionupdate focusout keydown keypress keyup mousedown".split(" "),
);
var fr =
    "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
      " ",
    ),
  Sg = new Set("cancel close invalid load scroll toggle".split(" ").concat(fr));
function bu(e, t, n) {
  var r = e.type || "unknown-event";
  ((e.currentTarget = n), x0(r, t, void 0, e), (e.currentTarget = null));
}
function Qf(e, t) {
  t = (t & 4) !== 0;
  for (var n = 0; n < e.length; n++) {
    var r = e[n],
      i = r.event;
    r = r.listeners;
    e: {
      var s = void 0;
      if (t)
        for (var o = r.length - 1; 0 <= o; o--) {
          var l = r[o],
            a = l.instance,
            u = l.currentTarget;
          if (((l = l.listener), a !== s && i.isPropagationStopped())) break e;
          (bu(i, l, u), (s = a));
        }
      else
        for (o = 0; o < r.length; o++) {
          if (
            ((l = r[o]),
            (a = l.instance),
            (u = l.currentTarget),
            (l = l.listener),
            a !== s && i.isPropagationStopped())
          )
            break e;
          (bu(i, l, u), (s = a));
        }
    }
  }
  if (Wi) throw ((e = $o), (Wi = !1), ($o = null), e);
}
function b(e, t) {
  var n = t[tl];
  n === void 0 && (n = t[tl] = new Set());
  var r = e + "__bubble";
  n.has(r) || (Xf(t, e, 2, !1), n.add(r));
}
function so(e, t, n) {
  var r = 0;
  (t && (r |= 4), Xf(n, e, r, t));
}
var yi = "_reactListening" + Math.random().toString(36).slice(2);
function Fr(e) {
  if (!e[yi]) {
    ((e[yi] = !0),
      tf.forEach(function (n) {
        n !== "selectionchange" && (Sg.has(n) || so(n, !1, e), so(n, !0, e));
      }));
    var t = e.nodeType === 9 ? e : e.ownerDocument;
    t === null || t[yi] || ((t[yi] = !0), so("selectionchange", !1, t));
  }
}
function Xf(e, t, n, r) {
  switch (Df(t)) {
    case 1:
      var i = V0;
      break;
    case 4:
      i = z0;
      break;
    default:
      i = ql;
  }
  ((n = i.bind(null, t, n, e)),
    (i = void 0),
    !Ko ||
      (t !== "touchstart" && t !== "touchmove" && t !== "wheel") ||
      (i = !0),
    r
      ? i !== void 0
        ? e.addEventListener(t, n, {
            capture: !0,
            passive: i,
          })
        : e.addEventListener(t, n, !0)
      : i !== void 0
        ? e.addEventListener(t, n, {
            passive: i,
          })
        : e.addEventListener(t, n, !1));
}
function oo(e, t, n, r, i) {
  var s = r;
  if (!(t & 1) && !(t & 2) && r !== null)
    e: for (;;) {
      if (r === null) return;
      var o = r.tag;
      if (o === 3 || o === 4) {
        var l = r.stateNode.containerInfo;
        if (l === i || (l.nodeType === 8 && l.parentNode === i)) break;
        if (o === 4)
          for (o = r.return; o !== null; ) {
            var a = o.tag;
            if (
              (a === 3 || a === 4) &&
              ((a = o.stateNode.containerInfo),
              a === i || (a.nodeType === 8 && a.parentNode === i))
            )
              return;
            o = o.return;
          }
        for (; l !== null; ) {
          if (((o = Yt(l)), o === null)) return;
          if (((a = o.tag), a === 5 || a === 6)) {
            r = s = o;
            continue e;
          }
          l = l.parentNode;
        }
      }
      r = r.return;
    }
  yf(function () {
    var u = s,
      c = Xl(n),
      d = [];
    e: {
      var f = Gf.get(e);
      if (f !== void 0) {
        var v = ta,
          y = e;
        switch (e) {
          case "keypress":
            if (Ri(n) === 0) break e;
          case "keydown":
          case "keyup":
            v = Z0;
            break;
          case "focusin":
            ((y = "focus"), (v = qs));
            break;
          case "focusout":
            ((y = "blur"), (v = qs));
            break;
          case "beforeblur":
          case "afterblur":
            v = qs;
            break;
          case "click":
            if (n.button === 2) break e;
          case "auxclick":
          case "dblclick":
          case "mousedown":
          case "mousemove":
          case "mouseup":
          case "mouseout":
          case "mouseover":
          case "contextmenu":
            v = Nu;
            break;
          case "drag":
          case "dragend":
          case "dragenter":
          case "dragexit":
          case "dragleave":
          case "dragover":
          case "dragstart":
          case "drop":
            v = O0;
            break;
          case "touchcancel":
          case "touchend":
          case "touchmove":
          case "touchstart":
            v = eg;
            break;
          case Hf:
          case Kf:
          case $f:
            v = U0;
            break;
          case Wf:
            v = ng;
            break;
          case "scroll":
            v = F0;
            break;
          case "wheel":
            v = ig;
            break;
          case "copy":
          case "cut":
          case "paste":
            v = K0;
            break;
          case "gotpointercapture":
          case "lostpointercapture":
          case "pointercancel":
          case "pointerdown":
          case "pointermove":
          case "pointerout":
          case "pointerover":
          case "pointerup":
            v = Lu;
        }
        var x = (t & 4) !== 0,
          T = !x && e === "scroll",
          m = x ? (f !== null ? f + "Capture" : null) : f;
        x = [];
        for (var h = u, g; h !== null; ) {
          g = h;
          var w = g.stateNode;
          if (
            (g.tag === 5 &&
              w !== null &&
              ((g = w),
              m !== null && ((w = Mr(h, m)), w != null && x.push(Ir(h, w, g)))),
            T)
          )
            break;
          h = h.return;
        }
        0 < x.length &&
          ((f = new v(f, y, null, n, c)),
          d.push({
            event: f,
            listeners: x,
          }));
      }
    }
    if (!(t & 7)) {
      e: {
        if (
          ((f = e === "mouseover" || e === "pointerover"),
          (v = e === "mouseout" || e === "pointerout"),
          f &&
            n !== Uo &&
            (y = n.relatedTarget || n.fromElement) &&
            (Yt(y) || y[ft]))
        )
          break e;
        if (
          (v || f) &&
          ((f =
            c.window === c
              ? c
              : (f = c.ownerDocument)
                ? f.defaultView || f.parentWindow
                : window),
          v
            ? ((y = n.relatedTarget || n.toElement),
              (v = u),
              (y = y ? Yt(y) : null),
              y !== null &&
                ((T = dn(y)), y !== T || (y.tag !== 5 && y.tag !== 6)) &&
                (y = null))
            : ((v = null), (y = u)),
          v !== y)
        ) {
          if (
            ((x = Nu),
            (w = "onMouseLeave"),
            (m = "onMouseEnter"),
            (h = "mouse"),
            (e === "pointerout" || e === "pointerover") &&
              ((x = Lu),
              (w = "onPointerLeave"),
              (m = "onPointerEnter"),
              (h = "pointer")),
            (T = v == null ? f : xn(v)),
            (g = y == null ? f : xn(y)),
            (f = new x(w, h + "leave", v, n, c)),
            (f.target = T),
            (f.relatedTarget = g),
            (w = null),
            Yt(c) === u &&
              ((x = new x(m, h + "enter", y, n, c)),
              (x.target = g),
              (x.relatedTarget = T),
              (w = x)),
            (T = w),
            v && y)
          )
            t: {
              for (x = v, m = y, h = 0, g = x; g; g = hn(g)) h++;
              for (g = 0, w = m; w; w = hn(w)) g++;
              for (; 0 < h - g; ) ((x = hn(x)), h--);
              for (; 0 < g - h; ) ((m = hn(m)), g--);
              for (; h--; ) {
                if (x === m || (m !== null && x === m.alternate)) break t;
                ((x = hn(x)), (m = hn(m)));
              }
              x = null;
            }
          else x = null;
          (v !== null && Bu(d, f, v, x, !1),
            y !== null && T !== null && Bu(d, T, y, x, !0));
        }
      }
      e: {
        if (
          ((f = u ? xn(u) : window),
          (v = f.nodeName && f.nodeName.toLowerCase()),
          v === "select" || (v === "input" && f.type === "file"))
        )
          var S = dg;
        else if (Ru(f))
          if (If) S = mg;
          else {
            S = hg;
            var C = fg;
          }
        else
          (v = f.nodeName) &&
            v.toLowerCase() === "input" &&
            (f.type === "checkbox" || f.type === "radio") &&
            (S = pg);
        if (S && (S = S(e, u))) {
          Ff(d, S, n, c);
          break e;
        }
        (C && C(e, f, u),
          e === "focusout" &&
            (C = f._wrapperState) &&
            C.controlled &&
            f.type === "number" &&
            Fo(f, "number", f.value));
      }
      switch (((C = u ? xn(u) : window), e)) {
        case "focusin":
          (Ru(C) || C.contentEditable === "true") &&
            ((vn = C), (Xo = u), (wr = null));
          break;
        case "focusout":
          wr = Xo = vn = null;
          break;
        case "mousedown":
          Yo = !0;
          break;
        case "contextmenu":
        case "mouseup":
        case "dragend":
          ((Yo = !1), Iu(d, n, c));
          break;
        case "selectionchange":
          if (yg) break;
        case "keydown":
        case "keyup":
          Iu(d, n, c);
      }
      var E;
      if (ra)
        e: {
          switch (e) {
            case "compositionstart":
              var P = "onCompositionStart";
              break e;
            case "compositionend":
              P = "onCompositionEnd";
              break e;
            case "compositionupdate":
              P = "onCompositionUpdate";
              break e;
          }
          P = void 0;
        }
      else
        gn
          ? Vf(e, n) && (P = "onCompositionEnd")
          : e === "keydown" && n.keyCode === 229 && (P = "onCompositionStart");
      (P &&
        (_f &&
          n.locale !== "ko" &&
          (gn || P !== "onCompositionStart"
            ? P === "onCompositionEnd" && gn && (E = Rf())
            : ((Tt = c),
              (ea = "value" in Tt ? Tt.value : Tt.textContent),
              (gn = !0))),
        (C = Zi(u, P)),
        0 < C.length &&
          ((P = new ju(P, e, null, n, c)),
          d.push({
            event: P,
            listeners: C,
          }),
          E ? (P.data = E) : ((E = zf(n)), E !== null && (P.data = E)))),
        (E = og ? lg(e, n) : ag(e, n)) &&
          ((u = Zi(u, "onBeforeInput")),
          0 < u.length &&
            ((c = new ju("onBeforeInput", "beforeinput", null, n, c)),
            d.push({
              event: c,
              listeners: u,
            }),
            (c.data = E))));
    }
    Qf(d, t);
  });
}
function Ir(e, t, n) {
  return {
    instance: e,
    listener: t,
    currentTarget: n,
  };
}
function Zi(e, t) {
  for (var n = t + "Capture", r = []; e !== null; ) {
    var i = e,
      s = i.stateNode;
    (i.tag === 5 &&
      s !== null &&
      ((i = s),
      (s = Mr(e, n)),
      s != null && r.unshift(Ir(e, s, i)),
      (s = Mr(e, t)),
      s != null && r.push(Ir(e, s, i))),
      (e = e.return));
  }
  return r;
}
function hn(e) {
  if (e === null) return null;
  do e = e.return;
  while (e && e.tag !== 5);
  return e || null;
}
function Bu(e, t, n, r, i) {
  for (var s = t._reactName, o = []; n !== null && n !== r; ) {
    var l = n,
      a = l.alternate,
      u = l.stateNode;
    if (a !== null && a === r) break;
    (l.tag === 5 &&
      u !== null &&
      ((l = u),
      i
        ? ((a = Mr(n, s)), a != null && o.unshift(Ir(n, a, l)))
        : i || ((a = Mr(n, s)), a != null && o.push(Ir(n, a, l)))),
      (n = n.return));
  }
  o.length !== 0 &&
    e.push({
      event: t,
      listeners: o,
    });
}
var kg = /\r\n?/g,
  Pg = /\u0000|\uFFFD/g;
function Uu(e) {
  return (typeof e == "string" ? e : "" + e)
    .replace(
      kg,
      `
`,
    )
    .replace(Pg, "");
}
function xi(e, t, n) {
  if (((t = Uu(t)), Uu(e) !== t && n)) throw Error(k(425));
}
function Ji() {}
var Zo = null,
  Jo = null;
function qo(e, t) {
  return (
    e === "textarea" ||
    e === "noscript" ||
    typeof t.children == "string" ||
    typeof t.children == "number" ||
    (typeof t.dangerouslySetInnerHTML == "object" &&
      t.dangerouslySetInnerHTML !== null &&
      t.dangerouslySetInnerHTML.__html != null)
  );
}
var el = typeof setTimeout == "function" ? setTimeout : void 0,
  Tg = typeof clearTimeout == "function" ? clearTimeout : void 0,
  Hu = typeof Promise == "function" ? Promise : void 0,
  Cg =
    typeof queueMicrotask == "function"
      ? queueMicrotask
      : typeof Hu < "u"
        ? function (e) {
            return Hu.resolve(null).then(e).catch(Eg);
          }
        : el;
function Eg(e) {
  setTimeout(function () {
    throw e;
  });
}
function lo(e, t) {
  var n = t,
    r = 0;
  do {
    var i = n.nextSibling;
    if ((e.removeChild(n), i && i.nodeType === 8))
      if (((n = i.data), n === "/$")) {
        if (r === 0) {
          (e.removeChild(i), _r(t));
          return;
        }
        r--;
      } else (n !== "$" && n !== "$?" && n !== "$!") || r++;
    n = i;
  } while (n);
  _r(t);
}
function jt(e) {
  for (; e != null; e = e.nextSibling) {
    var t = e.nodeType;
    if (t === 1 || t === 3) break;
    if (t === 8) {
      if (((t = e.data), t === "$" || t === "$!" || t === "$?")) break;
      if (t === "/$") return null;
    }
  }
  return e;
}
function Ku(e) {
  e = e.previousSibling;
  for (var t = 0; e; ) {
    if (e.nodeType === 8) {
      var n = e.data;
      if (n === "$" || n === "$!" || n === "$?") {
        if (t === 0) return e;
        t--;
      } else n === "/$" && t++;
    }
    e = e.previousSibling;
  }
  return null;
}
var Yn = Math.random().toString(36).slice(2),
  qe = "__reactFiber$" + Yn,
  Or = "__reactProps$" + Yn,
  ft = "__reactContainer$" + Yn,
  tl = "__reactEvents$" + Yn,
  Ag = "__reactListeners$" + Yn,
  Ng = "__reactHandles$" + Yn;
function Yt(e) {
  var t = e[qe];
  if (t) return t;
  for (var n = e.parentNode; n; ) {
    if ((t = n[ft] || n[qe])) {
      if (
        ((n = t.alternate),
        t.child !== null || (n !== null && n.child !== null))
      )
        for (e = Ku(e); e !== null; ) {
          if ((n = e[qe])) return n;
          e = Ku(e);
        }
      return t;
    }
    ((e = n), (n = e.parentNode));
  }
  return null;
}
function ei(e) {
  return (
    (e = e[qe] || e[ft]),
    !e || (e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3) ? null : e
  );
}
function xn(e) {
  if (e.tag === 5 || e.tag === 6) return e.stateNode;
  throw Error(k(33));
}
function Ns(e) {
  return e[Or] || null;
}
var nl = [],
  wn = -1;
function Ot(e) {
  return {
    current: e,
  };
}
function B(e) {
  0 > wn || ((e.current = nl[wn]), (nl[wn] = null), wn--);
}
function O(e, t) {
  (wn++, (nl[wn] = e.current), (e.current = t));
}
var Vt = {},
  ge = Ot(Vt),
  Te = Ot(!1),
  sn = Vt;
function On(e, t) {
  var n = e.type.contextTypes;
  if (!n) return Vt;
  var r = e.stateNode;
  if (r && r.__reactInternalMemoizedUnmaskedChildContext === t)
    return r.__reactInternalMemoizedMaskedChildContext;
  var i = {},
    s;
  for (s in n) i[s] = t[s];
  return (
    r &&
      ((e = e.stateNode),
      (e.__reactInternalMemoizedUnmaskedChildContext = t),
      (e.__reactInternalMemoizedMaskedChildContext = i)),
    i
  );
}
function Ce(e) {
  return ((e = e.childContextTypes), e != null);
}
function qi() {
  (B(Te), B(ge));
}
function $u(e, t, n) {
  if (ge.current !== Vt) throw Error(k(168));
  (O(ge, t), O(Te, n));
}
function Yf(e, t, n) {
  var r = e.stateNode;
  if (((t = t.childContextTypes), typeof r.getChildContext != "function"))
    return n;
  r = r.getChildContext();
  for (var i in r) if (!(i in t)) throw Error(k(108, f0(e) || "Unknown", i));
  return G({}, n, r);
}
function es(e) {
  return (
    (e =
      ((e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext) || Vt),
    (sn = ge.current),
    O(ge, e),
    O(Te, Te.current),
    !0
  );
}
function Wu(e, t, n) {
  var r = e.stateNode;
  if (!r) throw Error(k(169));
  (n
    ? ((e = Yf(e, t, sn)),
      (r.__reactInternalMemoizedMergedChildContext = e),
      B(Te),
      B(ge),
      O(ge, e))
    : B(Te),
    O(Te, n));
}
var st = null,
  js = !1,
  ao = !1;
function Zf(e) {
  st === null ? (st = [e]) : st.push(e);
}
function jg(e) {
  ((js = !0), Zf(e));
}
function bt() {
  if (!ao && st !== null) {
    ao = !0;
    var e = 0,
      t = I;
    try {
      var n = st;
      for (I = 1; e < n.length; e++) {
        var r = n[e];
        do r = r(!0);
        while (r !== null);
      }
      ((st = null), (js = !1));
    } catch (i) {
      throw (st !== null && (st = st.slice(e + 1)), kf(Yl, bt), i);
    } finally {
      ((I = t), (ao = !1));
    }
  }
  return null;
}
var Sn = [],
  kn = 0,
  ts = null,
  ns = 0,
  Fe = [],
  Ie = 0,
  on = null,
  ot = 1,
  lt = "";
function Wt(e, t) {
  ((Sn[kn++] = ns), (Sn[kn++] = ts), (ts = e), (ns = t));
}
function Jf(e, t, n) {
  ((Fe[Ie++] = ot), (Fe[Ie++] = lt), (Fe[Ie++] = on), (on = e));
  var r = ot;
  e = lt;
  var i = 32 - Qe(r) - 1;
  ((r &= ~(1 << i)), (n += 1));
  var s = 32 - Qe(t) + i;
  if (30 < s) {
    var o = i - (i % 5);
    ((s = (r & ((1 << o) - 1)).toString(32)),
      (r >>= o),
      (i -= o),
      (ot = (1 << (32 - Qe(t) + i)) | (n << i) | r),
      (lt = s + e));
  } else ((ot = (1 << s) | (n << i) | r), (lt = e));
}
function sa(e) {
  e.return !== null && (Wt(e, 1), Jf(e, 1, 0));
}
function oa(e) {
  for (; e === ts; )
    ((ts = Sn[--kn]), (Sn[kn] = null), (ns = Sn[--kn]), (Sn[kn] = null));
  for (; e === on; )
    ((on = Fe[--Ie]),
      (Fe[Ie] = null),
      (lt = Fe[--Ie]),
      (Fe[Ie] = null),
      (ot = Fe[--Ie]),
      (Fe[Ie] = null));
}
var je = null,
  Ne = null,
  H = !1,
  Ge = null;
function qf(e, t) {
  var n = Oe(5, null, null, 0);
  ((n.elementType = "DELETED"),
    (n.stateNode = t),
    (n.return = e),
    (t = e.deletions),
    t === null ? ((e.deletions = [n]), (e.flags |= 16)) : t.push(n));
}
function Gu(e, t) {
  switch (e.tag) {
    case 5:
      var n = e.type;
      return (
        (t =
          t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase()
            ? null
            : t),
        t !== null
          ? ((e.stateNode = t), (je = e), (Ne = jt(t.firstChild)), !0)
          : !1
      );
    case 6:
      return (
        (t = e.pendingProps === "" || t.nodeType !== 3 ? null : t),
        t !== null ? ((e.stateNode = t), (je = e), (Ne = null), !0) : !1
      );
    case 13:
      return (
        (t = t.nodeType !== 8 ? null : t),
        t !== null
          ? ((n =
              on !== null
                ? {
                    id: ot,
                    overflow: lt,
                  }
                : null),
            (e.memoizedState = {
              dehydrated: t,
              treeContext: n,
              retryLane: 1073741824,
            }),
            (n = Oe(18, null, null, 0)),
            (n.stateNode = t),
            (n.return = e),
            (e.child = n),
            (je = e),
            (Ne = null),
            !0)
          : !1
      );
    default:
      return !1;
  }
}
function rl(e) {
  return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
}
function il(e) {
  if (H) {
    var t = Ne;
    if (t) {
      var n = t;
      if (!Gu(e, t)) {
        if (rl(e)) throw Error(k(418));
        t = jt(n.nextSibling);
        var r = je;
        t && Gu(e, t)
          ? qf(r, n)
          : ((e.flags = (e.flags & -4097) | 2), (H = !1), (je = e));
      }
    } else {
      if (rl(e)) throw Error(k(418));
      ((e.flags = (e.flags & -4097) | 2), (H = !1), (je = e));
    }
  }
}
function Qu(e) {
  for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; )
    e = e.return;
  je = e;
}
function wi(e) {
  if (e !== je) return !1;
  if (!H) return (Qu(e), (H = !0), !1);
  var t;
  if (
    ((t = e.tag !== 3) &&
      !(t = e.tag !== 5) &&
      ((t = e.type),
      (t = t !== "head" && t !== "body" && !qo(e.type, e.memoizedProps))),
    t && (t = Ne))
  ) {
    if (rl(e)) throw (eh(), Error(k(418)));
    for (; t; ) (qf(e, t), (t = jt(t.nextSibling)));
  }
  if ((Qu(e), e.tag === 13)) {
    if (((e = e.memoizedState), (e = e !== null ? e.dehydrated : null), !e))
      throw Error(k(317));
    e: {
      for (e = e.nextSibling, t = 0; e; ) {
        if (e.nodeType === 8) {
          var n = e.data;
          if (n === "/$") {
            if (t === 0) {
              Ne = jt(e.nextSibling);
              break e;
            }
            t--;
          } else (n !== "$" && n !== "$!" && n !== "$?") || t++;
        }
        e = e.nextSibling;
      }
      Ne = null;
    }
  } else Ne = je ? jt(e.stateNode.nextSibling) : null;
  return !0;
}
function eh() {
  for (var e = Ne; e; ) e = jt(e.nextSibling);
}
function bn() {
  ((Ne = je = null), (H = !1));
}
function la(e) {
  Ge === null ? (Ge = [e]) : Ge.push(e);
}
var Lg = gt.ReactCurrentBatchConfig;
function sr(e, t, n) {
  if (
    ((e = n.ref), e !== null && typeof e != "function" && typeof e != "object")
  ) {
    if (n._owner) {
      if (((n = n._owner), n)) {
        if (n.tag !== 1) throw Error(k(309));
        var r = n.stateNode;
      }
      if (!r) throw Error(k(147, e));
      var i = r,
        s = "" + e;
      return t !== null &&
        t.ref !== null &&
        typeof t.ref == "function" &&
        t.ref._stringRef === s
        ? t.ref
        : ((t = function (o) {
            var l = i.refs;
            o === null ? delete l[s] : (l[s] = o);
          }),
          (t._stringRef = s),
          t);
    }
    if (typeof e != "string") throw Error(k(284));
    if (!n._owner) throw Error(k(290, e));
  }
  return e;
}
function Si(e, t) {
  throw (
    (e = Object.prototype.toString.call(t)),
    Error(
      k(
        31,
        e === "[object Object]"
          ? "object with keys {" + Object.keys(t).join(", ") + "}"
          : e,
      ),
    )
  );
}
function Xu(e) {
  var t = e._init;
  return t(e._payload);
}
function th(e) {
  function t(m, h) {
    if (e) {
      var g = m.deletions;
      g === null ? ((m.deletions = [h]), (m.flags |= 16)) : g.push(h);
    }
  }
  function n(m, h) {
    if (!e) return null;
    for (; h !== null; ) (t(m, h), (h = h.sibling));
    return null;
  }
  function r(m, h) {
    for (m = new Map(); h !== null; )
      (h.key !== null ? m.set(h.key, h) : m.set(h.index, h), (h = h.sibling));
    return m;
  }
  function i(m, h) {
    return ((m = Rt(m, h)), (m.index = 0), (m.sibling = null), m);
  }
  function s(m, h, g) {
    return (
      (m.index = g),
      e
        ? ((g = m.alternate),
          g !== null
            ? ((g = g.index), g < h ? ((m.flags |= 2), h) : g)
            : ((m.flags |= 2), h))
        : ((m.flags |= 1048576), h)
    );
  }
  function o(m) {
    return (e && m.alternate === null && (m.flags |= 2), m);
  }
  function l(m, h, g, w) {
    return h === null || h.tag !== 6
      ? ((h = go(g, m.mode, w)), (h.return = m), h)
      : ((h = i(h, g)), (h.return = m), h);
  }
  function a(m, h, g, w) {
    var S = g.type;
    return S === mn
      ? c(m, h, g.props.children, w, g.key)
      : h !== null &&
          (h.elementType === S ||
            (typeof S == "object" &&
              S !== null &&
              S.$$typeof === wt &&
              Xu(S) === h.type))
        ? ((w = i(h, g.props)), (w.ref = sr(m, h, g)), (w.return = m), w)
        : ((w = bi(g.type, g.key, g.props, null, m.mode, w)),
          (w.ref = sr(m, h, g)),
          (w.return = m),
          w);
  }
  function u(m, h, g, w) {
    return h === null ||
      h.tag !== 4 ||
      h.stateNode.containerInfo !== g.containerInfo ||
      h.stateNode.implementation !== g.implementation
      ? ((h = vo(g, m.mode, w)), (h.return = m), h)
      : ((h = i(h, g.children || [])), (h.return = m), h);
  }
  function c(m, h, g, w, S) {
    return h === null || h.tag !== 7
      ? ((h = nn(g, m.mode, w, S)), (h.return = m), h)
      : ((h = i(h, g)), (h.return = m), h);
  }
  function d(m, h, g) {
    if ((typeof h == "string" && h !== "") || typeof h == "number")
      return ((h = go("" + h, m.mode, g)), (h.return = m), h);
    if (typeof h == "object" && h !== null) {
      switch (h.$$typeof) {
        case ci:
          return (
            (g = bi(h.type, h.key, h.props, null, m.mode, g)),
            (g.ref = sr(m, null, h)),
            (g.return = m),
            g
          );
        case pn:
          return ((h = vo(h, m.mode, g)), (h.return = m), h);
        case wt:
          var w = h._init;
          return d(m, w(h._payload), g);
      }
      if (cr(h) || er(h))
        return ((h = nn(h, m.mode, g, null)), (h.return = m), h);
      Si(m, h);
    }
    return null;
  }
  function f(m, h, g, w) {
    var S = h !== null ? h.key : null;
    if ((typeof g == "string" && g !== "") || typeof g == "number")
      return S !== null ? null : l(m, h, "" + g, w);
    if (typeof g == "object" && g !== null) {
      switch (g.$$typeof) {
        case ci:
          return g.key === S ? a(m, h, g, w) : null;
        case pn:
          return g.key === S ? u(m, h, g, w) : null;
        case wt:
          return ((S = g._init), f(m, h, S(g._payload), w));
      }
      if (cr(g) || er(g)) return S !== null ? null : c(m, h, g, w, null);
      Si(m, g);
    }
    return null;
  }
  function v(m, h, g, w, S) {
    if ((typeof w == "string" && w !== "") || typeof w == "number")
      return ((m = m.get(g) || null), l(h, m, "" + w, S));
    if (typeof w == "object" && w !== null) {
      switch (w.$$typeof) {
        case ci:
          return (
            (m = m.get(w.key === null ? g : w.key) || null),
            a(h, m, w, S)
          );
        case pn:
          return (
            (m = m.get(w.key === null ? g : w.key) || null),
            u(h, m, w, S)
          );
        case wt:
          var C = w._init;
          return v(m, h, g, C(w._payload), S);
      }
      if (cr(w) || er(w)) return ((m = m.get(g) || null), c(h, m, w, S, null));
      Si(h, w);
    }
    return null;
  }
  function y(m, h, g, w) {
    for (
      var S = null, C = null, E = h, P = (h = 0), V = null;
      E !== null && P < g.length;
      P++
    ) {
      E.index > P ? ((V = E), (E = null)) : (V = E.sibling);
      var M = f(m, E, g[P], w);
      if (M === null) {
        E === null && (E = V);
        break;
      }
      (e && E && M.alternate === null && t(m, E),
        (h = s(M, h, P)),
        C === null ? (S = M) : (C.sibling = M),
        (C = M),
        (E = V));
    }
    if (P === g.length) return (n(m, E), H && Wt(m, P), S);
    if (E === null) {
      for (; P < g.length; P++)
        ((E = d(m, g[P], w)),
          E !== null &&
            ((h = s(E, h, P)),
            C === null ? (S = E) : (C.sibling = E),
            (C = E)));
      return (H && Wt(m, P), S);
    }
    for (E = r(m, E); P < g.length; P++)
      ((V = v(E, m, P, g[P], w)),
        V !== null &&
          (e && V.alternate !== null && E.delete(V.key === null ? P : V.key),
          (h = s(V, h, P)),
          C === null ? (S = V) : (C.sibling = V),
          (C = V)));
    return (
      e &&
        E.forEach(function (re) {
          return t(m, re);
        }),
      H && Wt(m, P),
      S
    );
  }
  function x(m, h, g, w) {
    var S = er(g);
    if (typeof S != "function") throw Error(k(150));
    if (((g = S.call(g)), g == null)) throw Error(k(151));
    for (
      var C = (S = null), E = h, P = (h = 0), V = null, M = g.next();
      E !== null && !M.done;
      P++, M = g.next()
    ) {
      E.index > P ? ((V = E), (E = null)) : (V = E.sibling);
      var re = f(m, E, M.value, w);
      if (re === null) {
        E === null && (E = V);
        break;
      }
      (e && E && re.alternate === null && t(m, E),
        (h = s(re, h, P)),
        C === null ? (S = re) : (C.sibling = re),
        (C = re),
        (E = V));
    }
    if (M.done) return (n(m, E), H && Wt(m, P), S);
    if (E === null) {
      for (; !M.done; P++, M = g.next())
        ((M = d(m, M.value, w)),
          M !== null &&
            ((h = s(M, h, P)),
            C === null ? (S = M) : (C.sibling = M),
            (C = M)));
      return (H && Wt(m, P), S);
    }
    for (E = r(m, E); !M.done; P++, M = g.next())
      ((M = v(E, m, P, M.value, w)),
        M !== null &&
          (e && M.alternate !== null && E.delete(M.key === null ? P : M.key),
          (h = s(M, h, P)),
          C === null ? (S = M) : (C.sibling = M),
          (C = M)));
    return (
      e &&
        E.forEach(function (vt) {
          return t(m, vt);
        }),
      H && Wt(m, P),
      S
    );
  }
  function T(m, h, g, w) {
    if (
      (typeof g == "object" &&
        g !== null &&
        g.type === mn &&
        g.key === null &&
        (g = g.props.children),
      typeof g == "object" && g !== null)
    ) {
      switch (g.$$typeof) {
        case ci:
          e: {
            for (var S = g.key, C = h; C !== null; ) {
              if (C.key === S) {
                if (((S = g.type), S === mn)) {
                  if (C.tag === 7) {
                    (n(m, C.sibling),
                      (h = i(C, g.props.children)),
                      (h.return = m),
                      (m = h));
                    break e;
                  }
                } else if (
                  C.elementType === S ||
                  (typeof S == "object" &&
                    S !== null &&
                    S.$$typeof === wt &&
                    Xu(S) === C.type)
                ) {
                  (n(m, C.sibling),
                    (h = i(C, g.props)),
                    (h.ref = sr(m, C, g)),
                    (h.return = m),
                    (m = h));
                  break e;
                }
                n(m, C);
                break;
              } else t(m, C);
              C = C.sibling;
            }
            g.type === mn
              ? ((h = nn(g.props.children, m.mode, w, g.key)),
                (h.return = m),
                (m = h))
              : ((w = bi(g.type, g.key, g.props, null, m.mode, w)),
                (w.ref = sr(m, h, g)),
                (w.return = m),
                (m = w));
          }
          return o(m);
        case pn:
          e: {
            for (C = g.key; h !== null; ) {
              if (h.key === C)
                if (
                  h.tag === 4 &&
                  h.stateNode.containerInfo === g.containerInfo &&
                  h.stateNode.implementation === g.implementation
                ) {
                  (n(m, h.sibling),
                    (h = i(h, g.children || [])),
                    (h.return = m),
                    (m = h));
                  break e;
                } else {
                  n(m, h);
                  break;
                }
              else t(m, h);
              h = h.sibling;
            }
            ((h = vo(g, m.mode, w)), (h.return = m), (m = h));
          }
          return o(m);
        case wt:
          return ((C = g._init), T(m, h, C(g._payload), w));
      }
      if (cr(g)) return y(m, h, g, w);
      if (er(g)) return x(m, h, g, w);
      Si(m, g);
    }
    return (typeof g == "string" && g !== "") || typeof g == "number"
      ? ((g = "" + g),
        h !== null && h.tag === 6
          ? (n(m, h.sibling), (h = i(h, g)), (h.return = m), (m = h))
          : (n(m, h), (h = go(g, m.mode, w)), (h.return = m), (m = h)),
        o(m))
      : n(m, h);
  }
  return T;
}
var Bn = th(!0),
  nh = th(!1),
  rs = Ot(null),
  is = null,
  Pn = null,
  aa = null;
function ua() {
  aa = Pn = is = null;
}
function ca(e) {
  var t = rs.current;
  (B(rs), (e._currentValue = t));
}
function sl(e, t, n) {
  for (; e !== null; ) {
    var r = e.alternate;
    if (
      ((e.childLanes & t) !== t
        ? ((e.childLanes |= t), r !== null && (r.childLanes |= t))
        : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t),
      e === n)
    )
      break;
    e = e.return;
  }
}
function Vn(e, t) {
  ((is = e),
    (aa = Pn = null),
    (e = e.dependencies),
    e !== null &&
      e.firstContext !== null &&
      (e.lanes & t && (Pe = !0), (e.firstContext = null)));
}
function Be(e) {
  var t = e._currentValue;
  if (aa !== e)
    if (
      ((e = {
        context: e,
        memoizedValue: t,
        next: null,
      }),
      Pn === null)
    ) {
      if (is === null) throw Error(k(308));
      ((Pn = e),
        (is.dependencies = {
          lanes: 0,
          firstContext: e,
        }));
    } else Pn = Pn.next = e;
  return t;
}
var Zt = null;
function da(e) {
  Zt === null ? (Zt = [e]) : Zt.push(e);
}
function rh(e, t, n, r) {
  var i = t.interleaved;
  return (
    i === null ? ((n.next = n), da(t)) : ((n.next = i.next), (i.next = n)),
    (t.interleaved = n),
    ht(e, r)
  );
}
function ht(e, t) {
  e.lanes |= t;
  var n = e.alternate;
  for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; )
    ((e.childLanes |= t),
      (n = e.alternate),
      n !== null && (n.childLanes |= t),
      (n = e),
      (e = e.return));
  return n.tag === 3 ? n.stateNode : null;
}
var St = !1;
function fa(e) {
  e.updateQueue = {
    baseState: e.memoizedState,
    firstBaseUpdate: null,
    lastBaseUpdate: null,
    shared: {
      pending: null,
      interleaved: null,
      lanes: 0,
    },
    effects: null,
  };
}
function ih(e, t) {
  ((e = e.updateQueue),
    t.updateQueue === e &&
      (t.updateQueue = {
        baseState: e.baseState,
        firstBaseUpdate: e.firstBaseUpdate,
        lastBaseUpdate: e.lastBaseUpdate,
        shared: e.shared,
        effects: e.effects,
      }));
}
function at(e, t) {
  return {
    eventTime: e,
    lane: t,
    tag: 0,
    payload: null,
    callback: null,
    next: null,
  };
}
function Lt(e, t, n) {
  var r = e.updateQueue;
  if (r === null) return null;
  if (((r = r.shared), F & 2)) {
    var i = r.pending;
    return (
      i === null ? (t.next = t) : ((t.next = i.next), (i.next = t)),
      (r.pending = t),
      ht(e, n)
    );
  }
  return (
    (i = r.interleaved),
    i === null ? ((t.next = t), da(r)) : ((t.next = i.next), (i.next = t)),
    (r.interleaved = t),
    ht(e, n)
  );
}
function _i(e, t, n) {
  if (
    ((t = t.updateQueue), t !== null && ((t = t.shared), (n & 4194240) !== 0))
  ) {
    var r = t.lanes;
    ((r &= e.pendingLanes), (n |= r), (t.lanes = n), Zl(e, n));
  }
}
function Yu(e, t) {
  var n = e.updateQueue,
    r = e.alternate;
  if (r !== null && ((r = r.updateQueue), n === r)) {
    var i = null,
      s = null;
    if (((n = n.firstBaseUpdate), n !== null)) {
      do {
        var o = {
          eventTime: n.eventTime,
          lane: n.lane,
          tag: n.tag,
          payload: n.payload,
          callback: n.callback,
          next: null,
        };
        (s === null ? (i = s = o) : (s = s.next = o), (n = n.next));
      } while (n !== null);
      s === null ? (i = s = t) : (s = s.next = t);
    } else i = s = t;
    ((n = {
      baseState: r.baseState,
      firstBaseUpdate: i,
      lastBaseUpdate: s,
      shared: r.shared,
      effects: r.effects,
    }),
      (e.updateQueue = n));
    return;
  }
  ((e = n.lastBaseUpdate),
    e === null ? (n.firstBaseUpdate = t) : (e.next = t),
    (n.lastBaseUpdate = t));
}
function ss(e, t, n, r) {
  var i = e.updateQueue;
  St = !1;
  var s = i.firstBaseUpdate,
    o = i.lastBaseUpdate,
    l = i.shared.pending;
  if (l !== null) {
    i.shared.pending = null;
    var a = l,
      u = a.next;
    ((a.next = null), o === null ? (s = u) : (o.next = u), (o = a));
    var c = e.alternate;
    c !== null &&
      ((c = c.updateQueue),
      (l = c.lastBaseUpdate),
      l !== o &&
        (l === null ? (c.firstBaseUpdate = u) : (l.next = u),
        (c.lastBaseUpdate = a)));
  }
  if (s !== null) {
    var d = i.baseState;
    ((o = 0), (c = u = a = null), (l = s));
    do {
      var f = l.lane,
        v = l.eventTime;
      if ((r & f) === f) {
        c !== null &&
          (c = c.next =
            {
              eventTime: v,
              lane: 0,
              tag: l.tag,
              payload: l.payload,
              callback: l.callback,
              next: null,
            });
        e: {
          var y = e,
            x = l;
          switch (((f = t), (v = n), x.tag)) {
            case 1:
              if (((y = x.payload), typeof y == "function")) {
                d = y.call(v, d, f);
                break e;
              }
              d = y;
              break e;
            case 3:
              y.flags = (y.flags & -65537) | 128;
            case 0:
              if (
                ((y = x.payload),
                (f = typeof y == "function" ? y.call(v, d, f) : y),
                f == null)
              )
                break e;
              d = G({}, d, f);
              break e;
            case 2:
              St = !0;
          }
        }
        l.callback !== null &&
          l.lane !== 0 &&
          ((e.flags |= 64),
          (f = i.effects),
          f === null ? (i.effects = [l]) : f.push(l));
      } else
        ((v = {
          eventTime: v,
          lane: f,
          tag: l.tag,
          payload: l.payload,
          callback: l.callback,
          next: null,
        }),
          c === null ? ((u = c = v), (a = d)) : (c = c.next = v),
          (o |= f));
      if (((l = l.next), l === null)) {
        if (((l = i.shared.pending), l === null)) break;
        ((f = l),
          (l = f.next),
          (f.next = null),
          (i.lastBaseUpdate = f),
          (i.shared.pending = null));
      }
    } while (!0);
    if (
      (c === null && (a = d),
      (i.baseState = a),
      (i.firstBaseUpdate = u),
      (i.lastBaseUpdate = c),
      (t = i.shared.interleaved),
      t !== null)
    ) {
      i = t;
      do ((o |= i.lane), (i = i.next));
      while (i !== t);
    } else s === null && (i.shared.lanes = 0);
    ((an |= o), (e.lanes = o), (e.memoizedState = d));
  }
}
function Zu(e, t, n) {
  if (((e = t.effects), (t.effects = null), e !== null))
    for (t = 0; t < e.length; t++) {
      var r = e[t],
        i = r.callback;
      if (i !== null) {
        if (((r.callback = null), (r = n), typeof i != "function"))
          throw Error(k(191, i));
        i.call(r);
      }
    }
}
var ti = {},
  tt = Ot(ti),
  br = Ot(ti),
  Br = Ot(ti);
function Jt(e) {
  if (e === ti) throw Error(k(174));
  return e;
}
function ha(e, t) {
  switch ((O(Br, t), O(br, e), O(tt, ti), (e = t.nodeType), e)) {
    case 9:
    case 11:
      t = (t = t.documentElement) ? t.namespaceURI : Oo(null, "");
      break;
    default:
      ((e = e === 8 ? t.parentNode : t),
        (t = e.namespaceURI || null),
        (e = e.tagName),
        (t = Oo(t, e)));
  }
  (B(tt), O(tt, t));
}
function Un() {
  (B(tt), B(br), B(Br));
}
function sh(e) {
  Jt(Br.current);
  var t = Jt(tt.current),
    n = Oo(t, e.type);
  t !== n && (O(br, e), O(tt, n));
}
function pa(e) {
  br.current === e && (B(tt), B(br));
}
var K = Ot(0);
function os(e) {
  for (var t = e; t !== null; ) {
    if (t.tag === 13) {
      var n = t.memoizedState;
      if (
        n !== null &&
        ((n = n.dehydrated), n === null || n.data === "$?" || n.data === "$!")
      )
        return t;
    } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
      if (t.flags & 128) return t;
    } else if (t.child !== null) {
      ((t.child.return = t), (t = t.child));
      continue;
    }
    if (t === e) break;
    for (; t.sibling === null; ) {
      if (t.return === null || t.return === e) return null;
      t = t.return;
    }
    ((t.sibling.return = t.return), (t = t.sibling));
  }
  return null;
}
var uo = [];
function ma() {
  for (var e = 0; e < uo.length; e++)
    uo[e]._workInProgressVersionPrimary = null;
  uo.length = 0;
}
var Vi = gt.ReactCurrentDispatcher,
  co = gt.ReactCurrentBatchConfig,
  ln = 0,
  W = null,
  te = null,
  se = null,
  ls = !1,
  Sr = !1,
  Ur = 0,
  Mg = 0;
function de() {
  throw Error(k(321));
}
function ga(e, t) {
  if (t === null) return !1;
  for (var n = 0; n < t.length && n < e.length; n++)
    if (!Ye(e[n], t[n])) return !1;
  return !0;
}
function va(e, t, n, r, i, s) {
  if (
    ((ln = s),
    (W = t),
    (t.memoizedState = null),
    (t.updateQueue = null),
    (t.lanes = 0),
    (Vi.current = e === null || e.memoizedState === null ? Vg : zg),
    (e = n(r, i)),
    Sr)
  ) {
    s = 0;
    do {
      if (((Sr = !1), (Ur = 0), 25 <= s)) throw Error(k(301));
      ((s += 1),
        (se = te = null),
        (t.updateQueue = null),
        (Vi.current = Fg),
        (e = n(r, i)));
    } while (Sr);
  }
  if (
    ((Vi.current = as),
    (t = te !== null && te.next !== null),
    (ln = 0),
    (se = te = W = null),
    (ls = !1),
    t)
  )
    throw Error(k(300));
  return e;
}
function ya() {
  var e = Ur !== 0;
  return ((Ur = 0), e);
}
function Je() {
  var e = {
    memoizedState: null,
    baseState: null,
    baseQueue: null,
    queue: null,
    next: null,
  };
  return (se === null ? (W.memoizedState = se = e) : (se = se.next = e), se);
}
function Ue() {
  if (te === null) {
    var e = W.alternate;
    e = e !== null ? e.memoizedState : null;
  } else e = te.next;
  var t = se === null ? W.memoizedState : se.next;
  if (t !== null) ((se = t), (te = e));
  else {
    if (e === null) throw Error(k(310));
    ((te = e),
      (e = {
        memoizedState: te.memoizedState,
        baseState: te.baseState,
        baseQueue: te.baseQueue,
        queue: te.queue,
        next: null,
      }),
      se === null ? (W.memoizedState = se = e) : (se = se.next = e));
  }
  return se;
}
function Hr(e, t) {
  return typeof t == "function" ? t(e) : t;
}
function fo(e) {
  var t = Ue(),
    n = t.queue;
  if (n === null) throw Error(k(311));
  n.lastRenderedReducer = e;
  var r = te,
    i = r.baseQueue,
    s = n.pending;
  if (s !== null) {
    if (i !== null) {
      var o = i.next;
      ((i.next = s.next), (s.next = o));
    }
    ((r.baseQueue = i = s), (n.pending = null));
  }
  if (i !== null) {
    ((s = i.next), (r = r.baseState));
    var l = (o = null),
      a = null,
      u = s;
    do {
      var c = u.lane;
      if ((ln & c) === c)
        (a !== null &&
          (a = a.next =
            {
              lane: 0,
              action: u.action,
              hasEagerState: u.hasEagerState,
              eagerState: u.eagerState,
              next: null,
            }),
          (r = u.hasEagerState ? u.eagerState : e(r, u.action)));
      else {
        var d = {
          lane: c,
          action: u.action,
          hasEagerState: u.hasEagerState,
          eagerState: u.eagerState,
          next: null,
        };
        (a === null ? ((l = a = d), (o = r)) : (a = a.next = d),
          (W.lanes |= c),
          (an |= c));
      }
      u = u.next;
    } while (u !== null && u !== s);
    (a === null ? (o = r) : (a.next = l),
      Ye(r, t.memoizedState) || (Pe = !0),
      (t.memoizedState = r),
      (t.baseState = o),
      (t.baseQueue = a),
      (n.lastRenderedState = r));
  }
  if (((e = n.interleaved), e !== null)) {
    i = e;
    do ((s = i.lane), (W.lanes |= s), (an |= s), (i = i.next));
    while (i !== e);
  } else i === null && (n.lanes = 0);
  return [t.memoizedState, n.dispatch];
}
function ho(e) {
  var t = Ue(),
    n = t.queue;
  if (n === null) throw Error(k(311));
  n.lastRenderedReducer = e;
  var r = n.dispatch,
    i = n.pending,
    s = t.memoizedState;
  if (i !== null) {
    n.pending = null;
    var o = (i = i.next);
    do ((s = e(s, o.action)), (o = o.next));
    while (o !== i);
    (Ye(s, t.memoizedState) || (Pe = !0),
      (t.memoizedState = s),
      t.baseQueue === null && (t.baseState = s),
      (n.lastRenderedState = s));
  }
  return [s, r];
}
function oh() {}
function lh(e, t) {
  var n = W,
    r = Ue(),
    i = t(),
    s = !Ye(r.memoizedState, i);
  if (
    (s && ((r.memoizedState = i), (Pe = !0)),
    (r = r.queue),
    xa(ch.bind(null, n, r, e), [e]),
    r.getSnapshot !== t || s || (se !== null && se.memoizedState.tag & 1))
  ) {
    if (
      ((n.flags |= 2048),
      Kr(9, uh.bind(null, n, r, i, t), void 0, null),
      oe === null)
    )
      throw Error(k(349));
    ln & 30 || ah(n, t, i);
  }
  return i;
}
function ah(e, t, n) {
  ((e.flags |= 16384),
    (e = {
      getSnapshot: t,
      value: n,
    }),
    (t = W.updateQueue),
    t === null
      ? ((t = {
          lastEffect: null,
          stores: null,
        }),
        (W.updateQueue = t),
        (t.stores = [e]))
      : ((n = t.stores), n === null ? (t.stores = [e]) : n.push(e)));
}
function uh(e, t, n, r) {
  ((t.value = n), (t.getSnapshot = r), dh(t) && fh(e));
}
function ch(e, t, n) {
  return n(function () {
    dh(t) && fh(e);
  });
}
function dh(e) {
  var t = e.getSnapshot;
  e = e.value;
  try {
    var n = t();
    return !Ye(e, n);
  } catch {
    return !0;
  }
}
function fh(e) {
  var t = ht(e, 1);
  t !== null && Xe(t, e, 1, -1);
}
function Ju(e) {
  var t = Je();
  return (
    typeof e == "function" && (e = e()),
    (t.memoizedState = t.baseState = e),
    (e = {
      pending: null,
      interleaved: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Hr,
      lastRenderedState: e,
    }),
    (t.queue = e),
    (e = e.dispatch = _g.bind(null, W, e)),
    [t.memoizedState, e]
  );
}
function Kr(e, t, n, r) {
  return (
    (e = {
      tag: e,
      create: t,
      destroy: n,
      deps: r,
      next: null,
    }),
    (t = W.updateQueue),
    t === null
      ? ((t = {
          lastEffect: null,
          stores: null,
        }),
        (W.updateQueue = t),
        (t.lastEffect = e.next = e))
      : ((n = t.lastEffect),
        n === null
          ? (t.lastEffect = e.next = e)
          : ((r = n.next), (n.next = e), (e.next = r), (t.lastEffect = e))),
    e
  );
}
function hh() {
  return Ue().memoizedState;
}
function zi(e, t, n, r) {
  var i = Je();
  ((W.flags |= e),
    (i.memoizedState = Kr(1 | t, n, void 0, r === void 0 ? null : r)));
}
function Ls(e, t, n, r) {
  var i = Ue();
  r = r === void 0 ? null : r;
  var s = void 0;
  if (te !== null) {
    var o = te.memoizedState;
    if (((s = o.destroy), r !== null && ga(r, o.deps))) {
      i.memoizedState = Kr(t, n, s, r);
      return;
    }
  }
  ((W.flags |= e), (i.memoizedState = Kr(1 | t, n, s, r)));
}
function qu(e, t) {
  return zi(8390656, 8, e, t);
}
function xa(e, t) {
  return Ls(2048, 8, e, t);
}
function ph(e, t) {
  return Ls(4, 2, e, t);
}
function mh(e, t) {
  return Ls(4, 4, e, t);
}
function gh(e, t) {
  if (typeof t == "function")
    return (
      (e = e()),
      t(e),
      function () {
        t(null);
      }
    );
  if (t != null)
    return (
      (e = e()),
      (t.current = e),
      function () {
        t.current = null;
      }
    );
}
function vh(e, t, n) {
  return (
    (n = n != null ? n.concat([e]) : null),
    Ls(4, 4, gh.bind(null, t, e), n)
  );
}
function wa() {}
function yh(e, t) {
  var n = Ue();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && ga(t, r[1])
    ? r[0]
    : ((n.memoizedState = [e, t]), e);
}
function xh(e, t) {
  var n = Ue();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && ga(t, r[1])
    ? r[0]
    : ((e = e()), (n.memoizedState = [e, t]), e);
}
function wh(e, t, n) {
  return ln & 21
    ? (Ye(n, t) || ((n = Cf()), (W.lanes |= n), (an |= n), (e.baseState = !0)),
      t)
    : (e.baseState && ((e.baseState = !1), (Pe = !0)), (e.memoizedState = n));
}
function Dg(e, t) {
  var n = I;
  ((I = n !== 0 && 4 > n ? n : 4), e(!0));
  var r = co.transition;
  co.transition = {};
  try {
    (e(!1), t());
  } finally {
    ((I = n), (co.transition = r));
  }
}
function Sh() {
  return Ue().memoizedState;
}
function Rg(e, t, n) {
  var r = Dt(e);
  if (
    ((n = {
      lane: r,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    }),
    kh(e))
  )
    Ph(t, n);
  else if (((n = rh(e, t, n, r)), n !== null)) {
    var i = ye();
    (Xe(n, e, r, i), Th(n, t, r));
  }
}
function _g(e, t, n) {
  var r = Dt(e),
    i = {
      lane: r,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    };
  if (kh(e)) Ph(t, i);
  else {
    var s = e.alternate;
    if (
      e.lanes === 0 &&
      (s === null || s.lanes === 0) &&
      ((s = t.lastRenderedReducer), s !== null)
    )
      try {
        var o = t.lastRenderedState,
          l = s(o, n);
        if (((i.hasEagerState = !0), (i.eagerState = l), Ye(l, o))) {
          var a = t.interleaved;
          (a === null
            ? ((i.next = i), da(t))
            : ((i.next = a.next), (a.next = i)),
            (t.interleaved = i));
          return;
        }
      } catch {
      } finally {
      }
    ((n = rh(e, t, i, r)),
      n !== null && ((i = ye()), Xe(n, e, r, i), Th(n, t, r)));
  }
}
function kh(e) {
  var t = e.alternate;
  return e === W || (t !== null && t === W);
}
function Ph(e, t) {
  Sr = ls = !0;
  var n = e.pending;
  (n === null ? (t.next = t) : ((t.next = n.next), (n.next = t)),
    (e.pending = t));
}
function Th(e, t, n) {
  if (n & 4194240) {
    var r = t.lanes;
    ((r &= e.pendingLanes), (n |= r), (t.lanes = n), Zl(e, n));
  }
}
var as = {
    readContext: Be,
    useCallback: de,
    useContext: de,
    useEffect: de,
    useImperativeHandle: de,
    useInsertionEffect: de,
    useLayoutEffect: de,
    useMemo: de,
    useReducer: de,
    useRef: de,
    useState: de,
    useDebugValue: de,
    useDeferredValue: de,
    useTransition: de,
    useMutableSource: de,
    useSyncExternalStore: de,
    useId: de,
    unstable_isNewReconciler: !1,
  },
  Vg = {
    readContext: Be,
    useCallback: function (e, t) {
      return ((Je().memoizedState = [e, t === void 0 ? null : t]), e);
    },
    useContext: Be,
    useEffect: qu,
    useImperativeHandle: function (e, t, n) {
      return (
        (n = n != null ? n.concat([e]) : null),
        zi(4194308, 4, gh.bind(null, t, e), n)
      );
    },
    useLayoutEffect: function (e, t) {
      return zi(4194308, 4, e, t);
    },
    useInsertionEffect: function (e, t) {
      return zi(4, 2, e, t);
    },
    useMemo: function (e, t) {
      var n = Je();
      return (
        (t = t === void 0 ? null : t),
        (e = e()),
        (n.memoizedState = [e, t]),
        e
      );
    },
    useReducer: function (e, t, n) {
      var r = Je();
      return (
        (t = n !== void 0 ? n(t) : t),
        (r.memoizedState = r.baseState = t),
        (e = {
          pending: null,
          interleaved: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: e,
          lastRenderedState: t,
        }),
        (r.queue = e),
        (e = e.dispatch = Rg.bind(null, W, e)),
        [r.memoizedState, e]
      );
    },
    useRef: function (e) {
      var t = Je();
      return (
        (e = {
          current: e,
        }),
        (t.memoizedState = e)
      );
    },
    useState: Ju,
    useDebugValue: wa,
    useDeferredValue: function (e) {
      return (Je().memoizedState = e);
    },
    useTransition: function () {
      var e = Ju(!1),
        t = e[0];
      return ((e = Dg.bind(null, e[1])), (Je().memoizedState = e), [t, e]);
    },
    useMutableSource: function () {},
    useSyncExternalStore: function (e, t, n) {
      var r = W,
        i = Je();
      if (H) {
        if (n === void 0) throw Error(k(407));
        n = n();
      } else {
        if (((n = t()), oe === null)) throw Error(k(349));
        ln & 30 || ah(r, t, n);
      }
      i.memoizedState = n;
      var s = {
        value: n,
        getSnapshot: t,
      };
      return (
        (i.queue = s),
        qu(ch.bind(null, r, s, e), [e]),
        (r.flags |= 2048),
        Kr(9, uh.bind(null, r, s, n, t), void 0, null),
        n
      );
    },
    useId: function () {
      var e = Je(),
        t = oe.identifierPrefix;
      if (H) {
        var n = lt,
          r = ot;
        ((n = (r & ~(1 << (32 - Qe(r) - 1))).toString(32) + n),
          (t = ":" + t + "R" + n),
          (n = Ur++),
          0 < n && (t += "H" + n.toString(32)),
          (t += ":"));
      } else ((n = Mg++), (t = ":" + t + "r" + n.toString(32) + ":"));
      return (e.memoizedState = t);
    },
    unstable_isNewReconciler: !1,
  },
  zg = {
    readContext: Be,
    useCallback: yh,
    useContext: Be,
    useEffect: xa,
    useImperativeHandle: vh,
    useInsertionEffect: ph,
    useLayoutEffect: mh,
    useMemo: xh,
    useReducer: fo,
    useRef: hh,
    useState: function () {
      return fo(Hr);
    },
    useDebugValue: wa,
    useDeferredValue: function (e) {
      var t = Ue();
      return wh(t, te.memoizedState, e);
    },
    useTransition: function () {
      var e = fo(Hr)[0],
        t = Ue().memoizedState;
      return [e, t];
    },
    useMutableSource: oh,
    useSyncExternalStore: lh,
    useId: Sh,
    unstable_isNewReconciler: !1,
  },
  Fg = {
    readContext: Be,
    useCallback: yh,
    useContext: Be,
    useEffect: xa,
    useImperativeHandle: vh,
    useInsertionEffect: ph,
    useLayoutEffect: mh,
    useMemo: xh,
    useReducer: ho,
    useRef: hh,
    useState: function () {
      return ho(Hr);
    },
    useDebugValue: wa,
    useDeferredValue: function (e) {
      var t = Ue();
      return te === null ? (t.memoizedState = e) : wh(t, te.memoizedState, e);
    },
    useTransition: function () {
      var e = ho(Hr)[0],
        t = Ue().memoizedState;
      return [e, t];
    },
    useMutableSource: oh,
    useSyncExternalStore: lh,
    useId: Sh,
    unstable_isNewReconciler: !1,
  };
function $e(e, t) {
  if (e && e.defaultProps) {
    ((t = G({}, t)), (e = e.defaultProps));
    for (var n in e) t[n] === void 0 && (t[n] = e[n]);
    return t;
  }
  return t;
}
function ol(e, t, n, r) {
  ((t = e.memoizedState),
    (n = n(r, t)),
    (n = n == null ? t : G({}, t, n)),
    (e.memoizedState = n),
    e.lanes === 0 && (e.updateQueue.baseState = n));
}
var Ms = {
  isMounted: function (e) {
    return (e = e._reactInternals) ? dn(e) === e : !1;
  },
  enqueueSetState: function (e, t, n) {
    e = e._reactInternals;
    var r = ye(),
      i = Dt(e),
      s = at(r, i);
    ((s.payload = t),
      n != null && (s.callback = n),
      (t = Lt(e, s, i)),
      t !== null && (Xe(t, e, i, r), _i(t, e, i)));
  },
  enqueueReplaceState: function (e, t, n) {
    e = e._reactInternals;
    var r = ye(),
      i = Dt(e),
      s = at(r, i);
    ((s.tag = 1),
      (s.payload = t),
      n != null && (s.callback = n),
      (t = Lt(e, s, i)),
      t !== null && (Xe(t, e, i, r), _i(t, e, i)));
  },
  enqueueForceUpdate: function (e, t) {
    e = e._reactInternals;
    var n = ye(),
      r = Dt(e),
      i = at(n, r);
    ((i.tag = 2),
      t != null && (i.callback = t),
      (t = Lt(e, i, r)),
      t !== null && (Xe(t, e, r, n), _i(t, e, r)));
  },
};
function ec(e, t, n, r, i, s, o) {
  return (
    (e = e.stateNode),
    typeof e.shouldComponentUpdate == "function"
      ? e.shouldComponentUpdate(r, s, o)
      : t.prototype && t.prototype.isPureReactComponent
        ? !zr(n, r) || !zr(i, s)
        : !0
  );
}
function Ch(e, t, n) {
  var r = !1,
    i = Vt,
    s = t.contextType;
  return (
    typeof s == "object" && s !== null
      ? (s = Be(s))
      : ((i = Ce(t) ? sn : ge.current),
        (r = t.contextTypes),
        (s = (r = r != null) ? On(e, i) : Vt)),
    (t = new t(n, s)),
    (e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null),
    (t.updater = Ms),
    (e.stateNode = t),
    (t._reactInternals = e),
    r &&
      ((e = e.stateNode),
      (e.__reactInternalMemoizedUnmaskedChildContext = i),
      (e.__reactInternalMemoizedMaskedChildContext = s)),
    t
  );
}
function tc(e, t, n, r) {
  ((e = t.state),
    typeof t.componentWillReceiveProps == "function" &&
      t.componentWillReceiveProps(n, r),
    typeof t.UNSAFE_componentWillReceiveProps == "function" &&
      t.UNSAFE_componentWillReceiveProps(n, r),
    t.state !== e && Ms.enqueueReplaceState(t, t.state, null));
}
function ll(e, t, n, r) {
  var i = e.stateNode;
  ((i.props = n), (i.state = e.memoizedState), (i.refs = {}), fa(e));
  var s = t.contextType;
  (typeof s == "object" && s !== null
    ? (i.context = Be(s))
    : ((s = Ce(t) ? sn : ge.current), (i.context = On(e, s))),
    (i.state = e.memoizedState),
    (s = t.getDerivedStateFromProps),
    typeof s == "function" && (ol(e, t, s, n), (i.state = e.memoizedState)),
    typeof t.getDerivedStateFromProps == "function" ||
      typeof i.getSnapshotBeforeUpdate == "function" ||
      (typeof i.UNSAFE_componentWillMount != "function" &&
        typeof i.componentWillMount != "function") ||
      ((t = i.state),
      typeof i.componentWillMount == "function" && i.componentWillMount(),
      typeof i.UNSAFE_componentWillMount == "function" &&
        i.UNSAFE_componentWillMount(),
      t !== i.state && Ms.enqueueReplaceState(i, i.state, null),
      ss(e, n, i, r),
      (i.state = e.memoizedState)),
    typeof i.componentDidMount == "function" && (e.flags |= 4194308));
}
function Hn(e, t) {
  try {
    var n = "",
      r = t;
    do ((n += d0(r)), (r = r.return));
    while (r);
    var i = n;
  } catch (s) {
    i =
      `
Error generating stack: ` +
      s.message +
      `
` +
      s.stack;
  }
  return {
    value: e,
    source: t,
    stack: i,
    digest: null,
  };
}
function po(e, t, n) {
  return {
    value: e,
    source: null,
    stack: n ?? null,
    digest: t ?? null,
  };
}
function al(e, t) {
  try {
    console.error(t.value);
  } catch (n) {
    setTimeout(function () {
      throw n;
    });
  }
}
var Ig = typeof WeakMap == "function" ? WeakMap : Map;
function Eh(e, t, n) {
  ((n = at(-1, n)),
    (n.tag = 3),
    (n.payload = {
      element: null,
    }));
  var r = t.value;
  return (
    (n.callback = function () {
      (cs || ((cs = !0), (yl = r)), al(e, t));
    }),
    n
  );
}
function Ah(e, t, n) {
  ((n = at(-1, n)), (n.tag = 3));
  var r = e.type.getDerivedStateFromError;
  if (typeof r == "function") {
    var i = t.value;
    ((n.payload = function () {
      return r(i);
    }),
      (n.callback = function () {
        al(e, t);
      }));
  }
  var s = e.stateNode;
  return (
    s !== null &&
      typeof s.componentDidCatch == "function" &&
      (n.callback = function () {
        (al(e, t),
          typeof r != "function" &&
            (Mt === null ? (Mt = new Set([this])) : Mt.add(this)));
        var o = t.stack;
        this.componentDidCatch(t.value, {
          componentStack: o !== null ? o : "",
        });
      }),
    n
  );
}
function nc(e, t, n) {
  var r = e.pingCache;
  if (r === null) {
    r = e.pingCache = new Ig();
    var i = new Set();
    r.set(t, i);
  } else ((i = r.get(t)), i === void 0 && ((i = new Set()), r.set(t, i)));
  i.has(n) || (i.add(n), (e = Jg.bind(null, e, t, n)), t.then(e, e));
}
function rc(e) {
  do {
    var t;
    if (
      ((t = e.tag === 13) &&
        ((t = e.memoizedState), (t = t !== null ? t.dehydrated !== null : !0)),
      t)
    )
      return e;
    e = e.return;
  } while (e !== null);
  return null;
}
function ic(e, t, n, r, i) {
  return e.mode & 1
    ? ((e.flags |= 65536), (e.lanes = i), e)
    : (e === t
        ? (e.flags |= 65536)
        : ((e.flags |= 128),
          (n.flags |= 131072),
          (n.flags &= -52805),
          n.tag === 1 &&
            (n.alternate === null
              ? (n.tag = 17)
              : ((t = at(-1, 1)), (t.tag = 2), Lt(n, t, 1))),
          (n.lanes |= 1)),
      e);
}
var Og = gt.ReactCurrentOwner,
  Pe = !1;
function ve(e, t, n, r) {
  t.child = e === null ? nh(t, null, n, r) : Bn(t, e.child, n, r);
}
function sc(e, t, n, r, i) {
  n = n.render;
  var s = t.ref;
  return (
    Vn(t, i),
    (r = va(e, t, n, r, s, i)),
    (n = ya()),
    e !== null && !Pe
      ? ((t.updateQueue = e.updateQueue),
        (t.flags &= -2053),
        (e.lanes &= ~i),
        pt(e, t, i))
      : (H && n && sa(t), (t.flags |= 1), ve(e, t, r, i), t.child)
  );
}
function oc(e, t, n, r, i) {
  if (e === null) {
    var s = n.type;
    return typeof s == "function" &&
      !Na(s) &&
      s.defaultProps === void 0 &&
      n.compare === null &&
      n.defaultProps === void 0
      ? ((t.tag = 15), (t.type = s), Nh(e, t, s, r, i))
      : ((e = bi(n.type, null, r, t, t.mode, i)),
        (e.ref = t.ref),
        (e.return = t),
        (t.child = e));
  }
  if (((s = e.child), !(e.lanes & i))) {
    var o = s.memoizedProps;
    if (
      ((n = n.compare), (n = n !== null ? n : zr), n(o, r) && e.ref === t.ref)
    )
      return pt(e, t, i);
  }
  return (
    (t.flags |= 1),
    (e = Rt(s, r)),
    (e.ref = t.ref),
    (e.return = t),
    (t.child = e)
  );
}
function Nh(e, t, n, r, i) {
  if (e !== null) {
    var s = e.memoizedProps;
    if (zr(s, r) && e.ref === t.ref)
      if (((Pe = !1), (t.pendingProps = r = s), (e.lanes & i) !== 0))
        e.flags & 131072 && (Pe = !0);
      else return ((t.lanes = e.lanes), pt(e, t, i));
  }
  return ul(e, t, n, r, i);
}
function jh(e, t, n) {
  var r = t.pendingProps,
    i = r.children,
    s = e !== null ? e.memoizedState : null;
  if (r.mode === "hidden")
    if (!(t.mode & 1))
      ((t.memoizedState = {
        baseLanes: 0,
        cachePool: null,
        transitions: null,
      }),
        O(Cn, Ae),
        (Ae |= n));
    else {
      if (!(n & 1073741824))
        return (
          (e = s !== null ? s.baseLanes | n : n),
          (t.lanes = t.childLanes = 1073741824),
          (t.memoizedState = {
            baseLanes: e,
            cachePool: null,
            transitions: null,
          }),
          (t.updateQueue = null),
          O(Cn, Ae),
          (Ae |= e),
          null
        );
      ((t.memoizedState = {
        baseLanes: 0,
        cachePool: null,
        transitions: null,
      }),
        (r = s !== null ? s.baseLanes : n),
        O(Cn, Ae),
        (Ae |= r));
    }
  else
    (s !== null ? ((r = s.baseLanes | n), (t.memoizedState = null)) : (r = n),
      O(Cn, Ae),
      (Ae |= r));
  return (ve(e, t, i, n), t.child);
}
function Lh(e, t) {
  var n = t.ref;
  ((e === null && n !== null) || (e !== null && e.ref !== n)) &&
    ((t.flags |= 512), (t.flags |= 2097152));
}
function ul(e, t, n, r, i) {
  var s = Ce(n) ? sn : ge.current;
  return (
    (s = On(t, s)),
    Vn(t, i),
    (n = va(e, t, n, r, s, i)),
    (r = ya()),
    e !== null && !Pe
      ? ((t.updateQueue = e.updateQueue),
        (t.flags &= -2053),
        (e.lanes &= ~i),
        pt(e, t, i))
      : (H && r && sa(t), (t.flags |= 1), ve(e, t, n, i), t.child)
  );
}
function lc(e, t, n, r, i) {
  if (Ce(n)) {
    var s = !0;
    es(t);
  } else s = !1;
  if ((Vn(t, i), t.stateNode === null))
    (Fi(e, t), Ch(t, n, r), ll(t, n, r, i), (r = !0));
  else if (e === null) {
    var o = t.stateNode,
      l = t.memoizedProps;
    o.props = l;
    var a = o.context,
      u = n.contextType;
    typeof u == "object" && u !== null
      ? (u = Be(u))
      : ((u = Ce(n) ? sn : ge.current), (u = On(t, u)));
    var c = n.getDerivedStateFromProps,
      d =
        typeof c == "function" ||
        typeof o.getSnapshotBeforeUpdate == "function";
    (d ||
      (typeof o.UNSAFE_componentWillReceiveProps != "function" &&
        typeof o.componentWillReceiveProps != "function") ||
      ((l !== r || a !== u) && tc(t, o, r, u)),
      (St = !1));
    var f = t.memoizedState;
    ((o.state = f),
      ss(t, r, o, i),
      (a = t.memoizedState),
      l !== r || f !== a || Te.current || St
        ? (typeof c == "function" && (ol(t, n, c, r), (a = t.memoizedState)),
          (l = St || ec(t, n, l, r, f, a, u))
            ? (d ||
                (typeof o.UNSAFE_componentWillMount != "function" &&
                  typeof o.componentWillMount != "function") ||
                (typeof o.componentWillMount == "function" &&
                  o.componentWillMount(),
                typeof o.UNSAFE_componentWillMount == "function" &&
                  o.UNSAFE_componentWillMount()),
              typeof o.componentDidMount == "function" && (t.flags |= 4194308))
            : (typeof o.componentDidMount == "function" && (t.flags |= 4194308),
              (t.memoizedProps = r),
              (t.memoizedState = a)),
          (o.props = r),
          (o.state = a),
          (o.context = u),
          (r = l))
        : (typeof o.componentDidMount == "function" && (t.flags |= 4194308),
          (r = !1)));
  } else {
    ((o = t.stateNode),
      ih(e, t),
      (l = t.memoizedProps),
      (u = t.type === t.elementType ? l : $e(t.type, l)),
      (o.props = u),
      (d = t.pendingProps),
      (f = o.context),
      (a = n.contextType),
      typeof a == "object" && a !== null
        ? (a = Be(a))
        : ((a = Ce(n) ? sn : ge.current), (a = On(t, a))));
    var v = n.getDerivedStateFromProps;
    ((c =
      typeof v == "function" ||
      typeof o.getSnapshotBeforeUpdate == "function") ||
      (typeof o.UNSAFE_componentWillReceiveProps != "function" &&
        typeof o.componentWillReceiveProps != "function") ||
      ((l !== d || f !== a) && tc(t, o, r, a)),
      (St = !1),
      (f = t.memoizedState),
      (o.state = f),
      ss(t, r, o, i));
    var y = t.memoizedState;
    l !== d || f !== y || Te.current || St
      ? (typeof v == "function" && (ol(t, n, v, r), (y = t.memoizedState)),
        (u = St || ec(t, n, u, r, f, y, a) || !1)
          ? (c ||
              (typeof o.UNSAFE_componentWillUpdate != "function" &&
                typeof o.componentWillUpdate != "function") ||
              (typeof o.componentWillUpdate == "function" &&
                o.componentWillUpdate(r, y, a),
              typeof o.UNSAFE_componentWillUpdate == "function" &&
                o.UNSAFE_componentWillUpdate(r, y, a)),
            typeof o.componentDidUpdate == "function" && (t.flags |= 4),
            typeof o.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024))
          : (typeof o.componentDidUpdate != "function" ||
              (l === e.memoizedProps && f === e.memoizedState) ||
              (t.flags |= 4),
            typeof o.getSnapshotBeforeUpdate != "function" ||
              (l === e.memoizedProps && f === e.memoizedState) ||
              (t.flags |= 1024),
            (t.memoizedProps = r),
            (t.memoizedState = y)),
        (o.props = r),
        (o.state = y),
        (o.context = a),
        (r = u))
      : (typeof o.componentDidUpdate != "function" ||
          (l === e.memoizedProps && f === e.memoizedState) ||
          (t.flags |= 4),
        typeof o.getSnapshotBeforeUpdate != "function" ||
          (l === e.memoizedProps && f === e.memoizedState) ||
          (t.flags |= 1024),
        (r = !1));
  }
  return cl(e, t, n, r, s, i);
}
function cl(e, t, n, r, i, s) {
  Lh(e, t);
  var o = (t.flags & 128) !== 0;
  if (!r && !o) return (i && Wu(t, n, !1), pt(e, t, s));
  ((r = t.stateNode), (Og.current = t));
  var l =
    o && typeof n.getDerivedStateFromError != "function" ? null : r.render();
  return (
    (t.flags |= 1),
    e !== null && o
      ? ((t.child = Bn(t, e.child, null, s)), (t.child = Bn(t, null, l, s)))
      : ve(e, t, l, s),
    (t.memoizedState = r.state),
    i && Wu(t, n, !0),
    t.child
  );
}
function Mh(e) {
  var t = e.stateNode;
  (t.pendingContext
    ? $u(e, t.pendingContext, t.pendingContext !== t.context)
    : t.context && $u(e, t.context, !1),
    ha(e, t.containerInfo));
}
function ac(e, t, n, r, i) {
  return (bn(), la(i), (t.flags |= 256), ve(e, t, n, r), t.child);
}
var dl = {
  dehydrated: null,
  treeContext: null,
  retryLane: 0,
};
function fl(e) {
  return {
    baseLanes: e,
    cachePool: null,
    transitions: null,
  };
}
function Dh(e, t, n) {
  var r = t.pendingProps,
    i = K.current,
    s = !1,
    o = (t.flags & 128) !== 0,
    l;
  if (
    ((l = o) ||
      (l = e !== null && e.memoizedState === null ? !1 : (i & 2) !== 0),
    l
      ? ((s = !0), (t.flags &= -129))
      : (e === null || e.memoizedState !== null) && (i |= 1),
    O(K, i & 1),
    e === null)
  )
    return (
      il(t),
      (e = t.memoizedState),
      e !== null && ((e = e.dehydrated), e !== null)
        ? (t.mode & 1
            ? e.data === "$!"
              ? (t.lanes = 8)
              : (t.lanes = 1073741824)
            : (t.lanes = 1),
          null)
        : ((o = r.children),
          (e = r.fallback),
          s
            ? ((r = t.mode),
              (s = t.child),
              (o = {
                mode: "hidden",
                children: o,
              }),
              !(r & 1) && s !== null
                ? ((s.childLanes = 0), (s.pendingProps = o))
                : (s = _s(o, r, 0, null)),
              (e = nn(e, r, n, null)),
              (s.return = t),
              (e.return = t),
              (s.sibling = e),
              (t.child = s),
              (t.child.memoizedState = fl(n)),
              (t.memoizedState = dl),
              e)
            : Sa(t, o))
    );
  if (((i = e.memoizedState), i !== null && ((l = i.dehydrated), l !== null)))
    return bg(e, t, o, r, l, i, n);
  if (s) {
    ((s = r.fallback), (o = t.mode), (i = e.child), (l = i.sibling));
    var a = {
      mode: "hidden",
      children: r.children,
    };
    return (
      !(o & 1) && t.child !== i
        ? ((r = t.child),
          (r.childLanes = 0),
          (r.pendingProps = a),
          (t.deletions = null))
        : ((r = Rt(i, a)), (r.subtreeFlags = i.subtreeFlags & 14680064)),
      l !== null ? (s = Rt(l, s)) : ((s = nn(s, o, n, null)), (s.flags |= 2)),
      (s.return = t),
      (r.return = t),
      (r.sibling = s),
      (t.child = r),
      (r = s),
      (s = t.child),
      (o = e.child.memoizedState),
      (o =
        o === null
          ? fl(n)
          : {
              baseLanes: o.baseLanes | n,
              cachePool: null,
              transitions: o.transitions,
            }),
      (s.memoizedState = o),
      (s.childLanes = e.childLanes & ~n),
      (t.memoizedState = dl),
      r
    );
  }
  return (
    (s = e.child),
    (e = s.sibling),
    (r = Rt(s, {
      mode: "visible",
      children: r.children,
    })),
    !(t.mode & 1) && (r.lanes = n),
    (r.return = t),
    (r.sibling = null),
    e !== null &&
      ((n = t.deletions),
      n === null ? ((t.deletions = [e]), (t.flags |= 16)) : n.push(e)),
    (t.child = r),
    (t.memoizedState = null),
    r
  );
}
function Sa(e, t) {
  return (
    (t = _s(
      {
        mode: "visible",
        children: t,
      },
      e.mode,
      0,
      null,
    )),
    (t.return = e),
    (e.child = t)
  );
}
function ki(e, t, n, r) {
  return (
    r !== null && la(r),
    Bn(t, e.child, null, n),
    (e = Sa(t, t.pendingProps.children)),
    (e.flags |= 2),
    (t.memoizedState = null),
    e
  );
}
function bg(e, t, n, r, i, s, o) {
  if (n)
    return t.flags & 256
      ? ((t.flags &= -257), (r = po(Error(k(422)))), ki(e, t, o, r))
      : t.memoizedState !== null
        ? ((t.child = e.child), (t.flags |= 128), null)
        : ((s = r.fallback),
          (i = t.mode),
          (r = _s(
            {
              mode: "visible",
              children: r.children,
            },
            i,
            0,
            null,
          )),
          (s = nn(s, i, o, null)),
          (s.flags |= 2),
          (r.return = t),
          (s.return = t),
          (r.sibling = s),
          (t.child = r),
          t.mode & 1 && Bn(t, e.child, null, o),
          (t.child.memoizedState = fl(o)),
          (t.memoizedState = dl),
          s);
  if (!(t.mode & 1)) return ki(e, t, o, null);
  if (i.data === "$!") {
    if (((r = i.nextSibling && i.nextSibling.dataset), r)) var l = r.dgst;
    return (
      (r = l),
      (s = Error(k(419))),
      (r = po(s, r, void 0)),
      ki(e, t, o, r)
    );
  }
  if (((l = (o & e.childLanes) !== 0), Pe || l)) {
    if (((r = oe), r !== null)) {
      switch (o & -o) {
        case 4:
          i = 2;
          break;
        case 16:
          i = 8;
          break;
        case 64:
        case 128:
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
        case 67108864:
          i = 32;
          break;
        case 536870912:
          i = 268435456;
          break;
        default:
          i = 0;
      }
      ((i = i & (r.suspendedLanes | o) ? 0 : i),
        i !== 0 &&
          i !== s.retryLane &&
          ((s.retryLane = i), ht(e, i), Xe(r, e, i, -1)));
    }
    return (Aa(), (r = po(Error(k(421)))), ki(e, t, o, r));
  }
  return i.data === "$?"
    ? ((t.flags |= 128),
      (t.child = e.child),
      (t = qg.bind(null, e)),
      (i._reactRetry = t),
      null)
    : ((e = s.treeContext),
      (Ne = jt(i.nextSibling)),
      (je = t),
      (H = !0),
      (Ge = null),
      e !== null &&
        ((Fe[Ie++] = ot),
        (Fe[Ie++] = lt),
        (Fe[Ie++] = on),
        (ot = e.id),
        (lt = e.overflow),
        (on = t)),
      (t = Sa(t, r.children)),
      (t.flags |= 4096),
      t);
}
function uc(e, t, n) {
  e.lanes |= t;
  var r = e.alternate;
  (r !== null && (r.lanes |= t), sl(e.return, t, n));
}
function mo(e, t, n, r, i) {
  var s = e.memoizedState;
  s === null
    ? (e.memoizedState = {
        isBackwards: t,
        rendering: null,
        renderingStartTime: 0,
        last: r,
        tail: n,
        tailMode: i,
      })
    : ((s.isBackwards = t),
      (s.rendering = null),
      (s.renderingStartTime = 0),
      (s.last = r),
      (s.tail = n),
      (s.tailMode = i));
}
function Rh(e, t, n) {
  var r = t.pendingProps,
    i = r.revealOrder,
    s = r.tail;
  if ((ve(e, t, r.children, n), (r = K.current), r & 2))
    ((r = (r & 1) | 2), (t.flags |= 128));
  else {
    if (e !== null && e.flags & 128)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && uc(e, n, t);
        else if (e.tag === 19) uc(e, n, t);
        else if (e.child !== null) {
          ((e.child.return = e), (e = e.child));
          continue;
        }
        if (e === t) break e;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t) break e;
          e = e.return;
        }
        ((e.sibling.return = e.return), (e = e.sibling));
      }
    r &= 1;
  }
  if ((O(K, r), !(t.mode & 1))) t.memoizedState = null;
  else
    switch (i) {
      case "forwards":
        for (n = t.child, i = null; n !== null; )
          ((e = n.alternate),
            e !== null && os(e) === null && (i = n),
            (n = n.sibling));
        ((n = i),
          n === null
            ? ((i = t.child), (t.child = null))
            : ((i = n.sibling), (n.sibling = null)),
          mo(t, !1, i, n, s));
        break;
      case "backwards":
        for (n = null, i = t.child, t.child = null; i !== null; ) {
          if (((e = i.alternate), e !== null && os(e) === null)) {
            t.child = i;
            break;
          }
          ((e = i.sibling), (i.sibling = n), (n = i), (i = e));
        }
        mo(t, !0, n, null, s);
        break;
      case "together":
        mo(t, !1, null, null, void 0);
        break;
      default:
        t.memoizedState = null;
    }
  return t.child;
}
function Fi(e, t) {
  !(t.mode & 1) &&
    e !== null &&
    ((e.alternate = null), (t.alternate = null), (t.flags |= 2));
}
function pt(e, t, n) {
  if (
    (e !== null && (t.dependencies = e.dependencies),
    (an |= t.lanes),
    !(n & t.childLanes))
  )
    return null;
  if (e !== null && t.child !== e.child) throw Error(k(153));
  if (t.child !== null) {
    for (
      e = t.child, n = Rt(e, e.pendingProps), t.child = n, n.return = t;
      e.sibling !== null;
    )
      ((e = e.sibling),
        (n = n.sibling = Rt(e, e.pendingProps)),
        (n.return = t));
    n.sibling = null;
  }
  return t.child;
}
function Bg(e, t, n) {
  switch (t.tag) {
    case 3:
      (Mh(t), bn());
      break;
    case 5:
      sh(t);
      break;
    case 1:
      Ce(t.type) && es(t);
      break;
    case 4:
      ha(t, t.stateNode.containerInfo);
      break;
    case 10:
      var r = t.type._context,
        i = t.memoizedProps.value;
      (O(rs, r._currentValue), (r._currentValue = i));
      break;
    case 13:
      if (((r = t.memoizedState), r !== null))
        return r.dehydrated !== null
          ? (O(K, K.current & 1), (t.flags |= 128), null)
          : n & t.child.childLanes
            ? Dh(e, t, n)
            : (O(K, K.current & 1),
              (e = pt(e, t, n)),
              e !== null ? e.sibling : null);
      O(K, K.current & 1);
      break;
    case 19:
      if (((r = (n & t.childLanes) !== 0), e.flags & 128)) {
        if (r) return Rh(e, t, n);
        t.flags |= 128;
      }
      if (
        ((i = t.memoizedState),
        i !== null &&
          ((i.rendering = null), (i.tail = null), (i.lastEffect = null)),
        O(K, K.current),
        r)
      )
        break;
      return null;
    case 22:
    case 23:
      return ((t.lanes = 0), jh(e, t, n));
  }
  return pt(e, t, n);
}
var _h, hl, Vh, zh;
_h = function (e, t) {
  for (var n = t.child; n !== null; ) {
    if (n.tag === 5 || n.tag === 6) e.appendChild(n.stateNode);
    else if (n.tag !== 4 && n.child !== null) {
      ((n.child.return = n), (n = n.child));
      continue;
    }
    if (n === t) break;
    for (; n.sibling === null; ) {
      if (n.return === null || n.return === t) return;
      n = n.return;
    }
    ((n.sibling.return = n.return), (n = n.sibling));
  }
};
hl = function () {};
Vh = function (e, t, n, r) {
  var i = e.memoizedProps;
  if (i !== r) {
    ((e = t.stateNode), Jt(tt.current));
    var s = null;
    switch (n) {
      case "input":
        ((i = Vo(e, i)), (r = Vo(e, r)), (s = []));
        break;
      case "select":
        ((i = G({}, i, {
          value: void 0,
        })),
          (r = G({}, r, {
            value: void 0,
          })),
          (s = []));
        break;
      case "textarea":
        ((i = Io(e, i)), (r = Io(e, r)), (s = []));
        break;
      default:
        typeof i.onClick != "function" &&
          typeof r.onClick == "function" &&
          (e.onclick = Ji);
    }
    bo(n, r);
    var o;
    n = null;
    for (u in i)
      if (!r.hasOwnProperty(u) && i.hasOwnProperty(u) && i[u] != null)
        if (u === "style") {
          var l = i[u];
          for (o in l) l.hasOwnProperty(o) && (n || (n = {}), (n[o] = ""));
        } else
          u !== "dangerouslySetInnerHTML" &&
            u !== "children" &&
            u !== "suppressContentEditableWarning" &&
            u !== "suppressHydrationWarning" &&
            u !== "autoFocus" &&
            (jr.hasOwnProperty(u)
              ? s || (s = [])
              : (s = s || []).push(u, null));
    for (u in r) {
      var a = r[u];
      if (
        ((l = i != null ? i[u] : void 0),
        r.hasOwnProperty(u) && a !== l && (a != null || l != null))
      )
        if (u === "style")
          if (l) {
            for (o in l)
              !l.hasOwnProperty(o) ||
                (a && a.hasOwnProperty(o)) ||
                (n || (n = {}), (n[o] = ""));
            for (o in a)
              a.hasOwnProperty(o) &&
                l[o] !== a[o] &&
                (n || (n = {}), (n[o] = a[o]));
          } else (n || (s || (s = []), s.push(u, n)), (n = a));
        else
          u === "dangerouslySetInnerHTML"
            ? ((a = a ? a.__html : void 0),
              (l = l ? l.__html : void 0),
              a != null && l !== a && (s = s || []).push(u, a))
            : u === "children"
              ? (typeof a != "string" && typeof a != "number") ||
                (s = s || []).push(u, "" + a)
              : u !== "suppressContentEditableWarning" &&
                u !== "suppressHydrationWarning" &&
                (jr.hasOwnProperty(u)
                  ? (a != null && u === "onScroll" && b("scroll", e),
                    s || l === a || (s = []))
                  : (s = s || []).push(u, a));
    }
    n && (s = s || []).push("style", n);
    var u = s;
    (t.updateQueue = u) && (t.flags |= 4);
  }
};
zh = function (e, t, n, r) {
  n !== r && (t.flags |= 4);
};
function or(e, t) {
  if (!H)
    switch (e.tailMode) {
      case "hidden":
        t = e.tail;
        for (var n = null; t !== null; )
          (t.alternate !== null && (n = t), (t = t.sibling));
        n === null ? (e.tail = null) : (n.sibling = null);
        break;
      case "collapsed":
        n = e.tail;
        for (var r = null; n !== null; )
          (n.alternate !== null && (r = n), (n = n.sibling));
        r === null
          ? t || e.tail === null
            ? (e.tail = null)
            : (e.tail.sibling = null)
          : (r.sibling = null);
    }
}
function fe(e) {
  var t = e.alternate !== null && e.alternate.child === e.child,
    n = 0,
    r = 0;
  if (t)
    for (var i = e.child; i !== null; )
      ((n |= i.lanes | i.childLanes),
        (r |= i.subtreeFlags & 14680064),
        (r |= i.flags & 14680064),
        (i.return = e),
        (i = i.sibling));
  else
    for (i = e.child; i !== null; )
      ((n |= i.lanes | i.childLanes),
        (r |= i.subtreeFlags),
        (r |= i.flags),
        (i.return = e),
        (i = i.sibling));
  return ((e.subtreeFlags |= r), (e.childLanes = n), t);
}
function Ug(e, t, n) {
  var r = t.pendingProps;
  switch ((oa(t), t.tag)) {
    case 2:
    case 16:
    case 15:
    case 0:
    case 11:
    case 7:
    case 8:
    case 12:
    case 9:
    case 14:
      return (fe(t), null);
    case 1:
      return (Ce(t.type) && qi(), fe(t), null);
    case 3:
      return (
        (r = t.stateNode),
        Un(),
        B(Te),
        B(ge),
        ma(),
        r.pendingContext &&
          ((r.context = r.pendingContext), (r.pendingContext = null)),
        (e === null || e.child === null) &&
          (wi(t)
            ? (t.flags |= 4)
            : e === null ||
              (e.memoizedState.isDehydrated && !(t.flags & 256)) ||
              ((t.flags |= 1024), Ge !== null && (Sl(Ge), (Ge = null)))),
        hl(e, t),
        fe(t),
        null
      );
    case 5:
      pa(t);
      var i = Jt(Br.current);
      if (((n = t.type), e !== null && t.stateNode != null))
        (Vh(e, t, n, r, i),
          e.ref !== t.ref && ((t.flags |= 512), (t.flags |= 2097152)));
      else {
        if (!r) {
          if (t.stateNode === null) throw Error(k(166));
          return (fe(t), null);
        }
        if (((e = Jt(tt.current)), wi(t))) {
          ((r = t.stateNode), (n = t.type));
          var s = t.memoizedProps;
          switch (((r[qe] = t), (r[Or] = s), (e = (t.mode & 1) !== 0), n)) {
            case "dialog":
              (b("cancel", r), b("close", r));
              break;
            case "iframe":
            case "object":
            case "embed":
              b("load", r);
              break;
            case "video":
            case "audio":
              for (i = 0; i < fr.length; i++) b(fr[i], r);
              break;
            case "source":
              b("error", r);
              break;
            case "img":
            case "image":
            case "link":
              (b("error", r), b("load", r));
              break;
            case "details":
              b("toggle", r);
              break;
            case "input":
              (yu(r, s), b("invalid", r));
              break;
            case "select":
              ((r._wrapperState = {
                wasMultiple: !!s.multiple,
              }),
                b("invalid", r));
              break;
            case "textarea":
              (wu(r, s), b("invalid", r));
          }
          (bo(n, s), (i = null));
          for (var o in s)
            if (s.hasOwnProperty(o)) {
              var l = s[o];
              o === "children"
                ? typeof l == "string"
                  ? r.textContent !== l &&
                    (s.suppressHydrationWarning !== !0 &&
                      xi(r.textContent, l, e),
                    (i = ["children", l]))
                  : typeof l == "number" &&
                    r.textContent !== "" + l &&
                    (s.suppressHydrationWarning !== !0 &&
                      xi(r.textContent, l, e),
                    (i = ["children", "" + l]))
                : jr.hasOwnProperty(o) &&
                  l != null &&
                  o === "onScroll" &&
                  b("scroll", r);
            }
          switch (n) {
            case "input":
              (di(r), xu(r, s, !0));
              break;
            case "textarea":
              (di(r), Su(r));
              break;
            case "select":
            case "option":
              break;
            default:
              typeof s.onClick == "function" && (r.onclick = Ji);
          }
          ((r = i), (t.updateQueue = r), r !== null && (t.flags |= 4));
        } else {
          ((o = i.nodeType === 9 ? i : i.ownerDocument),
            e === "http://www.w3.org/1999/xhtml" && (e = cf(n)),
            e === "http://www.w3.org/1999/xhtml"
              ? n === "script"
                ? ((e = o.createElement("div")),
                  (e.innerHTML = "<script><\/script>"),
                  (e = e.removeChild(e.firstChild)))
                : typeof r.is == "string"
                  ? (e = o.createElement(n, {
                      is: r.is,
                    }))
                  : ((e = o.createElement(n)),
                    n === "select" &&
                      ((o = e),
                      r.multiple
                        ? (o.multiple = !0)
                        : r.size && (o.size = r.size)))
              : (e = o.createElementNS(e, n)),
            (e[qe] = t),
            (e[Or] = r),
            _h(e, t, !1, !1),
            (t.stateNode = e));
          e: {
            switch (((o = Bo(n, r)), n)) {
              case "dialog":
                (b("cancel", e), b("close", e), (i = r));
                break;
              case "iframe":
              case "object":
              case "embed":
                (b("load", e), (i = r));
                break;
              case "video":
              case "audio":
                for (i = 0; i < fr.length; i++) b(fr[i], e);
                i = r;
                break;
              case "source":
                (b("error", e), (i = r));
                break;
              case "img":
              case "image":
              case "link":
                (b("error", e), b("load", e), (i = r));
                break;
              case "details":
                (b("toggle", e), (i = r));
                break;
              case "input":
                (yu(e, r), (i = Vo(e, r)), b("invalid", e));
                break;
              case "option":
                i = r;
                break;
              case "select":
                ((e._wrapperState = {
                  wasMultiple: !!r.multiple,
                }),
                  (i = G({}, r, {
                    value: void 0,
                  })),
                  b("invalid", e));
                break;
              case "textarea":
                (wu(e, r), (i = Io(e, r)), b("invalid", e));
                break;
              default:
                i = r;
            }
            (bo(n, i), (l = i));
            for (s in l)
              if (l.hasOwnProperty(s)) {
                var a = l[s];
                s === "style"
                  ? hf(e, a)
                  : s === "dangerouslySetInnerHTML"
                    ? ((a = a ? a.__html : void 0), a != null && df(e, a))
                    : s === "children"
                      ? typeof a == "string"
                        ? (n !== "textarea" || a !== "") && Lr(e, a)
                        : typeof a == "number" && Lr(e, "" + a)
                      : s !== "suppressContentEditableWarning" &&
                        s !== "suppressHydrationWarning" &&
                        s !== "autoFocus" &&
                        (jr.hasOwnProperty(s)
                          ? a != null && s === "onScroll" && b("scroll", e)
                          : a != null && $l(e, s, a, o));
              }
            switch (n) {
              case "input":
                (di(e), xu(e, r, !1));
                break;
              case "textarea":
                (di(e), Su(e));
                break;
              case "option":
                r.value != null && e.setAttribute("value", "" + _t(r.value));
                break;
              case "select":
                ((e.multiple = !!r.multiple),
                  (s = r.value),
                  s != null
                    ? Mn(e, !!r.multiple, s, !1)
                    : r.defaultValue != null &&
                      Mn(e, !!r.multiple, r.defaultValue, !0));
                break;
              default:
                typeof i.onClick == "function" && (e.onclick = Ji);
            }
            switch (n) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                r = !!r.autoFocus;
                break e;
              case "img":
                r = !0;
                break e;
              default:
                r = !1;
            }
          }
          r && (t.flags |= 4);
        }
        t.ref !== null && ((t.flags |= 512), (t.flags |= 2097152));
      }
      return (fe(t), null);
    case 6:
      if (e && t.stateNode != null) zh(e, t, e.memoizedProps, r);
      else {
        if (typeof r != "string" && t.stateNode === null) throw Error(k(166));
        if (((n = Jt(Br.current)), Jt(tt.current), wi(t))) {
          if (
            ((r = t.stateNode),
            (n = t.memoizedProps),
            (r[qe] = t),
            (s = r.nodeValue !== n) && ((e = je), e !== null))
          )
            switch (e.tag) {
              case 3:
                xi(r.nodeValue, n, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 &&
                  xi(r.nodeValue, n, (e.mode & 1) !== 0);
            }
          s && (t.flags |= 4);
        } else
          ((r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r)),
            (r[qe] = t),
            (t.stateNode = r));
      }
      return (fe(t), null);
    case 13:
      if (
        (B(K),
        (r = t.memoizedState),
        e === null ||
          (e.memoizedState !== null && e.memoizedState.dehydrated !== null))
      ) {
        if (H && Ne !== null && t.mode & 1 && !(t.flags & 128))
          (eh(), bn(), (t.flags |= 98560), (s = !1));
        else if (((s = wi(t)), r !== null && r.dehydrated !== null)) {
          if (e === null) {
            if (!s) throw Error(k(318));
            if (
              ((s = t.memoizedState),
              (s = s !== null ? s.dehydrated : null),
              !s)
            )
              throw Error(k(317));
            s[qe] = t;
          } else
            (bn(),
              !(t.flags & 128) && (t.memoizedState = null),
              (t.flags |= 4));
          (fe(t), (s = !1));
        } else (Ge !== null && (Sl(Ge), (Ge = null)), (s = !0));
        if (!s) return t.flags & 65536 ? t : null;
      }
      return t.flags & 128
        ? ((t.lanes = n), t)
        : ((r = r !== null),
          r !== (e !== null && e.memoizedState !== null) &&
            r &&
            ((t.child.flags |= 8192),
            t.mode & 1 &&
              (e === null || K.current & 1 ? ne === 0 && (ne = 3) : Aa())),
          t.updateQueue !== null && (t.flags |= 4),
          fe(t),
          null);
    case 4:
      return (
        Un(),
        hl(e, t),
        e === null && Fr(t.stateNode.containerInfo),
        fe(t),
        null
      );
    case 10:
      return (ca(t.type._context), fe(t), null);
    case 17:
      return (Ce(t.type) && qi(), fe(t), null);
    case 19:
      if ((B(K), (s = t.memoizedState), s === null)) return (fe(t), null);
      if (((r = (t.flags & 128) !== 0), (o = s.rendering), o === null))
        if (r) or(s, !1);
        else {
          if (ne !== 0 || (e !== null && e.flags & 128))
            for (e = t.child; e !== null; ) {
              if (((o = os(e)), o !== null)) {
                for (
                  t.flags |= 128,
                    or(s, !1),
                    r = o.updateQueue,
                    r !== null && ((t.updateQueue = r), (t.flags |= 4)),
                    t.subtreeFlags = 0,
                    r = n,
                    n = t.child;
                  n !== null;
                )
                  ((s = n),
                    (e = r),
                    (s.flags &= 14680066),
                    (o = s.alternate),
                    o === null
                      ? ((s.childLanes = 0),
                        (s.lanes = e),
                        (s.child = null),
                        (s.subtreeFlags = 0),
                        (s.memoizedProps = null),
                        (s.memoizedState = null),
                        (s.updateQueue = null),
                        (s.dependencies = null),
                        (s.stateNode = null))
                      : ((s.childLanes = o.childLanes),
                        (s.lanes = o.lanes),
                        (s.child = o.child),
                        (s.subtreeFlags = 0),
                        (s.deletions = null),
                        (s.memoizedProps = o.memoizedProps),
                        (s.memoizedState = o.memoizedState),
                        (s.updateQueue = o.updateQueue),
                        (s.type = o.type),
                        (e = o.dependencies),
                        (s.dependencies =
                          e === null
                            ? null
                            : {
                                lanes: e.lanes,
                                firstContext: e.firstContext,
                              })),
                    (n = n.sibling));
                return (O(K, (K.current & 1) | 2), t.child);
              }
              e = e.sibling;
            }
          s.tail !== null &&
            J() > Kn &&
            ((t.flags |= 128), (r = !0), or(s, !1), (t.lanes = 4194304));
        }
      else {
        if (!r)
          if (((e = os(o)), e !== null)) {
            if (
              ((t.flags |= 128),
              (r = !0),
              (n = e.updateQueue),
              n !== null && ((t.updateQueue = n), (t.flags |= 4)),
              or(s, !0),
              s.tail === null && s.tailMode === "hidden" && !o.alternate && !H)
            )
              return (fe(t), null);
          } else
            2 * J() - s.renderingStartTime > Kn &&
              n !== 1073741824 &&
              ((t.flags |= 128), (r = !0), or(s, !1), (t.lanes = 4194304));
        s.isBackwards
          ? ((o.sibling = t.child), (t.child = o))
          : ((n = s.last),
            n !== null ? (n.sibling = o) : (t.child = o),
            (s.last = o));
      }
      return s.tail !== null
        ? ((t = s.tail),
          (s.rendering = t),
          (s.tail = t.sibling),
          (s.renderingStartTime = J()),
          (t.sibling = null),
          (n = K.current),
          O(K, r ? (n & 1) | 2 : n & 1),
          t)
        : (fe(t), null);
    case 22:
    case 23:
      return (
        Ea(),
        (r = t.memoizedState !== null),
        e !== null && (e.memoizedState !== null) !== r && (t.flags |= 8192),
        r && t.mode & 1
          ? Ae & 1073741824 && (fe(t), t.subtreeFlags & 6 && (t.flags |= 8192))
          : fe(t),
        null
      );
    case 24:
      return null;
    case 25:
      return null;
  }
  throw Error(k(156, t.tag));
}
function Hg(e, t) {
  switch ((oa(t), t.tag)) {
    case 1:
      return (
        Ce(t.type) && qi(),
        (e = t.flags),
        e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
      );
    case 3:
      return (
        Un(),
        B(Te),
        B(ge),
        ma(),
        (e = t.flags),
        e & 65536 && !(e & 128) ? ((t.flags = (e & -65537) | 128), t) : null
      );
    case 5:
      return (pa(t), null);
    case 13:
      if ((B(K), (e = t.memoizedState), e !== null && e.dehydrated !== null)) {
        if (t.alternate === null) throw Error(k(340));
        bn();
      }
      return (
        (e = t.flags),
        e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
      );
    case 19:
      return (B(K), null);
    case 4:
      return (Un(), null);
    case 10:
      return (ca(t.type._context), null);
    case 22:
    case 23:
      return (Ea(), null);
    case 24:
      return null;
    default:
      return null;
  }
}
var Pi = !1,
  pe = !1,
  Kg = typeof WeakSet == "function" ? WeakSet : Set,
  N = null;
function Tn(e, t) {
  var n = e.ref;
  if (n !== null)
    if (typeof n == "function")
      try {
        n(null);
      } catch (r) {
        X(e, t, r);
      }
    else n.current = null;
}
function pl(e, t, n) {
  try {
    n();
  } catch (r) {
    X(e, t, r);
  }
}
var cc = !1;
function $g(e, t) {
  if (((Zo = Xi), (e = Bf()), ia(e))) {
    if ("selectionStart" in e)
      var n = {
        start: e.selectionStart,
        end: e.selectionEnd,
      };
    else
      e: {
        n = ((n = e.ownerDocument) && n.defaultView) || window;
        var r = n.getSelection && n.getSelection();
        if (r && r.rangeCount !== 0) {
          n = r.anchorNode;
          var i = r.anchorOffset,
            s = r.focusNode;
          r = r.focusOffset;
          try {
            (n.nodeType, s.nodeType);
          } catch {
            n = null;
            break e;
          }
          var o = 0,
            l = -1,
            a = -1,
            u = 0,
            c = 0,
            d = e,
            f = null;
          t: for (;;) {
            for (
              var v;
              d !== n || (i !== 0 && d.nodeType !== 3) || (l = o + i),
                d !== s || (r !== 0 && d.nodeType !== 3) || (a = o + r),
                d.nodeType === 3 && (o += d.nodeValue.length),
                (v = d.firstChild) !== null;
            )
              ((f = d), (d = v));
            for (;;) {
              if (d === e) break t;
              if (
                (f === n && ++u === i && (l = o),
                f === s && ++c === r && (a = o),
                (v = d.nextSibling) !== null)
              )
                break;
              ((d = f), (f = d.parentNode));
            }
            d = v;
          }
          n =
            l === -1 || a === -1
              ? null
              : {
                  start: l,
                  end: a,
                };
        } else n = null;
      }
    n = n || {
      start: 0,
      end: 0,
    };
  } else n = null;
  for (
    Jo = {
      focusedElem: e,
      selectionRange: n,
    },
      Xi = !1,
      N = t;
    N !== null;
  )
    if (((t = N), (e = t.child), (t.subtreeFlags & 1028) !== 0 && e !== null))
      ((e.return = t), (N = e));
    else
      for (; N !== null; ) {
        t = N;
        try {
          var y = t.alternate;
          if (t.flags & 1024)
            switch (t.tag) {
              case 0:
              case 11:
              case 15:
                break;
              case 1:
                if (y !== null) {
                  var x = y.memoizedProps,
                    T = y.memoizedState,
                    m = t.stateNode,
                    h = m.getSnapshotBeforeUpdate(
                      t.elementType === t.type ? x : $e(t.type, x),
                      T,
                    );
                  m.__reactInternalSnapshotBeforeUpdate = h;
                }
                break;
              case 3:
                var g = t.stateNode.containerInfo;
                g.nodeType === 1
                  ? (g.textContent = "")
                  : g.nodeType === 9 &&
                    g.documentElement &&
                    g.removeChild(g.documentElement);
                break;
              case 5:
              case 6:
              case 4:
              case 17:
                break;
              default:
                throw Error(k(163));
            }
        } catch (w) {
          X(t, t.return, w);
        }
        if (((e = t.sibling), e !== null)) {
          ((e.return = t.return), (N = e));
          break;
        }
        N = t.return;
      }
  return ((y = cc), (cc = !1), y);
}
function kr(e, t, n) {
  var r = t.updateQueue;
  if (((r = r !== null ? r.lastEffect : null), r !== null)) {
    var i = (r = r.next);
    do {
      if ((i.tag & e) === e) {
        var s = i.destroy;
        ((i.destroy = void 0), s !== void 0 && pl(t, n, s));
      }
      i = i.next;
    } while (i !== r);
  }
}
function Ds(e, t) {
  if (
    ((t = t.updateQueue), (t = t !== null ? t.lastEffect : null), t !== null)
  ) {
    var n = (t = t.next);
    do {
      if ((n.tag & e) === e) {
        var r = n.create;
        n.destroy = r();
      }
      n = n.next;
    } while (n !== t);
  }
}
function ml(e) {
  var t = e.ref;
  if (t !== null) {
    var n = e.stateNode;
    switch (e.tag) {
      case 5:
        e = n;
        break;
      default:
        e = n;
    }
    typeof t == "function" ? t(e) : (t.current = e);
  }
}
function Fh(e) {
  var t = e.alternate;
  (t !== null && ((e.alternate = null), Fh(t)),
    (e.child = null),
    (e.deletions = null),
    (e.sibling = null),
    e.tag === 5 &&
      ((t = e.stateNode),
      t !== null &&
        (delete t[qe], delete t[Or], delete t[tl], delete t[Ag], delete t[Ng])),
    (e.stateNode = null),
    (e.return = null),
    (e.dependencies = null),
    (e.memoizedProps = null),
    (e.memoizedState = null),
    (e.pendingProps = null),
    (e.stateNode = null),
    (e.updateQueue = null));
}
function Ih(e) {
  return e.tag === 5 || e.tag === 3 || e.tag === 4;
}
function dc(e) {
  e: for (;;) {
    for (; e.sibling === null; ) {
      if (e.return === null || Ih(e.return)) return null;
      e = e.return;
    }
    for (
      e.sibling.return = e.return, e = e.sibling;
      e.tag !== 5 && e.tag !== 6 && e.tag !== 18;
    ) {
      if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
      ((e.child.return = e), (e = e.child));
    }
    if (!(e.flags & 2)) return e.stateNode;
  }
}
function gl(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6)
    ((e = e.stateNode),
      t
        ? n.nodeType === 8
          ? n.parentNode.insertBefore(e, t)
          : n.insertBefore(e, t)
        : (n.nodeType === 8
            ? ((t = n.parentNode), t.insertBefore(e, n))
            : ((t = n), t.appendChild(e)),
          (n = n._reactRootContainer),
          n != null || t.onclick !== null || (t.onclick = Ji)));
  else if (r !== 4 && ((e = e.child), e !== null))
    for (gl(e, t, n), e = e.sibling; e !== null; )
      (gl(e, t, n), (e = e.sibling));
}
function vl(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6)
    ((e = e.stateNode), t ? n.insertBefore(e, t) : n.appendChild(e));
  else if (r !== 4 && ((e = e.child), e !== null))
    for (vl(e, t, n), e = e.sibling; e !== null; )
      (vl(e, t, n), (e = e.sibling));
}
var le = null,
  We = !1;
function yt(e, t, n) {
  for (n = n.child; n !== null; ) (Oh(e, t, n), (n = n.sibling));
}
function Oh(e, t, n) {
  if (et && typeof et.onCommitFiberUnmount == "function")
    try {
      et.onCommitFiberUnmount(Ts, n);
    } catch {}
  switch (n.tag) {
    case 5:
      pe || Tn(n, t);
    case 6:
      var r = le,
        i = We;
      ((le = null),
        yt(e, t, n),
        (le = r),
        (We = i),
        le !== null &&
          (We
            ? ((e = le),
              (n = n.stateNode),
              e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n))
            : le.removeChild(n.stateNode)));
      break;
    case 18:
      le !== null &&
        (We
          ? ((e = le),
            (n = n.stateNode),
            e.nodeType === 8
              ? lo(e.parentNode, n)
              : e.nodeType === 1 && lo(e, n),
            _r(e))
          : lo(le, n.stateNode));
      break;
    case 4:
      ((r = le),
        (i = We),
        (le = n.stateNode.containerInfo),
        (We = !0),
        yt(e, t, n),
        (le = r),
        (We = i));
      break;
    case 0:
    case 11:
    case 14:
    case 15:
      if (
        !pe &&
        ((r = n.updateQueue), r !== null && ((r = r.lastEffect), r !== null))
      ) {
        i = r = r.next;
        do {
          var s = i,
            o = s.destroy;
          ((s = s.tag),
            o !== void 0 && (s & 2 || s & 4) && pl(n, t, o),
            (i = i.next));
        } while (i !== r);
      }
      yt(e, t, n);
      break;
    case 1:
      if (
        !pe &&
        (Tn(n, t),
        (r = n.stateNode),
        typeof r.componentWillUnmount == "function")
      )
        try {
          ((r.props = n.memoizedProps),
            (r.state = n.memoizedState),
            r.componentWillUnmount());
        } catch (l) {
          X(n, t, l);
        }
      yt(e, t, n);
      break;
    case 21:
      yt(e, t, n);
      break;
    case 22:
      n.mode & 1
        ? ((pe = (r = pe) || n.memoizedState !== null), yt(e, t, n), (pe = r))
        : yt(e, t, n);
      break;
    default:
      yt(e, t, n);
  }
}
function fc(e) {
  var t = e.updateQueue;
  if (t !== null) {
    e.updateQueue = null;
    var n = e.stateNode;
    (n === null && (n = e.stateNode = new Kg()),
      t.forEach(function (r) {
        var i = ev.bind(null, e, r);
        n.has(r) || (n.add(r), r.then(i, i));
      }));
  }
}
function He(e, t) {
  var n = t.deletions;
  if (n !== null)
    for (var r = 0; r < n.length; r++) {
      var i = n[r];
      try {
        var s = e,
          o = t,
          l = o;
        e: for (; l !== null; ) {
          switch (l.tag) {
            case 5:
              ((le = l.stateNode), (We = !1));
              break e;
            case 3:
              ((le = l.stateNode.containerInfo), (We = !0));
              break e;
            case 4:
              ((le = l.stateNode.containerInfo), (We = !0));
              break e;
          }
          l = l.return;
        }
        if (le === null) throw Error(k(160));
        (Oh(s, o, i), (le = null), (We = !1));
        var a = i.alternate;
        (a !== null && (a.return = null), (i.return = null));
      } catch (u) {
        X(i, t, u);
      }
    }
  if (t.subtreeFlags & 12854)
    for (t = t.child; t !== null; ) (bh(t, e), (t = t.sibling));
}
function bh(e, t) {
  var n = e.alternate,
    r = e.flags;
  switch (e.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
      if ((He(t, e), Ze(e), r & 4)) {
        try {
          (kr(3, e, e.return), Ds(3, e));
        } catch (x) {
          X(e, e.return, x);
        }
        try {
          kr(5, e, e.return);
        } catch (x) {
          X(e, e.return, x);
        }
      }
      break;
    case 1:
      (He(t, e), Ze(e), r & 512 && n !== null && Tn(n, n.return));
      break;
    case 5:
      if (
        (He(t, e),
        Ze(e),
        r & 512 && n !== null && Tn(n, n.return),
        e.flags & 32)
      ) {
        var i = e.stateNode;
        try {
          Lr(i, "");
        } catch (x) {
          X(e, e.return, x);
        }
      }
      if (r & 4 && ((i = e.stateNode), i != null)) {
        var s = e.memoizedProps,
          o = n !== null ? n.memoizedProps : s,
          l = e.type,
          a = e.updateQueue;
        if (((e.updateQueue = null), a !== null))
          try {
            (l === "input" && s.type === "radio" && s.name != null && af(i, s),
              Bo(l, o));
            var u = Bo(l, s);
            for (o = 0; o < a.length; o += 2) {
              var c = a[o],
                d = a[o + 1];
              c === "style"
                ? hf(i, d)
                : c === "dangerouslySetInnerHTML"
                  ? df(i, d)
                  : c === "children"
                    ? Lr(i, d)
                    : $l(i, c, d, u);
            }
            switch (l) {
              case "input":
                zo(i, s);
                break;
              case "textarea":
                uf(i, s);
                break;
              case "select":
                var f = i._wrapperState.wasMultiple;
                i._wrapperState.wasMultiple = !!s.multiple;
                var v = s.value;
                v != null
                  ? Mn(i, !!s.multiple, v, !1)
                  : f !== !!s.multiple &&
                    (s.defaultValue != null
                      ? Mn(i, !!s.multiple, s.defaultValue, !0)
                      : Mn(i, !!s.multiple, s.multiple ? [] : "", !1));
            }
            i[Or] = s;
          } catch (x) {
            X(e, e.return, x);
          }
      }
      break;
    case 6:
      if ((He(t, e), Ze(e), r & 4)) {
        if (e.stateNode === null) throw Error(k(162));
        ((i = e.stateNode), (s = e.memoizedProps));
        try {
          i.nodeValue = s;
        } catch (x) {
          X(e, e.return, x);
        }
      }
      break;
    case 3:
      if (
        (He(t, e), Ze(e), r & 4 && n !== null && n.memoizedState.isDehydrated)
      )
        try {
          _r(t.containerInfo);
        } catch (x) {
          X(e, e.return, x);
        }
      break;
    case 4:
      (He(t, e), Ze(e));
      break;
    case 13:
      (He(t, e),
        Ze(e),
        (i = e.child),
        i.flags & 8192 &&
          ((s = i.memoizedState !== null),
          (i.stateNode.isHidden = s),
          !s ||
            (i.alternate !== null && i.alternate.memoizedState !== null) ||
            (Ta = J())),
        r & 4 && fc(e));
      break;
    case 22:
      if (
        ((c = n !== null && n.memoizedState !== null),
        e.mode & 1 ? ((pe = (u = pe) || c), He(t, e), (pe = u)) : He(t, e),
        Ze(e),
        r & 8192)
      ) {
        if (
          ((u = e.memoizedState !== null),
          (e.stateNode.isHidden = u) && !c && e.mode & 1)
        )
          for (N = e, c = e.child; c !== null; ) {
            for (d = N = c; N !== null; ) {
              switch (((f = N), (v = f.child), f.tag)) {
                case 0:
                case 11:
                case 14:
                case 15:
                  kr(4, f, f.return);
                  break;
                case 1:
                  Tn(f, f.return);
                  var y = f.stateNode;
                  if (typeof y.componentWillUnmount == "function") {
                    ((r = f), (n = f.return));
                    try {
                      ((t = r),
                        (y.props = t.memoizedProps),
                        (y.state = t.memoizedState),
                        y.componentWillUnmount());
                    } catch (x) {
                      X(r, n, x);
                    }
                  }
                  break;
                case 5:
                  Tn(f, f.return);
                  break;
                case 22:
                  if (f.memoizedState !== null) {
                    pc(d);
                    continue;
                  }
              }
              v !== null ? ((v.return = f), (N = v)) : pc(d);
            }
            c = c.sibling;
          }
        e: for (c = null, d = e; ; ) {
          if (d.tag === 5) {
            if (c === null) {
              c = d;
              try {
                ((i = d.stateNode),
                  u
                    ? ((s = i.style),
                      typeof s.setProperty == "function"
                        ? s.setProperty("display", "none", "important")
                        : (s.display = "none"))
                    : ((l = d.stateNode),
                      (a = d.memoizedProps.style),
                      (o =
                        a != null && a.hasOwnProperty("display")
                          ? a.display
                          : null),
                      (l.style.display = ff("display", o))));
              } catch (x) {
                X(e, e.return, x);
              }
            }
          } else if (d.tag === 6) {
            if (c === null)
              try {
                d.stateNode.nodeValue = u ? "" : d.memoizedProps;
              } catch (x) {
                X(e, e.return, x);
              }
          } else if (
            ((d.tag !== 22 && d.tag !== 23) ||
              d.memoizedState === null ||
              d === e) &&
            d.child !== null
          ) {
            ((d.child.return = d), (d = d.child));
            continue;
          }
          if (d === e) break e;
          for (; d.sibling === null; ) {
            if (d.return === null || d.return === e) break e;
            (c === d && (c = null), (d = d.return));
          }
          (c === d && (c = null),
            (d.sibling.return = d.return),
            (d = d.sibling));
        }
      }
      break;
    case 19:
      (He(t, e), Ze(e), r & 4 && fc(e));
      break;
    case 21:
      break;
    default:
      (He(t, e), Ze(e));
  }
}
function Ze(e) {
  var t = e.flags;
  if (t & 2) {
    try {
      e: {
        for (var n = e.return; n !== null; ) {
          if (Ih(n)) {
            var r = n;
            break e;
          }
          n = n.return;
        }
        throw Error(k(160));
      }
      switch (r.tag) {
        case 5:
          var i = r.stateNode;
          r.flags & 32 && (Lr(i, ""), (r.flags &= -33));
          var s = dc(e);
          vl(e, s, i);
          break;
        case 3:
        case 4:
          var o = r.stateNode.containerInfo,
            l = dc(e);
          gl(e, l, o);
          break;
        default:
          throw Error(k(161));
      }
    } catch (a) {
      X(e, e.return, a);
    }
    e.flags &= -3;
  }
  t & 4096 && (e.flags &= -4097);
}
function Wg(e, t, n) {
  ((N = e), Bh(e));
}
function Bh(e, t, n) {
  for (var r = (e.mode & 1) !== 0; N !== null; ) {
    var i = N,
      s = i.child;
    if (i.tag === 22 && r) {
      var o = i.memoizedState !== null || Pi;
      if (!o) {
        var l = i.alternate,
          a = (l !== null && l.memoizedState !== null) || pe;
        l = Pi;
        var u = pe;
        if (((Pi = o), (pe = a) && !u))
          for (N = i; N !== null; )
            ((o = N),
              (a = o.child),
              o.tag === 22 && o.memoizedState !== null
                ? mc(i)
                : a !== null
                  ? ((a.return = o), (N = a))
                  : mc(i));
        for (; s !== null; ) ((N = s), Bh(s), (s = s.sibling));
        ((N = i), (Pi = l), (pe = u));
      }
      hc(e);
    } else
      i.subtreeFlags & 8772 && s !== null ? ((s.return = i), (N = s)) : hc(e);
  }
}
function hc(e) {
  for (; N !== null; ) {
    var t = N;
    if (t.flags & 8772) {
      var n = t.alternate;
      try {
        if (t.flags & 8772)
          switch (t.tag) {
            case 0:
            case 11:
            case 15:
              pe || Ds(5, t);
              break;
            case 1:
              var r = t.stateNode;
              if (t.flags & 4 && !pe)
                if (n === null) r.componentDidMount();
                else {
                  var i =
                    t.elementType === t.type
                      ? n.memoizedProps
                      : $e(t.type, n.memoizedProps);
                  r.componentDidUpdate(
                    i,
                    n.memoizedState,
                    r.__reactInternalSnapshotBeforeUpdate,
                  );
                }
              var s = t.updateQueue;
              s !== null && Zu(t, s, r);
              break;
            case 3:
              var o = t.updateQueue;
              if (o !== null) {
                if (((n = null), t.child !== null))
                  switch (t.child.tag) {
                    case 5:
                      n = t.child.stateNode;
                      break;
                    case 1:
                      n = t.child.stateNode;
                  }
                Zu(t, o, n);
              }
              break;
            case 5:
              var l = t.stateNode;
              if (n === null && t.flags & 4) {
                n = l;
                var a = t.memoizedProps;
                switch (t.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    a.autoFocus && n.focus();
                    break;
                  case "img":
                    a.src && (n.src = a.src);
                }
              }
              break;
            case 6:
              break;
            case 4:
              break;
            case 12:
              break;
            case 13:
              if (t.memoizedState === null) {
                var u = t.alternate;
                if (u !== null) {
                  var c = u.memoizedState;
                  if (c !== null) {
                    var d = c.dehydrated;
                    d !== null && _r(d);
                  }
                }
              }
              break;
            case 19:
            case 17:
            case 21:
            case 22:
            case 23:
            case 25:
              break;
            default:
              throw Error(k(163));
          }
        pe || (t.flags & 512 && ml(t));
      } catch (f) {
        X(t, t.return, f);
      }
    }
    if (t === e) {
      N = null;
      break;
    }
    if (((n = t.sibling), n !== null)) {
      ((n.return = t.return), (N = n));
      break;
    }
    N = t.return;
  }
}
function pc(e) {
  for (; N !== null; ) {
    var t = N;
    if (t === e) {
      N = null;
      break;
    }
    var n = t.sibling;
    if (n !== null) {
      ((n.return = t.return), (N = n));
      break;
    }
    N = t.return;
  }
}
function mc(e) {
  for (; N !== null; ) {
    var t = N;
    try {
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          var n = t.return;
          try {
            Ds(4, t);
          } catch (a) {
            X(t, n, a);
          }
          break;
        case 1:
          var r = t.stateNode;
          if (typeof r.componentDidMount == "function") {
            var i = t.return;
            try {
              r.componentDidMount();
            } catch (a) {
              X(t, i, a);
            }
          }
          var s = t.return;
          try {
            ml(t);
          } catch (a) {
            X(t, s, a);
          }
          break;
        case 5:
          var o = t.return;
          try {
            ml(t);
          } catch (a) {
            X(t, o, a);
          }
      }
    } catch (a) {
      X(t, t.return, a);
    }
    if (t === e) {
      N = null;
      break;
    }
    var l = t.sibling;
    if (l !== null) {
      ((l.return = t.return), (N = l));
      break;
    }
    N = t.return;
  }
}
var Gg = Math.ceil,
  us = gt.ReactCurrentDispatcher,
  ka = gt.ReactCurrentOwner,
  be = gt.ReactCurrentBatchConfig,
  F = 0,
  oe = null,
  q = null,
  ue = 0,
  Ae = 0,
  Cn = Ot(0),
  ne = 0,
  $r = null,
  an = 0,
  Rs = 0,
  Pa = 0,
  Pr = null,
  ke = null,
  Ta = 0,
  Kn = 1 / 0,
  it = null,
  cs = !1,
  yl = null,
  Mt = null,
  Ti = !1,
  Ct = null,
  ds = 0,
  Tr = 0,
  xl = null,
  Ii = -1,
  Oi = 0;
function ye() {
  return F & 6 ? J() : Ii !== -1 ? Ii : (Ii = J());
}
function Dt(e) {
  return e.mode & 1
    ? F & 2 && ue !== 0
      ? ue & -ue
      : Lg.transition !== null
        ? (Oi === 0 && (Oi = Cf()), Oi)
        : ((e = I),
          e !== 0 || ((e = window.event), (e = e === void 0 ? 16 : Df(e.type))),
          e)
    : 1;
}
function Xe(e, t, n, r) {
  if (50 < Tr) throw ((Tr = 0), (xl = null), Error(k(185)));
  (Jr(e, n, r),
    (!(F & 2) || e !== oe) &&
      (e === oe && (!(F & 2) && (Rs |= n), ne === 4 && Pt(e, ue)),
      Ee(e, r),
      n === 1 && F === 0 && !(t.mode & 1) && ((Kn = J() + 500), js && bt())));
}
function Ee(e, t) {
  var n = e.callbackNode;
  L0(e, t);
  var r = Qi(e, e === oe ? ue : 0);
  if (r === 0)
    (n !== null && Tu(n), (e.callbackNode = null), (e.callbackPriority = 0));
  else if (((t = r & -r), e.callbackPriority !== t)) {
    if ((n != null && Tu(n), t === 1))
      (e.tag === 0 ? jg(gc.bind(null, e)) : Zf(gc.bind(null, e)),
        Cg(function () {
          !(F & 6) && bt();
        }),
        (n = null));
    else {
      switch (Ef(r)) {
        case 1:
          n = Yl;
          break;
        case 4:
          n = Pf;
          break;
        case 16:
          n = Gi;
          break;
        case 536870912:
          n = Tf;
          break;
        default:
          n = Gi;
      }
      n = Xh(n, Uh.bind(null, e));
    }
    ((e.callbackPriority = t), (e.callbackNode = n));
  }
}
function Uh(e, t) {
  if (((Ii = -1), (Oi = 0), F & 6)) throw Error(k(327));
  var n = e.callbackNode;
  if (zn() && e.callbackNode !== n) return null;
  var r = Qi(e, e === oe ? ue : 0);
  if (r === 0) return null;
  if (r & 30 || r & e.expiredLanes || t) t = fs(e, r);
  else {
    t = r;
    var i = F;
    F |= 2;
    var s = Kh();
    (oe !== e || ue !== t) && ((it = null), (Kn = J() + 500), tn(e, t));
    do
      try {
        Yg();
        break;
      } catch (l) {
        Hh(e, l);
      }
    while (!0);
    (ua(),
      (us.current = s),
      (F = i),
      q !== null ? (t = 0) : ((oe = null), (ue = 0), (t = ne)));
  }
  if (t !== 0) {
    if (
      (t === 2 && ((i = Wo(e)), i !== 0 && ((r = i), (t = wl(e, i)))), t === 1)
    )
      throw ((n = $r), tn(e, 0), Pt(e, r), Ee(e, J()), n);
    if (t === 6) Pt(e, r);
    else {
      if (
        ((i = e.current.alternate),
        !(r & 30) &&
          !Qg(i) &&
          ((t = fs(e, r)),
          t === 2 && ((s = Wo(e)), s !== 0 && ((r = s), (t = wl(e, s)))),
          t === 1))
      )
        throw ((n = $r), tn(e, 0), Pt(e, r), Ee(e, J()), n);
      switch (((e.finishedWork = i), (e.finishedLanes = r), t)) {
        case 0:
        case 1:
          throw Error(k(345));
        case 2:
          Gt(e, ke, it);
          break;
        case 3:
          if (
            (Pt(e, r), (r & 130023424) === r && ((t = Ta + 500 - J()), 10 < t))
          ) {
            if (Qi(e, 0) !== 0) break;
            if (((i = e.suspendedLanes), (i & r) !== r)) {
              (ye(), (e.pingedLanes |= e.suspendedLanes & i));
              break;
            }
            e.timeoutHandle = el(Gt.bind(null, e, ke, it), t);
            break;
          }
          Gt(e, ke, it);
          break;
        case 4:
          if ((Pt(e, r), (r & 4194240) === r)) break;
          for (t = e.eventTimes, i = -1; 0 < r; ) {
            var o = 31 - Qe(r);
            ((s = 1 << o), (o = t[o]), o > i && (i = o), (r &= ~s));
          }
          if (
            ((r = i),
            (r = J() - r),
            (r =
              (120 > r
                ? 120
                : 480 > r
                  ? 480
                  : 1080 > r
                    ? 1080
                    : 1920 > r
                      ? 1920
                      : 3e3 > r
                        ? 3e3
                        : 4320 > r
                          ? 4320
                          : 1960 * Gg(r / 1960)) - r),
            10 < r)
          ) {
            e.timeoutHandle = el(Gt.bind(null, e, ke, it), r);
            break;
          }
          Gt(e, ke, it);
          break;
        case 5:
          Gt(e, ke, it);
          break;
        default:
          throw Error(k(329));
      }
    }
  }
  return (Ee(e, J()), e.callbackNode === n ? Uh.bind(null, e) : null);
}
function wl(e, t) {
  var n = Pr;
  return (
    e.current.memoizedState.isDehydrated && (tn(e, t).flags |= 256),
    (e = fs(e, t)),
    e !== 2 && ((t = ke), (ke = n), t !== null && Sl(t)),
    e
  );
}
function Sl(e) {
  ke === null ? (ke = e) : ke.push.apply(ke, e);
}
function Qg(e) {
  for (var t = e; ; ) {
    if (t.flags & 16384) {
      var n = t.updateQueue;
      if (n !== null && ((n = n.stores), n !== null))
        for (var r = 0; r < n.length; r++) {
          var i = n[r],
            s = i.getSnapshot;
          i = i.value;
          try {
            if (!Ye(s(), i)) return !1;
          } catch {
            return !1;
          }
        }
    }
    if (((n = t.child), t.subtreeFlags & 16384 && n !== null))
      ((n.return = t), (t = n));
    else {
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return !0;
        t = t.return;
      }
      ((t.sibling.return = t.return), (t = t.sibling));
    }
  }
  return !0;
}
function Pt(e, t) {
  for (
    t &= ~Pa,
      t &= ~Rs,
      e.suspendedLanes |= t,
      e.pingedLanes &= ~t,
      e = e.expirationTimes;
    0 < t;
  ) {
    var n = 31 - Qe(t),
      r = 1 << n;
    ((e[n] = -1), (t &= ~r));
  }
}
function gc(e) {
  if (F & 6) throw Error(k(327));
  zn();
  var t = Qi(e, 0);
  if (!(t & 1)) return (Ee(e, J()), null);
  var n = fs(e, t);
  if (e.tag !== 0 && n === 2) {
    var r = Wo(e);
    r !== 0 && ((t = r), (n = wl(e, r)));
  }
  if (n === 1) throw ((n = $r), tn(e, 0), Pt(e, t), Ee(e, J()), n);
  if (n === 6) throw Error(k(345));
  return (
    (e.finishedWork = e.current.alternate),
    (e.finishedLanes = t),
    Gt(e, ke, it),
    Ee(e, J()),
    null
  );
}
function Ca(e, t) {
  var n = F;
  F |= 1;
  try {
    return e(t);
  } finally {
    ((F = n), F === 0 && ((Kn = J() + 500), js && bt()));
  }
}
function un(e) {
  Ct !== null && Ct.tag === 0 && !(F & 6) && zn();
  var t = F;
  F |= 1;
  var n = be.transition,
    r = I;
  try {
    if (((be.transition = null), (I = 1), e)) return e();
  } finally {
    ((I = r), (be.transition = n), (F = t), !(F & 6) && bt());
  }
}
function Ea() {
  ((Ae = Cn.current), B(Cn));
}
function tn(e, t) {
  ((e.finishedWork = null), (e.finishedLanes = 0));
  var n = e.timeoutHandle;
  if ((n !== -1 && ((e.timeoutHandle = -1), Tg(n)), q !== null))
    for (n = q.return; n !== null; ) {
      var r = n;
      switch ((oa(r), r.tag)) {
        case 1:
          ((r = r.type.childContextTypes), r != null && qi());
          break;
        case 3:
          (Un(), B(Te), B(ge), ma());
          break;
        case 5:
          pa(r);
          break;
        case 4:
          Un();
          break;
        case 13:
          B(K);
          break;
        case 19:
          B(K);
          break;
        case 10:
          ca(r.type._context);
          break;
        case 22:
        case 23:
          Ea();
      }
      n = n.return;
    }
  if (
    ((oe = e),
    (q = e = Rt(e.current, null)),
    (ue = Ae = t),
    (ne = 0),
    ($r = null),
    (Pa = Rs = an = 0),
    (ke = Pr = null),
    Zt !== null)
  ) {
    for (t = 0; t < Zt.length; t++)
      if (((n = Zt[t]), (r = n.interleaved), r !== null)) {
        n.interleaved = null;
        var i = r.next,
          s = n.pending;
        if (s !== null) {
          var o = s.next;
          ((s.next = i), (r.next = o));
        }
        n.pending = r;
      }
    Zt = null;
  }
  return e;
}
function Hh(e, t) {
  do {
    var n = q;
    try {
      if ((ua(), (Vi.current = as), ls)) {
        for (var r = W.memoizedState; r !== null; ) {
          var i = r.queue;
          (i !== null && (i.pending = null), (r = r.next));
        }
        ls = !1;
      }
      if (
        ((ln = 0),
        (se = te = W = null),
        (Sr = !1),
        (Ur = 0),
        (ka.current = null),
        n === null || n.return === null)
      ) {
        ((ne = 1), ($r = t), (q = null));
        break;
      }
      e: {
        var s = e,
          o = n.return,
          l = n,
          a = t;
        if (
          ((t = ue),
          (l.flags |= 32768),
          a !== null && typeof a == "object" && typeof a.then == "function")
        ) {
          var u = a,
            c = l,
            d = c.tag;
          if (!(c.mode & 1) && (d === 0 || d === 11 || d === 15)) {
            var f = c.alternate;
            f
              ? ((c.updateQueue = f.updateQueue),
                (c.memoizedState = f.memoizedState),
                (c.lanes = f.lanes))
              : ((c.updateQueue = null), (c.memoizedState = null));
          }
          var v = rc(o);
          if (v !== null) {
            ((v.flags &= -257),
              ic(v, o, l, s, t),
              v.mode & 1 && nc(s, u, t),
              (t = v),
              (a = u));
            var y = t.updateQueue;
            if (y === null) {
              var x = new Set();
              (x.add(a), (t.updateQueue = x));
            } else y.add(a);
            break e;
          } else {
            if (!(t & 1)) {
              (nc(s, u, t), Aa());
              break e;
            }
            a = Error(k(426));
          }
        } else if (H && l.mode & 1) {
          var T = rc(o);
          if (T !== null) {
            (!(T.flags & 65536) && (T.flags |= 256),
              ic(T, o, l, s, t),
              la(Hn(a, l)));
            break e;
          }
        }
        ((s = a = Hn(a, l)),
          ne !== 4 && (ne = 2),
          Pr === null ? (Pr = [s]) : Pr.push(s),
          (s = o));
        do {
          switch (s.tag) {
            case 3:
              ((s.flags |= 65536), (t &= -t), (s.lanes |= t));
              var m = Eh(s, a, t);
              Yu(s, m);
              break e;
            case 1:
              l = a;
              var h = s.type,
                g = s.stateNode;
              if (
                !(s.flags & 128) &&
                (typeof h.getDerivedStateFromError == "function" ||
                  (g !== null &&
                    typeof g.componentDidCatch == "function" &&
                    (Mt === null || !Mt.has(g))))
              ) {
                ((s.flags |= 65536), (t &= -t), (s.lanes |= t));
                var w = Ah(s, l, t);
                Yu(s, w);
                break e;
              }
          }
          s = s.return;
        } while (s !== null);
      }
      Wh(n);
    } catch (S) {
      ((t = S), q === n && n !== null && (q = n = n.return));
      continue;
    }
    break;
  } while (!0);
}
function Kh() {
  var e = us.current;
  return ((us.current = as), e === null ? as : e);
}
function Aa() {
  ((ne === 0 || ne === 3 || ne === 2) && (ne = 4),
    oe === null || (!(an & 268435455) && !(Rs & 268435455)) || Pt(oe, ue));
}
function fs(e, t) {
  var n = F;
  F |= 2;
  var r = Kh();
  (oe !== e || ue !== t) && ((it = null), tn(e, t));
  do
    try {
      Xg();
      break;
    } catch (i) {
      Hh(e, i);
    }
  while (!0);
  if ((ua(), (F = n), (us.current = r), q !== null)) throw Error(k(261));
  return ((oe = null), (ue = 0), ne);
}
function Xg() {
  for (; q !== null; ) $h(q);
}
function Yg() {
  for (; q !== null && !S0(); ) $h(q);
}
function $h(e) {
  var t = Qh(e.alternate, e, Ae);
  ((e.memoizedProps = e.pendingProps),
    t === null ? Wh(e) : (q = t),
    (ka.current = null));
}
function Wh(e) {
  var t = e;
  do {
    var n = t.alternate;
    if (((e = t.return), t.flags & 32768)) {
      if (((n = Hg(n, t)), n !== null)) {
        ((n.flags &= 32767), (q = n));
        return;
      }
      if (e !== null)
        ((e.flags |= 32768), (e.subtreeFlags = 0), (e.deletions = null));
      else {
        ((ne = 6), (q = null));
        return;
      }
    } else if (((n = Ug(n, t, Ae)), n !== null)) {
      q = n;
      return;
    }
    if (((t = t.sibling), t !== null)) {
      q = t;
      return;
    }
    q = t = e;
  } while (t !== null);
  ne === 0 && (ne = 5);
}
function Gt(e, t, n) {
  var r = I,
    i = be.transition;
  try {
    ((be.transition = null), (I = 1), Zg(e, t, n, r));
  } finally {
    ((be.transition = i), (I = r));
  }
  return null;
}
function Zg(e, t, n, r) {
  do zn();
  while (Ct !== null);
  if (F & 6) throw Error(k(327));
  n = e.finishedWork;
  var i = e.finishedLanes;
  if (n === null) return null;
  if (((e.finishedWork = null), (e.finishedLanes = 0), n === e.current))
    throw Error(k(177));
  ((e.callbackNode = null), (e.callbackPriority = 0));
  var s = n.lanes | n.childLanes;
  if (
    (M0(e, s),
    e === oe && ((q = oe = null), (ue = 0)),
    (!(n.subtreeFlags & 2064) && !(n.flags & 2064)) ||
      Ti ||
      ((Ti = !0),
      Xh(Gi, function () {
        return (zn(), null);
      })),
    (s = (n.flags & 15990) !== 0),
    n.subtreeFlags & 15990 || s)
  ) {
    ((s = be.transition), (be.transition = null));
    var o = I;
    I = 1;
    var l = F;
    ((F |= 4),
      (ka.current = null),
      $g(e, n),
      bh(n, e),
      vg(Jo),
      (Xi = !!Zo),
      (Jo = Zo = null),
      (e.current = n),
      Wg(n),
      k0(),
      (F = l),
      (I = o),
      (be.transition = s));
  } else e.current = n;
  if (
    (Ti && ((Ti = !1), (Ct = e), (ds = i)),
    (s = e.pendingLanes),
    s === 0 && (Mt = null),
    C0(n.stateNode),
    Ee(e, J()),
    t !== null)
  )
    for (r = e.onRecoverableError, n = 0; n < t.length; n++)
      ((i = t[n]),
        r(i.value, {
          componentStack: i.stack,
          digest: i.digest,
        }));
  if (cs) throw ((cs = !1), (e = yl), (yl = null), e);
  return (
    ds & 1 && e.tag !== 0 && zn(),
    (s = e.pendingLanes),
    s & 1 ? (e === xl ? Tr++ : ((Tr = 0), (xl = e))) : (Tr = 0),
    bt(),
    null
  );
}
function zn() {
  if (Ct !== null) {
    var e = Ef(ds),
      t = be.transition,
      n = I;
    try {
      if (((be.transition = null), (I = 16 > e ? 16 : e), Ct === null))
        var r = !1;
      else {
        if (((e = Ct), (Ct = null), (ds = 0), F & 6)) throw Error(k(331));
        var i = F;
        for (F |= 4, N = e.current; N !== null; ) {
          var s = N,
            o = s.child;
          if (N.flags & 16) {
            var l = s.deletions;
            if (l !== null) {
              for (var a = 0; a < l.length; a++) {
                var u = l[a];
                for (N = u; N !== null; ) {
                  var c = N;
                  switch (c.tag) {
                    case 0:
                    case 11:
                    case 15:
                      kr(8, c, s);
                  }
                  var d = c.child;
                  if (d !== null) ((d.return = c), (N = d));
                  else
                    for (; N !== null; ) {
                      c = N;
                      var f = c.sibling,
                        v = c.return;
                      if ((Fh(c), c === u)) {
                        N = null;
                        break;
                      }
                      if (f !== null) {
                        ((f.return = v), (N = f));
                        break;
                      }
                      N = v;
                    }
                }
              }
              var y = s.alternate;
              if (y !== null) {
                var x = y.child;
                if (x !== null) {
                  y.child = null;
                  do {
                    var T = x.sibling;
                    ((x.sibling = null), (x = T));
                  } while (x !== null);
                }
              }
              N = s;
            }
          }
          if (s.subtreeFlags & 2064 && o !== null) ((o.return = s), (N = o));
          else
            e: for (; N !== null; ) {
              if (((s = N), s.flags & 2048))
                switch (s.tag) {
                  case 0:
                  case 11:
                  case 15:
                    kr(9, s, s.return);
                }
              var m = s.sibling;
              if (m !== null) {
                ((m.return = s.return), (N = m));
                break e;
              }
              N = s.return;
            }
        }
        var h = e.current;
        for (N = h; N !== null; ) {
          o = N;
          var g = o.child;
          if (o.subtreeFlags & 2064 && g !== null) ((g.return = o), (N = g));
          else
            e: for (o = h; N !== null; ) {
              if (((l = N), l.flags & 2048))
                try {
                  switch (l.tag) {
                    case 0:
                    case 11:
                    case 15:
                      Ds(9, l);
                  }
                } catch (S) {
                  X(l, l.return, S);
                }
              if (l === o) {
                N = null;
                break e;
              }
              var w = l.sibling;
              if (w !== null) {
                ((w.return = l.return), (N = w));
                break e;
              }
              N = l.return;
            }
        }
        if (
          ((F = i), bt(), et && typeof et.onPostCommitFiberRoot == "function")
        )
          try {
            et.onPostCommitFiberRoot(Ts, e);
          } catch {}
        r = !0;
      }
      return r;
    } finally {
      ((I = n), (be.transition = t));
    }
  }
  return !1;
}
function vc(e, t, n) {
  ((t = Hn(n, t)),
    (t = Eh(e, t, 1)),
    (e = Lt(e, t, 1)),
    (t = ye()),
    e !== null && (Jr(e, 1, t), Ee(e, t)));
}
function X(e, t, n) {
  if (e.tag === 3) vc(e, e, n);
  else
    for (; t !== null; ) {
      if (t.tag === 3) {
        vc(t, e, n);
        break;
      } else if (t.tag === 1) {
        var r = t.stateNode;
        if (
          typeof t.type.getDerivedStateFromError == "function" ||
          (typeof r.componentDidCatch == "function" &&
            (Mt === null || !Mt.has(r)))
        ) {
          ((e = Hn(n, e)),
            (e = Ah(t, e, 1)),
            (t = Lt(t, e, 1)),
            (e = ye()),
            t !== null && (Jr(t, 1, e), Ee(t, e)));
          break;
        }
      }
      t = t.return;
    }
}
function Jg(e, t, n) {
  var r = e.pingCache;
  (r !== null && r.delete(t),
    (t = ye()),
    (e.pingedLanes |= e.suspendedLanes & n),
    oe === e &&
      (ue & n) === n &&
      (ne === 4 || (ne === 3 && (ue & 130023424) === ue && 500 > J() - Ta)
        ? tn(e, 0)
        : (Pa |= n)),
    Ee(e, t));
}
function Gh(e, t) {
  t === 0 &&
    (e.mode & 1
      ? ((t = pi), (pi <<= 1), !(pi & 130023424) && (pi = 4194304))
      : (t = 1));
  var n = ye();
  ((e = ht(e, t)), e !== null && (Jr(e, t, n), Ee(e, n)));
}
function qg(e) {
  var t = e.memoizedState,
    n = 0;
  (t !== null && (n = t.retryLane), Gh(e, n));
}
function ev(e, t) {
  var n = 0;
  switch (e.tag) {
    case 13:
      var r = e.stateNode,
        i = e.memoizedState;
      i !== null && (n = i.retryLane);
      break;
    case 19:
      r = e.stateNode;
      break;
    default:
      throw Error(k(314));
  }
  (r !== null && r.delete(t), Gh(e, n));
}
var Qh;
Qh = function (e, t, n) {
  if (e !== null)
    if (e.memoizedProps !== t.pendingProps || Te.current) Pe = !0;
    else {
      if (!(e.lanes & n) && !(t.flags & 128)) return ((Pe = !1), Bg(e, t, n));
      Pe = !!(e.flags & 131072);
    }
  else ((Pe = !1), H && t.flags & 1048576 && Jf(t, ns, t.index));
  switch (((t.lanes = 0), t.tag)) {
    case 2:
      var r = t.type;
      (Fi(e, t), (e = t.pendingProps));
      var i = On(t, ge.current);
      (Vn(t, n), (i = va(null, t, r, e, i, n)));
      var s = ya();
      return (
        (t.flags |= 1),
        typeof i == "object" &&
        i !== null &&
        typeof i.render == "function" &&
        i.$$typeof === void 0
          ? ((t.tag = 1),
            (t.memoizedState = null),
            (t.updateQueue = null),
            Ce(r) ? ((s = !0), es(t)) : (s = !1),
            (t.memoizedState =
              i.state !== null && i.state !== void 0 ? i.state : null),
            fa(t),
            (i.updater = Ms),
            (t.stateNode = i),
            (i._reactInternals = t),
            ll(t, r, e, n),
            (t = cl(null, t, r, !0, s, n)))
          : ((t.tag = 0), H && s && sa(t), ve(null, t, i, n), (t = t.child)),
        t
      );
    case 16:
      r = t.elementType;
      e: {
        switch (
          (Fi(e, t),
          (e = t.pendingProps),
          (i = r._init),
          (r = i(r._payload)),
          (t.type = r),
          (i = t.tag = nv(r)),
          (e = $e(r, e)),
          i)
        ) {
          case 0:
            t = ul(null, t, r, e, n);
            break e;
          case 1:
            t = lc(null, t, r, e, n);
            break e;
          case 11:
            t = sc(null, t, r, e, n);
            break e;
          case 14:
            t = oc(null, t, r, $e(r.type, e), n);
            break e;
        }
        throw Error(k(306, r, ""));
      }
      return t;
    case 0:
      return (
        (r = t.type),
        (i = t.pendingProps),
        (i = t.elementType === r ? i : $e(r, i)),
        ul(e, t, r, i, n)
      );
    case 1:
      return (
        (r = t.type),
        (i = t.pendingProps),
        (i = t.elementType === r ? i : $e(r, i)),
        lc(e, t, r, i, n)
      );
    case 3:
      e: {
        if ((Mh(t), e === null)) throw Error(k(387));
        ((r = t.pendingProps),
          (s = t.memoizedState),
          (i = s.element),
          ih(e, t),
          ss(t, r, null, n));
        var o = t.memoizedState;
        if (((r = o.element), s.isDehydrated))
          if (
            ((s = {
              element: r,
              isDehydrated: !1,
              cache: o.cache,
              pendingSuspenseBoundaries: o.pendingSuspenseBoundaries,
              transitions: o.transitions,
            }),
            (t.updateQueue.baseState = s),
            (t.memoizedState = s),
            t.flags & 256)
          ) {
            ((i = Hn(Error(k(423)), t)), (t = ac(e, t, r, n, i)));
            break e;
          } else if (r !== i) {
            ((i = Hn(Error(k(424)), t)), (t = ac(e, t, r, n, i)));
            break e;
          } else
            for (
              Ne = jt(t.stateNode.containerInfo.firstChild),
                je = t,
                H = !0,
                Ge = null,
                n = nh(t, null, r, n),
                t.child = n;
              n;
            )
              ((n.flags = (n.flags & -3) | 4096), (n = n.sibling));
        else {
          if ((bn(), r === i)) {
            t = pt(e, t, n);
            break e;
          }
          ve(e, t, r, n);
        }
        t = t.child;
      }
      return t;
    case 5:
      return (
        sh(t),
        e === null && il(t),
        (r = t.type),
        (i = t.pendingProps),
        (s = e !== null ? e.memoizedProps : null),
        (o = i.children),
        qo(r, i) ? (o = null) : s !== null && qo(r, s) && (t.flags |= 32),
        Lh(e, t),
        ve(e, t, o, n),
        t.child
      );
    case 6:
      return (e === null && il(t), null);
    case 13:
      return Dh(e, t, n);
    case 4:
      return (
        ha(t, t.stateNode.containerInfo),
        (r = t.pendingProps),
        e === null ? (t.child = Bn(t, null, r, n)) : ve(e, t, r, n),
        t.child
      );
    case 11:
      return (
        (r = t.type),
        (i = t.pendingProps),
        (i = t.elementType === r ? i : $e(r, i)),
        sc(e, t, r, i, n)
      );
    case 7:
      return (ve(e, t, t.pendingProps, n), t.child);
    case 8:
      return (ve(e, t, t.pendingProps.children, n), t.child);
    case 12:
      return (ve(e, t, t.pendingProps.children, n), t.child);
    case 10:
      e: {
        if (
          ((r = t.type._context),
          (i = t.pendingProps),
          (s = t.memoizedProps),
          (o = i.value),
          O(rs, r._currentValue),
          (r._currentValue = o),
          s !== null)
        )
          if (Ye(s.value, o)) {
            if (s.children === i.children && !Te.current) {
              t = pt(e, t, n);
              break e;
            }
          } else
            for (s = t.child, s !== null && (s.return = t); s !== null; ) {
              var l = s.dependencies;
              if (l !== null) {
                o = s.child;
                for (var a = l.firstContext; a !== null; ) {
                  if (a.context === r) {
                    if (s.tag === 1) {
                      ((a = at(-1, n & -n)), (a.tag = 2));
                      var u = s.updateQueue;
                      if (u !== null) {
                        u = u.shared;
                        var c = u.pending;
                        (c === null
                          ? (a.next = a)
                          : ((a.next = c.next), (c.next = a)),
                          (u.pending = a));
                      }
                    }
                    ((s.lanes |= n),
                      (a = s.alternate),
                      a !== null && (a.lanes |= n),
                      sl(s.return, n, t),
                      (l.lanes |= n));
                    break;
                  }
                  a = a.next;
                }
              } else if (s.tag === 10) o = s.type === t.type ? null : s.child;
              else if (s.tag === 18) {
                if (((o = s.return), o === null)) throw Error(k(341));
                ((o.lanes |= n),
                  (l = o.alternate),
                  l !== null && (l.lanes |= n),
                  sl(o, n, t),
                  (o = s.sibling));
              } else o = s.child;
              if (o !== null) o.return = s;
              else
                for (o = s; o !== null; ) {
                  if (o === t) {
                    o = null;
                    break;
                  }
                  if (((s = o.sibling), s !== null)) {
                    ((s.return = o.return), (o = s));
                    break;
                  }
                  o = o.return;
                }
              s = o;
            }
        (ve(e, t, i.children, n), (t = t.child));
      }
      return t;
    case 9:
      return (
        (i = t.type),
        (r = t.pendingProps.children),
        Vn(t, n),
        (i = Be(i)),
        (r = r(i)),
        (t.flags |= 1),
        ve(e, t, r, n),
        t.child
      );
    case 14:
      return (
        (r = t.type),
        (i = $e(r, t.pendingProps)),
        (i = $e(r.type, i)),
        oc(e, t, r, i, n)
      );
    case 15:
      return Nh(e, t, t.type, t.pendingProps, n);
    case 17:
      return (
        (r = t.type),
        (i = t.pendingProps),
        (i = t.elementType === r ? i : $e(r, i)),
        Fi(e, t),
        (t.tag = 1),
        Ce(r) ? ((e = !0), es(t)) : (e = !1),
        Vn(t, n),
        Ch(t, r, i),
        ll(t, r, i, n),
        cl(null, t, r, !0, e, n)
      );
    case 19:
      return Rh(e, t, n);
    case 22:
      return jh(e, t, n);
  }
  throw Error(k(156, t.tag));
};
function Xh(e, t) {
  return kf(e, t);
}
function tv(e, t, n, r) {
  ((this.tag = e),
    (this.key = n),
    (this.sibling =
      this.child =
      this.return =
      this.stateNode =
      this.type =
      this.elementType =
        null),
    (this.index = 0),
    (this.ref = null),
    (this.pendingProps = t),
    (this.dependencies =
      this.memoizedState =
      this.updateQueue =
      this.memoizedProps =
        null),
    (this.mode = r),
    (this.subtreeFlags = this.flags = 0),
    (this.deletions = null),
    (this.childLanes = this.lanes = 0),
    (this.alternate = null));
}
function Oe(e, t, n, r) {
  return new tv(e, t, n, r);
}
function Na(e) {
  return ((e = e.prototype), !(!e || !e.isReactComponent));
}
function nv(e) {
  if (typeof e == "function") return Na(e) ? 1 : 0;
  if (e != null) {
    if (((e = e.$$typeof), e === Gl)) return 11;
    if (e === Ql) return 14;
  }
  return 2;
}
function Rt(e, t) {
  var n = e.alternate;
  return (
    n === null
      ? ((n = Oe(e.tag, t, e.key, e.mode)),
        (n.elementType = e.elementType),
        (n.type = e.type),
        (n.stateNode = e.stateNode),
        (n.alternate = e),
        (e.alternate = n))
      : ((n.pendingProps = t),
        (n.type = e.type),
        (n.flags = 0),
        (n.subtreeFlags = 0),
        (n.deletions = null)),
    (n.flags = e.flags & 14680064),
    (n.childLanes = e.childLanes),
    (n.lanes = e.lanes),
    (n.child = e.child),
    (n.memoizedProps = e.memoizedProps),
    (n.memoizedState = e.memoizedState),
    (n.updateQueue = e.updateQueue),
    (t = e.dependencies),
    (n.dependencies =
      t === null
        ? null
        : {
            lanes: t.lanes,
            firstContext: t.firstContext,
          }),
    (n.sibling = e.sibling),
    (n.index = e.index),
    (n.ref = e.ref),
    n
  );
}
function bi(e, t, n, r, i, s) {
  var o = 2;
  if (((r = e), typeof e == "function")) Na(e) && (o = 1);
  else if (typeof e == "string") o = 5;
  else
    e: switch (e) {
      case mn:
        return nn(n.children, i, s, t);
      case Wl:
        ((o = 8), (i |= 8));
        break;
      case Mo:
        return (
          (e = Oe(12, n, t, i | 2)),
          (e.elementType = Mo),
          (e.lanes = s),
          e
        );
      case Do:
        return ((e = Oe(13, n, t, i)), (e.elementType = Do), (e.lanes = s), e);
      case Ro:
        return ((e = Oe(19, n, t, i)), (e.elementType = Ro), (e.lanes = s), e);
      case sf:
        return _s(n, i, s, t);
      default:
        if (typeof e == "object" && e !== null)
          switch (e.$$typeof) {
            case nf:
              o = 10;
              break e;
            case rf:
              o = 9;
              break e;
            case Gl:
              o = 11;
              break e;
            case Ql:
              o = 14;
              break e;
            case wt:
              ((o = 16), (r = null));
              break e;
          }
        throw Error(k(130, e == null ? e : typeof e, ""));
    }
  return (
    (t = Oe(o, n, t, i)),
    (t.elementType = e),
    (t.type = r),
    (t.lanes = s),
    t
  );
}
function nn(e, t, n, r) {
  return ((e = Oe(7, e, r, t)), (e.lanes = n), e);
}
function _s(e, t, n, r) {
  return (
    (e = Oe(22, e, r, t)),
    (e.elementType = sf),
    (e.lanes = n),
    (e.stateNode = {
      isHidden: !1,
    }),
    e
  );
}
function go(e, t, n) {
  return ((e = Oe(6, e, null, t)), (e.lanes = n), e);
}
function vo(e, t, n) {
  return (
    (t = Oe(4, e.children !== null ? e.children : [], e.key, t)),
    (t.lanes = n),
    (t.stateNode = {
      containerInfo: e.containerInfo,
      pendingChildren: null,
      implementation: e.implementation,
    }),
    t
  );
}
function rv(e, t, n, r, i) {
  ((this.tag = t),
    (this.containerInfo = e),
    (this.finishedWork =
      this.pingCache =
      this.current =
      this.pendingChildren =
        null),
    (this.timeoutHandle = -1),
    (this.callbackNode = this.pendingContext = this.context = null),
    (this.callbackPriority = 0),
    (this.eventTimes = Ys(0)),
    (this.expirationTimes = Ys(-1)),
    (this.entangledLanes =
      this.finishedLanes =
      this.mutableReadLanes =
      this.expiredLanes =
      this.pingedLanes =
      this.suspendedLanes =
      this.pendingLanes =
        0),
    (this.entanglements = Ys(0)),
    (this.identifierPrefix = r),
    (this.onRecoverableError = i),
    (this.mutableSourceEagerHydrationData = null));
}
function ja(e, t, n, r, i, s, o, l, a) {
  return (
    (e = new rv(e, t, n, l, a)),
    t === 1 ? ((t = 1), s === !0 && (t |= 8)) : (t = 0),
    (s = Oe(3, null, null, t)),
    (e.current = s),
    (s.stateNode = e),
    (s.memoizedState = {
      element: r,
      isDehydrated: n,
      cache: null,
      transitions: null,
      pendingSuspenseBoundaries: null,
    }),
    fa(s),
    e
  );
}
function iv(e, t, n) {
  var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
  return {
    $$typeof: pn,
    key: r == null ? null : "" + r,
    children: e,
    containerInfo: t,
    implementation: n,
  };
}
function Yh(e) {
  if (!e) return Vt;
  e = e._reactInternals;
  e: {
    if (dn(e) !== e || e.tag !== 1) throw Error(k(170));
    var t = e;
    do {
      switch (t.tag) {
        case 3:
          t = t.stateNode.context;
          break e;
        case 1:
          if (Ce(t.type)) {
            t = t.stateNode.__reactInternalMemoizedMergedChildContext;
            break e;
          }
      }
      t = t.return;
    } while (t !== null);
    throw Error(k(171));
  }
  if (e.tag === 1) {
    var n = e.type;
    if (Ce(n)) return Yf(e, n, t);
  }
  return t;
}
function Zh(e, t, n, r, i, s, o, l, a) {
  return (
    (e = ja(n, r, !0, e, i, s, o, l, a)),
    (e.context = Yh(null)),
    (n = e.current),
    (r = ye()),
    (i = Dt(n)),
    (s = at(r, i)),
    (s.callback = t ?? null),
    Lt(n, s, i),
    (e.current.lanes = i),
    Jr(e, i, r),
    Ee(e, r),
    e
  );
}
function Vs(e, t, n, r) {
  var i = t.current,
    s = ye(),
    o = Dt(i);
  return (
    (n = Yh(n)),
    t.context === null ? (t.context = n) : (t.pendingContext = n),
    (t = at(s, o)),
    (t.payload = {
      element: e,
    }),
    (r = r === void 0 ? null : r),
    r !== null && (t.callback = r),
    (e = Lt(i, t, o)),
    e !== null && (Xe(e, i, o, s), _i(e, i, o)),
    o
  );
}
function hs(e) {
  if (((e = e.current), !e.child)) return null;
  switch (e.child.tag) {
    case 5:
      return e.child.stateNode;
    default:
      return e.child.stateNode;
  }
}
function yc(e, t) {
  if (((e = e.memoizedState), e !== null && e.dehydrated !== null)) {
    var n = e.retryLane;
    e.retryLane = n !== 0 && n < t ? n : t;
  }
}
function La(e, t) {
  (yc(e, t), (e = e.alternate) && yc(e, t));
}
function sv() {
  return null;
}
var Jh =
  typeof reportError == "function"
    ? reportError
    : function (e) {
        console.error(e);
      };
function Ma(e) {
  this._internalRoot = e;
}
zs.prototype.render = Ma.prototype.render = function (e) {
  var t = this._internalRoot;
  if (t === null) throw Error(k(409));
  Vs(e, t, null, null);
};
zs.prototype.unmount = Ma.prototype.unmount = function () {
  var e = this._internalRoot;
  if (e !== null) {
    this._internalRoot = null;
    var t = e.containerInfo;
    (un(function () {
      Vs(null, e, null, null);
    }),
      (t[ft] = null));
  }
};
function zs(e) {
  this._internalRoot = e;
}
zs.prototype.unstable_scheduleHydration = function (e) {
  if (e) {
    var t = jf();
    e = {
      blockedOn: null,
      target: e,
      priority: t,
    };
    for (var n = 0; n < kt.length && t !== 0 && t < kt[n].priority; n++);
    (kt.splice(n, 0, e), n === 0 && Mf(e));
  }
};
function Da(e) {
  return !(!e || (e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11));
}
function Fs(e) {
  return !(
    !e ||
    (e.nodeType !== 1 &&
      e.nodeType !== 9 &&
      e.nodeType !== 11 &&
      (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "))
  );
}
function xc() {}
function ov(e, t, n, r, i) {
  if (i) {
    if (typeof r == "function") {
      var s = r;
      r = function () {
        var u = hs(o);
        s.call(u);
      };
    }
    var o = Zh(t, r, e, 0, null, !1, !1, "", xc);
    return (
      (e._reactRootContainer = o),
      (e[ft] = o.current),
      Fr(e.nodeType === 8 ? e.parentNode : e),
      un(),
      o
    );
  }
  for (; (i = e.lastChild); ) e.removeChild(i);
  if (typeof r == "function") {
    var l = r;
    r = function () {
      var u = hs(a);
      l.call(u);
    };
  }
  var a = ja(e, 0, !1, null, null, !1, !1, "", xc);
  return (
    (e._reactRootContainer = a),
    (e[ft] = a.current),
    Fr(e.nodeType === 8 ? e.parentNode : e),
    un(function () {
      Vs(t, a, n, r);
    }),
    a
  );
}
function Is(e, t, n, r, i) {
  var s = n._reactRootContainer;
  if (s) {
    var o = s;
    if (typeof i == "function") {
      var l = i;
      i = function () {
        var a = hs(o);
        l.call(a);
      };
    }
    Vs(t, o, e, i);
  } else o = ov(n, t, e, i, r);
  return hs(o);
}
Af = function (e) {
  switch (e.tag) {
    case 3:
      var t = e.stateNode;
      if (t.current.memoizedState.isDehydrated) {
        var n = dr(t.pendingLanes);
        n !== 0 &&
          (Zl(t, n | 1), Ee(t, J()), !(F & 6) && ((Kn = J() + 500), bt()));
      }
      break;
    case 13:
      (un(function () {
        var r = ht(e, 1);
        if (r !== null) {
          var i = ye();
          Xe(r, e, 1, i);
        }
      }),
        La(e, 1));
  }
};
Jl = function (e) {
  if (e.tag === 13) {
    var t = ht(e, 134217728);
    if (t !== null) {
      var n = ye();
      Xe(t, e, 134217728, n);
    }
    La(e, 134217728);
  }
};
Nf = function (e) {
  if (e.tag === 13) {
    var t = Dt(e),
      n = ht(e, t);
    if (n !== null) {
      var r = ye();
      Xe(n, e, t, r);
    }
    La(e, t);
  }
};
jf = function () {
  return I;
};
Lf = function (e, t) {
  var n = I;
  try {
    return ((I = e), t());
  } finally {
    I = n;
  }
};
Ho = function (e, t, n) {
  switch (t) {
    case "input":
      if ((zo(e, n), (t = n.name), n.type === "radio" && t != null)) {
        for (n = e; n.parentNode; ) n = n.parentNode;
        for (
          n = n.querySelectorAll(
            "input[name=" + JSON.stringify("" + t) + '][type="radio"]',
          ),
            t = 0;
          t < n.length;
          t++
        ) {
          var r = n[t];
          if (r !== e && r.form === e.form) {
            var i = Ns(r);
            if (!i) throw Error(k(90));
            (lf(r), zo(r, i));
          }
        }
      }
      break;
    case "textarea":
      uf(e, n);
      break;
    case "select":
      ((t = n.value), t != null && Mn(e, !!n.multiple, t, !1));
  }
};
gf = Ca;
vf = un;
var lv = {
    usingClientEntryPoint: !1,
    Events: [ei, xn, Ns, pf, mf, Ca],
  },
  lr = {
    findFiberByHostInstance: Yt,
    bundleType: 0,
    version: "18.3.1",
    rendererPackageName: "react-dom",
  },
  av = {
    bundleType: lr.bundleType,
    version: lr.version,
    rendererPackageName: lr.rendererPackageName,
    rendererConfig: lr.rendererConfig,
    overrideHookState: null,
    overrideHookStateDeletePath: null,
    overrideHookStateRenamePath: null,
    overrideProps: null,
    overridePropsDeletePath: null,
    overridePropsRenamePath: null,
    setErrorHandler: null,
    setSuspenseHandler: null,
    scheduleUpdate: null,
    currentDispatcherRef: gt.ReactCurrentDispatcher,
    findHostInstanceByFiber: function (e) {
      return ((e = wf(e)), e === null ? null : e.stateNode);
    },
    findFiberByHostInstance: lr.findFiberByHostInstance || sv,
    findHostInstancesForRefresh: null,
    scheduleRefresh: null,
    scheduleRoot: null,
    setRefreshHandler: null,
    getCurrentFiber: null,
    reconcilerVersion: "18.3.1-next-f1338f8080-20240426",
  };
if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
  var Ci = __REACT_DEVTOOLS_GLOBAL_HOOK__;
  if (!Ci.isDisabled && Ci.supportsFiber)
    try {
      ((Ts = Ci.inject(av)), (et = Ci));
    } catch {}
}
Re.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = lv;
Re.createPortal = function (e, t) {
  var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
  if (!Da(t)) throw Error(k(200));
  return iv(e, t, null, n);
};
Re.createRoot = function (e, t) {
  if (!Da(e)) throw Error(k(299));
  var n = !1,
    r = "",
    i = Jh;
  return (
    t != null &&
      (t.unstable_strictMode === !0 && (n = !0),
      t.identifierPrefix !== void 0 && (r = t.identifierPrefix),
      t.onRecoverableError !== void 0 && (i = t.onRecoverableError)),
    (t = ja(e, 1, !1, null, null, n, !1, r, i)),
    (e[ft] = t.current),
    Fr(e.nodeType === 8 ? e.parentNode : e),
    new Ma(t)
  );
};
Re.findDOMNode = function (e) {
  if (e == null) return null;
  if (e.nodeType === 1) return e;
  var t = e._reactInternals;
  if (t === void 0)
    throw typeof e.render == "function"
      ? Error(k(188))
      : ((e = Object.keys(e).join(",")), Error(k(268, e)));
  return ((e = wf(t)), (e = e === null ? null : e.stateNode), e);
};
Re.flushSync = function (e) {
  return un(e);
};
Re.hydrate = function (e, t, n) {
  if (!Fs(t)) throw Error(k(200));
  return Is(null, e, t, !0, n);
};
Re.hydrateRoot = function (e, t, n) {
  if (!Da(e)) throw Error(k(405));
  var r = (n != null && n.hydratedSources) || null,
    i = !1,
    s = "",
    o = Jh;
  if (
    (n != null &&
      (n.unstable_strictMode === !0 && (i = !0),
      n.identifierPrefix !== void 0 && (s = n.identifierPrefix),
      n.onRecoverableError !== void 0 && (o = n.onRecoverableError)),
    (t = Zh(t, null, e, 1, n ?? null, i, !1, s, o)),
    (e[ft] = t.current),
    Fr(e),
    r)
  )
    for (e = 0; e < r.length; e++)
      ((n = r[e]),
        (i = n._getVersion),
        (i = i(n._source)),
        t.mutableSourceEagerHydrationData == null
          ? (t.mutableSourceEagerHydrationData = [n, i])
          : t.mutableSourceEagerHydrationData.push(n, i));
  return new zs(t);
};
Re.render = function (e, t, n) {
  if (!Fs(t)) throw Error(k(200));
  return Is(null, e, t, !1, n);
};
Re.unmountComponentAtNode = function (e) {
  if (!Fs(e)) throw Error(k(40));
  return e._reactRootContainer
    ? (un(function () {
        Is(null, null, e, !1, function () {
          ((e._reactRootContainer = null), (e[ft] = null));
        });
      }),
      !0)
    : !1;
};
Re.unstable_batchedUpdates = Ca;
Re.unstable_renderSubtreeIntoContainer = function (e, t, n, r) {
  if (!Fs(n)) throw Error(k(200));
  if (e == null || e._reactInternals === void 0) throw Error(k(38));
  return Is(e, t, n, !1, r);
};
Re.version = "18.3.1-next-f1338f8080-20240426";
function qh() {
  if (
    !(
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
    )
  )
    try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(qh);
    } catch (e) {
      console.error(e);
    }
}
(qh(), (Jd.exports = Re));
var uv = Jd.exports,
  ep,
  wc = uv;
((ep = wc.createRoot), wc.hydrateRoot);
const tp = j.createContext({});
function cv(e) {
  const t = j.useRef(null);
  return (t.current === null && (t.current = e()), t.current);
}
const Ra = j.createContext(null),
  np = j.createContext({
    transformPagePoint: (e) => e,
    isStatic: !1,
    reducedMotion: "never",
  });
function dv(e = !0) {
  const t = j.useContext(Ra);
  if (t === null) return [!0, null];
  const { isPresent: n, onExitComplete: r, register: i } = t,
    s = j.useId();
  j.useEffect(() => {
    e && i(s);
  }, [e]);
  const o = j.useCallback(() => e && r && r(s), [s, r, e]);
  return !n && r ? [!1, o] : [!0];
}
const _a = typeof window < "u",
  fv = _a ? j.useLayoutEffect : j.useEffect,
  Le = (e) => e;
let rp = Le;
function Va(e) {
  let t;
  return () => (t === void 0 && (t = e()), t);
}
const $n = (e, t, n) => {
    const r = t - e;
    return r === 0 ? 1 : (n - e) / r;
  },
  ut = (e) => e * 1e3,
  ct = (e) => e / 1e3,
  hv = {
    useManualTiming: !1,
  };
function pv(e) {
  let t = new Set(),
    n = new Set(),
    r = !1,
    i = !1;
  const s = new WeakSet();
  let o = {
    delta: 0,
    timestamp: 0,
    isProcessing: !1,
  };
  function l(u) {
    (s.has(u) && (a.schedule(u), e()), u(o));
  }
  const a = {
    schedule: (u, c = !1, d = !1) => {
      const v = d && r ? t : n;
      return (c && s.add(u), v.has(u) || v.add(u), u);
    },
    cancel: (u) => {
      (n.delete(u), s.delete(u));
    },
    process: (u) => {
      if (((o = u), r)) {
        i = !0;
        return;
      }
      ((r = !0),
        ([t, n] = [n, t]),
        t.forEach(l),
        t.clear(),
        (r = !1),
        i && ((i = !1), a.process(u)));
    },
  };
  return a;
}
const Ei = [
    "read",
    "resolveKeyframes",
    "update",
    "preRender",
    "render",
    "postRender",
  ],
  mv = 40;
function ip(e, t) {
  let n = !1,
    r = !0;
  const i = {
      delta: 0,
      timestamp: 0,
      isProcessing: !1,
    },
    s = () => (n = !0),
    o = Ei.reduce((m, h) => ((m[h] = pv(s)), m), {}),
    {
      read: l,
      resolveKeyframes: a,
      update: u,
      preRender: c,
      render: d,
      postRender: f,
    } = o,
    v = () => {
      const m = performance.now();
      ((n = !1),
        (i.delta = r ? 1e3 / 60 : Math.max(Math.min(m - i.timestamp, mv), 1)),
        (i.timestamp = m),
        (i.isProcessing = !0),
        l.process(i),
        a.process(i),
        u.process(i),
        c.process(i),
        d.process(i),
        f.process(i),
        (i.isProcessing = !1),
        n && t && ((r = !1), e(v)));
    },
    y = () => {
      ((n = !0), (r = !0), i.isProcessing || e(v));
    };
  return {
    schedule: Ei.reduce((m, h) => {
      const g = o[h];
      return (
        (m[h] = (w, S = !1, C = !1) => (n || y(), g.schedule(w, S, C))),
        m
      );
    }, {}),
    cancel: (m) => {
      for (let h = 0; h < Ei.length; h++) o[Ei[h]].cancel(m);
    },
    state: i,
    steps: o,
  };
}
const {
    schedule: U,
    cancel: zt,
    state: ae,
    steps: yo,
  } = ip(typeof requestAnimationFrame < "u" ? requestAnimationFrame : Le, !0),
  sp = j.createContext({
    strict: !1,
  }),
  Sc = {
    animation: [
      "animate",
      "variants",
      "whileHover",
      "whileTap",
      "exit",
      "whileInView",
      "whileFocus",
      "whileDrag",
    ],
    exit: ["exit"],
    drag: ["drag", "dragControls"],
    focus: ["whileFocus"],
    hover: ["whileHover", "onHoverStart", "onHoverEnd"],
    tap: ["whileTap", "onTap", "onTapStart", "onTapCancel"],
    pan: ["onPan", "onPanStart", "onPanSessionStart", "onPanEnd"],
    inView: ["whileInView", "onViewportEnter", "onViewportLeave"],
    layout: ["layout", "layoutId"],
  },
  Wn = {};
for (const e in Sc)
  Wn[e] = {
    isEnabled: (t) => Sc[e].some((n) => !!t[n]),
  };
function gv(e) {
  for (const t in e)
    Wn[t] = {
      ...Wn[t],
      ...e[t],
    };
}
const vv = new Set([
  "animate",
  "exit",
  "variants",
  "initial",
  "style",
  "values",
  "variants",
  "transition",
  "transformTemplate",
  "custom",
  "inherit",
  "onBeforeLayoutMeasure",
  "onAnimationStart",
  "onAnimationComplete",
  "onUpdate",
  "onDragStart",
  "onDrag",
  "onDragEnd",
  "onMeasureDragConstraints",
  "onDirectionLock",
  "onDragTransitionEnd",
  "_dragX",
  "_dragY",
  "onHoverStart",
  "onHoverEnd",
  "onViewportEnter",
  "onViewportLeave",
  "globalTapTarget",
  "ignoreStrict",
  "viewport",
]);
function ps(e) {
  return (
    e.startsWith("while") ||
    (e.startsWith("drag") && e !== "draggable") ||
    e.startsWith("layout") ||
    e.startsWith("onTap") ||
    e.startsWith("onPan") ||
    e.startsWith("onLayout") ||
    vv.has(e)
  );
}
let op = (e) => !ps(e);
function yv(e) {
  e && (op = (t) => (t.startsWith("on") ? !ps(t) : e(t)));
}
try {
  yv(require("@emotion/is-prop-valid").default);
} catch {}
function xv(e, t, n) {
  const r = {};
  for (const i in e)
    (i === "values" && typeof e.values == "object") ||
      ((op(i) ||
        (n === !0 && ps(i)) ||
        (!t && !ps(i)) ||
        (e.draggable && i.startsWith("onDrag"))) &&
        (r[i] = e[i]));
  return r;
}
function wv(e) {
  if (typeof Proxy > "u") return e;
  const t = new Map(),
    n = (...r) => e(...r);
  return new Proxy(n, {
    get: (r, i) =>
      i === "create" ? e : (t.has(i) || t.set(i, e(i)), t.get(i)),
  });
}
const Os = j.createContext({});
function Wr(e) {
  return typeof e == "string" || Array.isArray(e);
}
function bs(e) {
  return e !== null && typeof e == "object" && typeof e.start == "function";
}
const za = [
    "animate",
    "whileInView",
    "whileFocus",
    "whileHover",
    "whileTap",
    "whileDrag",
    "exit",
  ],
  Fa = ["initial", ...za];
function Bs(e) {
  return bs(e.animate) || Fa.some((t) => Wr(e[t]));
}
function lp(e) {
  return !!(Bs(e) || e.variants);
}
function Sv(e, t) {
  if (Bs(e)) {
    const { initial: n, animate: r } = e;
    return {
      initial: n === !1 || Wr(n) ? n : void 0,
      animate: Wr(r) ? r : void 0,
    };
  }
  return e.inherit !== !1 ? t : {};
}
function kv(e) {
  const { initial: t, animate: n } = Sv(e, j.useContext(Os));
  return j.useMemo(
    () => ({
      initial: t,
      animate: n,
    }),
    [kc(t), kc(n)],
  );
}
function kc(e) {
  return Array.isArray(e) ? e.join(" ") : e;
}
const Pv = Symbol.for("motionComponentSymbol");
function En(e) {
  return (
    e &&
    typeof e == "object" &&
    Object.prototype.hasOwnProperty.call(e, "current")
  );
}
function Tv(e, t, n) {
  return j.useCallback(
    (r) => {
      (r && e.onMount && e.onMount(r),
        t && (r ? t.mount(r) : t.unmount()),
        n && (typeof n == "function" ? n(r) : En(n) && (n.current = r)));
    },
    [t],
  );
}
const Ia = (e) => e.replace(/([a-z])([A-Z])/gu, "$1-$2").toLowerCase(),
  Cv = "framerAppearId",
  ap = "data-" + Ia(Cv),
  { schedule: Oa } = ip(queueMicrotask, !1),
  up = j.createContext({});
function Ev(e, t, n, r, i) {
  var s, o;
  const { visualElement: l } = j.useContext(Os),
    a = j.useContext(sp),
    u = j.useContext(Ra),
    c = j.useContext(np).reducedMotion,
    d = j.useRef(null);
  ((r = r || a.renderer),
    !d.current &&
      r &&
      (d.current = r(e, {
        visualState: t,
        parent: l,
        props: n,
        presenceContext: u,
        blockInitialAnimation: u ? u.initial === !1 : !1,
        reducedMotionConfig: c,
      })));
  const f = d.current,
    v = j.useContext(up);
  f &&
    !f.projection &&
    i &&
    (f.type === "html" || f.type === "svg") &&
    Av(d.current, n, i, v);
  const y = j.useRef(!1);
  j.useInsertionEffect(() => {
    f && y.current && f.update(n, u);
  });
  const x = n[ap],
    T = j.useRef(
      !!x &&
        !(
          !((s = window.MotionHandoffIsComplete) === null || s === void 0) &&
          s.call(window, x)
        ) &&
        ((o = window.MotionHasOptimisedAnimation) === null || o === void 0
          ? void 0
          : o.call(window, x)),
    );
  return (
    fv(() => {
      f &&
        ((y.current = !0),
        (window.MotionIsMounted = !0),
        f.updateFeatures(),
        Oa.render(f.render),
        T.current && f.animationState && f.animationState.animateChanges());
    }),
    j.useEffect(() => {
      f &&
        (!T.current && f.animationState && f.animationState.animateChanges(),
        T.current &&
          (queueMicrotask(() => {
            var m;
            (m = window.MotionHandoffMarkAsComplete) === null ||
              m === void 0 ||
              m.call(window, x);
          }),
          (T.current = !1)));
    }),
    f
  );
}
function Av(e, t, n, r) {
  const {
    layoutId: i,
    layout: s,
    drag: o,
    dragConstraints: l,
    layoutScroll: a,
    layoutRoot: u,
  } = t;
  ((e.projection = new n(
    e.latestValues,
    t["data-framer-portal-id"] ? void 0 : cp(e.parent),
  )),
    e.projection.setOptions({
      layoutId: i,
      layout: s,
      alwaysMeasureLayout: !!o || (l && En(l)),
      visualElement: e,
      animationType: typeof s == "string" ? s : "both",
      initialPromotionConfig: r,
      layoutScroll: a,
      layoutRoot: u,
    }));
}
function cp(e) {
  if (e) return e.options.allowProjection !== !1 ? e.projection : cp(e.parent);
}
function Nv({
  preloadedFeatures: e,
  createVisualElement: t,
  useRender: n,
  useVisualState: r,
  Component: i,
}) {
  var s, o;
  e && gv(e);
  function l(u, c) {
    let d;
    const f = {
        ...j.useContext(np),
        ...u,
        layoutId: jv(u),
      },
      { isStatic: v } = f,
      y = kv(u),
      x = r(u, v);
    if (!v && _a) {
      Lv();
      const T = Mv(f);
      ((d = T.MeasureLayout),
        (y.visualElement = Ev(i, x, f, t, T.ProjectionNode)));
    }
    return p.jsxs(Os.Provider, {
      value: y,
      children: [
        d && y.visualElement
          ? p.jsx(d, {
              visualElement: y.visualElement,
              ...f,
            })
          : null,
        n(i, u, Tv(x, y.visualElement, c), x, v, y.visualElement),
      ],
    });
  }
  l.displayName = `motion.${typeof i == "string" ? i : `create(${(o = (s = i.displayName) !== null && s !== void 0 ? s : i.name) !== null && o !== void 0 ? o : ""})`}`;
  const a = j.forwardRef(l);
  return ((a[Pv] = i), a);
}
function jv({ layoutId: e }) {
  const t = j.useContext(tp).id;
  return t && e !== void 0 ? t + "-" + e : e;
}
function Lv(e, t) {
  j.useContext(sp).strict;
}
function Mv(e) {
  const { drag: t, layout: n } = Wn;
  if (!t && !n) return {};
  const r = {
    ...t,
    ...n,
  };
  return {
    MeasureLayout:
      (t != null && t.isEnabled(e)) || (n != null && n.isEnabled(e))
        ? r.MeasureLayout
        : void 0,
    ProjectionNode: r.ProjectionNode,
  };
}
const Dv = [
  "animate",
  "circle",
  "defs",
  "desc",
  "ellipse",
  "g",
  "image",
  "line",
  "filter",
  "marker",
  "mask",
  "metadata",
  "path",
  "pattern",
  "polygon",
  "polyline",
  "rect",
  "stop",
  "switch",
  "symbol",
  "svg",
  "text",
  "tspan",
  "use",
  "view",
];
function ba(e) {
  return typeof e != "string" || e.includes("-")
    ? !1
    : !!(Dv.indexOf(e) > -1 || /[A-Z]/u.test(e));
}
function Pc(e) {
  const t = [{}, {}];
  return (
    e == null ||
      e.values.forEach((n, r) => {
        ((t[0][r] = n.get()), (t[1][r] = n.getVelocity()));
      }),
    t
  );
}
function Ba(e, t, n, r) {
  if (typeof t == "function") {
    const [i, s] = Pc(r);
    t = t(n !== void 0 ? n : e.custom, i, s);
  }
  if (
    (typeof t == "string" && (t = e.variants && e.variants[t]),
    typeof t == "function")
  ) {
    const [i, s] = Pc(r);
    t = t(n !== void 0 ? n : e.custom, i, s);
  }
  return t;
}
const kl = (e) => Array.isArray(e),
  Rv = (e) => !!(e && typeof e == "object" && e.mix && e.toValue),
  _v = (e) => (kl(e) ? e[e.length - 1] || 0 : e),
  me = (e) => !!(e && e.getVelocity);
function Bi(e) {
  const t = me(e) ? e.get() : e;
  return Rv(t) ? t.toValue() : t;
}
function Vv(
  { scrapeMotionValuesFromProps: e, createRenderState: t, onUpdate: n },
  r,
  i,
  s,
) {
  const o = {
    latestValues: zv(r, i, s, e),
    renderState: t(),
  };
  return (
    n &&
      ((o.onMount = (l) =>
        n({
          props: r,
          current: l,
          ...o,
        })),
      (o.onUpdate = (l) => n(l))),
    o
  );
}
const dp = (e) => (t, n) => {
  const r = j.useContext(Os),
    i = j.useContext(Ra),
    s = () => Vv(e, t, r, i);
  return n ? s() : cv(s);
};
function zv(e, t, n, r) {
  const i = {},
    s = r(e, {});
  for (const f in s) i[f] = Bi(s[f]);
  let { initial: o, animate: l } = e;
  const a = Bs(e),
    u = lp(e);
  t &&
    u &&
    !a &&
    e.inherit !== !1 &&
    (o === void 0 && (o = t.initial), l === void 0 && (l = t.animate));
  let c = n ? n.initial === !1 : !1;
  c = c || o === !1;
  const d = c ? l : o;
  if (d && typeof d != "boolean" && !bs(d)) {
    const f = Array.isArray(d) ? d : [d];
    for (let v = 0; v < f.length; v++) {
      const y = Ba(e, f[v]);
      if (y) {
        const { transitionEnd: x, transition: T, ...m } = y;
        for (const h in m) {
          let g = m[h];
          if (Array.isArray(g)) {
            const w = c ? g.length - 1 : 0;
            g = g[w];
          }
          g !== null && (i[h] = g);
        }
        for (const h in x) i[h] = x[h];
      }
    }
  }
  return i;
}
const Zn = [
    "transformPerspective",
    "x",
    "y",
    "z",
    "translateX",
    "translateY",
    "translateZ",
    "scale",
    "scaleX",
    "scaleY",
    "rotate",
    "rotateX",
    "rotateY",
    "rotateZ",
    "skew",
    "skewX",
    "skewY",
  ],
  fn = new Set(Zn),
  fp = (e) => (t) => typeof t == "string" && t.startsWith(e),
  hp = fp("--"),
  Fv = fp("var(--"),
  Ua = (e) => (Fv(e) ? Iv.test(e.split("/*")[0].trim()) : !1),
  Iv =
    /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu,
  pp = (e, t) => (t && typeof e == "number" ? t.transform(e) : e),
  mt = (e, t, n) => (n > t ? t : n < e ? e : n),
  Jn = {
    test: (e) => typeof e == "number",
    parse: parseFloat,
    transform: (e) => e,
  },
  Gr = {
    ...Jn,
    transform: (e) => mt(0, 1, e),
  },
  Ai = {
    ...Jn,
    default: 1,
  },
  ni = (e) => ({
    test: (t) =>
      typeof t == "string" && t.endsWith(e) && t.split(" ").length === 1,
    parse: parseFloat,
    transform: (t) => `${t}${e}`,
  }),
  xt = ni("deg"),
  nt = ni("%"),
  L = ni("px"),
  Ov = ni("vh"),
  bv = ni("vw"),
  Tc = {
    ...nt,
    parse: (e) => nt.parse(e) / 100,
    transform: (e) => nt.transform(e * 100),
  },
  Bv = {
    borderWidth: L,
    borderTopWidth: L,
    borderRightWidth: L,
    borderBottomWidth: L,
    borderLeftWidth: L,
    borderRadius: L,
    radius: L,
    borderTopLeftRadius: L,
    borderTopRightRadius: L,
    borderBottomRightRadius: L,
    borderBottomLeftRadius: L,
    width: L,
    maxWidth: L,
    height: L,
    maxHeight: L,
    top: L,
    right: L,
    bottom: L,
    left: L,
    padding: L,
    paddingTop: L,
    paddingRight: L,
    paddingBottom: L,
    paddingLeft: L,
    margin: L,
    marginTop: L,
    marginRight: L,
    marginBottom: L,
    marginLeft: L,
    backgroundPositionX: L,
    backgroundPositionY: L,
  },
  Uv = {
    rotate: xt,
    rotateX: xt,
    rotateY: xt,
    rotateZ: xt,
    scale: Ai,
    scaleX: Ai,
    scaleY: Ai,
    scaleZ: Ai,
    skew: xt,
    skewX: xt,
    skewY: xt,
    distance: L,
    translateX: L,
    translateY: L,
    translateZ: L,
    x: L,
    y: L,
    z: L,
    perspective: L,
    transformPerspective: L,
    opacity: Gr,
    originX: Tc,
    originY: Tc,
    originZ: L,
  },
  Cc = {
    ...Jn,
    transform: Math.round,
  },
  Ha = {
    ...Bv,
    ...Uv,
    zIndex: Cc,
    size: L,
    fillOpacity: Gr,
    strokeOpacity: Gr,
    numOctaves: Cc,
  },
  Hv = {
    x: "translateX",
    y: "translateY",
    z: "translateZ",
    transformPerspective: "perspective",
  },
  Kv = Zn.length;
function $v(e, t, n) {
  let r = "",
    i = !0;
  for (let s = 0; s < Kv; s++) {
    const o = Zn[s],
      l = e[o];
    if (l === void 0) continue;
    let a = !0;
    if (
      (typeof l == "number"
        ? (a = l === (o.startsWith("scale") ? 1 : 0))
        : (a = parseFloat(l) === 0),
      !a || n)
    ) {
      const u = pp(l, Ha[o]);
      if (!a) {
        i = !1;
        const c = Hv[o] || o;
        r += `${c}(${u}) `;
      }
      n && (t[o] = u);
    }
  }
  return ((r = r.trim()), n ? (r = n(t, i ? "" : r)) : i && (r = "none"), r);
}
function Ka(e, t, n) {
  const { style: r, vars: i, transformOrigin: s } = e;
  let o = !1,
    l = !1;
  for (const a in t) {
    const u = t[a];
    if (fn.has(a)) {
      o = !0;
      continue;
    } else if (hp(a)) {
      i[a] = u;
      continue;
    } else {
      const c = pp(u, Ha[a]);
      a.startsWith("origin") ? ((l = !0), (s[a] = c)) : (r[a] = c);
    }
  }
  if (
    (t.transform ||
      (o || n
        ? (r.transform = $v(t, e.transform, n))
        : r.transform && (r.transform = "none")),
    l)
  ) {
    const { originX: a = "50%", originY: u = "50%", originZ: c = 0 } = s;
    r.transformOrigin = `${a} ${u} ${c}`;
  }
}
const Wv = {
    offset: "stroke-dashoffset",
    array: "stroke-dasharray",
  },
  Gv = {
    offset: "strokeDashoffset",
    array: "strokeDasharray",
  };
function Qv(e, t, n = 1, r = 0, i = !0) {
  e.pathLength = 1;
  const s = i ? Wv : Gv;
  e[s.offset] = L.transform(-r);
  const o = L.transform(t),
    l = L.transform(n);
  e[s.array] = `${o} ${l}`;
}
function Ec(e, t, n) {
  return typeof e == "string" ? e : L.transform(t + n * e);
}
function Xv(e, t, n) {
  const r = Ec(t, e.x, e.width),
    i = Ec(n, e.y, e.height);
  return `${r} ${i}`;
}
function $a(
  e,
  {
    attrX: t,
    attrY: n,
    attrScale: r,
    originX: i,
    originY: s,
    pathLength: o,
    pathSpacing: l = 1,
    pathOffset: a = 0,
    ...u
  },
  c,
  d,
) {
  if ((Ka(e, u, d), c)) {
    e.style.viewBox && (e.attrs.viewBox = e.style.viewBox);
    return;
  }
  ((e.attrs = e.style), (e.style = {}));
  const { attrs: f, style: v, dimensions: y } = e;
  (f.transform && (y && (v.transform = f.transform), delete f.transform),
    y &&
      (i !== void 0 || s !== void 0 || v.transform) &&
      (v.transformOrigin = Xv(
        y,
        i !== void 0 ? i : 0.5,
        s !== void 0 ? s : 0.5,
      )),
    t !== void 0 && (f.x = t),
    n !== void 0 && (f.y = n),
    r !== void 0 && (f.scale = r),
    o !== void 0 && Qv(f, o, l, a, !1));
}
const Wa = () => ({
    style: {},
    transform: {},
    transformOrigin: {},
    vars: {},
  }),
  mp = () => ({
    ...Wa(),
    attrs: {},
  }),
  Ga = (e) => typeof e == "string" && e.toLowerCase() === "svg";
function gp(e, { style: t, vars: n }, r, i) {
  Object.assign(e.style, t, i && i.getProjectionStyles(r));
  for (const s in n) e.style.setProperty(s, n[s]);
}
const vp = new Set([
  "baseFrequency",
  "diffuseConstant",
  "kernelMatrix",
  "kernelUnitLength",
  "keySplines",
  "keyTimes",
  "limitingConeAngle",
  "markerHeight",
  "markerWidth",
  "numOctaves",
  "targetX",
  "targetY",
  "surfaceScale",
  "specularConstant",
  "specularExponent",
  "stdDeviation",
  "tableValues",
  "viewBox",
  "gradientTransform",
  "pathLength",
  "startOffset",
  "textLength",
  "lengthAdjust",
]);
function yp(e, t, n, r) {
  gp(e, t, void 0, r);
  for (const i in t.attrs) e.setAttribute(vp.has(i) ? i : Ia(i), t.attrs[i]);
}
const ms = {};
function Yv(e) {
  Object.assign(ms, e);
}
function xp(e, { layout: t, layoutId: n }) {
  return (
    fn.has(e) ||
    e.startsWith("origin") ||
    ((t || n !== void 0) && (!!ms[e] || e === "opacity"))
  );
}
function Qa(e, t, n) {
  var r;
  const { style: i } = e,
    s = {};
  for (const o in i)
    (me(i[o]) ||
      (t.style && me(t.style[o])) ||
      xp(o, e) ||
      ((r = n == null ? void 0 : n.getValue(o)) === null || r === void 0
        ? void 0
        : r.liveStyle) !== void 0) &&
      (s[o] = i[o]);
  return s;
}
function wp(e, t, n) {
  const r = Qa(e, t, n);
  for (const i in e)
    if (me(e[i]) || me(t[i])) {
      const s =
        Zn.indexOf(i) !== -1
          ? "attr" + i.charAt(0).toUpperCase() + i.substring(1)
          : i;
      r[s] = e[i];
    }
  return r;
}
function Zv(e, t) {
  try {
    t.dimensions =
      typeof e.getBBox == "function" ? e.getBBox() : e.getBoundingClientRect();
  } catch {
    t.dimensions = {
      x: 0,
      y: 0,
      width: 0,
      height: 0,
    };
  }
}
const Ac = ["x", "y", "width", "height", "cx", "cy", "r"],
  Jv = {
    useVisualState: dp({
      scrapeMotionValuesFromProps: wp,
      createRenderState: mp,
      onUpdate: ({
        props: e,
        prevProps: t,
        current: n,
        renderState: r,
        latestValues: i,
      }) => {
        if (!n) return;
        let s = !!e.drag;
        if (!s) {
          for (const l in i)
            if (fn.has(l)) {
              s = !0;
              break;
            }
        }
        if (!s) return;
        let o = !t;
        if (t)
          for (let l = 0; l < Ac.length; l++) {
            const a = Ac[l];
            e[a] !== t[a] && (o = !0);
          }
        o &&
          U.read(() => {
            (Zv(n, r),
              U.render(() => {
                ($a(r, i, Ga(n.tagName), e.transformTemplate), yp(n, r));
              }));
          });
      },
    }),
  },
  qv = {
    useVisualState: dp({
      scrapeMotionValuesFromProps: Qa,
      createRenderState: Wa,
    }),
  };
function Sp(e, t, n) {
  for (const r in t) !me(t[r]) && !xp(r, n) && (e[r] = t[r]);
}
function ey({ transformTemplate: e }, t) {
  return j.useMemo(() => {
    const n = Wa();
    return (Ka(n, t, e), Object.assign({}, n.vars, n.style));
  }, [t]);
}
function ty(e, t) {
  const n = e.style || {},
    r = {};
  return (Sp(r, n, e), Object.assign(r, ey(e, t)), r);
}
function ny(e, t) {
  const n = {},
    r = ty(e, t);
  return (
    e.drag &&
      e.dragListener !== !1 &&
      ((n.draggable = !1),
      (r.userSelect = r.WebkitUserSelect = r.WebkitTouchCallout = "none"),
      (r.touchAction =
        e.drag === !0 ? "none" : `pan-${e.drag === "x" ? "y" : "x"}`)),
    e.tabIndex === void 0 &&
      (e.onTap || e.onTapStart || e.whileTap) &&
      (n.tabIndex = 0),
    (n.style = r),
    n
  );
}
function ry(e, t, n, r) {
  const i = j.useMemo(() => {
    const s = mp();
    return (
      $a(s, t, Ga(r), e.transformTemplate),
      {
        ...s.attrs,
        style: {
          ...s.style,
        },
      }
    );
  }, [t]);
  if (e.style) {
    const s = {};
    (Sp(s, e.style, e),
      (i.style = {
        ...s,
        ...i.style,
      }));
  }
  return i;
}
function iy(e = !1) {
  return (n, r, i, { latestValues: s }, o) => {
    const a = (ba(n) ? ry : ny)(r, s, o, n),
      u = xv(r, typeof n == "string", e),
      c =
        n !== j.Fragment
          ? {
              ...u,
              ...a,
              ref: i,
            }
          : {},
      { children: d } = r,
      f = j.useMemo(() => (me(d) ? d.get() : d), [d]);
    return j.createElement(n, {
      ...c,
      children: f,
    });
  };
}
function sy(e, t) {
  return function (
    r,
    { forwardMotionProps: i } = {
      forwardMotionProps: !1,
    },
  ) {
    const o = {
      ...(ba(r) ? Jv : qv),
      preloadedFeatures: e,
      useRender: iy(i),
      createVisualElement: t,
      Component: r,
    };
    return Nv(o);
  };
}
function kp(e, t) {
  if (!Array.isArray(t)) return !1;
  const n = t.length;
  if (n !== e.length) return !1;
  for (let r = 0; r < n; r++) if (t[r] !== e[r]) return !1;
  return !0;
}
function Us(e, t, n) {
  const r = e.getProps();
  return Ba(r, t, n !== void 0 ? n : r.custom, e);
}
const oy = Va(() => window.ScrollTimeline !== void 0);
class ly {
  constructor(t) {
    ((this.stop = () => this.runAll("stop")),
      (this.animations = t.filter(Boolean)));
  }
  get finished() {
    return Promise.all(
      this.animations.map((t) => ("finished" in t ? t.finished : t)),
    );
  }
  getAll(t) {
    return this.animations[0][t];
  }
  setAll(t, n) {
    for (let r = 0; r < this.animations.length; r++) this.animations[r][t] = n;
  }
  attachTimeline(t, n) {
    const r = this.animations.map((i) => {
      if (oy() && i.attachTimeline) return i.attachTimeline(t);
      if (typeof n == "function") return n(i);
    });
    return () => {
      r.forEach((i, s) => {
        (i && i(), this.animations[s].stop());
      });
    };
  }
  get time() {
    return this.getAll("time");
  }
  set time(t) {
    this.setAll("time", t);
  }
  get speed() {
    return this.getAll("speed");
  }
  set speed(t) {
    this.setAll("speed", t);
  }
  get startTime() {
    return this.getAll("startTime");
  }
  get duration() {
    let t = 0;
    for (let n = 0; n < this.animations.length; n++)
      t = Math.max(t, this.animations[n].duration);
    return t;
  }
  runAll(t) {
    this.animations.forEach((n) => n[t]());
  }
  flatten() {
    this.runAll("flatten");
  }
  play() {
    this.runAll("play");
  }
  pause() {
    this.runAll("pause");
  }
  cancel() {
    this.runAll("cancel");
  }
  complete() {
    this.runAll("complete");
  }
}
class ay extends ly {
  then(t, n) {
    return Promise.all(this.animations).then(t).catch(n);
  }
}
function Xa(e, t) {
  return e ? e[t] || e.default || e : void 0;
}
const Pl = 2e4;
function Pp(e) {
  let t = 0;
  const n = 50;
  let r = e.next(t);
  for (; !r.done && t < Pl; ) ((t += n), (r = e.next(t)));
  return t >= Pl ? 1 / 0 : t;
}
function Ya(e) {
  return typeof e == "function";
}
function Nc(e, t) {
  ((e.timeline = t), (e.onfinish = null));
}
const Za = (e) => Array.isArray(e) && typeof e[0] == "number",
  uy = {
    linearEasing: void 0,
  };
function cy(e, t) {
  const n = Va(e);
  return () => {
    var r;
    return (r = uy[t]) !== null && r !== void 0 ? r : n();
  };
}
const gs = cy(() => {
    try {
      document.createElement("div").animate(
        {
          opacity: 0,
        },
        {
          easing: "linear(0, 1)",
        },
      );
    } catch {
      return !1;
    }
    return !0;
  }, "linearEasing"),
  Tp = (e, t, n = 10) => {
    let r = "";
    const i = Math.max(Math.round(t / n), 2);
    for (let s = 0; s < i; s++) r += e($n(0, i - 1, s)) + ", ";
    return `linear(${r.substring(0, r.length - 2)})`;
  };
function Cp(e) {
  return !!(
    (typeof e == "function" && gs()) ||
    !e ||
    (typeof e == "string" && (e in Tl || gs())) ||
    Za(e) ||
    (Array.isArray(e) && e.every(Cp))
  );
}
const hr = ([e, t, n, r]) => `cubic-bezier(${e}, ${t}, ${n}, ${r})`,
  Tl = {
    linear: "linear",
    ease: "ease",
    easeIn: "ease-in",
    easeOut: "ease-out",
    easeInOut: "ease-in-out",
    circIn: hr([0, 0.65, 0.55, 1]),
    circOut: hr([0.55, 0, 1, 0.45]),
    backIn: hr([0.31, 0.01, 0.66, -0.59]),
    backOut: hr([0.33, 1.53, 0.69, 0.99]),
  };
function Ep(e, t) {
  if (e)
    return typeof e == "function" && gs()
      ? Tp(e, t)
      : Za(e)
        ? hr(e)
        : Array.isArray(e)
          ? e.map((n) => Ep(n, t) || Tl.easeOut)
          : Tl[e];
}
const Ke = {
  x: !1,
  y: !1,
};
function Ap() {
  return Ke.x || Ke.y;
}
function dy(e, t, n) {
  var r;
  if (e instanceof Element) return [e];
  if (typeof e == "string") {
    let i = document;
    const s = (r = void 0) !== null && r !== void 0 ? r : i.querySelectorAll(e);
    return s ? Array.from(s) : [];
  }
  return Array.from(e);
}
function Np(e, t) {
  const n = dy(e),
    r = new AbortController(),
    i = {
      passive: !0,
      ...t,
      signal: r.signal,
    };
  return [n, i, () => r.abort()];
}
function jc(e) {
  return (t) => {
    t.pointerType === "touch" || Ap() || e(t);
  };
}
function fy(e, t, n = {}) {
  const [r, i, s] = Np(e, n),
    o = jc((l) => {
      const { target: a } = l,
        u = t(l);
      if (typeof u != "function" || !a) return;
      const c = jc((d) => {
        (u(d), a.removeEventListener("pointerleave", c));
      });
      a.addEventListener("pointerleave", c, i);
    });
  return (
    r.forEach((l) => {
      l.addEventListener("pointerenter", o, i);
    }),
    s
  );
}
const jp = (e, t) => (t ? (e === t ? !0 : jp(e, t.parentElement)) : !1),
  Ja = (e) =>
    e.pointerType === "mouse"
      ? typeof e.button != "number" || e.button <= 0
      : e.isPrimary !== !1,
  hy = new Set(["BUTTON", "INPUT", "SELECT", "TEXTAREA", "A"]);
function py(e) {
  return hy.has(e.tagName) || e.tabIndex !== -1;
}
const pr = new WeakSet();
function Lc(e) {
  return (t) => {
    t.key === "Enter" && e(t);
  };
}
function xo(e, t) {
  e.dispatchEvent(
    new PointerEvent("pointer" + t, {
      isPrimary: !0,
      bubbles: !0,
    }),
  );
}
const my = (e, t) => {
  const n = e.currentTarget;
  if (!n) return;
  const r = Lc(() => {
    if (pr.has(n)) return;
    xo(n, "down");
    const i = Lc(() => {
        xo(n, "up");
      }),
      s = () => xo(n, "cancel");
    (n.addEventListener("keyup", i, t), n.addEventListener("blur", s, t));
  });
  (n.addEventListener("keydown", r, t),
    n.addEventListener("blur", () => n.removeEventListener("keydown", r), t));
};
function Mc(e) {
  return Ja(e) && !Ap();
}
function gy(e, t, n = {}) {
  const [r, i, s] = Np(e, n),
    o = (l) => {
      const a = l.currentTarget;
      if (!Mc(l) || pr.has(a)) return;
      pr.add(a);
      const u = t(l),
        c = (v, y) => {
          (window.removeEventListener("pointerup", d),
            window.removeEventListener("pointercancel", f),
            !(!Mc(v) || !pr.has(a)) &&
              (pr.delete(a),
              typeof u == "function" &&
                u(v, {
                  success: y,
                })));
        },
        d = (v) => {
          c(v, n.useGlobalTarget || jp(a, v.target));
        },
        f = (v) => {
          c(v, !1);
        };
      (window.addEventListener("pointerup", d, i),
        window.addEventListener("pointercancel", f, i));
    };
  return (
    r.forEach((l) => {
      (!py(l) && l.getAttribute("tabindex") === null && (l.tabIndex = 0),
        (n.useGlobalTarget ? window : l).addEventListener("pointerdown", o, i),
        l.addEventListener("focus", (u) => my(u, i), i));
    }),
    s
  );
}
function vy(e) {
  return e === "x" || e === "y"
    ? Ke[e]
      ? null
      : ((Ke[e] = !0),
        () => {
          Ke[e] = !1;
        })
    : Ke.x || Ke.y
      ? null
      : ((Ke.x = Ke.y = !0),
        () => {
          Ke.x = Ke.y = !1;
        });
}
const Lp = new Set([
  "width",
  "height",
  "top",
  "left",
  "right",
  "bottom",
  ...Zn,
]);
let Ui;
function yy() {
  Ui = void 0;
}
const rt = {
  now: () => (
    Ui === void 0 &&
      rt.set(
        ae.isProcessing || hv.useManualTiming
          ? ae.timestamp
          : performance.now(),
      ),
    Ui
  ),
  set: (e) => {
    ((Ui = e), queueMicrotask(yy));
  },
};
function qa(e, t) {
  e.indexOf(t) === -1 && e.push(t);
}
function eu(e, t) {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}
class tu {
  constructor() {
    this.subscriptions = [];
  }
  add(t) {
    return (qa(this.subscriptions, t), () => eu(this.subscriptions, t));
  }
  notify(t, n, r) {
    const i = this.subscriptions.length;
    if (i)
      if (i === 1) this.subscriptions[0](t, n, r);
      else
        for (let s = 0; s < i; s++) {
          const o = this.subscriptions[s];
          o && o(t, n, r);
        }
  }
  getSize() {
    return this.subscriptions.length;
  }
  clear() {
    this.subscriptions.length = 0;
  }
}
function Mp(e, t) {
  return t ? e * (1e3 / t) : 0;
}
const Dc = 30,
  xy = (e) => !isNaN(parseFloat(e));
class wy {
  constructor(t, n = {}) {
    ((this.version = "11.18.2"),
      (this.canTrackVelocity = null),
      (this.events = {}),
      (this.updateAndNotify = (r, i = !0) => {
        const s = rt.now();
        (this.updatedAt !== s && this.setPrevFrameValue(),
          (this.prev = this.current),
          this.setCurrent(r),
          this.current !== this.prev &&
            this.events.change &&
            this.events.change.notify(this.current),
          i &&
            this.events.renderRequest &&
            this.events.renderRequest.notify(this.current));
      }),
      (this.hasAnimated = !1),
      this.setCurrent(t),
      (this.owner = n.owner));
  }
  setCurrent(t) {
    ((this.current = t),
      (this.updatedAt = rt.now()),
      this.canTrackVelocity === null &&
        t !== void 0 &&
        (this.canTrackVelocity = xy(this.current)));
  }
  setPrevFrameValue(t = this.current) {
    ((this.prevFrameValue = t), (this.prevUpdatedAt = this.updatedAt));
  }
  onChange(t) {
    return this.on("change", t);
  }
  on(t, n) {
    this.events[t] || (this.events[t] = new tu());
    const r = this.events[t].add(n);
    return t === "change"
      ? () => {
          (r(),
            U.read(() => {
              this.events.change.getSize() || this.stop();
            }));
        }
      : r;
  }
  clearListeners() {
    for (const t in this.events) this.events[t].clear();
  }
  attach(t, n) {
    ((this.passiveEffect = t), (this.stopPassiveEffect = n));
  }
  set(t, n = !0) {
    !n || !this.passiveEffect
      ? this.updateAndNotify(t, n)
      : this.passiveEffect(t, this.updateAndNotify);
  }
  setWithVelocity(t, n, r) {
    (this.set(n),
      (this.prev = void 0),
      (this.prevFrameValue = t),
      (this.prevUpdatedAt = this.updatedAt - r));
  }
  jump(t, n = !0) {
    (this.updateAndNotify(t),
      (this.prev = t),
      (this.prevUpdatedAt = this.prevFrameValue = void 0),
      n && this.stop(),
      this.stopPassiveEffect && this.stopPassiveEffect());
  }
  get() {
    return this.current;
  }
  getPrevious() {
    return this.prev;
  }
  getVelocity() {
    const t = rt.now();
    if (
      !this.canTrackVelocity ||
      this.prevFrameValue === void 0 ||
      t - this.updatedAt > Dc
    )
      return 0;
    const n = Math.min(this.updatedAt - this.prevUpdatedAt, Dc);
    return Mp(parseFloat(this.current) - parseFloat(this.prevFrameValue), n);
  }
  start(t) {
    return (
      this.stop(),
      new Promise((n) => {
        ((this.hasAnimated = !0),
          (this.animation = t(n)),
          this.events.animationStart && this.events.animationStart.notify());
      }).then(() => {
        (this.events.animationComplete &&
          this.events.animationComplete.notify(),
          this.clearAnimation());
      })
    );
  }
  stop() {
    (this.animation &&
      (this.animation.stop(),
      this.events.animationCancel && this.events.animationCancel.notify()),
      this.clearAnimation());
  }
  isAnimating() {
    return !!this.animation;
  }
  clearAnimation() {
    delete this.animation;
  }
  destroy() {
    (this.clearListeners(),
      this.stop(),
      this.stopPassiveEffect && this.stopPassiveEffect());
  }
}
function Qr(e, t) {
  return new wy(e, t);
}
function Sy(e, t, n) {
  e.hasValue(t) ? e.getValue(t).set(n) : e.addValue(t, Qr(n));
}
function ky(e, t) {
  const n = Us(e, t);
  let { transitionEnd: r = {}, transition: i = {}, ...s } = n || {};
  s = {
    ...s,
    ...r,
  };
  for (const o in s) {
    const l = _v(s[o]);
    Sy(e, o, l);
  }
}
function Py(e) {
  return !!(me(e) && e.add);
}
function Cl(e, t) {
  const n = e.getValue("willChange");
  if (Py(n)) return n.add(t);
}
function Dp(e) {
  return e.props[ap];
}
const Rp = (e, t, n) =>
    (((1 - 3 * n + 3 * t) * e + (3 * n - 6 * t)) * e + 3 * t) * e,
  Ty = 1e-7,
  Cy = 12;
function Ey(e, t, n, r, i) {
  let s,
    o,
    l = 0;
  do ((o = t + (n - t) / 2), (s = Rp(o, r, i) - e), s > 0 ? (n = o) : (t = o));
  while (Math.abs(s) > Ty && ++l < Cy);
  return o;
}
function ri(e, t, n, r) {
  if (e === t && n === r) return Le;
  const i = (s) => Ey(s, 0, 1, e, n);
  return (s) => (s === 0 || s === 1 ? s : Rp(i(s), t, r));
}
const _p = (e) => (t) => (t <= 0.5 ? e(2 * t) / 2 : (2 - e(2 * (1 - t))) / 2),
  Vp = (e) => (t) => 1 - e(1 - t),
  zp = ri(0.33, 1.53, 0.69, 0.99),
  nu = Vp(zp),
  Fp = _p(nu),
  Ip = (e) =>
    (e *= 2) < 1 ? 0.5 * nu(e) : 0.5 * (2 - Math.pow(2, -10 * (e - 1))),
  ru = (e) => 1 - Math.sin(Math.acos(e)),
  Op = Vp(ru),
  bp = _p(ru),
  Bp = (e) => /^0[^.\s]+$/u.test(e);
function Ay(e) {
  return typeof e == "number"
    ? e === 0
    : e !== null
      ? e === "none" || e === "0" || Bp(e)
      : !0;
}
const Cr = (e) => Math.round(e * 1e5) / 1e5,
  iu = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu;
function Ny(e) {
  return e == null;
}
const jy =
    /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu,
  su = (e, t) => (n) =>
    !!(
      (typeof n == "string" && jy.test(n) && n.startsWith(e)) ||
      (t && !Ny(n) && Object.prototype.hasOwnProperty.call(n, t))
    ),
  Up = (e, t, n) => (r) => {
    if (typeof r != "string") return r;
    const [i, s, o, l] = r.match(iu);
    return {
      [e]: parseFloat(i),
      [t]: parseFloat(s),
      [n]: parseFloat(o),
      alpha: l !== void 0 ? parseFloat(l) : 1,
    };
  },
  Ly = (e) => mt(0, 255, e),
  wo = {
    ...Jn,
    transform: (e) => Math.round(Ly(e)),
  },
  qt = {
    test: su("rgb", "red"),
    parse: Up("red", "green", "blue"),
    transform: ({ red: e, green: t, blue: n, alpha: r = 1 }) =>
      "rgba(" +
      wo.transform(e) +
      ", " +
      wo.transform(t) +
      ", " +
      wo.transform(n) +
      ", " +
      Cr(Gr.transform(r)) +
      ")",
  };
function My(e) {
  let t = "",
    n = "",
    r = "",
    i = "";
  return (
    e.length > 5
      ? ((t = e.substring(1, 3)),
        (n = e.substring(3, 5)),
        (r = e.substring(5, 7)),
        (i = e.substring(7, 9)))
      : ((t = e.substring(1, 2)),
        (n = e.substring(2, 3)),
        (r = e.substring(3, 4)),
        (i = e.substring(4, 5)),
        (t += t),
        (n += n),
        (r += r),
        (i += i)),
    {
      red: parseInt(t, 16),
      green: parseInt(n, 16),
      blue: parseInt(r, 16),
      alpha: i ? parseInt(i, 16) / 255 : 1,
    }
  );
}
const El = {
    test: su("#"),
    parse: My,
    transform: qt.transform,
  },
  An = {
    test: su("hsl", "hue"),
    parse: Up("hue", "saturation", "lightness"),
    transform: ({ hue: e, saturation: t, lightness: n, alpha: r = 1 }) =>
      "hsla(" +
      Math.round(e) +
      ", " +
      nt.transform(Cr(t)) +
      ", " +
      nt.transform(Cr(n)) +
      ", " +
      Cr(Gr.transform(r)) +
      ")",
  },
  he = {
    test: (e) => qt.test(e) || El.test(e) || An.test(e),
    parse: (e) =>
      qt.test(e) ? qt.parse(e) : An.test(e) ? An.parse(e) : El.parse(e),
    transform: (e) =>
      typeof e == "string"
        ? e
        : e.hasOwnProperty("red")
          ? qt.transform(e)
          : An.transform(e),
  },
  Dy =
    /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;
function Ry(e) {
  var t, n;
  return (
    isNaN(e) &&
    typeof e == "string" &&
    (((t = e.match(iu)) === null || t === void 0 ? void 0 : t.length) || 0) +
      (((n = e.match(Dy)) === null || n === void 0 ? void 0 : n.length) || 0) >
      0
  );
}
const Hp = "number",
  Kp = "color",
  _y = "var",
  Vy = "var(",
  Rc = "${}",
  zy =
    /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;
function Xr(e) {
  const t = e.toString(),
    n = [],
    r = {
      color: [],
      number: [],
      var: [],
    },
    i = [];
  let s = 0;
  const l = t
    .replace(
      zy,
      (a) => (
        he.test(a)
          ? (r.color.push(s), i.push(Kp), n.push(he.parse(a)))
          : a.startsWith(Vy)
            ? (r.var.push(s), i.push(_y), n.push(a))
            : (r.number.push(s), i.push(Hp), n.push(parseFloat(a))),
        ++s,
        Rc
      ),
    )
    .split(Rc);
  return {
    values: n,
    split: l,
    indexes: r,
    types: i,
  };
}
function $p(e) {
  return Xr(e).values;
}
function Wp(e) {
  const { split: t, types: n } = Xr(e),
    r = t.length;
  return (i) => {
    let s = "";
    for (let o = 0; o < r; o++)
      if (((s += t[o]), i[o] !== void 0)) {
        const l = n[o];
        l === Hp
          ? (s += Cr(i[o]))
          : l === Kp
            ? (s += he.transform(i[o]))
            : (s += i[o]);
      }
    return s;
  };
}
const Fy = (e) => (typeof e == "number" ? 0 : e);
function Iy(e) {
  const t = $p(e);
  return Wp(e)(t.map(Fy));
}
const Ft = {
    test: Ry,
    parse: $p,
    createTransformer: Wp,
    getAnimatableNone: Iy,
  },
  Oy = new Set(["brightness", "contrast", "saturate", "opacity"]);
function by(e) {
  const [t, n] = e.slice(0, -1).split("(");
  if (t === "drop-shadow") return e;
  const [r] = n.match(iu) || [];
  if (!r) return e;
  const i = n.replace(r, "");
  let s = Oy.has(t) ? 1 : 0;
  return (r !== n && (s *= 100), t + "(" + s + i + ")");
}
const By = /\b([a-z-]*)\(.*?\)/gu,
  Al = {
    ...Ft,
    getAnimatableNone: (e) => {
      const t = e.match(By);
      return t ? t.map(by).join(" ") : e;
    },
  },
  Uy = {
    ...Ha,
    color: he,
    backgroundColor: he,
    outlineColor: he,
    fill: he,
    stroke: he,
    borderColor: he,
    borderTopColor: he,
    borderRightColor: he,
    borderBottomColor: he,
    borderLeftColor: he,
    filter: Al,
    WebkitFilter: Al,
  },
  ou = (e) => Uy[e];
function Gp(e, t) {
  let n = ou(e);
  return (
    n !== Al && (n = Ft),
    n.getAnimatableNone ? n.getAnimatableNone(t) : void 0
  );
}
const Hy = new Set(["auto", "none", "0"]);
function Ky(e, t, n) {
  let r = 0,
    i;
  for (; r < e.length && !i; ) {
    const s = e[r];
    (typeof s == "string" && !Hy.has(s) && Xr(s).values.length && (i = e[r]),
      r++);
  }
  if (i && n) for (const s of t) e[s] = Gp(n, i);
}
const _c = (e) => e === Jn || e === L,
  Vc = (e, t) => parseFloat(e.split(", ")[t]),
  zc =
    (e, t) =>
    (n, { transform: r }) => {
      if (r === "none" || !r) return 0;
      const i = r.match(/^matrix3d\((.+)\)$/u);
      if (i) return Vc(i[1], t);
      {
        const s = r.match(/^matrix\((.+)\)$/u);
        return s ? Vc(s[1], e) : 0;
      }
    },
  $y = new Set(["x", "y", "z"]),
  Wy = Zn.filter((e) => !$y.has(e));
function Gy(e) {
  const t = [];
  return (
    Wy.forEach((n) => {
      const r = e.getValue(n);
      r !== void 0 &&
        (t.push([n, r.get()]), r.set(n.startsWith("scale") ? 1 : 0));
    }),
    t
  );
}
const Gn = {
  width: ({ x: e }, { paddingLeft: t = "0", paddingRight: n = "0" }) =>
    e.max - e.min - parseFloat(t) - parseFloat(n),
  height: ({ y: e }, { paddingTop: t = "0", paddingBottom: n = "0" }) =>
    e.max - e.min - parseFloat(t) - parseFloat(n),
  top: (e, { top: t }) => parseFloat(t),
  left: (e, { left: t }) => parseFloat(t),
  bottom: ({ y: e }, { top: t }) => parseFloat(t) + (e.max - e.min),
  right: ({ x: e }, { left: t }) => parseFloat(t) + (e.max - e.min),
  x: zc(4, 13),
  y: zc(5, 14),
};
Gn.translateX = Gn.x;
Gn.translateY = Gn.y;
const rn = new Set();
let Nl = !1,
  jl = !1;
function Qp() {
  if (jl) {
    const e = Array.from(rn).filter((r) => r.needsMeasurement),
      t = new Set(e.map((r) => r.element)),
      n = new Map();
    (t.forEach((r) => {
      const i = Gy(r);
      i.length && (n.set(r, i), r.render());
    }),
      e.forEach((r) => r.measureInitialState()),
      t.forEach((r) => {
        r.render();
        const i = n.get(r);
        i &&
          i.forEach(([s, o]) => {
            var l;
            (l = r.getValue(s)) === null || l === void 0 || l.set(o);
          });
      }),
      e.forEach((r) => r.measureEndState()),
      e.forEach((r) => {
        r.suspendedScrollY !== void 0 && window.scrollTo(0, r.suspendedScrollY);
      }));
  }
  ((jl = !1), (Nl = !1), rn.forEach((e) => e.complete()), rn.clear());
}
function Xp() {
  rn.forEach((e) => {
    (e.readKeyframes(), e.needsMeasurement && (jl = !0));
  });
}
function Qy() {
  (Xp(), Qp());
}
class lu {
  constructor(t, n, r, i, s, o = !1) {
    ((this.isComplete = !1),
      (this.isAsync = !1),
      (this.needsMeasurement = !1),
      (this.isScheduled = !1),
      (this.unresolvedKeyframes = [...t]),
      (this.onComplete = n),
      (this.name = r),
      (this.motionValue = i),
      (this.element = s),
      (this.isAsync = o));
  }
  scheduleResolve() {
    ((this.isScheduled = !0),
      this.isAsync
        ? (rn.add(this), Nl || ((Nl = !0), U.read(Xp), U.resolveKeyframes(Qp)))
        : (this.readKeyframes(), this.complete()));
  }
  readKeyframes() {
    const {
      unresolvedKeyframes: t,
      name: n,
      element: r,
      motionValue: i,
    } = this;
    for (let s = 0; s < t.length; s++)
      if (t[s] === null)
        if (s === 0) {
          const o = i == null ? void 0 : i.get(),
            l = t[t.length - 1];
          if (o !== void 0) t[0] = o;
          else if (r && n) {
            const a = r.readValue(n, l);
            a != null && (t[0] = a);
          }
          (t[0] === void 0 && (t[0] = l), i && o === void 0 && i.set(t[0]));
        } else t[s] = t[s - 1];
  }
  setFinalKeyframe() {}
  measureInitialState() {}
  renderEndStyles() {}
  measureEndState() {}
  complete() {
    ((this.isComplete = !0),
      this.onComplete(this.unresolvedKeyframes, this.finalKeyframe),
      rn.delete(this));
  }
  cancel() {
    this.isComplete || ((this.isScheduled = !1), rn.delete(this));
  }
  resume() {
    this.isComplete || this.scheduleResolve();
  }
}
const Yp = (e) => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(e),
  Xy = /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;
function Yy(e) {
  const t = Xy.exec(e);
  if (!t) return [,];
  const [, n, r, i] = t;
  return [`--${n ?? r}`, i];
}
function Zp(e, t, n = 1) {
  const [r, i] = Yy(e);
  if (!r) return;
  const s = window.getComputedStyle(t).getPropertyValue(r);
  if (s) {
    const o = s.trim();
    return Yp(o) ? parseFloat(o) : o;
  }
  return Ua(i) ? Zp(i, t, n + 1) : i;
}
const Jp = (e) => (t) => t.test(e),
  Zy = {
    test: (e) => e === "auto",
    parse: (e) => e,
  },
  qp = [Jn, L, nt, xt, bv, Ov, Zy],
  Fc = (e) => qp.find(Jp(e));
class em extends lu {
  constructor(t, n, r, i, s) {
    super(t, n, r, i, s, !0);
  }
  readKeyframes() {
    const { unresolvedKeyframes: t, element: n, name: r } = this;
    if (!n || !n.current) return;
    super.readKeyframes();
    for (let a = 0; a < t.length; a++) {
      let u = t[a];
      if (typeof u == "string" && ((u = u.trim()), Ua(u))) {
        const c = Zp(u, n.current);
        (c !== void 0 && (t[a] = c),
          a === t.length - 1 && (this.finalKeyframe = u));
      }
    }
    if ((this.resolveNoneKeyframes(), !Lp.has(r) || t.length !== 2)) return;
    const [i, s] = t,
      o = Fc(i),
      l = Fc(s);
    if (o !== l)
      if (_c(o) && _c(l))
        for (let a = 0; a < t.length; a++) {
          const u = t[a];
          typeof u == "string" && (t[a] = parseFloat(u));
        }
      else this.needsMeasurement = !0;
  }
  resolveNoneKeyframes() {
    const { unresolvedKeyframes: t, name: n } = this,
      r = [];
    for (let i = 0; i < t.length; i++) Ay(t[i]) && r.push(i);
    r.length && Ky(t, r, n);
  }
  measureInitialState() {
    const { element: t, unresolvedKeyframes: n, name: r } = this;
    if (!t || !t.current) return;
    (r === "height" && (this.suspendedScrollY = window.pageYOffset),
      (this.measuredOrigin = Gn[r](
        t.measureViewportBox(),
        window.getComputedStyle(t.current),
      )),
      (n[0] = this.measuredOrigin));
    const i = n[n.length - 1];
    i !== void 0 && t.getValue(r, i).jump(i, !1);
  }
  measureEndState() {
    var t;
    const { element: n, name: r, unresolvedKeyframes: i } = this;
    if (!n || !n.current) return;
    const s = n.getValue(r);
    s && s.jump(this.measuredOrigin, !1);
    const o = i.length - 1,
      l = i[o];
    ((i[o] = Gn[r](n.measureViewportBox(), window.getComputedStyle(n.current))),
      l !== null && this.finalKeyframe === void 0 && (this.finalKeyframe = l),
      !((t = this.removedTransforms) === null || t === void 0) &&
        t.length &&
        this.removedTransforms.forEach(([a, u]) => {
          n.getValue(a).set(u);
        }),
      this.resolveNoneKeyframes());
  }
}
const Ic = (e, t) =>
  t === "zIndex"
    ? !1
    : !!(
        typeof e == "number" ||
        Array.isArray(e) ||
        (typeof e == "string" &&
          (Ft.test(e) || e === "0") &&
          !e.startsWith("url("))
      );
function Jy(e) {
  const t = e[0];
  if (e.length === 1) return !0;
  for (let n = 0; n < e.length; n++) if (e[n] !== t) return !0;
}
function qy(e, t, n, r) {
  const i = e[0];
  if (i === null) return !1;
  if (t === "display" || t === "visibility") return !0;
  const s = e[e.length - 1],
    o = Ic(i, t),
    l = Ic(s, t);
  return !o || !l ? !1 : Jy(e) || ((n === "spring" || Ya(n)) && r);
}
const e1 = (e) => e !== null;
function Hs(e, { repeat: t, repeatType: n = "loop" }, r) {
  const i = e.filter(e1),
    s = t && n !== "loop" && t % 2 === 1 ? 0 : i.length - 1;
  return !s || r === void 0 ? i[s] : r;
}
const t1 = 40;
class tm {
  constructor({
    autoplay: t = !0,
    delay: n = 0,
    type: r = "keyframes",
    repeat: i = 0,
    repeatDelay: s = 0,
    repeatType: o = "loop",
    ...l
  }) {
    ((this.isStopped = !1),
      (this.hasAttemptedResolve = !1),
      (this.createdAt = rt.now()),
      (this.options = {
        autoplay: t,
        delay: n,
        type: r,
        repeat: i,
        repeatDelay: s,
        repeatType: o,
        ...l,
      }),
      this.updateFinishedPromise());
  }
  calcStartTime() {
    return this.resolvedAt
      ? this.resolvedAt - this.createdAt > t1
        ? this.resolvedAt
        : this.createdAt
      : this.createdAt;
  }
  get resolved() {
    return (
      !this._resolved && !this.hasAttemptedResolve && Qy(),
      this._resolved
    );
  }
  onKeyframesResolved(t, n) {
    ((this.resolvedAt = rt.now()), (this.hasAttemptedResolve = !0));
    const {
      name: r,
      type: i,
      velocity: s,
      delay: o,
      onComplete: l,
      onUpdate: a,
      isGenerator: u,
    } = this.options;
    if (!u && !qy(t, r, i, s))
      if (o) this.options.duration = 0;
      else {
        (a && a(Hs(t, this.options, n)),
          l && l(),
          this.resolveFinishedPromise());
        return;
      }
    const c = this.initPlayback(t, n);
    c !== !1 &&
      ((this._resolved = {
        keyframes: t,
        finalKeyframe: n,
        ...c,
      }),
      this.onPostResolved());
  }
  onPostResolved() {}
  then(t, n) {
    return this.currentFinishedPromise.then(t, n);
  }
  flatten() {
    ((this.options.type = "keyframes"), (this.options.ease = "linear"));
  }
  updateFinishedPromise() {
    this.currentFinishedPromise = new Promise((t) => {
      this.resolveFinishedPromise = t;
    });
  }
}
const $ = (e, t, n) => e + (t - e) * n;
function So(e, t, n) {
  return (
    n < 0 && (n += 1),
    n > 1 && (n -= 1),
    n < 1 / 6
      ? e + (t - e) * 6 * n
      : n < 1 / 2
        ? t
        : n < 2 / 3
          ? e + (t - e) * (2 / 3 - n) * 6
          : e
  );
}
function n1({ hue: e, saturation: t, lightness: n, alpha: r }) {
  ((e /= 360), (t /= 100), (n /= 100));
  let i = 0,
    s = 0,
    o = 0;
  if (!t) i = s = o = n;
  else {
    const l = n < 0.5 ? n * (1 + t) : n + t - n * t,
      a = 2 * n - l;
    ((i = So(a, l, e + 1 / 3)), (s = So(a, l, e)), (o = So(a, l, e - 1 / 3)));
  }
  return {
    red: Math.round(i * 255),
    green: Math.round(s * 255),
    blue: Math.round(o * 255),
    alpha: r,
  };
}
function vs(e, t) {
  return (n) => (n > 0 ? t : e);
}
const ko = (e, t, n) => {
    const r = e * e,
      i = n * (t * t - r) + r;
    return i < 0 ? 0 : Math.sqrt(i);
  },
  r1 = [El, qt, An],
  i1 = (e) => r1.find((t) => t.test(e));
function Oc(e) {
  const t = i1(e);
  if (!t) return !1;
  let n = t.parse(e);
  return (t === An && (n = n1(n)), n);
}
const bc = (e, t) => {
    const n = Oc(e),
      r = Oc(t);
    if (!n || !r) return vs(e, t);
    const i = {
      ...n,
    };
    return (s) => (
      (i.red = ko(n.red, r.red, s)),
      (i.green = ko(n.green, r.green, s)),
      (i.blue = ko(n.blue, r.blue, s)),
      (i.alpha = $(n.alpha, r.alpha, s)),
      qt.transform(i)
    );
  },
  s1 = (e, t) => (n) => t(e(n)),
  ii = (...e) => e.reduce(s1),
  Ll = new Set(["none", "hidden"]);
function o1(e, t) {
  return Ll.has(e) ? (n) => (n <= 0 ? e : t) : (n) => (n >= 1 ? t : e);
}
function l1(e, t) {
  return (n) => $(e, t, n);
}
function au(e) {
  return typeof e == "number"
    ? l1
    : typeof e == "string"
      ? Ua(e)
        ? vs
        : he.test(e)
          ? bc
          : c1
      : Array.isArray(e)
        ? nm
        : typeof e == "object"
          ? he.test(e)
            ? bc
            : a1
          : vs;
}
function nm(e, t) {
  const n = [...e],
    r = n.length,
    i = e.map((s, o) => au(s)(s, t[o]));
  return (s) => {
    for (let o = 0; o < r; o++) n[o] = i[o](s);
    return n;
  };
}
function a1(e, t) {
  const n = {
      ...e,
      ...t,
    },
    r = {};
  for (const i in n)
    e[i] !== void 0 && t[i] !== void 0 && (r[i] = au(e[i])(e[i], t[i]));
  return (i) => {
    for (const s in r) n[s] = r[s](i);
    return n;
  };
}
function u1(e, t) {
  var n;
  const r = [],
    i = {
      color: 0,
      var: 0,
      number: 0,
    };
  for (let s = 0; s < t.values.length; s++) {
    const o = t.types[s],
      l = e.indexes[o][i[o]],
      a = (n = e.values[l]) !== null && n !== void 0 ? n : 0;
    ((r[s] = a), i[o]++);
  }
  return r;
}
const c1 = (e, t) => {
  const n = Ft.createTransformer(t),
    r = Xr(e),
    i = Xr(t);
  return r.indexes.var.length === i.indexes.var.length &&
    r.indexes.color.length === i.indexes.color.length &&
    r.indexes.number.length >= i.indexes.number.length
    ? (Ll.has(e) && !i.values.length) || (Ll.has(t) && !r.values.length)
      ? o1(e, t)
      : ii(nm(u1(r, i), i.values), n)
    : vs(e, t);
};
function rm(e, t, n) {
  return typeof e == "number" && typeof t == "number" && typeof n == "number"
    ? $(e, t, n)
    : au(e)(e, t);
}
const d1 = 5;
function im(e, t, n) {
  const r = Math.max(t - d1, 0);
  return Mp(n - e(r), t - r);
}
const Q = {
    stiffness: 100,
    damping: 10,
    mass: 1,
    velocity: 0,
    duration: 800,
    bounce: 0.3,
    visualDuration: 0.3,
    restSpeed: {
      granular: 0.01,
      default: 2,
    },
    restDelta: {
      granular: 0.005,
      default: 0.5,
    },
    minDuration: 0.01,
    maxDuration: 10,
    minDamping: 0.05,
    maxDamping: 1,
  },
  Bc = 0.001;
function f1({
  duration: e = Q.duration,
  bounce: t = Q.bounce,
  velocity: n = Q.velocity,
  mass: r = Q.mass,
}) {
  let i,
    s,
    o = 1 - t;
  ((o = mt(Q.minDamping, Q.maxDamping, o)),
    (e = mt(Q.minDuration, Q.maxDuration, ct(e))),
    o < 1
      ? ((i = (u) => {
          const c = u * o,
            d = c * e,
            f = c - n,
            v = Ml(u, o),
            y = Math.exp(-d);
          return Bc - (f / v) * y;
        }),
        (s = (u) => {
          const d = u * o * e,
            f = d * n + n,
            v = Math.pow(o, 2) * Math.pow(u, 2) * e,
            y = Math.exp(-d),
            x = Ml(Math.pow(u, 2), o);
          return ((-i(u) + Bc > 0 ? -1 : 1) * ((f - v) * y)) / x;
        }))
      : ((i = (u) => {
          const c = Math.exp(-u * e),
            d = (u - n) * e + 1;
          return -0.001 + c * d;
        }),
        (s = (u) => {
          const c = Math.exp(-u * e),
            d = (n - u) * (e * e);
          return c * d;
        })));
  const l = 5 / e,
    a = p1(i, s, l);
  if (((e = ut(e)), isNaN(a)))
    return {
      stiffness: Q.stiffness,
      damping: Q.damping,
      duration: e,
    };
  {
    const u = Math.pow(a, 2) * r;
    return {
      stiffness: u,
      damping: o * 2 * Math.sqrt(r * u),
      duration: e,
    };
  }
}
const h1 = 12;
function p1(e, t, n) {
  let r = n;
  for (let i = 1; i < h1; i++) r = r - e(r) / t(r);
  return r;
}
function Ml(e, t) {
  return e * Math.sqrt(1 - t * t);
}
const m1 = ["duration", "bounce"],
  g1 = ["stiffness", "damping", "mass"];
function Uc(e, t) {
  return t.some((n) => e[n] !== void 0);
}
function v1(e) {
  let t = {
    velocity: Q.velocity,
    stiffness: Q.stiffness,
    damping: Q.damping,
    mass: Q.mass,
    isResolvedFromDuration: !1,
    ...e,
  };
  if (!Uc(e, g1) && Uc(e, m1))
    if (e.visualDuration) {
      const n = e.visualDuration,
        r = (2 * Math.PI) / (n * 1.2),
        i = r * r,
        s = 2 * mt(0.05, 1, 1 - (e.bounce || 0)) * Math.sqrt(i);
      t = {
        ...t,
        mass: Q.mass,
        stiffness: i,
        damping: s,
      };
    } else {
      const n = f1(e);
      ((t = {
        ...t,
        ...n,
        mass: Q.mass,
      }),
        (t.isResolvedFromDuration = !0));
    }
  return t;
}
function sm(e = Q.visualDuration, t = Q.bounce) {
  const n =
    typeof e != "object"
      ? {
          visualDuration: e,
          keyframes: [0, 1],
          bounce: t,
        }
      : e;
  let { restSpeed: r, restDelta: i } = n;
  const s = n.keyframes[0],
    o = n.keyframes[n.keyframes.length - 1],
    l = {
      done: !1,
      value: s,
    },
    {
      stiffness: a,
      damping: u,
      mass: c,
      duration: d,
      velocity: f,
      isResolvedFromDuration: v,
    } = v1({
      ...n,
      velocity: -ct(n.velocity || 0),
    }),
    y = f || 0,
    x = u / (2 * Math.sqrt(a * c)),
    T = o - s,
    m = ct(Math.sqrt(a / c)),
    h = Math.abs(T) < 5;
  (r || (r = h ? Q.restSpeed.granular : Q.restSpeed.default),
    i || (i = h ? Q.restDelta.granular : Q.restDelta.default));
  let g;
  if (x < 1) {
    const S = Ml(m, x);
    g = (C) => {
      const E = Math.exp(-x * m * C);
      return (
        o - E * (((y + x * m * T) / S) * Math.sin(S * C) + T * Math.cos(S * C))
      );
    };
  } else if (x === 1) g = (S) => o - Math.exp(-m * S) * (T + (y + m * T) * S);
  else {
    const S = m * Math.sqrt(x * x - 1);
    g = (C) => {
      const E = Math.exp(-x * m * C),
        P = Math.min(S * C, 300);
      return (
        o - (E * ((y + x * m * T) * Math.sinh(P) + S * T * Math.cosh(P))) / S
      );
    };
  }
  const w = {
    calculatedDuration: (v && d) || null,
    next: (S) => {
      const C = g(S);
      if (v) l.done = S >= d;
      else {
        let E = 0;
        x < 1 && (E = S === 0 ? ut(y) : im(g, S, C));
        const P = Math.abs(E) <= r,
          V = Math.abs(o - C) <= i;
        l.done = P && V;
      }
      return ((l.value = l.done ? o : C), l);
    },
    toString: () => {
      const S = Math.min(Pp(w), Pl),
        C = Tp((E) => w.next(S * E).value, S, 30);
      return S + "ms " + C;
    },
  };
  return w;
}
function Hc({
  keyframes: e,
  velocity: t = 0,
  power: n = 0.8,
  timeConstant: r = 325,
  bounceDamping: i = 10,
  bounceStiffness: s = 500,
  modifyTarget: o,
  min: l,
  max: a,
  restDelta: u = 0.5,
  restSpeed: c,
}) {
  const d = e[0],
    f = {
      done: !1,
      value: d,
    },
    v = (P) => (l !== void 0 && P < l) || (a !== void 0 && P > a),
    y = (P) =>
      l === void 0
        ? a
        : a === void 0 || Math.abs(l - P) < Math.abs(a - P)
          ? l
          : a;
  let x = n * t;
  const T = d + x,
    m = o === void 0 ? T : o(T);
  m !== T && (x = m - d);
  const h = (P) => -x * Math.exp(-P / r),
    g = (P) => m + h(P),
    w = (P) => {
      const V = h(P),
        M = g(P);
      ((f.done = Math.abs(V) <= u), (f.value = f.done ? m : M));
    };
  let S, C;
  const E = (P) => {
    v(f.value) &&
      ((S = P),
      (C = sm({
        keyframes: [f.value, y(f.value)],
        velocity: im(g, P, f.value),
        damping: i,
        stiffness: s,
        restDelta: u,
        restSpeed: c,
      })));
  };
  return (
    E(0),
    {
      calculatedDuration: null,
      next: (P) => {
        let V = !1;
        return (
          !C && S === void 0 && ((V = !0), w(P), E(P)),
          S !== void 0 && P >= S ? C.next(P - S) : (!V && w(P), f)
        );
      },
    }
  );
}
const y1 = ri(0.42, 0, 1, 1),
  x1 = ri(0, 0, 0.58, 1),
  om = ri(0.42, 0, 0.58, 1),
  w1 = (e) => Array.isArray(e) && typeof e[0] != "number",
  S1 = {
    linear: Le,
    easeIn: y1,
    easeInOut: om,
    easeOut: x1,
    circIn: ru,
    circInOut: bp,
    circOut: Op,
    backIn: nu,
    backInOut: Fp,
    backOut: zp,
    anticipate: Ip,
  },
  Kc = (e) => {
    if (Za(e)) {
      rp(e.length === 4);
      const [t, n, r, i] = e;
      return ri(t, n, r, i);
    } else if (typeof e == "string") return S1[e];
    return e;
  };
function k1(e, t, n) {
  const r = [],
    i = n || rm,
    s = e.length - 1;
  for (let o = 0; o < s; o++) {
    let l = i(e[o], e[o + 1]);
    if (t) {
      const a = Array.isArray(t) ? t[o] || Le : t;
      l = ii(a, l);
    }
    r.push(l);
  }
  return r;
}
function P1(e, t, { clamp: n = !0, ease: r, mixer: i } = {}) {
  const s = e.length;
  if ((rp(s === t.length), s === 1)) return () => t[0];
  if (s === 2 && t[0] === t[1]) return () => t[1];
  const o = e[0] === e[1];
  e[0] > e[s - 1] && ((e = [...e].reverse()), (t = [...t].reverse()));
  const l = k1(t, r, i),
    a = l.length,
    u = (c) => {
      if (o && c < e[0]) return t[0];
      let d = 0;
      if (a > 1) for (; d < e.length - 2 && !(c < e[d + 1]); d++);
      const f = $n(e[d], e[d + 1], c);
      return l[d](f);
    };
  return n ? (c) => u(mt(e[0], e[s - 1], c)) : u;
}
function T1(e, t) {
  const n = e[e.length - 1];
  for (let r = 1; r <= t; r++) {
    const i = $n(0, t, r);
    e.push($(n, 1, i));
  }
}
function C1(e) {
  const t = [0];
  return (T1(t, e.length - 1), t);
}
function E1(e, t) {
  return e.map((n) => n * t);
}
function A1(e, t) {
  return e.map(() => t || om).splice(0, e.length - 1);
}
function ys({
  duration: e = 300,
  keyframes: t,
  times: n,
  ease: r = "easeInOut",
}) {
  const i = w1(r) ? r.map(Kc) : Kc(r),
    s = {
      done: !1,
      value: t[0],
    },
    o = E1(n && n.length === t.length ? n : C1(t), e),
    l = P1(o, t, {
      ease: Array.isArray(i) ? i : A1(t, i),
    });
  return {
    calculatedDuration: e,
    next: (a) => ((s.value = l(a)), (s.done = a >= e), s),
  };
}
const N1 = (e) => {
    const t = ({ timestamp: n }) => e(n);
    return {
      start: () => U.update(t, !0),
      stop: () => zt(t),
      now: () => (ae.isProcessing ? ae.timestamp : rt.now()),
    };
  },
  j1 = {
    decay: Hc,
    inertia: Hc,
    tween: ys,
    keyframes: ys,
    spring: sm,
  },
  L1 = (e) => e / 100;
class uu extends tm {
  constructor(t) {
    (super(t),
      (this.holdTime = null),
      (this.cancelTime = null),
      (this.currentTime = 0),
      (this.playbackSpeed = 1),
      (this.pendingPlayState = "running"),
      (this.startTime = null),
      (this.state = "idle"),
      (this.stop = () => {
        if (
          (this.resolver.cancel(), (this.isStopped = !0), this.state === "idle")
        )
          return;
        this.teardown();
        const { onStop: a } = this.options;
        a && a();
      }));
    const { name: n, motionValue: r, element: i, keyframes: s } = this.options,
      o = (i == null ? void 0 : i.KeyframeResolver) || lu,
      l = (a, u) => this.onKeyframesResolved(a, u);
    ((this.resolver = new o(s, l, n, r, i)), this.resolver.scheduleResolve());
  }
  flatten() {
    (super.flatten(),
      this._resolved &&
        Object.assign(
          this._resolved,
          this.initPlayback(this._resolved.keyframes),
        ));
  }
  initPlayback(t) {
    const {
        type: n = "keyframes",
        repeat: r = 0,
        repeatDelay: i = 0,
        repeatType: s,
        velocity: o = 0,
      } = this.options,
      l = Ya(n) ? n : j1[n] || ys;
    let a, u;
    l !== ys &&
      typeof t[0] != "number" &&
      ((a = ii(L1, rm(t[0], t[1]))), (t = [0, 100]));
    const c = l({
      ...this.options,
      keyframes: t,
    });
    (s === "mirror" &&
      (u = l({
        ...this.options,
        keyframes: [...t].reverse(),
        velocity: -o,
      })),
      c.calculatedDuration === null && (c.calculatedDuration = Pp(c)));
    const { calculatedDuration: d } = c,
      f = d + i,
      v = f * (r + 1) - i;
    return {
      generator: c,
      mirroredGenerator: u,
      mapPercentToKeyframes: a,
      calculatedDuration: d,
      resolvedDuration: f,
      totalDuration: v,
    };
  }
  onPostResolved() {
    const { autoplay: t = !0 } = this.options;
    (this.play(),
      this.pendingPlayState === "paused" || !t
        ? this.pause()
        : (this.state = this.pendingPlayState));
  }
  tick(t, n = !1) {
    const { resolved: r } = this;
    if (!r) {
      const { keyframes: P } = this.options;
      return {
        done: !0,
        value: P[P.length - 1],
      };
    }
    const {
      finalKeyframe: i,
      generator: s,
      mirroredGenerator: o,
      mapPercentToKeyframes: l,
      keyframes: a,
      calculatedDuration: u,
      totalDuration: c,
      resolvedDuration: d,
    } = r;
    if (this.startTime === null) return s.next(0);
    const {
      delay: f,
      repeat: v,
      repeatType: y,
      repeatDelay: x,
      onUpdate: T,
    } = this.options;
    (this.speed > 0
      ? (this.startTime = Math.min(this.startTime, t))
      : this.speed < 0 &&
        (this.startTime = Math.min(t - c / this.speed, this.startTime)),
      n
        ? (this.currentTime = t)
        : this.holdTime !== null
          ? (this.currentTime = this.holdTime)
          : (this.currentTime = Math.round(t - this.startTime) * this.speed));
    const m = this.currentTime - f * (this.speed >= 0 ? 1 : -1),
      h = this.speed >= 0 ? m < 0 : m > c;
    ((this.currentTime = Math.max(m, 0)),
      this.state === "finished" &&
        this.holdTime === null &&
        (this.currentTime = c));
    let g = this.currentTime,
      w = s;
    if (v) {
      const P = Math.min(this.currentTime, c) / d;
      let V = Math.floor(P),
        M = P % 1;
      (!M && P >= 1 && (M = 1),
        M === 1 && V--,
        (V = Math.min(V, v + 1)),
        !!(V % 2) &&
          (y === "reverse"
            ? ((M = 1 - M), x && (M -= x / d))
            : y === "mirror" && (w = o)),
        (g = mt(0, 1, M) * d));
    }
    const S = h
      ? {
          done: !1,
          value: a[0],
        }
      : w.next(g);
    l && (S.value = l(S.value));
    let { done: C } = S;
    !h &&
      u !== null &&
      (C = this.speed >= 0 ? this.currentTime >= c : this.currentTime <= 0);
    const E =
      this.holdTime === null &&
      (this.state === "finished" || (this.state === "running" && C));
    return (
      E && i !== void 0 && (S.value = Hs(a, this.options, i)),
      T && T(S.value),
      E && this.finish(),
      S
    );
  }
  get duration() {
    const { resolved: t } = this;
    return t ? ct(t.calculatedDuration) : 0;
  }
  get time() {
    return ct(this.currentTime);
  }
  set time(t) {
    ((t = ut(t)),
      (this.currentTime = t),
      this.holdTime !== null || this.speed === 0
        ? (this.holdTime = t)
        : this.driver && (this.startTime = this.driver.now() - t / this.speed));
  }
  get speed() {
    return this.playbackSpeed;
  }
  set speed(t) {
    const n = this.playbackSpeed !== t;
    ((this.playbackSpeed = t), n && (this.time = ct(this.currentTime)));
  }
  play() {
    if (
      (this.resolver.isScheduled || this.resolver.resume(), !this._resolved)
    ) {
      this.pendingPlayState = "running";
      return;
    }
    if (this.isStopped) return;
    const { driver: t = N1, onPlay: n, startTime: r } = this.options;
    (this.driver || (this.driver = t((s) => this.tick(s))), n && n());
    const i = this.driver.now();
    (this.holdTime !== null
      ? (this.startTime = i - this.holdTime)
      : this.startTime
        ? this.state === "finished" && (this.startTime = i)
        : (this.startTime = r ?? this.calcStartTime()),
      this.state === "finished" && this.updateFinishedPromise(),
      (this.cancelTime = this.startTime),
      (this.holdTime = null),
      (this.state = "running"),
      this.driver.start());
  }
  pause() {
    var t;
    if (!this._resolved) {
      this.pendingPlayState = "paused";
      return;
    }
    ((this.state = "paused"),
      (this.holdTime =
        (t = this.currentTime) !== null && t !== void 0 ? t : 0));
  }
  complete() {
    (this.state !== "running" && this.play(),
      (this.pendingPlayState = this.state = "finished"),
      (this.holdTime = null));
  }
  finish() {
    (this.teardown(), (this.state = "finished"));
    const { onComplete: t } = this.options;
    t && t();
  }
  cancel() {
    (this.cancelTime !== null && this.tick(this.cancelTime),
      this.teardown(),
      this.updateFinishedPromise());
  }
  teardown() {
    ((this.state = "idle"),
      this.stopDriver(),
      this.resolveFinishedPromise(),
      this.updateFinishedPromise(),
      (this.startTime = this.cancelTime = null),
      this.resolver.cancel());
  }
  stopDriver() {
    this.driver && (this.driver.stop(), (this.driver = void 0));
  }
  sample(t) {
    return ((this.startTime = 0), this.tick(t, !0));
  }
}
const M1 = new Set(["opacity", "clipPath", "filter", "transform"]);
function D1(
  e,
  t,
  n,
  {
    delay: r = 0,
    duration: i = 300,
    repeat: s = 0,
    repeatType: o = "loop",
    ease: l = "easeInOut",
    times: a,
  } = {},
) {
  const u = {
    [t]: n,
  };
  a && (u.offset = a);
  const c = Ep(l, i);
  return (
    Array.isArray(c) && (u.easing = c),
    e.animate(u, {
      delay: r,
      duration: i,
      easing: Array.isArray(c) ? "linear" : c,
      fill: "both",
      iterations: s + 1,
      direction: o === "reverse" ? "alternate" : "normal",
    })
  );
}
const R1 = Va(() => Object.hasOwnProperty.call(Element.prototype, "animate")),
  xs = 10,
  _1 = 2e4;
function V1(e) {
  return Ya(e.type) || e.type === "spring" || !Cp(e.ease);
}
function z1(e, t) {
  const n = new uu({
    ...t,
    keyframes: e,
    repeat: 0,
    delay: 0,
    isGenerator: !0,
  });
  let r = {
    done: !1,
    value: e[0],
  };
  const i = [];
  let s = 0;
  for (; !r.done && s < _1; ) ((r = n.sample(s)), i.push(r.value), (s += xs));
  return {
    times: void 0,
    keyframes: i,
    duration: s - xs,
    ease: "linear",
  };
}
const lm = {
  anticipate: Ip,
  backInOut: Fp,
  circInOut: bp,
};
function F1(e) {
  return e in lm;
}
class $c extends tm {
  constructor(t) {
    super(t);
    const { name: n, motionValue: r, element: i, keyframes: s } = this.options;
    ((this.resolver = new em(
      s,
      (o, l) => this.onKeyframesResolved(o, l),
      n,
      r,
      i,
    )),
      this.resolver.scheduleResolve());
  }
  initPlayback(t, n) {
    let {
      duration: r = 300,
      times: i,
      ease: s,
      type: o,
      motionValue: l,
      name: a,
      startTime: u,
    } = this.options;
    if (!l.owner || !l.owner.current) return !1;
    if (
      (typeof s == "string" && gs() && F1(s) && (s = lm[s]), V1(this.options))
    ) {
      const {
          onComplete: d,
          onUpdate: f,
          motionValue: v,
          element: y,
          ...x
        } = this.options,
        T = z1(t, x);
      ((t = T.keyframes),
        t.length === 1 && (t[1] = t[0]),
        (r = T.duration),
        (i = T.times),
        (s = T.ease),
        (o = "keyframes"));
    }
    const c = D1(l.owner.current, a, t, {
      ...this.options,
      duration: r,
      times: i,
      ease: s,
    });
    return (
      (c.startTime = u ?? this.calcStartTime()),
      this.pendingTimeline
        ? (Nc(c, this.pendingTimeline), (this.pendingTimeline = void 0))
        : (c.onfinish = () => {
            const { onComplete: d } = this.options;
            (l.set(Hs(t, this.options, n)),
              d && d(),
              this.cancel(),
              this.resolveFinishedPromise());
          }),
      {
        animation: c,
        duration: r,
        times: i,
        type: o,
        ease: s,
        keyframes: t,
      }
    );
  }
  get duration() {
    const { resolved: t } = this;
    if (!t) return 0;
    const { duration: n } = t;
    return ct(n);
  }
  get time() {
    const { resolved: t } = this;
    if (!t) return 0;
    const { animation: n } = t;
    return ct(n.currentTime || 0);
  }
  set time(t) {
    const { resolved: n } = this;
    if (!n) return;
    const { animation: r } = n;
    r.currentTime = ut(t);
  }
  get speed() {
    const { resolved: t } = this;
    if (!t) return 1;
    const { animation: n } = t;
    return n.playbackRate;
  }
  set speed(t) {
    const { resolved: n } = this;
    if (!n) return;
    const { animation: r } = n;
    r.playbackRate = t;
  }
  get state() {
    const { resolved: t } = this;
    if (!t) return "idle";
    const { animation: n } = t;
    return n.playState;
  }
  get startTime() {
    const { resolved: t } = this;
    if (!t) return null;
    const { animation: n } = t;
    return n.startTime;
  }
  attachTimeline(t) {
    if (!this._resolved) this.pendingTimeline = t;
    else {
      const { resolved: n } = this;
      if (!n) return Le;
      const { animation: r } = n;
      Nc(r, t);
    }
    return Le;
  }
  play() {
    if (this.isStopped) return;
    const { resolved: t } = this;
    if (!t) return;
    const { animation: n } = t;
    (n.playState === "finished" && this.updateFinishedPromise(), n.play());
  }
  pause() {
    const { resolved: t } = this;
    if (!t) return;
    const { animation: n } = t;
    n.pause();
  }
  stop() {
    if ((this.resolver.cancel(), (this.isStopped = !0), this.state === "idle"))
      return;
    (this.resolveFinishedPromise(), this.updateFinishedPromise());
    const { resolved: t } = this;
    if (!t) return;
    const {
      animation: n,
      keyframes: r,
      duration: i,
      type: s,
      ease: o,
      times: l,
    } = t;
    if (n.playState === "idle" || n.playState === "finished") return;
    if (this.time) {
      const {
          motionValue: u,
          onUpdate: c,
          onComplete: d,
          element: f,
          ...v
        } = this.options,
        y = new uu({
          ...v,
          keyframes: r,
          duration: i,
          type: s,
          ease: o,
          times: l,
          isGenerator: !0,
        }),
        x = ut(this.time);
      u.setWithVelocity(y.sample(x - xs).value, y.sample(x).value, xs);
    }
    const { onStop: a } = this.options;
    (a && a(), this.cancel());
  }
  complete() {
    const { resolved: t } = this;
    t && t.animation.finish();
  }
  cancel() {
    const { resolved: t } = this;
    t && t.animation.cancel();
  }
  static supports(t) {
    const {
      motionValue: n,
      name: r,
      repeatDelay: i,
      repeatType: s,
      damping: o,
      type: l,
    } = t;
    if (!n || !n.owner || !(n.owner.current instanceof HTMLElement)) return !1;
    const { onUpdate: a, transformTemplate: u } = n.owner.getProps();
    return (
      R1() &&
      r &&
      M1.has(r) &&
      !a &&
      !u &&
      !i &&
      s !== "mirror" &&
      o !== 0 &&
      l !== "inertia"
    );
  }
}
const I1 = {
    type: "spring",
    stiffness: 500,
    damping: 25,
    restSpeed: 10,
  },
  O1 = (e) => ({
    type: "spring",
    stiffness: 550,
    damping: e === 0 ? 2 * Math.sqrt(550) : 30,
    restSpeed: 10,
  }),
  b1 = {
    type: "keyframes",
    duration: 0.8,
  },
  B1 = {
    type: "keyframes",
    ease: [0.25, 0.1, 0.35, 1],
    duration: 0.3,
  },
  U1 = (e, { keyframes: t }) =>
    t.length > 2
      ? b1
      : fn.has(e)
        ? e.startsWith("scale")
          ? O1(t[1])
          : I1
        : B1;
function H1({
  when: e,
  delay: t,
  delayChildren: n,
  staggerChildren: r,
  staggerDirection: i,
  repeat: s,
  repeatType: o,
  repeatDelay: l,
  from: a,
  elapsed: u,
  ...c
}) {
  return !!Object.keys(c).length;
}
const cu =
  (e, t, n, r = {}, i, s) =>
  (o) => {
    const l = Xa(r, e) || {},
      a = l.delay || r.delay || 0;
    let { elapsed: u = 0 } = r;
    u = u - ut(a);
    let c = {
      keyframes: Array.isArray(n) ? n : [null, n],
      ease: "easeOut",
      velocity: t.getVelocity(),
      ...l,
      delay: -u,
      onUpdate: (f) => {
        (t.set(f), l.onUpdate && l.onUpdate(f));
      },
      onComplete: () => {
        (o(), l.onComplete && l.onComplete());
      },
      name: e,
      motionValue: t,
      element: s ? void 0 : i,
    };
    (H1(l) ||
      (c = {
        ...c,
        ...U1(e, c),
      }),
      c.duration && (c.duration = ut(c.duration)),
      c.repeatDelay && (c.repeatDelay = ut(c.repeatDelay)),
      c.from !== void 0 && (c.keyframes[0] = c.from));
    let d = !1;
    if (
      ((c.type === !1 || (c.duration === 0 && !c.repeatDelay)) &&
        ((c.duration = 0), c.delay === 0 && (d = !0)),
      d && !s && t.get() !== void 0)
    ) {
      const f = Hs(c.keyframes, l);
      if (f !== void 0)
        return (
          U.update(() => {
            (c.onUpdate(f), c.onComplete());
          }),
          new ay([])
        );
    }
    return !s && $c.supports(c) ? new $c(c) : new uu(c);
  };
function K1({ protectedKeys: e, needsAnimating: t }, n) {
  const r = e.hasOwnProperty(n) && t[n] !== !0;
  return ((t[n] = !1), r);
}
function am(e, t, { delay: n = 0, transitionOverride: r, type: i } = {}) {
  var s;
  let { transition: o = e.getDefaultTransition(), transitionEnd: l, ...a } = t;
  r && (o = r);
  const u = [],
    c = i && e.animationState && e.animationState.getState()[i];
  for (const d in a) {
    const f = e.getValue(
        d,
        (s = e.latestValues[d]) !== null && s !== void 0 ? s : null,
      ),
      v = a[d];
    if (v === void 0 || (c && K1(c, d))) continue;
    const y = {
      delay: n,
      ...Xa(o || {}, d),
    };
    let x = !1;
    if (window.MotionHandoffAnimation) {
      const m = Dp(e);
      if (m) {
        const h = window.MotionHandoffAnimation(m, d, U);
        h !== null && ((y.startTime = h), (x = !0));
      }
    }
    (Cl(e, d),
      f.start(
        cu(
          d,
          f,
          v,
          e.shouldReduceMotion && Lp.has(d)
            ? {
                type: !1,
              }
            : y,
          e,
          x,
        ),
      ));
    const T = f.animation;
    T && u.push(T);
  }
  return (
    l &&
      Promise.all(u).then(() => {
        U.update(() => {
          l && ky(e, l);
        });
      }),
    u
  );
}
function Dl(e, t, n = {}) {
  var r;
  const i = Us(
    e,
    t,
    n.type === "exit"
      ? (r = e.presenceContext) === null || r === void 0
        ? void 0
        : r.custom
      : void 0,
  );
  let { transition: s = e.getDefaultTransition() || {} } = i || {};
  n.transitionOverride && (s = n.transitionOverride);
  const o = i ? () => Promise.all(am(e, i, n)) : () => Promise.resolve(),
    l =
      e.variantChildren && e.variantChildren.size
        ? (u = 0) => {
            const {
              delayChildren: c = 0,
              staggerChildren: d,
              staggerDirection: f,
            } = s;
            return $1(e, t, c + u, d, f, n);
          }
        : () => Promise.resolve(),
    { when: a } = s;
  if (a) {
    const [u, c] = a === "beforeChildren" ? [o, l] : [l, o];
    return u().then(() => c());
  } else return Promise.all([o(), l(n.delay)]);
}
function $1(e, t, n = 0, r = 0, i = 1, s) {
  const o = [],
    l = (e.variantChildren.size - 1) * r,
    a = i === 1 ? (u = 0) => u * r : (u = 0) => l - u * r;
  return (
    Array.from(e.variantChildren)
      .sort(W1)
      .forEach((u, c) => {
        (u.notify("AnimationStart", t),
          o.push(
            Dl(u, t, {
              ...s,
              delay: n + a(c),
            }).then(() => u.notify("AnimationComplete", t)),
          ));
      }),
    Promise.all(o)
  );
}
function W1(e, t) {
  return e.sortNodePosition(t);
}
function G1(e, t, n = {}) {
  e.notify("AnimationStart", t);
  let r;
  if (Array.isArray(t)) {
    const i = t.map((s) => Dl(e, s, n));
    r = Promise.all(i);
  } else if (typeof t == "string") r = Dl(e, t, n);
  else {
    const i = typeof t == "function" ? Us(e, t, n.custom) : t;
    r = Promise.all(am(e, i, n));
  }
  return r.then(() => {
    e.notify("AnimationComplete", t);
  });
}
const Q1 = Fa.length;
function um(e) {
  if (!e) return;
  if (!e.isControllingVariants) {
    const n = e.parent ? um(e.parent) || {} : {};
    return (e.props.initial !== void 0 && (n.initial = e.props.initial), n);
  }
  const t = {};
  for (let n = 0; n < Q1; n++) {
    const r = Fa[n],
      i = e.props[r];
    (Wr(i) || i === !1) && (t[r] = i);
  }
  return t;
}
const X1 = [...za].reverse(),
  Y1 = za.length;
function Z1(e) {
  return (t) =>
    Promise.all(t.map(({ animation: n, options: r }) => G1(e, n, r)));
}
function J1(e) {
  let t = Z1(e),
    n = Wc(),
    r = !0;
  const i = (a) => (u, c) => {
    var d;
    const f = Us(
      e,
      c,
      a === "exit"
        ? (d = e.presenceContext) === null || d === void 0
          ? void 0
          : d.custom
        : void 0,
    );
    if (f) {
      const { transition: v, transitionEnd: y, ...x } = f;
      u = {
        ...u,
        ...x,
        ...y,
      };
    }
    return u;
  };
  function s(a) {
    t = a(e);
  }
  function o(a) {
    const { props: u } = e,
      c = um(e.parent) || {},
      d = [],
      f = new Set();
    let v = {},
      y = 1 / 0;
    for (let T = 0; T < Y1; T++) {
      const m = X1[T],
        h = n[m],
        g = u[m] !== void 0 ? u[m] : c[m],
        w = Wr(g),
        S = m === a ? h.isActive : null;
      S === !1 && (y = T);
      let C = g === c[m] && g !== u[m] && w;
      if (
        (C && r && e.manuallyAnimateOnMount && (C = !1),
        (h.protectedKeys = {
          ...v,
        }),
        (!h.isActive && S === null) ||
          (!g && !h.prevProp) ||
          bs(g) ||
          typeof g == "boolean")
      )
        continue;
      const E = q1(h.prevProp, g);
      let P = E || (m === a && h.isActive && !C && w) || (T > y && w),
        V = !1;
      const M = Array.isArray(g) ? g : [g];
      let re = M.reduce(i(m), {});
      S === !1 && (re = {});
      const { prevResolvedValues: vt = {} } = h,
        Ut = {
          ...vt,
          ...re,
        },
        qn = (ee) => {
          ((P = !0),
            f.has(ee) && ((V = !0), f.delete(ee)),
            (h.needsAnimating[ee] = !0));
          const A = e.getValue(ee);
          A && (A.liveStyle = !1);
        };
      for (const ee in Ut) {
        const A = re[ee],
          D = vt[ee];
        if (v.hasOwnProperty(ee)) continue;
        let R = !1;
        (kl(A) && kl(D) ? (R = !kp(A, D)) : (R = A !== D),
          R
            ? A != null
              ? qn(ee)
              : f.add(ee)
            : A !== void 0 && f.has(ee)
              ? qn(ee)
              : (h.protectedKeys[ee] = !0));
      }
      ((h.prevProp = g),
        (h.prevResolvedValues = re),
        h.isActive &&
          (v = {
            ...v,
            ...re,
          }),
        r && e.blockInitialAnimation && (P = !1),
        P &&
          (!(C && E) || V) &&
          d.push(
            ...M.map((ee) => ({
              animation: ee,
              options: {
                type: m,
              },
            })),
          ));
    }
    if (f.size) {
      const T = {};
      (f.forEach((m) => {
        const h = e.getBaseTarget(m),
          g = e.getValue(m);
        (g && (g.liveStyle = !0), (T[m] = h ?? null));
      }),
        d.push({
          animation: T,
        }));
    }
    let x = !!d.length;
    return (
      r &&
        (u.initial === !1 || u.initial === u.animate) &&
        !e.manuallyAnimateOnMount &&
        (x = !1),
      (r = !1),
      x ? t(d) : Promise.resolve()
    );
  }
  function l(a, u) {
    var c;
    if (n[a].isActive === u) return Promise.resolve();
    ((c = e.variantChildren) === null ||
      c === void 0 ||
      c.forEach((f) => {
        var v;
        return (v = f.animationState) === null || v === void 0
          ? void 0
          : v.setActive(a, u);
      }),
      (n[a].isActive = u));
    const d = o(a);
    for (const f in n) n[f].protectedKeys = {};
    return d;
  }
  return {
    animateChanges: o,
    setActive: l,
    setAnimateFunction: s,
    getState: () => n,
    reset: () => {
      ((n = Wc()), (r = !0));
    },
  };
}
function q1(e, t) {
  return typeof t == "string" ? t !== e : Array.isArray(t) ? !kp(t, e) : !1;
}
function $t(e = !1) {
  return {
    isActive: e,
    protectedKeys: {},
    needsAnimating: {},
    prevResolvedValues: {},
  };
}
function Wc() {
  return {
    animate: $t(!0),
    whileInView: $t(),
    whileHover: $t(),
    whileTap: $t(),
    whileDrag: $t(),
    whileFocus: $t(),
    exit: $t(),
  };
}
class Bt {
  constructor(t) {
    ((this.isMounted = !1), (this.node = t));
  }
  update() {}
}
class e2 extends Bt {
  constructor(t) {
    (super(t), t.animationState || (t.animationState = J1(t)));
  }
  updateAnimationControlsSubscription() {
    const { animate: t } = this.node.getProps();
    bs(t) && (this.unmountControls = t.subscribe(this.node));
  }
  mount() {
    this.updateAnimationControlsSubscription();
  }
  update() {
    const { animate: t } = this.node.getProps(),
      { animate: n } = this.node.prevProps || {};
    t !== n && this.updateAnimationControlsSubscription();
  }
  unmount() {
    var t;
    (this.node.animationState.reset(),
      (t = this.unmountControls) === null || t === void 0 || t.call(this));
  }
}
let t2 = 0;
class n2 extends Bt {
  constructor() {
    (super(...arguments), (this.id = t2++));
  }
  update() {
    if (!this.node.presenceContext) return;
    const { isPresent: t, onExitComplete: n } = this.node.presenceContext,
      { isPresent: r } = this.node.prevPresenceContext || {};
    if (!this.node.animationState || t === r) return;
    const i = this.node.animationState.setActive("exit", !t);
    n && !t && i.then(() => n(this.id));
  }
  mount() {
    const { register: t } = this.node.presenceContext || {};
    t && (this.unmount = t(this.id));
  }
  unmount() {}
}
const r2 = {
  animation: {
    Feature: e2,
  },
  exit: {
    Feature: n2,
  },
};
function Yr(
  e,
  t,
  n,
  r = {
    passive: !0,
  },
) {
  return (e.addEventListener(t, n, r), () => e.removeEventListener(t, n));
}
function si(e) {
  return {
    point: {
      x: e.pageX,
      y: e.pageY,
    },
  };
}
const i2 = (e) => (t) => Ja(t) && e(t, si(t));
function Er(e, t, n, r) {
  return Yr(e, t, i2(n), r);
}
const Gc = (e, t) => Math.abs(e - t);
function s2(e, t) {
  const n = Gc(e.x, t.x),
    r = Gc(e.y, t.y);
  return Math.sqrt(n ** 2 + r ** 2);
}
class cm {
  constructor(
    t,
    n,
    { transformPagePoint: r, contextWindow: i, dragSnapToOrigin: s = !1 } = {},
  ) {
    if (
      ((this.startEvent = null),
      (this.lastMoveEvent = null),
      (this.lastMoveEventInfo = null),
      (this.handlers = {}),
      (this.contextWindow = window),
      (this.updatePoint = () => {
        if (!(this.lastMoveEvent && this.lastMoveEventInfo)) return;
        const d = To(this.lastMoveEventInfo, this.history),
          f = this.startEvent !== null,
          v =
            s2(d.offset, {
              x: 0,
              y: 0,
            }) >= 3;
        if (!f && !v) return;
        const { point: y } = d,
          { timestamp: x } = ae;
        this.history.push({
          ...y,
          timestamp: x,
        });
        const { onStart: T, onMove: m } = this.handlers;
        (f ||
          (T && T(this.lastMoveEvent, d),
          (this.startEvent = this.lastMoveEvent)),
          m && m(this.lastMoveEvent, d));
      }),
      (this.handlePointerMove = (d, f) => {
        ((this.lastMoveEvent = d),
          (this.lastMoveEventInfo = Po(f, this.transformPagePoint)),
          U.update(this.updatePoint, !0));
      }),
      (this.handlePointerUp = (d, f) => {
        this.end();
        const { onEnd: v, onSessionEnd: y, resumeAnimation: x } = this.handlers;
        if (
          (this.dragSnapToOrigin && x && x(),
          !(this.lastMoveEvent && this.lastMoveEventInfo))
        )
          return;
        const T = To(
          d.type === "pointercancel"
            ? this.lastMoveEventInfo
            : Po(f, this.transformPagePoint),
          this.history,
        );
        (this.startEvent && v && v(d, T), y && y(d, T));
      }),
      !Ja(t))
    )
      return;
    ((this.dragSnapToOrigin = s),
      (this.handlers = n),
      (this.transformPagePoint = r),
      (this.contextWindow = i || window));
    const o = si(t),
      l = Po(o, this.transformPagePoint),
      { point: a } = l,
      { timestamp: u } = ae;
    this.history = [
      {
        ...a,
        timestamp: u,
      },
    ];
    const { onSessionStart: c } = n;
    (c && c(t, To(l, this.history)),
      (this.removeListeners = ii(
        Er(this.contextWindow, "pointermove", this.handlePointerMove),
        Er(this.contextWindow, "pointerup", this.handlePointerUp),
        Er(this.contextWindow, "pointercancel", this.handlePointerUp),
      )));
  }
  updateHandlers(t) {
    this.handlers = t;
  }
  end() {
    (this.removeListeners && this.removeListeners(), zt(this.updatePoint));
  }
}
function Po(e, t) {
  return t
    ? {
        point: t(e.point),
      }
    : e;
}
function Qc(e, t) {
  return {
    x: e.x - t.x,
    y: e.y - t.y,
  };
}
function To({ point: e }, t) {
  return {
    point: e,
    delta: Qc(e, dm(t)),
    offset: Qc(e, o2(t)),
    velocity: l2(t, 0.1),
  };
}
function o2(e) {
  return e[0];
}
function dm(e) {
  return e[e.length - 1];
}
function l2(e, t) {
  if (e.length < 2)
    return {
      x: 0,
      y: 0,
    };
  let n = e.length - 1,
    r = null;
  const i = dm(e);
  for (; n >= 0 && ((r = e[n]), !(i.timestamp - r.timestamp > ut(t))); ) n--;
  if (!r)
    return {
      x: 0,
      y: 0,
    };
  const s = ct(i.timestamp - r.timestamp);
  if (s === 0)
    return {
      x: 0,
      y: 0,
    };
  const o = {
    x: (i.x - r.x) / s,
    y: (i.y - r.y) / s,
  };
  return (o.x === 1 / 0 && (o.x = 0), o.y === 1 / 0 && (o.y = 0), o);
}
const fm = 1e-4,
  a2 = 1 - fm,
  u2 = 1 + fm,
  hm = 0.01,
  c2 = 0 - hm,
  d2 = 0 + hm;
function De(e) {
  return e.max - e.min;
}
function f2(e, t, n) {
  return Math.abs(e - t) <= n;
}
function Xc(e, t, n, r = 0.5) {
  ((e.origin = r),
    (e.originPoint = $(t.min, t.max, e.origin)),
    (e.scale = De(n) / De(t)),
    (e.translate = $(n.min, n.max, e.origin) - e.originPoint),
    ((e.scale >= a2 && e.scale <= u2) || isNaN(e.scale)) && (e.scale = 1),
    ((e.translate >= c2 && e.translate <= d2) || isNaN(e.translate)) &&
      (e.translate = 0));
}
function Ar(e, t, n, r) {
  (Xc(e.x, t.x, n.x, r ? r.originX : void 0),
    Xc(e.y, t.y, n.y, r ? r.originY : void 0));
}
function Yc(e, t, n) {
  ((e.min = n.min + t.min), (e.max = e.min + De(t)));
}
function h2(e, t, n) {
  (Yc(e.x, t.x, n.x), Yc(e.y, t.y, n.y));
}
function Zc(e, t, n) {
  ((e.min = t.min - n.min), (e.max = e.min + De(t)));
}
function Nr(e, t, n) {
  (Zc(e.x, t.x, n.x), Zc(e.y, t.y, n.y));
}
function p2(e, { min: t, max: n }, r) {
  return (
    t !== void 0 && e < t
      ? (e = r ? $(t, e, r.min) : Math.max(e, t))
      : n !== void 0 && e > n && (e = r ? $(n, e, r.max) : Math.min(e, n)),
    e
  );
}
function Jc(e, t, n) {
  return {
    min: t !== void 0 ? e.min + t : void 0,
    max: n !== void 0 ? e.max + n - (e.max - e.min) : void 0,
  };
}
function m2(e, { top: t, left: n, bottom: r, right: i }) {
  return {
    x: Jc(e.x, n, i),
    y: Jc(e.y, t, r),
  };
}
function qc(e, t) {
  let n = t.min - e.min,
    r = t.max - e.max;
  return (
    t.max - t.min < e.max - e.min && ([n, r] = [r, n]),
    {
      min: n,
      max: r,
    }
  );
}
function g2(e, t) {
  return {
    x: qc(e.x, t.x),
    y: qc(e.y, t.y),
  };
}
function v2(e, t) {
  let n = 0.5;
  const r = De(e),
    i = De(t);
  return (
    i > r
      ? (n = $n(t.min, t.max - r, e.min))
      : r > i && (n = $n(e.min, e.max - i, t.min)),
    mt(0, 1, n)
  );
}
function y2(e, t) {
  const n = {};
  return (
    t.min !== void 0 && (n.min = t.min - e.min),
    t.max !== void 0 && (n.max = t.max - e.min),
    n
  );
}
const Rl = 0.35;
function x2(e = Rl) {
  return (
    e === !1 ? (e = 0) : e === !0 && (e = Rl),
    {
      x: ed(e, "left", "right"),
      y: ed(e, "top", "bottom"),
    }
  );
}
function ed(e, t, n) {
  return {
    min: td(e, t),
    max: td(e, n),
  };
}
function td(e, t) {
  return typeof e == "number" ? e : e[t] || 0;
}
const nd = () => ({
    translate: 0,
    scale: 1,
    origin: 0,
    originPoint: 0,
  }),
  Nn = () => ({
    x: nd(),
    y: nd(),
  }),
  rd = () => ({
    min: 0,
    max: 0,
  }),
  Z = () => ({
    x: rd(),
    y: rd(),
  });
function ze(e) {
  return [e("x"), e("y")];
}
function pm({ top: e, left: t, right: n, bottom: r }) {
  return {
    x: {
      min: t,
      max: n,
    },
    y: {
      min: e,
      max: r,
    },
  };
}
function w2({ x: e, y: t }) {
  return {
    top: t.min,
    right: e.max,
    bottom: t.max,
    left: e.min,
  };
}
function S2(e, t) {
  if (!t) return e;
  const n = t({
      x: e.left,
      y: e.top,
    }),
    r = t({
      x: e.right,
      y: e.bottom,
    });
  return {
    top: n.y,
    left: n.x,
    bottom: r.y,
    right: r.x,
  };
}
function Co(e) {
  return e === void 0 || e === 1;
}
function _l({ scale: e, scaleX: t, scaleY: n }) {
  return !Co(e) || !Co(t) || !Co(n);
}
function Qt(e) {
  return (
    _l(e) ||
    mm(e) ||
    e.z ||
    e.rotate ||
    e.rotateX ||
    e.rotateY ||
    e.skewX ||
    e.skewY
  );
}
function mm(e) {
  return id(e.x) || id(e.y);
}
function id(e) {
  return e && e !== "0%";
}
function ws(e, t, n) {
  const r = e - n,
    i = t * r;
  return n + i;
}
function sd(e, t, n, r, i) {
  return (i !== void 0 && (e = ws(e, i, r)), ws(e, n, r) + t);
}
function Vl(e, t = 0, n = 1, r, i) {
  ((e.min = sd(e.min, t, n, r, i)), (e.max = sd(e.max, t, n, r, i)));
}
function gm(e, { x: t, y: n }) {
  (Vl(e.x, t.translate, t.scale, t.originPoint),
    Vl(e.y, n.translate, n.scale, n.originPoint));
}
const od = 0.999999999999,
  ld = 1.0000000000001;
function k2(e, t, n, r = !1) {
  const i = n.length;
  if (!i) return;
  t.x = t.y = 1;
  let s, o;
  for (let l = 0; l < i; l++) {
    ((s = n[l]), (o = s.projectionDelta));
    const { visualElement: a } = s.options;
    (a && a.props.style && a.props.style.display === "contents") ||
      (r &&
        s.options.layoutScroll &&
        s.scroll &&
        s !== s.root &&
        Ln(e, {
          x: -s.scroll.offset.x,
          y: -s.scroll.offset.y,
        }),
      o && ((t.x *= o.x.scale), (t.y *= o.y.scale), gm(e, o)),
      r && Qt(s.latestValues) && Ln(e, s.latestValues));
  }
  (t.x < ld && t.x > od && (t.x = 1), t.y < ld && t.y > od && (t.y = 1));
}
function jn(e, t) {
  ((e.min = e.min + t), (e.max = e.max + t));
}
function ad(e, t, n, r, i = 0.5) {
  const s = $(e.min, e.max, i);
  Vl(e, t, n, s, r);
}
function Ln(e, t) {
  (ad(e.x, t.x, t.scaleX, t.scale, t.originX),
    ad(e.y, t.y, t.scaleY, t.scale, t.originY));
}
function vm(e, t) {
  return pm(S2(e.getBoundingClientRect(), t));
}
function P2(e, t, n) {
  const r = vm(e, n),
    { scroll: i } = t;
  return (i && (jn(r.x, i.offset.x), jn(r.y, i.offset.y)), r);
}
const ym = ({ current: e }) => (e ? e.ownerDocument.defaultView : null),
  T2 = new WeakMap();
class C2 {
  constructor(t) {
    ((this.openDragLock = null),
      (this.isDragging = !1),
      (this.currentDirection = null),
      (this.originPoint = {
        x: 0,
        y: 0,
      }),
      (this.constraints = !1),
      (this.hasMutatedConstraints = !1),
      (this.elastic = Z()),
      (this.visualElement = t));
  }
  start(t, { snapToCursor: n = !1 } = {}) {
    const { presenceContext: r } = this.visualElement;
    if (r && r.isPresent === !1) return;
    const i = (c) => {
        const { dragSnapToOrigin: d } = this.getProps();
        (d ? this.pauseAnimation() : this.stopAnimation(),
          n && this.snapToCursor(si(c).point));
      },
      s = (c, d) => {
        const { drag: f, dragPropagation: v, onDragStart: y } = this.getProps();
        if (
          f &&
          !v &&
          (this.openDragLock && this.openDragLock(),
          (this.openDragLock = vy(f)),
          !this.openDragLock)
        )
          return;
        ((this.isDragging = !0),
          (this.currentDirection = null),
          this.resolveConstraints(),
          this.visualElement.projection &&
            ((this.visualElement.projection.isAnimationBlocked = !0),
            (this.visualElement.projection.target = void 0)),
          ze((T) => {
            let m = this.getAxisMotionValue(T).get() || 0;
            if (nt.test(m)) {
              const { projection: h } = this.visualElement;
              if (h && h.layout) {
                const g = h.layout.layoutBox[T];
                g && (m = De(g) * (parseFloat(m) / 100));
              }
            }
            this.originPoint[T] = m;
          }),
          y && U.postRender(() => y(c, d)),
          Cl(this.visualElement, "transform"));
        const { animationState: x } = this.visualElement;
        x && x.setActive("whileDrag", !0);
      },
      o = (c, d) => {
        const {
          dragPropagation: f,
          dragDirectionLock: v,
          onDirectionLock: y,
          onDrag: x,
        } = this.getProps();
        if (!f && !this.openDragLock) return;
        const { offset: T } = d;
        if (v && this.currentDirection === null) {
          ((this.currentDirection = E2(T)),
            this.currentDirection !== null && y && y(this.currentDirection));
          return;
        }
        (this.updateAxis("x", d.point, T),
          this.updateAxis("y", d.point, T),
          this.visualElement.render(),
          x && x(c, d));
      },
      l = (c, d) => this.stop(c, d),
      a = () =>
        ze((c) => {
          var d;
          return (
            this.getAnimationState(c) === "paused" &&
            ((d = this.getAxisMotionValue(c).animation) === null || d === void 0
              ? void 0
              : d.play())
          );
        }),
      { dragSnapToOrigin: u } = this.getProps();
    this.panSession = new cm(
      t,
      {
        onSessionStart: i,
        onStart: s,
        onMove: o,
        onSessionEnd: l,
        resumeAnimation: a,
      },
      {
        transformPagePoint: this.visualElement.getTransformPagePoint(),
        dragSnapToOrigin: u,
        contextWindow: ym(this.visualElement),
      },
    );
  }
  stop(t, n) {
    const r = this.isDragging;
    if ((this.cancel(), !r)) return;
    const { velocity: i } = n;
    this.startAnimation(i);
    const { onDragEnd: s } = this.getProps();
    s && U.postRender(() => s(t, n));
  }
  cancel() {
    this.isDragging = !1;
    const { projection: t, animationState: n } = this.visualElement;
    (t && (t.isAnimationBlocked = !1),
      this.panSession && this.panSession.end(),
      (this.panSession = void 0));
    const { dragPropagation: r } = this.getProps();
    (!r &&
      this.openDragLock &&
      (this.openDragLock(), (this.openDragLock = null)),
      n && n.setActive("whileDrag", !1));
  }
  updateAxis(t, n, r) {
    const { drag: i } = this.getProps();
    if (!r || !Ni(t, i, this.currentDirection)) return;
    const s = this.getAxisMotionValue(t);
    let o = this.originPoint[t] + r[t];
    (this.constraints &&
      this.constraints[t] &&
      (o = p2(o, this.constraints[t], this.elastic[t])),
      s.set(o));
  }
  resolveConstraints() {
    var t;
    const { dragConstraints: n, dragElastic: r } = this.getProps(),
      i =
        this.visualElement.projection && !this.visualElement.projection.layout
          ? this.visualElement.projection.measure(!1)
          : (t = this.visualElement.projection) === null || t === void 0
            ? void 0
            : t.layout,
      s = this.constraints;
    (n && En(n)
      ? this.constraints || (this.constraints = this.resolveRefConstraints())
      : n && i
        ? (this.constraints = m2(i.layoutBox, n))
        : (this.constraints = !1),
      (this.elastic = x2(r)),
      s !== this.constraints &&
        i &&
        this.constraints &&
        !this.hasMutatedConstraints &&
        ze((o) => {
          this.constraints !== !1 &&
            this.getAxisMotionValue(o) &&
            (this.constraints[o] = y2(i.layoutBox[o], this.constraints[o]));
        }));
  }
  resolveRefConstraints() {
    const { dragConstraints: t, onMeasureDragConstraints: n } = this.getProps();
    if (!t || !En(t)) return !1;
    const r = t.current,
      { projection: i } = this.visualElement;
    if (!i || !i.layout) return !1;
    const s = P2(r, i.root, this.visualElement.getTransformPagePoint());
    let o = g2(i.layout.layoutBox, s);
    if (n) {
      const l = n(w2(o));
      ((this.hasMutatedConstraints = !!l), l && (o = pm(l)));
    }
    return o;
  }
  startAnimation(t) {
    const {
        drag: n,
        dragMomentum: r,
        dragElastic: i,
        dragTransition: s,
        dragSnapToOrigin: o,
        onDragTransitionEnd: l,
      } = this.getProps(),
      a = this.constraints || {},
      u = ze((c) => {
        if (!Ni(c, n, this.currentDirection)) return;
        let d = (a && a[c]) || {};
        o &&
          (d = {
            min: 0,
            max: 0,
          });
        const f = i ? 200 : 1e6,
          v = i ? 40 : 1e7,
          y = {
            type: "inertia",
            velocity: r ? t[c] : 0,
            bounceStiffness: f,
            bounceDamping: v,
            timeConstant: 750,
            restDelta: 1,
            restSpeed: 10,
            ...s,
            ...d,
          };
        return this.startAxisValueAnimation(c, y);
      });
    return Promise.all(u).then(l);
  }
  startAxisValueAnimation(t, n) {
    const r = this.getAxisMotionValue(t);
    return (
      Cl(this.visualElement, t),
      r.start(cu(t, r, 0, n, this.visualElement, !1))
    );
  }
  stopAnimation() {
    ze((t) => this.getAxisMotionValue(t).stop());
  }
  pauseAnimation() {
    ze((t) => {
      var n;
      return (n = this.getAxisMotionValue(t).animation) === null || n === void 0
        ? void 0
        : n.pause();
    });
  }
  getAnimationState(t) {
    var n;
    return (n = this.getAxisMotionValue(t).animation) === null || n === void 0
      ? void 0
      : n.state;
  }
  getAxisMotionValue(t) {
    const n = `_drag${t.toUpperCase()}`,
      r = this.visualElement.getProps(),
      i = r[n];
    return (
      i ||
      this.visualElement.getValue(t, (r.initial ? r.initial[t] : void 0) || 0)
    );
  }
  snapToCursor(t) {
    ze((n) => {
      const { drag: r } = this.getProps();
      if (!Ni(n, r, this.currentDirection)) return;
      const { projection: i } = this.visualElement,
        s = this.getAxisMotionValue(n);
      if (i && i.layout) {
        const { min: o, max: l } = i.layout.layoutBox[n];
        s.set(t[n] - $(o, l, 0.5));
      }
    });
  }
  scalePositionWithinConstraints() {
    if (!this.visualElement.current) return;
    const { drag: t, dragConstraints: n } = this.getProps(),
      { projection: r } = this.visualElement;
    if (!En(n) || !r || !this.constraints) return;
    this.stopAnimation();
    const i = {
      x: 0,
      y: 0,
    };
    ze((o) => {
      const l = this.getAxisMotionValue(o);
      if (l && this.constraints !== !1) {
        const a = l.get();
        i[o] = v2(
          {
            min: a,
            max: a,
          },
          this.constraints[o],
        );
      }
    });
    const { transformTemplate: s } = this.visualElement.getProps();
    ((this.visualElement.current.style.transform = s ? s({}, "") : "none"),
      r.root && r.root.updateScroll(),
      r.updateLayout(),
      this.resolveConstraints(),
      ze((o) => {
        if (!Ni(o, t, null)) return;
        const l = this.getAxisMotionValue(o),
          { min: a, max: u } = this.constraints[o];
        l.set($(a, u, i[o]));
      }));
  }
  addListeners() {
    if (!this.visualElement.current) return;
    T2.set(this.visualElement, this);
    const t = this.visualElement.current,
      n = Er(t, "pointerdown", (a) => {
        const { drag: u, dragListener: c = !0 } = this.getProps();
        u && c && this.start(a);
      }),
      r = () => {
        const { dragConstraints: a } = this.getProps();
        En(a) && a.current && (this.constraints = this.resolveRefConstraints());
      },
      { projection: i } = this.visualElement,
      s = i.addEventListener("measure", r);
    (i && !i.layout && (i.root && i.root.updateScroll(), i.updateLayout()),
      U.read(r));
    const o = Yr(window, "resize", () => this.scalePositionWithinConstraints()),
      l = i.addEventListener(
        "didUpdate",
        ({ delta: a, hasLayoutChanged: u }) => {
          this.isDragging &&
            u &&
            (ze((c) => {
              const d = this.getAxisMotionValue(c);
              d &&
                ((this.originPoint[c] += a[c].translate),
                d.set(d.get() + a[c].translate));
            }),
            this.visualElement.render());
        },
      );
    return () => {
      (o(), n(), s(), l && l());
    };
  }
  getProps() {
    const t = this.visualElement.getProps(),
      {
        drag: n = !1,
        dragDirectionLock: r = !1,
        dragPropagation: i = !1,
        dragConstraints: s = !1,
        dragElastic: o = Rl,
        dragMomentum: l = !0,
      } = t;
    return {
      ...t,
      drag: n,
      dragDirectionLock: r,
      dragPropagation: i,
      dragConstraints: s,
      dragElastic: o,
      dragMomentum: l,
    };
  }
}
function Ni(e, t, n) {
  return (t === !0 || t === e) && (n === null || n === e);
}
function E2(e, t = 10) {
  let n = null;
  return (Math.abs(e.y) > t ? (n = "y") : Math.abs(e.x) > t && (n = "x"), n);
}
class A2 extends Bt {
  constructor(t) {
    (super(t),
      (this.removeGroupControls = Le),
      (this.removeListeners = Le),
      (this.controls = new C2(t)));
  }
  mount() {
    const { dragControls: t } = this.node.getProps();
    (t && (this.removeGroupControls = t.subscribe(this.controls)),
      (this.removeListeners = this.controls.addListeners() || Le));
  }
  unmount() {
    (this.removeGroupControls(), this.removeListeners());
  }
}
const ud = (e) => (t, n) => {
  e && U.postRender(() => e(t, n));
};
class N2 extends Bt {
  constructor() {
    (super(...arguments), (this.removePointerDownListener = Le));
  }
  onPointerDown(t) {
    this.session = new cm(t, this.createPanHandlers(), {
      transformPagePoint: this.node.getTransformPagePoint(),
      contextWindow: ym(this.node),
    });
  }
  createPanHandlers() {
    const {
      onPanSessionStart: t,
      onPanStart: n,
      onPan: r,
      onPanEnd: i,
    } = this.node.getProps();
    return {
      onSessionStart: ud(t),
      onStart: ud(n),
      onMove: r,
      onEnd: (s, o) => {
        (delete this.session, i && U.postRender(() => i(s, o)));
      },
    };
  }
  mount() {
    this.removePointerDownListener = Er(this.node.current, "pointerdown", (t) =>
      this.onPointerDown(t),
    );
  }
  update() {
    this.session && this.session.updateHandlers(this.createPanHandlers());
  }
  unmount() {
    (this.removePointerDownListener(), this.session && this.session.end());
  }
}
const Hi = {
  hasAnimatedSinceResize: !0,
  hasEverUpdated: !1,
};
function cd(e, t) {
  return t.max === t.min ? 0 : (e / (t.max - t.min)) * 100;
}
const ar = {
    correct: (e, t) => {
      if (!t.target) return e;
      if (typeof e == "string")
        if (L.test(e)) e = parseFloat(e);
        else return e;
      const n = cd(e, t.target.x),
        r = cd(e, t.target.y);
      return `${n}% ${r}%`;
    },
  },
  j2 = {
    correct: (e, { treeScale: t, projectionDelta: n }) => {
      const r = e,
        i = Ft.parse(e);
      if (i.length > 5) return r;
      const s = Ft.createTransformer(e),
        o = typeof i[0] != "number" ? 1 : 0,
        l = n.x.scale * t.x,
        a = n.y.scale * t.y;
      ((i[0 + o] /= l), (i[1 + o] /= a));
      const u = $(l, a, 0.5);
      return (
        typeof i[2 + o] == "number" && (i[2 + o] /= u),
        typeof i[3 + o] == "number" && (i[3 + o] /= u),
        s(i)
      );
    },
  };
class L2 extends j.Component {
  componentDidMount() {
    const {
        visualElement: t,
        layoutGroup: n,
        switchLayoutGroup: r,
        layoutId: i,
      } = this.props,
      { projection: s } = t;
    (Yv(M2),
      s &&
        (n.group && n.group.add(s),
        r && r.register && i && r.register(s),
        s.root.didUpdate(),
        s.addEventListener("animationComplete", () => {
          this.safeToRemove();
        }),
        s.setOptions({
          ...s.options,
          onExitComplete: () => this.safeToRemove(),
        })),
      (Hi.hasEverUpdated = !0));
  }
  getSnapshotBeforeUpdate(t) {
    const {
        layoutDependency: n,
        visualElement: r,
        drag: i,
        isPresent: s,
      } = this.props,
      o = r.projection;
    return (
      o &&
        ((o.isPresent = s),
        i || t.layoutDependency !== n || n === void 0
          ? o.willUpdate()
          : this.safeToRemove(),
        t.isPresent !== s &&
          (s
            ? o.promote()
            : o.relegate() ||
              U.postRender(() => {
                const l = o.getStack();
                (!l || !l.members.length) && this.safeToRemove();
              }))),
      null
    );
  }
  componentDidUpdate() {
    const { projection: t } = this.props.visualElement;
    t &&
      (t.root.didUpdate(),
      Oa.postRender(() => {
        !t.currentAnimation && t.isLead() && this.safeToRemove();
      }));
  }
  componentWillUnmount() {
    const {
        visualElement: t,
        layoutGroup: n,
        switchLayoutGroup: r,
      } = this.props,
      { projection: i } = t;
    i &&
      (i.scheduleCheckAfterUnmount(),
      n && n.group && n.group.remove(i),
      r && r.deregister && r.deregister(i));
  }
  safeToRemove() {
    const { safeToRemove: t } = this.props;
    t && t();
  }
  render() {
    return null;
  }
}
function xm(e) {
  const [t, n] = dv(),
    r = j.useContext(tp);
  return p.jsx(L2, {
    ...e,
    layoutGroup: r,
    switchLayoutGroup: j.useContext(up),
    isPresent: t,
    safeToRemove: n,
  });
}
const M2 = {
  borderRadius: {
    ...ar,
    applyTo: [
      "borderTopLeftRadius",
      "borderTopRightRadius",
      "borderBottomLeftRadius",
      "borderBottomRightRadius",
    ],
  },
  borderTopLeftRadius: ar,
  borderTopRightRadius: ar,
  borderBottomLeftRadius: ar,
  borderBottomRightRadius: ar,
  boxShadow: j2,
};
function D2(e, t, n) {
  const r = me(e) ? e : Qr(e);
  return (r.start(cu("", r, t, n)), r.animation);
}
function R2(e) {
  return e instanceof SVGElement && e.tagName !== "svg";
}
const _2 = (e, t) => e.depth - t.depth;
class V2 {
  constructor() {
    ((this.children = []), (this.isDirty = !1));
  }
  add(t) {
    (qa(this.children, t), (this.isDirty = !0));
  }
  remove(t) {
    (eu(this.children, t), (this.isDirty = !0));
  }
  forEach(t) {
    (this.isDirty && this.children.sort(_2),
      (this.isDirty = !1),
      this.children.forEach(t));
  }
}
function z2(e, t) {
  const n = rt.now(),
    r = ({ timestamp: i }) => {
      const s = i - n;
      s >= t && (zt(r), e(s - t));
    };
  return (U.read(r, !0), () => zt(r));
}
const wm = ["TopLeft", "TopRight", "BottomLeft", "BottomRight"],
  F2 = wm.length,
  dd = (e) => (typeof e == "string" ? parseFloat(e) : e),
  fd = (e) => typeof e == "number" || L.test(e);
function I2(e, t, n, r, i, s) {
  i
    ? ((e.opacity = $(0, n.opacity !== void 0 ? n.opacity : 1, O2(r))),
      (e.opacityExit = $(t.opacity !== void 0 ? t.opacity : 1, 0, b2(r))))
    : s &&
      (e.opacity = $(
        t.opacity !== void 0 ? t.opacity : 1,
        n.opacity !== void 0 ? n.opacity : 1,
        r,
      ));
  for (let o = 0; o < F2; o++) {
    const l = `border${wm[o]}Radius`;
    let a = hd(t, l),
      u = hd(n, l);
    if (a === void 0 && u === void 0) continue;
    (a || (a = 0),
      u || (u = 0),
      a === 0 || u === 0 || fd(a) === fd(u)
        ? ((e[l] = Math.max($(dd(a), dd(u), r), 0)),
          (nt.test(u) || nt.test(a)) && (e[l] += "%"))
        : (e[l] = u));
  }
  (t.rotate || n.rotate) && (e.rotate = $(t.rotate || 0, n.rotate || 0, r));
}
function hd(e, t) {
  return e[t] !== void 0 ? e[t] : e.borderRadius;
}
const O2 = Sm(0, 0.5, Op),
  b2 = Sm(0.5, 0.95, Le);
function Sm(e, t, n) {
  return (r) => (r < e ? 0 : r > t ? 1 : n($n(e, t, r)));
}
function pd(e, t) {
  ((e.min = t.min), (e.max = t.max));
}
function Ve(e, t) {
  (pd(e.x, t.x), pd(e.y, t.y));
}
function md(e, t) {
  ((e.translate = t.translate),
    (e.scale = t.scale),
    (e.originPoint = t.originPoint),
    (e.origin = t.origin));
}
function gd(e, t, n, r, i) {
  return (
    (e -= t),
    (e = ws(e, 1 / n, r)),
    i !== void 0 && (e = ws(e, 1 / i, r)),
    e
  );
}
function B2(e, t = 0, n = 1, r = 0.5, i, s = e, o = e) {
  if (
    (nt.test(t) &&
      ((t = parseFloat(t)), (t = $(o.min, o.max, t / 100) - o.min)),
    typeof t != "number")
  )
    return;
  let l = $(s.min, s.max, r);
  (e === s && (l -= t),
    (e.min = gd(e.min, t, n, l, i)),
    (e.max = gd(e.max, t, n, l, i)));
}
function vd(e, t, [n, r, i], s, o) {
  B2(e, t[n], t[r], t[i], t.scale, s, o);
}
const U2 = ["x", "scaleX", "originX"],
  H2 = ["y", "scaleY", "originY"];
function yd(e, t, n, r) {
  (vd(e.x, t, U2, n ? n.x : void 0, r ? r.x : void 0),
    vd(e.y, t, H2, n ? n.y : void 0, r ? r.y : void 0));
}
function xd(e) {
  return e.translate === 0 && e.scale === 1;
}
function km(e) {
  return xd(e.x) && xd(e.y);
}
function wd(e, t) {
  return e.min === t.min && e.max === t.max;
}
function K2(e, t) {
  return wd(e.x, t.x) && wd(e.y, t.y);
}
function Sd(e, t) {
  return (
    Math.round(e.min) === Math.round(t.min) &&
    Math.round(e.max) === Math.round(t.max)
  );
}
function Pm(e, t) {
  return Sd(e.x, t.x) && Sd(e.y, t.y);
}
function kd(e) {
  return De(e.x) / De(e.y);
}
function Pd(e, t) {
  return (
    e.translate === t.translate &&
    e.scale === t.scale &&
    e.originPoint === t.originPoint
  );
}
class $2 {
  constructor() {
    this.members = [];
  }
  add(t) {
    (qa(this.members, t), t.scheduleRender());
  }
  remove(t) {
    if (
      (eu(this.members, t),
      t === this.prevLead && (this.prevLead = void 0),
      t === this.lead)
    ) {
      const n = this.members[this.members.length - 1];
      n && this.promote(n);
    }
  }
  relegate(t) {
    const n = this.members.findIndex((i) => t === i);
    if (n === 0) return !1;
    let r;
    for (let i = n; i >= 0; i--) {
      const s = this.members[i];
      if (s.isPresent !== !1) {
        r = s;
        break;
      }
    }
    return r ? (this.promote(r), !0) : !1;
  }
  promote(t, n) {
    const r = this.lead;
    if (t !== r && ((this.prevLead = r), (this.lead = t), t.show(), r)) {
      (r.instance && r.scheduleRender(),
        t.scheduleRender(),
        (t.resumeFrom = r),
        n && (t.resumeFrom.preserveOpacity = !0),
        r.snapshot &&
          ((t.snapshot = r.snapshot),
          (t.snapshot.latestValues = r.animationValues || r.latestValues)),
        t.root && t.root.isUpdating && (t.isLayoutDirty = !0));
      const { crossfade: i } = t.options;
      i === !1 && r.hide();
    }
  }
  exitAnimationComplete() {
    this.members.forEach((t) => {
      const { options: n, resumingFrom: r } = t;
      (n.onExitComplete && n.onExitComplete(),
        r && r.options.onExitComplete && r.options.onExitComplete());
    });
  }
  scheduleRender() {
    this.members.forEach((t) => {
      t.instance && t.scheduleRender(!1);
    });
  }
  removeLeadSnapshot() {
    this.lead && this.lead.snapshot && (this.lead.snapshot = void 0);
  }
}
function W2(e, t, n) {
  let r = "";
  const i = e.x.translate / t.x,
    s = e.y.translate / t.y,
    o = (n == null ? void 0 : n.z) || 0;
  if (
    ((i || s || o) && (r = `translate3d(${i}px, ${s}px, ${o}px) `),
    (t.x !== 1 || t.y !== 1) && (r += `scale(${1 / t.x}, ${1 / t.y}) `),
    n)
  ) {
    const {
      transformPerspective: u,
      rotate: c,
      rotateX: d,
      rotateY: f,
      skewX: v,
      skewY: y,
    } = n;
    (u && (r = `perspective(${u}px) ${r}`),
      c && (r += `rotate(${c}deg) `),
      d && (r += `rotateX(${d}deg) `),
      f && (r += `rotateY(${f}deg) `),
      v && (r += `skewX(${v}deg) `),
      y && (r += `skewY(${y}deg) `));
  }
  const l = e.x.scale * t.x,
    a = e.y.scale * t.y;
  return ((l !== 1 || a !== 1) && (r += `scale(${l}, ${a})`), r || "none");
}
const Xt = {
    type: "projectionFrame",
    totalNodes: 0,
    resolvedTargetDeltas: 0,
    recalculatedProjection: 0,
  },
  mr = typeof window < "u" && window.MotionDebug !== void 0,
  Eo = ["", "X", "Y", "Z"],
  G2 = {
    visibility: "hidden",
  },
  Td = 1e3;
let Q2 = 0;
function Ao(e, t, n, r) {
  const { latestValues: i } = t;
  i[e] && ((n[e] = i[e]), t.setStaticValue(e, 0), r && (r[e] = 0));
}
function Tm(e) {
  if (((e.hasCheckedOptimisedAppear = !0), e.root === e)) return;
  const { visualElement: t } = e.options;
  if (!t) return;
  const n = Dp(t);
  if (window.MotionHasOptimisedAnimation(n, "transform")) {
    const { layout: i, layoutId: s } = e.options;
    window.MotionCancelOptimisedAnimation(n, "transform", U, !(i || s));
  }
  const { parent: r } = e;
  r && !r.hasCheckedOptimisedAppear && Tm(r);
}
function Cm({
  attachResizeListener: e,
  defaultParent: t,
  measureScroll: n,
  checkIsScrollRoot: r,
  resetTransform: i,
}) {
  return class {
    constructor(o = {}, l = t == null ? void 0 : t()) {
      ((this.id = Q2++),
        (this.animationId = 0),
        (this.children = new Set()),
        (this.options = {}),
        (this.isTreeAnimating = !1),
        (this.isAnimationBlocked = !1),
        (this.isLayoutDirty = !1),
        (this.isProjectionDirty = !1),
        (this.isSharedProjectionDirty = !1),
        (this.isTransformDirty = !1),
        (this.updateManuallyBlocked = !1),
        (this.updateBlockedByResize = !1),
        (this.isUpdating = !1),
        (this.isSVG = !1),
        (this.needsReset = !1),
        (this.shouldResetTransform = !1),
        (this.hasCheckedOptimisedAppear = !1),
        (this.treeScale = {
          x: 1,
          y: 1,
        }),
        (this.eventHandlers = new Map()),
        (this.hasTreeAnimated = !1),
        (this.updateScheduled = !1),
        (this.scheduleUpdate = () => this.update()),
        (this.projectionUpdateScheduled = !1),
        (this.checkUpdateFailed = () => {
          this.isUpdating && ((this.isUpdating = !1), this.clearAllSnapshots());
        }),
        (this.updateProjection = () => {
          ((this.projectionUpdateScheduled = !1),
            mr &&
              (Xt.totalNodes =
                Xt.resolvedTargetDeltas =
                Xt.recalculatedProjection =
                  0),
            this.nodes.forEach(Z2),
            this.nodes.forEach(nx),
            this.nodes.forEach(rx),
            this.nodes.forEach(J2),
            mr && window.MotionDebug.record(Xt));
        }),
        (this.resolvedRelativeTargetAt = 0),
        (this.hasProjected = !1),
        (this.isVisible = !0),
        (this.animationProgress = 0),
        (this.sharedNodes = new Map()),
        (this.latestValues = o),
        (this.root = l ? l.root || l : this),
        (this.path = l ? [...l.path, l] : []),
        (this.parent = l),
        (this.depth = l ? l.depth + 1 : 0));
      for (let a = 0; a < this.path.length; a++)
        this.path[a].shouldResetTransform = !0;
      this.root === this && (this.nodes = new V2());
    }
    addEventListener(o, l) {
      return (
        this.eventHandlers.has(o) || this.eventHandlers.set(o, new tu()),
        this.eventHandlers.get(o).add(l)
      );
    }
    notifyListeners(o, ...l) {
      const a = this.eventHandlers.get(o);
      a && a.notify(...l);
    }
    hasListeners(o) {
      return this.eventHandlers.has(o);
    }
    mount(o, l = this.root.hasTreeAnimated) {
      if (this.instance) return;
      ((this.isSVG = R2(o)), (this.instance = o));
      const { layoutId: a, layout: u, visualElement: c } = this.options;
      if (
        (c && !c.current && c.mount(o),
        this.root.nodes.add(this),
        this.parent && this.parent.children.add(this),
        l && (u || a) && (this.isLayoutDirty = !0),
        e)
      ) {
        let d;
        const f = () => (this.root.updateBlockedByResize = !1);
        e(o, () => {
          ((this.root.updateBlockedByResize = !0),
            d && d(),
            (d = z2(f, 250)),
            Hi.hasAnimatedSinceResize &&
              ((Hi.hasAnimatedSinceResize = !1), this.nodes.forEach(Ed)));
        });
      }
      (a && this.root.registerSharedNode(a, this),
        this.options.animate !== !1 &&
          c &&
          (a || u) &&
          this.addEventListener(
            "didUpdate",
            ({
              delta: d,
              hasLayoutChanged: f,
              hasRelativeTargetChanged: v,
              layout: y,
            }) => {
              if (this.isTreeAnimationBlocked()) {
                ((this.target = void 0), (this.relativeTarget = void 0));
                return;
              }
              const x =
                  this.options.transition || c.getDefaultTransition() || ax,
                { onLayoutAnimationStart: T, onLayoutAnimationComplete: m } =
                  c.getProps(),
                h = !this.targetLayout || !Pm(this.targetLayout, y) || v,
                g = !f && v;
              if (
                this.options.layoutRoot ||
                (this.resumeFrom && this.resumeFrom.instance) ||
                g ||
                (f && (h || !this.currentAnimation))
              ) {
                (this.resumeFrom &&
                  ((this.resumingFrom = this.resumeFrom),
                  (this.resumingFrom.resumingFrom = void 0)),
                  this.setAnimationOrigin(d, g));
                const w = {
                  ...Xa(x, "layout"),
                  onPlay: T,
                  onComplete: m,
                };
                ((c.shouldReduceMotion || this.options.layoutRoot) &&
                  ((w.delay = 0), (w.type = !1)),
                  this.startAnimation(w));
              } else
                (f || Ed(this),
                  this.isLead() &&
                    this.options.onExitComplete &&
                    this.options.onExitComplete());
              this.targetLayout = y;
            },
          ));
    }
    unmount() {
      (this.options.layoutId && this.willUpdate(),
        this.root.nodes.remove(this));
      const o = this.getStack();
      (o && o.remove(this),
        this.parent && this.parent.children.delete(this),
        (this.instance = void 0),
        zt(this.updateProjection));
    }
    blockUpdate() {
      this.updateManuallyBlocked = !0;
    }
    unblockUpdate() {
      this.updateManuallyBlocked = !1;
    }
    isUpdateBlocked() {
      return this.updateManuallyBlocked || this.updateBlockedByResize;
    }
    isTreeAnimationBlocked() {
      return (
        this.isAnimationBlocked ||
        (this.parent && this.parent.isTreeAnimationBlocked()) ||
        !1
      );
    }
    startUpdate() {
      this.isUpdateBlocked() ||
        ((this.isUpdating = !0),
        this.nodes && this.nodes.forEach(ix),
        this.animationId++);
    }
    getTransformTemplate() {
      const { visualElement: o } = this.options;
      return o && o.getProps().transformTemplate;
    }
    willUpdate(o = !0) {
      if (((this.root.hasTreeAnimated = !0), this.root.isUpdateBlocked())) {
        this.options.onExitComplete && this.options.onExitComplete();
        return;
      }
      if (
        (window.MotionCancelOptimisedAnimation &&
          !this.hasCheckedOptimisedAppear &&
          Tm(this),
        !this.root.isUpdating && this.root.startUpdate(),
        this.isLayoutDirty)
      )
        return;
      this.isLayoutDirty = !0;
      for (let c = 0; c < this.path.length; c++) {
        const d = this.path[c];
        ((d.shouldResetTransform = !0),
          d.updateScroll("snapshot"),
          d.options.layoutRoot && d.willUpdate(!1));
      }
      const { layoutId: l, layout: a } = this.options;
      if (l === void 0 && !a) return;
      const u = this.getTransformTemplate();
      ((this.prevTransformTemplateValue = u
        ? u(this.latestValues, "")
        : void 0),
        this.updateSnapshot(),
        o && this.notifyListeners("willUpdate"));
    }
    update() {
      if (((this.updateScheduled = !1), this.isUpdateBlocked())) {
        (this.unblockUpdate(),
          this.clearAllSnapshots(),
          this.nodes.forEach(Cd));
        return;
      }
      (this.isUpdating || this.nodes.forEach(ex),
        (this.isUpdating = !1),
        this.nodes.forEach(tx),
        this.nodes.forEach(X2),
        this.nodes.forEach(Y2),
        this.clearAllSnapshots());
      const l = rt.now();
      ((ae.delta = mt(0, 1e3 / 60, l - ae.timestamp)),
        (ae.timestamp = l),
        (ae.isProcessing = !0),
        yo.update.process(ae),
        yo.preRender.process(ae),
        yo.render.process(ae),
        (ae.isProcessing = !1));
    }
    didUpdate() {
      this.updateScheduled ||
        ((this.updateScheduled = !0), Oa.read(this.scheduleUpdate));
    }
    clearAllSnapshots() {
      (this.nodes.forEach(q2), this.sharedNodes.forEach(sx));
    }
    scheduleUpdateProjection() {
      this.projectionUpdateScheduled ||
        ((this.projectionUpdateScheduled = !0),
        U.preRender(this.updateProjection, !1, !0));
    }
    scheduleCheckAfterUnmount() {
      U.postRender(() => {
        this.isLayoutDirty
          ? this.root.didUpdate()
          : this.root.checkUpdateFailed();
      });
    }
    updateSnapshot() {
      this.snapshot || !this.instance || (this.snapshot = this.measure());
    }
    updateLayout() {
      if (
        !this.instance ||
        (this.updateScroll(),
        !(this.options.alwaysMeasureLayout && this.isLead()) &&
          !this.isLayoutDirty)
      )
        return;
      if (this.resumeFrom && !this.resumeFrom.instance)
        for (let a = 0; a < this.path.length; a++) this.path[a].updateScroll();
      const o = this.layout;
      ((this.layout = this.measure(!1)),
        (this.layoutCorrected = Z()),
        (this.isLayoutDirty = !1),
        (this.projectionDelta = void 0),
        this.notifyListeners("measure", this.layout.layoutBox));
      const { visualElement: l } = this.options;
      l &&
        l.notify(
          "LayoutMeasure",
          this.layout.layoutBox,
          o ? o.layoutBox : void 0,
        );
    }
    updateScroll(o = "measure") {
      let l = !!(this.options.layoutScroll && this.instance);
      if (
        (this.scroll &&
          this.scroll.animationId === this.root.animationId &&
          this.scroll.phase === o &&
          (l = !1),
        l)
      ) {
        const a = r(this.instance);
        this.scroll = {
          animationId: this.root.animationId,
          phase: o,
          isRoot: a,
          offset: n(this.instance),
          wasRoot: this.scroll ? this.scroll.isRoot : a,
        };
      }
    }
    resetTransform() {
      if (!i) return;
      const o =
          this.isLayoutDirty ||
          this.shouldResetTransform ||
          this.options.alwaysMeasureLayout,
        l = this.projectionDelta && !km(this.projectionDelta),
        a = this.getTransformTemplate(),
        u = a ? a(this.latestValues, "") : void 0,
        c = u !== this.prevTransformTemplateValue;
      o &&
        (l || Qt(this.latestValues) || c) &&
        (i(this.instance, u),
        (this.shouldResetTransform = !1),
        this.scheduleRender());
    }
    measure(o = !0) {
      const l = this.measurePageBox();
      let a = this.removeElementScroll(l);
      return (
        o && (a = this.removeTransform(a)),
        ux(a),
        {
          animationId: this.root.animationId,
          measuredBox: l,
          layoutBox: a,
          latestValues: {},
          source: this.id,
        }
      );
    }
    measurePageBox() {
      var o;
      const { visualElement: l } = this.options;
      if (!l) return Z();
      const a = l.measureViewportBox();
      if (
        !(
          ((o = this.scroll) === null || o === void 0 ? void 0 : o.wasRoot) ||
          this.path.some(cx)
        )
      ) {
        const { scroll: c } = this.root;
        c && (jn(a.x, c.offset.x), jn(a.y, c.offset.y));
      }
      return a;
    }
    removeElementScroll(o) {
      var l;
      const a = Z();
      if (
        (Ve(a, o), !((l = this.scroll) === null || l === void 0) && l.wasRoot)
      )
        return a;
      for (let u = 0; u < this.path.length; u++) {
        const c = this.path[u],
          { scroll: d, options: f } = c;
        c !== this.root &&
          d &&
          f.layoutScroll &&
          (d.wasRoot && Ve(a, o), jn(a.x, d.offset.x), jn(a.y, d.offset.y));
      }
      return a;
    }
    applyTransform(o, l = !1) {
      const a = Z();
      Ve(a, o);
      for (let u = 0; u < this.path.length; u++) {
        const c = this.path[u];
        (!l &&
          c.options.layoutScroll &&
          c.scroll &&
          c !== c.root &&
          Ln(a, {
            x: -c.scroll.offset.x,
            y: -c.scroll.offset.y,
          }),
          Qt(c.latestValues) && Ln(a, c.latestValues));
      }
      return (Qt(this.latestValues) && Ln(a, this.latestValues), a);
    }
    removeTransform(o) {
      const l = Z();
      Ve(l, o);
      for (let a = 0; a < this.path.length; a++) {
        const u = this.path[a];
        if (!u.instance || !Qt(u.latestValues)) continue;
        _l(u.latestValues) && u.updateSnapshot();
        const c = Z(),
          d = u.measurePageBox();
        (Ve(c, d),
          yd(l, u.latestValues, u.snapshot ? u.snapshot.layoutBox : void 0, c));
      }
      return (Qt(this.latestValues) && yd(l, this.latestValues), l);
    }
    setTargetDelta(o) {
      ((this.targetDelta = o),
        this.root.scheduleUpdateProjection(),
        (this.isProjectionDirty = !0));
    }
    setOptions(o) {
      this.options = {
        ...this.options,
        ...o,
        crossfade: o.crossfade !== void 0 ? o.crossfade : !0,
      };
    }
    clearMeasurements() {
      ((this.scroll = void 0),
        (this.layout = void 0),
        (this.snapshot = void 0),
        (this.prevTransformTemplateValue = void 0),
        (this.targetDelta = void 0),
        (this.target = void 0),
        (this.isLayoutDirty = !1));
    }
    forceRelativeParentToResolveTarget() {
      this.relativeParent &&
        this.relativeParent.resolvedRelativeTargetAt !== ae.timestamp &&
        this.relativeParent.resolveTargetDelta(!0);
    }
    resolveTargetDelta(o = !1) {
      var l;
      const a = this.getLead();
      (this.isProjectionDirty || (this.isProjectionDirty = a.isProjectionDirty),
        this.isTransformDirty || (this.isTransformDirty = a.isTransformDirty),
        this.isSharedProjectionDirty ||
          (this.isSharedProjectionDirty = a.isSharedProjectionDirty));
      const u = !!this.resumingFrom || this !== a;
      if (
        !(
          o ||
          (u && this.isSharedProjectionDirty) ||
          this.isProjectionDirty ||
          (!((l = this.parent) === null || l === void 0) &&
            l.isProjectionDirty) ||
          this.attemptToResolveRelativeTarget ||
          this.root.updateBlockedByResize
        )
      )
        return;
      const { layout: d, layoutId: f } = this.options;
      if (!(!this.layout || !(d || f))) {
        if (
          ((this.resolvedRelativeTargetAt = ae.timestamp),
          !this.targetDelta && !this.relativeTarget)
        ) {
          const v = this.getClosestProjectingParent();
          v && v.layout && this.animationProgress !== 1
            ? ((this.relativeParent = v),
              this.forceRelativeParentToResolveTarget(),
              (this.relativeTarget = Z()),
              (this.relativeTargetOrigin = Z()),
              Nr(
                this.relativeTargetOrigin,
                this.layout.layoutBox,
                v.layout.layoutBox,
              ),
              Ve(this.relativeTarget, this.relativeTargetOrigin))
            : (this.relativeParent = this.relativeTarget = void 0);
        }
        if (!(!this.relativeTarget && !this.targetDelta)) {
          if (
            (this.target ||
              ((this.target = Z()), (this.targetWithTransforms = Z())),
            this.relativeTarget &&
            this.relativeTargetOrigin &&
            this.relativeParent &&
            this.relativeParent.target
              ? (this.forceRelativeParentToResolveTarget(),
                h2(
                  this.target,
                  this.relativeTarget,
                  this.relativeParent.target,
                ))
              : this.targetDelta
                ? (this.resumingFrom
                    ? (this.target = this.applyTransform(this.layout.layoutBox))
                    : Ve(this.target, this.layout.layoutBox),
                  gm(this.target, this.targetDelta))
                : Ve(this.target, this.layout.layoutBox),
            this.attemptToResolveRelativeTarget)
          ) {
            this.attemptToResolveRelativeTarget = !1;
            const v = this.getClosestProjectingParent();
            v &&
            !!v.resumingFrom == !!this.resumingFrom &&
            !v.options.layoutScroll &&
            v.target &&
            this.animationProgress !== 1
              ? ((this.relativeParent = v),
                this.forceRelativeParentToResolveTarget(),
                (this.relativeTarget = Z()),
                (this.relativeTargetOrigin = Z()),
                Nr(this.relativeTargetOrigin, this.target, v.target),
                Ve(this.relativeTarget, this.relativeTargetOrigin))
              : (this.relativeParent = this.relativeTarget = void 0);
          }
          mr && Xt.resolvedTargetDeltas++;
        }
      }
    }
    getClosestProjectingParent() {
      if (
        !(
          !this.parent ||
          _l(this.parent.latestValues) ||
          mm(this.parent.latestValues)
        )
      )
        return this.parent.isProjecting()
          ? this.parent
          : this.parent.getClosestProjectingParent();
    }
    isProjecting() {
      return !!(
        (this.relativeTarget || this.targetDelta || this.options.layoutRoot) &&
        this.layout
      );
    }
    calcProjection() {
      var o;
      const l = this.getLead(),
        a = !!this.resumingFrom || this !== l;
      let u = !0;
      if (
        ((this.isProjectionDirty ||
          (!((o = this.parent) === null || o === void 0) &&
            o.isProjectionDirty)) &&
          (u = !1),
        a &&
          (this.isSharedProjectionDirty || this.isTransformDirty) &&
          (u = !1),
        this.resolvedRelativeTargetAt === ae.timestamp && (u = !1),
        u)
      )
        return;
      const { layout: c, layoutId: d } = this.options;
      if (
        ((this.isTreeAnimating = !!(
          (this.parent && this.parent.isTreeAnimating) ||
          this.currentAnimation ||
          this.pendingAnimation
        )),
        this.isTreeAnimating ||
          (this.targetDelta = this.relativeTarget = void 0),
        !this.layout || !(c || d))
      )
        return;
      Ve(this.layoutCorrected, this.layout.layoutBox);
      const f = this.treeScale.x,
        v = this.treeScale.y;
      (k2(this.layoutCorrected, this.treeScale, this.path, a),
        l.layout &&
          !l.target &&
          (this.treeScale.x !== 1 || this.treeScale.y !== 1) &&
          ((l.target = l.layout.layoutBox), (l.targetWithTransforms = Z())));
      const { target: y } = l;
      if (!y) {
        this.prevProjectionDelta &&
          (this.createProjectionDeltas(), this.scheduleRender());
        return;
      }
      (!this.projectionDelta || !this.prevProjectionDelta
        ? this.createProjectionDeltas()
        : (md(this.prevProjectionDelta.x, this.projectionDelta.x),
          md(this.prevProjectionDelta.y, this.projectionDelta.y)),
        Ar(this.projectionDelta, this.layoutCorrected, y, this.latestValues),
        (this.treeScale.x !== f ||
          this.treeScale.y !== v ||
          !Pd(this.projectionDelta.x, this.prevProjectionDelta.x) ||
          !Pd(this.projectionDelta.y, this.prevProjectionDelta.y)) &&
          ((this.hasProjected = !0),
          this.scheduleRender(),
          this.notifyListeners("projectionUpdate", y)),
        mr && Xt.recalculatedProjection++);
    }
    hide() {
      this.isVisible = !1;
    }
    show() {
      this.isVisible = !0;
    }
    scheduleRender(o = !0) {
      var l;
      if (
        ((l = this.options.visualElement) === null ||
          l === void 0 ||
          l.scheduleRender(),
        o)
      ) {
        const a = this.getStack();
        a && a.scheduleRender();
      }
      this.resumingFrom &&
        !this.resumingFrom.instance &&
        (this.resumingFrom = void 0);
    }
    createProjectionDeltas() {
      ((this.prevProjectionDelta = Nn()),
        (this.projectionDelta = Nn()),
        (this.projectionDeltaWithTransform = Nn()));
    }
    setAnimationOrigin(o, l = !1) {
      const a = this.snapshot,
        u = a ? a.latestValues : {},
        c = {
          ...this.latestValues,
        },
        d = Nn();
      ((!this.relativeParent || !this.relativeParent.options.layoutRoot) &&
        (this.relativeTarget = this.relativeTargetOrigin = void 0),
        (this.attemptToResolveRelativeTarget = !l));
      const f = Z(),
        v = a ? a.source : void 0,
        y = this.layout ? this.layout.source : void 0,
        x = v !== y,
        T = this.getStack(),
        m = !T || T.members.length <= 1,
        h = !!(x && !m && this.options.crossfade === !0 && !this.path.some(lx));
      this.animationProgress = 0;
      let g;
      ((this.mixTargetDelta = (w) => {
        const S = w / 1e3;
        (Ad(d.x, o.x, S),
          Ad(d.y, o.y, S),
          this.setTargetDelta(d),
          this.relativeTarget &&
            this.relativeTargetOrigin &&
            this.layout &&
            this.relativeParent &&
            this.relativeParent.layout &&
            (Nr(f, this.layout.layoutBox, this.relativeParent.layout.layoutBox),
            ox(this.relativeTarget, this.relativeTargetOrigin, f, S),
            g && K2(this.relativeTarget, g) && (this.isProjectionDirty = !1),
            g || (g = Z()),
            Ve(g, this.relativeTarget)),
          x &&
            ((this.animationValues = c), I2(c, u, this.latestValues, S, h, m)),
          this.root.scheduleUpdateProjection(),
          this.scheduleRender(),
          (this.animationProgress = S));
      }),
        this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0));
    }
    startAnimation(o) {
      (this.notifyListeners("animationStart"),
        this.currentAnimation && this.currentAnimation.stop(),
        this.resumingFrom &&
          this.resumingFrom.currentAnimation &&
          this.resumingFrom.currentAnimation.stop(),
        this.pendingAnimation &&
          (zt(this.pendingAnimation), (this.pendingAnimation = void 0)),
        (this.pendingAnimation = U.update(() => {
          ((Hi.hasAnimatedSinceResize = !0),
            (this.currentAnimation = D2(0, Td, {
              ...o,
              onUpdate: (l) => {
                (this.mixTargetDelta(l), o.onUpdate && o.onUpdate(l));
              },
              onComplete: () => {
                (o.onComplete && o.onComplete(), this.completeAnimation());
              },
            })),
            this.resumingFrom &&
              (this.resumingFrom.currentAnimation = this.currentAnimation),
            (this.pendingAnimation = void 0));
        })));
    }
    completeAnimation() {
      this.resumingFrom &&
        ((this.resumingFrom.currentAnimation = void 0),
        (this.resumingFrom.preserveOpacity = void 0));
      const o = this.getStack();
      (o && o.exitAnimationComplete(),
        (this.resumingFrom =
          this.currentAnimation =
          this.animationValues =
            void 0),
        this.notifyListeners("animationComplete"));
    }
    finishAnimation() {
      (this.currentAnimation &&
        (this.mixTargetDelta && this.mixTargetDelta(Td),
        this.currentAnimation.stop()),
        this.completeAnimation());
    }
    applyTransformsToTarget() {
      const o = this.getLead();
      let {
        targetWithTransforms: l,
        target: a,
        layout: u,
        latestValues: c,
      } = o;
      if (!(!l || !a || !u)) {
        if (
          this !== o &&
          this.layout &&
          u &&
          Em(this.options.animationType, this.layout.layoutBox, u.layoutBox)
        ) {
          a = this.target || Z();
          const d = De(this.layout.layoutBox.x);
          ((a.x.min = o.target.x.min), (a.x.max = a.x.min + d));
          const f = De(this.layout.layoutBox.y);
          ((a.y.min = o.target.y.min), (a.y.max = a.y.min + f));
        }
        (Ve(l, a),
          Ln(l, c),
          Ar(this.projectionDeltaWithTransform, this.layoutCorrected, l, c));
      }
    }
    registerSharedNode(o, l) {
      (this.sharedNodes.has(o) || this.sharedNodes.set(o, new $2()),
        this.sharedNodes.get(o).add(l));
      const u = l.options.initialPromotionConfig;
      l.promote({
        transition: u ? u.transition : void 0,
        preserveFollowOpacity:
          u && u.shouldPreserveFollowOpacity
            ? u.shouldPreserveFollowOpacity(l)
            : void 0,
      });
    }
    isLead() {
      const o = this.getStack();
      return o ? o.lead === this : !0;
    }
    getLead() {
      var o;
      const { layoutId: l } = this.options;
      return l
        ? ((o = this.getStack()) === null || o === void 0 ? void 0 : o.lead) ||
            this
        : this;
    }
    getPrevLead() {
      var o;
      const { layoutId: l } = this.options;
      return l
        ? (o = this.getStack()) === null || o === void 0
          ? void 0
          : o.prevLead
        : void 0;
    }
    getStack() {
      const { layoutId: o } = this.options;
      if (o) return this.root.sharedNodes.get(o);
    }
    promote({ needsReset: o, transition: l, preserveFollowOpacity: a } = {}) {
      const u = this.getStack();
      (u && u.promote(this, a),
        o && ((this.projectionDelta = void 0), (this.needsReset = !0)),
        l &&
          this.setOptions({
            transition: l,
          }));
    }
    relegate() {
      const o = this.getStack();
      return o ? o.relegate(this) : !1;
    }
    resetSkewAndRotation() {
      const { visualElement: o } = this.options;
      if (!o) return;
      let l = !1;
      const { latestValues: a } = o;
      if (
        ((a.z ||
          a.rotate ||
          a.rotateX ||
          a.rotateY ||
          a.rotateZ ||
          a.skewX ||
          a.skewY) &&
          (l = !0),
        !l)
      )
        return;
      const u = {};
      a.z && Ao("z", o, u, this.animationValues);
      for (let c = 0; c < Eo.length; c++)
        (Ao(`rotate${Eo[c]}`, o, u, this.animationValues),
          Ao(`skew${Eo[c]}`, o, u, this.animationValues));
      o.render();
      for (const c in u)
        (o.setStaticValue(c, u[c]),
          this.animationValues && (this.animationValues[c] = u[c]));
      o.scheduleRender();
    }
    getProjectionStyles(o) {
      var l, a;
      if (!this.instance || this.isSVG) return;
      if (!this.isVisible) return G2;
      const u = {
          visibility: "",
        },
        c = this.getTransformTemplate();
      if (this.needsReset)
        return (
          (this.needsReset = !1),
          (u.opacity = ""),
          (u.pointerEvents = Bi(o == null ? void 0 : o.pointerEvents) || ""),
          (u.transform = c ? c(this.latestValues, "") : "none"),
          u
        );
      const d = this.getLead();
      if (!this.projectionDelta || !this.layout || !d.target) {
        const x = {};
        return (
          this.options.layoutId &&
            ((x.opacity =
              this.latestValues.opacity !== void 0
                ? this.latestValues.opacity
                : 1),
            (x.pointerEvents = Bi(o == null ? void 0 : o.pointerEvents) || "")),
          this.hasProjected &&
            !Qt(this.latestValues) &&
            ((x.transform = c ? c({}, "") : "none"), (this.hasProjected = !1)),
          x
        );
      }
      const f = d.animationValues || d.latestValues;
      (this.applyTransformsToTarget(),
        (u.transform = W2(
          this.projectionDeltaWithTransform,
          this.treeScale,
          f,
        )),
        c && (u.transform = c(f, u.transform)));
      const { x: v, y } = this.projectionDelta;
      ((u.transformOrigin = `${v.origin * 100}% ${y.origin * 100}% 0`),
        d.animationValues
          ? (u.opacity =
              d === this
                ? (a =
                    (l = f.opacity) !== null && l !== void 0
                      ? l
                      : this.latestValues.opacity) !== null && a !== void 0
                  ? a
                  : 1
                : this.preserveOpacity
                  ? this.latestValues.opacity
                  : f.opacityExit)
          : (u.opacity =
              d === this
                ? f.opacity !== void 0
                  ? f.opacity
                  : ""
                : f.opacityExit !== void 0
                  ? f.opacityExit
                  : 0));
      for (const x in ms) {
        if (f[x] === void 0) continue;
        const { correct: T, applyTo: m } = ms[x],
          h = u.transform === "none" ? f[x] : T(f[x], d);
        if (m) {
          const g = m.length;
          for (let w = 0; w < g; w++) u[m[w]] = h;
        } else u[x] = h;
      }
      return (
        this.options.layoutId &&
          (u.pointerEvents =
            d === this
              ? Bi(o == null ? void 0 : o.pointerEvents) || ""
              : "none"),
        u
      );
    }
    clearSnapshot() {
      this.resumeFrom = this.snapshot = void 0;
    }
    resetTree() {
      (this.root.nodes.forEach((o) => {
        var l;
        return (l = o.currentAnimation) === null || l === void 0
          ? void 0
          : l.stop();
      }),
        this.root.nodes.forEach(Cd),
        this.root.sharedNodes.clear());
    }
  };
}
function X2(e) {
  e.updateLayout();
}
function Y2(e) {
  var t;
  const n =
    ((t = e.resumeFrom) === null || t === void 0 ? void 0 : t.snapshot) ||
    e.snapshot;
  if (e.isLead() && e.layout && n && e.hasListeners("didUpdate")) {
    const { layoutBox: r, measuredBox: i } = e.layout,
      { animationType: s } = e.options,
      o = n.source !== e.layout.source;
    s === "size"
      ? ze((d) => {
          const f = o ? n.measuredBox[d] : n.layoutBox[d],
            v = De(f);
          ((f.min = r[d].min), (f.max = f.min + v));
        })
      : Em(s, n.layoutBox, r) &&
        ze((d) => {
          const f = o ? n.measuredBox[d] : n.layoutBox[d],
            v = De(r[d]);
          ((f.max = f.min + v),
            e.relativeTarget &&
              !e.currentAnimation &&
              ((e.isProjectionDirty = !0),
              (e.relativeTarget[d].max = e.relativeTarget[d].min + v)));
        });
    const l = Nn();
    Ar(l, r, n.layoutBox);
    const a = Nn();
    o ? Ar(a, e.applyTransform(i, !0), n.measuredBox) : Ar(a, r, n.layoutBox);
    const u = !km(l);
    let c = !1;
    if (!e.resumeFrom) {
      const d = e.getClosestProjectingParent();
      if (d && !d.resumeFrom) {
        const { snapshot: f, layout: v } = d;
        if (f && v) {
          const y = Z();
          Nr(y, n.layoutBox, f.layoutBox);
          const x = Z();
          (Nr(x, r, v.layoutBox),
            Pm(y, x) || (c = !0),
            d.options.layoutRoot &&
              ((e.relativeTarget = x),
              (e.relativeTargetOrigin = y),
              (e.relativeParent = d)));
        }
      }
    }
    e.notifyListeners("didUpdate", {
      layout: r,
      snapshot: n,
      delta: a,
      layoutDelta: l,
      hasLayoutChanged: u,
      hasRelativeTargetChanged: c,
    });
  } else if (e.isLead()) {
    const { onExitComplete: r } = e.options;
    r && r();
  }
  e.options.transition = void 0;
}
function Z2(e) {
  (mr && Xt.totalNodes++,
    e.parent &&
      (e.isProjecting() || (e.isProjectionDirty = e.parent.isProjectionDirty),
      e.isSharedProjectionDirty ||
        (e.isSharedProjectionDirty = !!(
          e.isProjectionDirty ||
          e.parent.isProjectionDirty ||
          e.parent.isSharedProjectionDirty
        )),
      e.isTransformDirty || (e.isTransformDirty = e.parent.isTransformDirty)));
}
function J2(e) {
  e.isProjectionDirty = e.isSharedProjectionDirty = e.isTransformDirty = !1;
}
function q2(e) {
  e.clearSnapshot();
}
function Cd(e) {
  e.clearMeasurements();
}
function ex(e) {
  e.isLayoutDirty = !1;
}
function tx(e) {
  const { visualElement: t } = e.options;
  (t && t.getProps().onBeforeLayoutMeasure && t.notify("BeforeLayoutMeasure"),
    e.resetTransform());
}
function Ed(e) {
  (e.finishAnimation(),
    (e.targetDelta = e.relativeTarget = e.target = void 0),
    (e.isProjectionDirty = !0));
}
function nx(e) {
  e.resolveTargetDelta();
}
function rx(e) {
  e.calcProjection();
}
function ix(e) {
  e.resetSkewAndRotation();
}
function sx(e) {
  e.removeLeadSnapshot();
}
function Ad(e, t, n) {
  ((e.translate = $(t.translate, 0, n)),
    (e.scale = $(t.scale, 1, n)),
    (e.origin = t.origin),
    (e.originPoint = t.originPoint));
}
function Nd(e, t, n, r) {
  ((e.min = $(t.min, n.min, r)), (e.max = $(t.max, n.max, r)));
}
function ox(e, t, n, r) {
  (Nd(e.x, t.x, n.x, r), Nd(e.y, t.y, n.y, r));
}
function lx(e) {
  return e.animationValues && e.animationValues.opacityExit !== void 0;
}
const ax = {
    duration: 0.45,
    ease: [0.4, 0, 0.1, 1],
  },
  jd = (e) =>
    typeof navigator < "u" &&
    navigator.userAgent &&
    navigator.userAgent.toLowerCase().includes(e),
  Ld = jd("applewebkit/") && !jd("chrome/") ? Math.round : Le;
function Md(e) {
  ((e.min = Ld(e.min)), (e.max = Ld(e.max)));
}
function ux(e) {
  (Md(e.x), Md(e.y));
}
function Em(e, t, n) {
  return (
    e === "position" || (e === "preserve-aspect" && !f2(kd(t), kd(n), 0.2))
  );
}
function cx(e) {
  var t;
  return (
    e !== e.root &&
    ((t = e.scroll) === null || t === void 0 ? void 0 : t.wasRoot)
  );
}
const dx = Cm({
    attachResizeListener: (e, t) => Yr(e, "resize", t),
    measureScroll: () => ({
      x: document.documentElement.scrollLeft || document.body.scrollLeft,
      y: document.documentElement.scrollTop || document.body.scrollTop,
    }),
    checkIsScrollRoot: () => !0,
  }),
  No = {
    current: void 0,
  },
  Am = Cm({
    measureScroll: (e) => ({
      x: e.scrollLeft,
      y: e.scrollTop,
    }),
    defaultParent: () => {
      if (!No.current) {
        const e = new dx({});
        (e.mount(window),
          e.setOptions({
            layoutScroll: !0,
          }),
          (No.current = e));
      }
      return No.current;
    },
    resetTransform: (e, t) => {
      e.style.transform = t !== void 0 ? t : "none";
    },
    checkIsScrollRoot: (e) => window.getComputedStyle(e).position === "fixed",
  }),
  fx = {
    pan: {
      Feature: N2,
    },
    drag: {
      Feature: A2,
      ProjectionNode: Am,
      MeasureLayout: xm,
    },
  };
function Dd(e, t, n) {
  const { props: r } = e;
  e.animationState &&
    r.whileHover &&
    e.animationState.setActive("whileHover", n === "Start");
  const i = "onHover" + n,
    s = r[i];
  s && U.postRender(() => s(t, si(t)));
}
class hx extends Bt {
  mount() {
    const { current: t } = this.node;
    t &&
      (this.unmount = fy(
        t,
        (n) => (Dd(this.node, n, "Start"), (r) => Dd(this.node, r, "End")),
      ));
  }
  unmount() {}
}
class px extends Bt {
  constructor() {
    (super(...arguments), (this.isActive = !1));
  }
  onFocus() {
    let t = !1;
    try {
      t = this.node.current.matches(":focus-visible");
    } catch {
      t = !0;
    }
    !t ||
      !this.node.animationState ||
      (this.node.animationState.setActive("whileFocus", !0),
      (this.isActive = !0));
  }
  onBlur() {
    !this.isActive ||
      !this.node.animationState ||
      (this.node.animationState.setActive("whileFocus", !1),
      (this.isActive = !1));
  }
  mount() {
    this.unmount = ii(
      Yr(this.node.current, "focus", () => this.onFocus()),
      Yr(this.node.current, "blur", () => this.onBlur()),
    );
  }
  unmount() {}
}
function Rd(e, t, n) {
  const { props: r } = e;
  e.animationState &&
    r.whileTap &&
    e.animationState.setActive("whileTap", n === "Start");
  const i = "onTap" + (n === "End" ? "" : n),
    s = r[i];
  s && U.postRender(() => s(t, si(t)));
}
class mx extends Bt {
  mount() {
    const { current: t } = this.node;
    t &&
      (this.unmount = gy(
        t,
        (n) => (
          Rd(this.node, n, "Start"),
          (r, { success: i }) => Rd(this.node, r, i ? "End" : "Cancel")
        ),
        {
          useGlobalTarget: this.node.props.globalTapTarget,
        },
      ));
  }
  unmount() {}
}
const zl = new WeakMap(),
  jo = new WeakMap(),
  gx = (e) => {
    const t = zl.get(e.target);
    t && t(e);
  },
  vx = (e) => {
    e.forEach(gx);
  };
function yx({ root: e, ...t }) {
  const n = e || document;
  jo.has(n) || jo.set(n, {});
  const r = jo.get(n),
    i = JSON.stringify(t);
  return (
    r[i] ||
      (r[i] = new IntersectionObserver(vx, {
        root: e,
        ...t,
      })),
    r[i]
  );
}
function xx(e, t, n) {
  const r = yx(t);
  return (
    zl.set(e, n),
    r.observe(e),
    () => {
      (zl.delete(e), r.unobserve(e));
    }
  );
}
const wx = {
  some: 0,
  all: 1,
};
class Sx extends Bt {
  constructor() {
    (super(...arguments), (this.hasEnteredView = !1), (this.isInView = !1));
  }
  startObserver() {
    this.unmount();
    const { viewport: t = {} } = this.node.getProps(),
      { root: n, margin: r, amount: i = "some", once: s } = t,
      o = {
        root: n ? n.current : void 0,
        rootMargin: r,
        threshold: typeof i == "number" ? i : wx[i],
      },
      l = (a) => {
        const { isIntersecting: u } = a;
        if (
          this.isInView === u ||
          ((this.isInView = u), s && !u && this.hasEnteredView)
        )
          return;
        (u && (this.hasEnteredView = !0),
          this.node.animationState &&
            this.node.animationState.setActive("whileInView", u));
        const { onViewportEnter: c, onViewportLeave: d } = this.node.getProps(),
          f = u ? c : d;
        f && f(a);
      };
    return xx(this.node.current, o, l);
  }
  mount() {
    this.startObserver();
  }
  update() {
    if (typeof IntersectionObserver > "u") return;
    const { props: t, prevProps: n } = this.node;
    ["amount", "margin", "root"].some(kx(t, n)) && this.startObserver();
  }
  unmount() {}
}
function kx({ viewport: e = {} }, { viewport: t = {} } = {}) {
  return (n) => e[n] !== t[n];
}
const Px = {
    inView: {
      Feature: Sx,
    },
    tap: {
      Feature: mx,
    },
    focus: {
      Feature: px,
    },
    hover: {
      Feature: hx,
    },
  },
  Tx = {
    layout: {
      ProjectionNode: Am,
      MeasureLayout: xm,
    },
  },
  Fl = {
    current: null,
  },
  Nm = {
    current: !1,
  };
function Cx() {
  if (((Nm.current = !0), !!_a))
    if (window.matchMedia) {
      const e = window.matchMedia("(prefers-reduced-motion)"),
        t = () => (Fl.current = e.matches);
      (e.addListener(t), t());
    } else Fl.current = !1;
}
const Ex = [...qp, he, Ft],
  Ax = (e) => Ex.find(Jp(e)),
  _d = new WeakMap();
function Nx(e, t, n) {
  for (const r in t) {
    const i = t[r],
      s = n[r];
    if (me(i)) e.addValue(r, i);
    else if (me(s))
      e.addValue(
        r,
        Qr(i, {
          owner: e,
        }),
      );
    else if (s !== i)
      if (e.hasValue(r)) {
        const o = e.getValue(r);
        o.liveStyle === !0 ? o.jump(i) : o.hasAnimated || o.set(i);
      } else {
        const o = e.getStaticValue(r);
        e.addValue(
          r,
          Qr(o !== void 0 ? o : i, {
            owner: e,
          }),
        );
      }
  }
  for (const r in n) t[r] === void 0 && e.removeValue(r);
  return t;
}
const Vd = [
  "AnimationStart",
  "AnimationComplete",
  "Update",
  "BeforeLayoutMeasure",
  "LayoutMeasure",
  "LayoutAnimationStart",
  "LayoutAnimationComplete",
];
class jx {
  scrapeMotionValuesFromProps(t, n, r) {
    return {};
  }
  constructor(
    {
      parent: t,
      props: n,
      presenceContext: r,
      reducedMotionConfig: i,
      blockInitialAnimation: s,
      visualState: o,
    },
    l = {},
  ) {
    ((this.current = null),
      (this.children = new Set()),
      (this.isVariantNode = !1),
      (this.isControllingVariants = !1),
      (this.shouldReduceMotion = null),
      (this.values = new Map()),
      (this.KeyframeResolver = lu),
      (this.features = {}),
      (this.valueSubscriptions = new Map()),
      (this.prevMotionValues = {}),
      (this.events = {}),
      (this.propEventSubscriptions = {}),
      (this.notifyUpdate = () => this.notify("Update", this.latestValues)),
      (this.render = () => {
        this.current &&
          (this.triggerBuild(),
          this.renderInstance(
            this.current,
            this.renderState,
            this.props.style,
            this.projection,
          ));
      }),
      (this.renderScheduledAt = 0),
      (this.scheduleRender = () => {
        const v = rt.now();
        this.renderScheduledAt < v &&
          ((this.renderScheduledAt = v), U.render(this.render, !1, !0));
      }));
    const { latestValues: a, renderState: u, onUpdate: c } = o;
    ((this.onUpdate = c),
      (this.latestValues = a),
      (this.baseTarget = {
        ...a,
      }),
      (this.initialValues = n.initial
        ? {
            ...a,
          }
        : {}),
      (this.renderState = u),
      (this.parent = t),
      (this.props = n),
      (this.presenceContext = r),
      (this.depth = t ? t.depth + 1 : 0),
      (this.reducedMotionConfig = i),
      (this.options = l),
      (this.blockInitialAnimation = !!s),
      (this.isControllingVariants = Bs(n)),
      (this.isVariantNode = lp(n)),
      this.isVariantNode && (this.variantChildren = new Set()),
      (this.manuallyAnimateOnMount = !!(t && t.current)));
    const { willChange: d, ...f } = this.scrapeMotionValuesFromProps(
      n,
      {},
      this,
    );
    for (const v in f) {
      const y = f[v];
      a[v] !== void 0 && me(y) && y.set(a[v], !1);
    }
  }
  mount(t) {
    ((this.current = t),
      _d.set(t, this),
      this.projection && !this.projection.instance && this.projection.mount(t),
      this.parent &&
        this.isVariantNode &&
        !this.isControllingVariants &&
        (this.removeFromVariantTree = this.parent.addVariantChild(this)),
      this.values.forEach((n, r) => this.bindToMotionValue(r, n)),
      Nm.current || Cx(),
      (this.shouldReduceMotion =
        this.reducedMotionConfig === "never"
          ? !1
          : this.reducedMotionConfig === "always"
            ? !0
            : Fl.current),
      this.parent && this.parent.children.add(this),
      this.update(this.props, this.presenceContext));
  }
  unmount() {
    (_d.delete(this.current),
      this.projection && this.projection.unmount(),
      zt(this.notifyUpdate),
      zt(this.render),
      this.valueSubscriptions.forEach((t) => t()),
      this.valueSubscriptions.clear(),
      this.removeFromVariantTree && this.removeFromVariantTree(),
      this.parent && this.parent.children.delete(this));
    for (const t in this.events) this.events[t].clear();
    for (const t in this.features) {
      const n = this.features[t];
      n && (n.unmount(), (n.isMounted = !1));
    }
    this.current = null;
  }
  bindToMotionValue(t, n) {
    this.valueSubscriptions.has(t) && this.valueSubscriptions.get(t)();
    const r = fn.has(t),
      i = n.on("change", (l) => {
        ((this.latestValues[t] = l),
          this.props.onUpdate && U.preRender(this.notifyUpdate),
          r && this.projection && (this.projection.isTransformDirty = !0));
      }),
      s = n.on("renderRequest", this.scheduleRender);
    let o;
    (window.MotionCheckAppearSync &&
      (o = window.MotionCheckAppearSync(this, t, n)),
      this.valueSubscriptions.set(t, () => {
        (i(), s(), o && o(), n.owner && n.stop());
      }));
  }
  sortNodePosition(t) {
    return !this.current ||
      !this.sortInstanceNodePosition ||
      this.type !== t.type
      ? 0
      : this.sortInstanceNodePosition(this.current, t.current);
  }
  updateFeatures() {
    let t = "animation";
    for (t in Wn) {
      const n = Wn[t];
      if (!n) continue;
      const { isEnabled: r, Feature: i } = n;
      if (
        (!this.features[t] &&
          i &&
          r(this.props) &&
          (this.features[t] = new i(this)),
        this.features[t])
      ) {
        const s = this.features[t];
        s.isMounted ? s.update() : (s.mount(), (s.isMounted = !0));
      }
    }
  }
  triggerBuild() {
    this.build(this.renderState, this.latestValues, this.props);
  }
  measureViewportBox() {
    return this.current
      ? this.measureInstanceViewportBox(this.current, this.props)
      : Z();
  }
  getStaticValue(t) {
    return this.latestValues[t];
  }
  setStaticValue(t, n) {
    this.latestValues[t] = n;
  }
  update(t, n) {
    ((t.transformTemplate || this.props.transformTemplate) &&
      this.scheduleRender(),
      (this.prevProps = this.props),
      (this.props = t),
      (this.prevPresenceContext = this.presenceContext),
      (this.presenceContext = n));
    for (let r = 0; r < Vd.length; r++) {
      const i = Vd[r];
      this.propEventSubscriptions[i] &&
        (this.propEventSubscriptions[i](),
        delete this.propEventSubscriptions[i]);
      const s = "on" + i,
        o = t[s];
      o && (this.propEventSubscriptions[i] = this.on(i, o));
    }
    ((this.prevMotionValues = Nx(
      this,
      this.scrapeMotionValuesFromProps(t, this.prevProps, this),
      this.prevMotionValues,
    )),
      this.handleChildMotionValue && this.handleChildMotionValue(),
      this.onUpdate && this.onUpdate(this));
  }
  getProps() {
    return this.props;
  }
  getVariant(t) {
    return this.props.variants ? this.props.variants[t] : void 0;
  }
  getDefaultTransition() {
    return this.props.transition;
  }
  getTransformPagePoint() {
    return this.props.transformPagePoint;
  }
  getClosestVariantNode() {
    return this.isVariantNode
      ? this
      : this.parent
        ? this.parent.getClosestVariantNode()
        : void 0;
  }
  addVariantChild(t) {
    const n = this.getClosestVariantNode();
    if (n)
      return (
        n.variantChildren && n.variantChildren.add(t),
        () => n.variantChildren.delete(t)
      );
  }
  addValue(t, n) {
    const r = this.values.get(t);
    n !== r &&
      (r && this.removeValue(t),
      this.bindToMotionValue(t, n),
      this.values.set(t, n),
      (this.latestValues[t] = n.get()));
  }
  removeValue(t) {
    this.values.delete(t);
    const n = this.valueSubscriptions.get(t);
    (n && (n(), this.valueSubscriptions.delete(t)),
      delete this.latestValues[t],
      this.removeValueFromRenderState(t, this.renderState));
  }
  hasValue(t) {
    return this.values.has(t);
  }
  getValue(t, n) {
    if (this.props.values && this.props.values[t]) return this.props.values[t];
    let r = this.values.get(t);
    return (
      r === void 0 &&
        n !== void 0 &&
        ((r = Qr(n === null ? void 0 : n, {
          owner: this,
        })),
        this.addValue(t, r)),
      r
    );
  }
  readValue(t, n) {
    var r;
    let i =
      this.latestValues[t] !== void 0 || !this.current
        ? this.latestValues[t]
        : (r = this.getBaseTargetFromProps(this.props, t)) !== null &&
            r !== void 0
          ? r
          : this.readValueFromInstance(this.current, t, this.options);
    return (
      i != null &&
        (typeof i == "string" && (Yp(i) || Bp(i))
          ? (i = parseFloat(i))
          : !Ax(i) && Ft.test(n) && (i = Gp(t, n)),
        this.setBaseTarget(t, me(i) ? i.get() : i)),
      me(i) ? i.get() : i
    );
  }
  setBaseTarget(t, n) {
    this.baseTarget[t] = n;
  }
  getBaseTarget(t) {
    var n;
    const { initial: r } = this.props;
    let i;
    if (typeof r == "string" || typeof r == "object") {
      const o = Ba(
        this.props,
        r,
        (n = this.presenceContext) === null || n === void 0 ? void 0 : n.custom,
      );
      o && (i = o[t]);
    }
    if (r && i !== void 0) return i;
    const s = this.getBaseTargetFromProps(this.props, t);
    return s !== void 0 && !me(s)
      ? s
      : this.initialValues[t] !== void 0 && i === void 0
        ? void 0
        : this.baseTarget[t];
  }
  on(t, n) {
    return (
      this.events[t] || (this.events[t] = new tu()),
      this.events[t].add(n)
    );
  }
  notify(t, ...n) {
    this.events[t] && this.events[t].notify(...n);
  }
}
class jm extends jx {
  constructor() {
    (super(...arguments), (this.KeyframeResolver = em));
  }
  sortInstanceNodePosition(t, n) {
    return t.compareDocumentPosition(n) & 2 ? 1 : -1;
  }
  getBaseTargetFromProps(t, n) {
    return t.style ? t.style[n] : void 0;
  }
  removeValueFromRenderState(t, { vars: n, style: r }) {
    (delete n[t], delete r[t]);
  }
  handleChildMotionValue() {
    this.childSubscription &&
      (this.childSubscription(), delete this.childSubscription);
    const { children: t } = this.props;
    me(t) &&
      (this.childSubscription = t.on("change", (n) => {
        this.current && (this.current.textContent = `${n}`);
      }));
  }
}
function Lx(e) {
  return window.getComputedStyle(e);
}
class Mx extends jm {
  constructor() {
    (super(...arguments), (this.type = "html"), (this.renderInstance = gp));
  }
  readValueFromInstance(t, n) {
    if (fn.has(n)) {
      const r = ou(n);
      return (r && r.default) || 0;
    } else {
      const r = Lx(t),
        i = (hp(n) ? r.getPropertyValue(n) : r[n]) || 0;
      return typeof i == "string" ? i.trim() : i;
    }
  }
  measureInstanceViewportBox(t, { transformPagePoint: n }) {
    return vm(t, n);
  }
  build(t, n, r) {
    Ka(t, n, r.transformTemplate);
  }
  scrapeMotionValuesFromProps(t, n, r) {
    return Qa(t, n, r);
  }
}
class Dx extends jm {
  constructor() {
    (super(...arguments),
      (this.type = "svg"),
      (this.isSVGTag = !1),
      (this.measureInstanceViewportBox = Z));
  }
  getBaseTargetFromProps(t, n) {
    return t[n];
  }
  readValueFromInstance(t, n) {
    if (fn.has(n)) {
      const r = ou(n);
      return (r && r.default) || 0;
    }
    return ((n = vp.has(n) ? n : Ia(n)), t.getAttribute(n));
  }
  scrapeMotionValuesFromProps(t, n, r) {
    return wp(t, n, r);
  }
  build(t, n, r) {
    $a(t, n, this.isSVGTag, r.transformTemplate);
  }
  renderInstance(t, n, r, i) {
    yp(t, n, r, i);
  }
  mount(t) {
    ((this.isSVGTag = Ga(t.tagName)), super.mount(t));
  }
}
const Rx = (e, t) =>
    ba(e)
      ? new Dx(t)
      : new Mx(t, {
          allowProjection: e !== j.Fragment,
        }),
  _x = sy(
    {
      ...r2,
      ...Px,
      ...fx,
      ...Tx,
    },
    Rx,
  ),
  z = wv(_x);
function Vx() {
  const [e, t] = j.useState("about"),
    [n, r] = j.useState(!1);
  j.useEffect(() => {
    const s = () => {
      r(window.scrollY > 50);
    };
    return (
      window.addEventListener("scroll", s),
      () => window.removeEventListener("scroll", s)
    );
  }, []);
  const i = ["about", "certifications", "github", "projects"];
  return p.jsx(z.nav, {
    initial: {
      y: -100,
    },
    animate: {
      y: 0,
    },
    className: `fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-white ${n ? "shadow-md py-4" : "py-6"}`,
    children: p.jsxs("div", {
      className: "max-w-7xl mx-auto px-6 flex justify-between items-center",
      children: [
        p.jsx(z.h1, {
          whileHover: {
            scale: 1.1,
          },
          className: "text-2xl font-bold text-gray-900",
          children: "Portfolio",
        }),
        p.jsx("div", {
          className: "flex space-x-2",
          children: i.map((s) =>
            p.jsx(
              z.button,
              {
                whileHover: {
                  scale: 1.1,
                },
                whileTap: {
                  scale: 0.95,
                },
                onClick: () => {
                  var o;
                  (t(s),
                    (o = document.getElementById(s)) == null ||
                      o.scrollIntoView({
                        behavior: "smooth",
                      }));
                },
                className: `px-6 py-2 rounded-full transition-all ${e === s ? "bg-gray-200 text-gray-900" : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"}`,
                children: s.charAt(0).toUpperCase() + s.slice(1),
              },
              s,
            ),
          ),
        }),
      ],
    }),
  });
}
var Lm = {
    color: void 0,
    size: void 0,
    className: void 0,
    style: void 0,
    attr: void 0,
  },
  zd = en.createContext && en.createContext(Lm),
  zx = ["attr", "size", "title"];
function Fx(e, t) {
  if (e == null) return {};
  var n = Ix(e, t),
    r,
    i;
  if (Object.getOwnPropertySymbols) {
    var s = Object.getOwnPropertySymbols(e);
    for (i = 0; i < s.length; i++)
      ((r = s[i]),
        !(t.indexOf(r) >= 0) &&
          Object.prototype.propertyIsEnumerable.call(e, r) &&
          (n[r] = e[r]));
  }
  return n;
}
function Ix(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if (Object.prototype.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) >= 0) continue;
      n[r] = e[r];
    }
  return n;
}
function Ss() {
  return (
    (Ss = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n)
              Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    Ss.apply(this, arguments)
  );
}
function Fd(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (i) {
        return Object.getOwnPropertyDescriptor(e, i).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function ks(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {};
    t % 2
      ? Fd(Object(n), !0).forEach(function (r) {
          Ox(e, r, n[r]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : Fd(Object(n)).forEach(function (r) {
            Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(n, r));
          });
  }
  return e;
}
function Ox(e, t, n) {
  return (
    (t = bx(t)),
    t in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function bx(e) {
  var t = Bx(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function Bx(e, t) {
  if (typeof e != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t);
    if (typeof r != "object") return r;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function Mm(e) {
  return (
    e &&
    e.map((t, n) =>
      en.createElement(
        t.tag,
        ks(
          {
            key: n,
          },
          t.attr,
        ),
        Mm(t.child),
      ),
    )
  );
}
function Se(e) {
  return (t) =>
    en.createElement(
      Ux,
      Ss(
        {
          attr: ks({}, e.attr),
        },
        t,
      ),
      Mm(e.child),
    );
}
function Ux(e) {
  var t = (n) => {
    var { attr: r, size: i, title: s } = e,
      o = Fx(e, zx),
      l = i || n.size || "1em",
      a;
    return (
      n.className && (a = n.className),
      e.className && (a = (a ? a + " " : "") + e.className),
      en.createElement(
        "svg",
        Ss(
          {
            stroke: "currentColor",
            fill: "currentColor",
            strokeWidth: "0",
          },
          n.attr,
          r,
          o,
          {
            className: a,
            style: ks(
              ks(
                {
                  color: e.color || n.color,
                },
                n.style,
              ),
              e.style,
            ),
            height: l,
            width: l,
            xmlns: "http://www.w3.org/2000/svg",
          },
        ),
        s && en.createElement("title", null, s),
        e.children,
      )
    );
  };
  return zd !== void 0
    ? en.createElement(zd.Consumer, null, (n) => t(n))
    : t(Lm);
}
function Fn(e) {
  return Se({
    attr: {
      viewBox: "0 0 496 512",
    },
    child: [
      {
        tag: "path",
        attr: {
          d: "M165.9 397.4c0 2-2.3 3.6-5.2 3.6-3.3.3-5.6-1.3-5.6-3.6 0-2 2.3-3.6 5.2-3.6 3-.3 5.6 1.3 5.6 3.6zm-31.1-4.5c-.7 2 1.3 4.3 4.3 4.9 2.6 1 5.6 0 6.2-2s-1.3-4.3-4.3-5.2c-2.6-.7-5.5.3-6.2 2.3zm44.2-1.7c-2.9.7-4.9 2.6-4.6 4.9.3 2 2.9 3.3 5.9 2.6 2.9-.7 4.9-2.6 4.6-4.6-.3-1.9-3-3.2-5.9-2.9zM244.8 8C106.1 8 0 113.3 0 252c0 110.9 69.8 205.8 169.5 239.2 12.8 2.3 17.3-5.6 17.3-12.1 0-6.2-.3-40.4-.3-61.4 0 0-70 15-84.7-29.8 0 0-11.4-29.1-27.8-36.6 0 0-22.9-15.7 1.6-15.4 0 0 24.9 2 38.6 25.8 21.9 38.6 58.6 27.5 72.9 20.9 2.3-16 8.8-27.1 16-33.7-55.9-6.2-112.3-14.3-112.3-110.5 0-27.5 7.6-41.3 23.6-58.9-2.6-6.5-11.1-33.3 2.6-67.9 20.9-6.5 69 27 69 27 20-5.6 41.5-8.5 62.8-8.5s42.8 2.9 62.8 8.5c0 0 48.1-33.6 69-27 13.7 34.7 5.2 61.4 2.6 67.9 16 17.7 25.8 31.5 25.8 58.9 0 96.5-58.9 104.2-114.8 110.5 9.2 7.9 17 22.9 17 46.4 0 33.7-.3 75.4-.3 83.6 0 6.5 4.6 14.4 17.3 12.1C428.2 457.8 496 362.9 496 252 496 113.3 383.5 8 244.8 8zM97.2 352.9c-1.3 1-1 3.3.7 5.2 1.6 1.6 3.9 2.3 5.2 1 1.3-1 1-3.3-.7-5.2-1.6-1.6-3.9-2.3-5.2-1zm-10.8-8.1c-.7 1.3.3 2.9 2.3 3.9 1.6 1 3.6.7 4.3-.7.7-1.3-.3-2.9-2.3-3.9-2-.6-3.6-.3-4.3.7zm32.4 35.6c-1.6 1.3-1 4.3 1.3 6.2 2.3 2.3 5.2 2.6 6.5 1 1.3-1.3.7-4.3-1.3-6.2-2.2-2.3-5.2-2.6-6.5-1zm-11.4-14.7c-1.6 1-1.6 3.6 0 5.9 1.6 2.3 4.3 3.3 5.6 2.3 1.6-1.3 1.6-3.9 0-6.2-1.4-2.3-4-3.3-5.6-2z",
        },
        child: [],
      },
    ],
  })(e);
}
function Hx(e) {
  return Se({
    attr: {
      viewBox: "0 0 448 512",
    },
    child: [
      {
        tag: "path",
        attr: {
          d: "M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z",
        },
        child: [],
      },
    ],
  })(e);
}
function Dm(e) {
  return Se({
    attr: {
      viewBox: "0 0 448 512",
    },
    child: [
      {
        tag: "path",
        attr: {
          d: "M416 32H31.9C14.3 32 0 46.5 0 64.3v383.4C0 465.5 14.3 480 31.9 480H416c17.6 0 32-14.5 32-32.3V64.3c0-17.8-14.4-32.3-32-32.3zM135.4 416H69V202.2h66.5V416zm-33.2-243c-21.3 0-38.5-17.3-38.5-38.5S80.9 96 102.2 96c21.2 0 38.5 17.3 38.5 38.5 0 21.3-17.2 38.5-38.5 38.5zm282.1 243h-66.4V312c0-24.8-.5-56.7-34.5-56.7-34.6 0-39.9 27-39.9 54.9V416h-66.4V202.2h63.7v29.2h.9c8.9-16.8 30.6-34.5 62.9-34.5 67.2 0 79.7 44.3 79.7 101.9V416z",
        },
        child: [],
      },
    ],
  })(e);
}
function Kx(e) {
  return Se({
    attr: {
      viewBox: "0 0 448 512",
    },
    child: [
      {
        tag: "path",
        attr: {
          d: "M413.1 222.5l22.2 22.2c9.4 9.4 9.4 24.6 0 33.9L241 473c-9.4 9.4-24.6 9.4-33.9 0L12.7 278.6c-9.4-9.4-9.4-24.6 0-33.9l22.2-22.2c9.5-9.5 25-9.3 34.3.4L184 343.4V56c0-13.3 10.7-24 24-24h32c13.3 0 24 10.7 24 24v287.4l114.8-120.5c9.3-9.8 24.8-10 34.3-.4z",
        },
        child: [],
      },
    ],
  })(e);
}
function Id(e) {
  return Se({
    attr: {
      viewBox: "0 0 384 512",
    },
    child: [
      {
        tag: "path",
        attr: {
          d: "M97.12 362.63c-8.69-8.69-4.16-6.24-25.12-11.85-9.51-2.55-17.87-7.45-25.43-13.32L1.2 448.7c-4.39 10.77 3.81 22.47 15.43 22.03l52.69-2.01L105.56 507c8 8.44 22.04 5.81 26.43-4.96l52.05-127.62c-10.84 6.04-22.87 9.58-35.31 9.58-19.5 0-37.82-7.59-51.61-21.37zM382.8 448.7l-45.37-111.24c-7.56 5.88-15.92 10.77-25.43 13.32-21.07 5.64-16.45 3.18-25.12 11.85-13.79 13.78-32.12 21.37-51.62 21.37-12.44 0-24.47-3.55-35.31-9.58L252 502.04c4.39 10.77 18.44 13.4 26.43 4.96l36.25-38.28 52.69 2.01c11.62.44 19.82-11.27 15.43-22.03zM263 340c15.28-15.55 17.03-14.21 38.79-20.14 13.89-3.79 24.75-14.84 28.47-28.98 7.48-28.4 5.54-24.97 25.95-45.75 10.17-10.35 14.14-25.44 10.42-39.58-7.47-28.38-7.48-24.42 0-52.83 3.72-14.14-.25-29.23-10.42-39.58-20.41-20.78-18.47-17.36-25.95-45.75-3.72-14.14-14.58-25.19-28.47-28.98-27.88-7.61-24.52-5.62-44.95-26.41-10.17-10.35-25-14.4-38.89-10.61-27.87 7.6-23.98 7.61-51.9 0-13.89-3.79-28.72.25-38.89 10.61-20.41 20.78-17.05 18.8-44.94 26.41-13.89 3.79-24.75 14.84-28.47 28.98-7.47 28.39-5.54 24.97-25.95 45.75-10.17 10.35-14.15 25.44-10.42 39.58 7.47 28.36 7.48 24.4 0 52.82-3.72 14.14.25 29.23 10.42 39.59 20.41 20.78 18.47 17.35 25.95 45.75 3.72 14.14 14.58 25.19 28.47 28.98C104.6 325.96 106.27 325 121 340c13.23 13.47 33.84 15.88 49.74 5.82a39.676 39.676 0 0 1 42.53 0c15.89 10.06 36.5 7.65 49.73-5.82zM97.66 175.96c0-53.03 42.24-96.02 94.34-96.02s94.34 42.99 94.34 96.02-42.24 96.02-94.34 96.02-94.34-42.99-94.34-96.02z",
        },
        child: [],
      },
    ],
  })(e);
}
function $x(e) {
  return Se({
    attr: {
      viewBox: "0 0 448 512",
    },
    child: [
      {
        tag: "path",
        attr: {
          d: "M448 360V24c0-13.3-10.7-24-24-24H96C43 0 0 43 0 96v320c0 53 43 96 96 96h328c13.3 0 24-10.7 24-24v-16c0-7.5-3.5-14.3-8.9-18.7-4.2-15.4-4.2-59.3 0-74.7 5.4-4.3 8.9-11.1 8.9-18.6zM128 134c0-3.3 2.7-6 6-6h212c3.3 0 6 2.7 6 6v20c0 3.3-2.7 6-6 6H134c-3.3 0-6-2.7-6-6v-20zm0 64c0-3.3 2.7-6 6-6h212c3.3 0 6 2.7 6 6v20c0 3.3-2.7 6-6 6H134c-3.3 0-6-2.7-6-6v-20zm253.4 250H96c-17.7 0-32-14.3-32-32 0-17.6 14.4-32 32-32h285.4c-1.9 17.1-1.9 46.9 0 64z",
        },
        child: [],
      },
    ],
  })(e);
}
function Od(e) {
  return Se({
    attr: {
      viewBox: "0 0 384 512",
    },
    child: [
      {
        tag: "path",
        attr: {
          d: "M384 144c0-44.2-35.8-80-80-80s-80 35.8-80 80c0 36.4 24.3 67.1 57.5 76.8-.6 16.1-4.2 28.5-11 36.9-15.4 19.2-49.3 22.4-85.2 25.7-28.2 2.6-57.4 5.4-81.3 16.9v-144c32.5-10.2 56-40.5 56-76.3 0-44.2-35.8-80-80-80S0 35.8 0 80c0 35.8 23.5 66.1 56 76.3v199.3C23.5 365.9 0 396.2 0 432c0 44.2 35.8 80 80 80s80-35.8 80-80c0-34-21.2-63.1-51.2-74.6 3.1-5.2 7.8-9.8 14.9-13.4 16.2-8.2 40.4-10.4 66.1-12.8 42.2-3.9 90-8.4 118.2-43.4 14-17.4 21.1-39.8 21.6-67.9 31.6-10.8 54.4-40.7 54.4-75.9zM80 64c8.8 0 16 7.2 16 16s-7.2 16-16 16-16-7.2-16-16 7.2-16 16-16zm0 384c-8.8 0-16-7.2-16-16s7.2-16 16-16 16 7.2 16 16-7.2 16-16 16zm224-320c8.8 0 16 7.2 16 16s-7.2 16-16 16-16-7.2-16-16 7.2-16 16-16z",
        },
        child: [],
      },
    ],
  })(e);
}
function Il(e) {
  return Se({
    attr: {
      viewBox: "0 0 640 512",
    },
    child: [
      {
        tag: "path",
        attr: {
          d: "M278.9 511.5l-61-17.7c-6.4-1.8-10-8.5-8.2-14.9L346.2 8.7c1.8-6.4 8.5-10 14.9-8.2l61 17.7c6.4 1.8 10 8.5 8.2 14.9L293.8 503.3c-1.9 6.4-8.5 10.1-14.9 8.2zm-114-112.2l43.5-46.4c4.6-4.9 4.3-12.7-.8-17.2L117 256l90.6-79.7c5.1-4.5 5.5-12.3.8-17.2l-43.5-46.4c-4.5-4.8-12.1-5.1-17-.5L3.8 247.2c-5.1 4.7-5.1 12.8 0 17.5l144.1 135.1c4.9 4.6 12.5 4.4 17-.5zm327.2.6l144.1-135.1c5.1-4.7 5.1-12.8 0-17.5L492.1 112.1c-4.8-4.5-12.4-4.3-17 .5L431.6 159c-4.6 4.9-4.3 12.7.8 17.2L523 256l-90.6 79.7c-5.1 4.5-5.5 12.3-.8 17.2l43.5 46.4c4.5 4.9 12.1 5.1 17 .6z",
        },
        child: [],
      },
    ],
  })(e);
}
function Rm(e) {
  return Se({
    attr: {
      viewBox: "0 0 512 512",
    },
    child: [
      {
        tag: "path",
        attr: {
          d: "M502.3 190.8c3.9-3.1 9.7-.2 9.7 4.7V400c0 26.5-21.5 48-48 48H48c-26.5 0-48-21.5-48-48V195.6c0-5 5.7-7.8 9.7-4.7 22.4 17.4 52.1 39.5 154.1 113.6 21.1 15.4 56.7 47.8 92.2 47.6 35.7.3 72-32.8 92.3-47.6 102-74.1 131.6-96.3 154-113.7zM256 320c23.2.4 56.6-29.2 73.4-41.4 132.7-96.3 142.8-104.7 173.4-128.7 5.8-4.5 9.2-11.5 9.2-18.9v-19c0-26.5-21.5-48-48-48H48C21.5 64 0 85.5 0 112v19c0 7.4 3.4 14.3 9.2 18.9 30.6 23.9 40.7 32.4 173.4 128.7 16.8 12.2 50.2 41.8 73.4 41.4z",
        },
        child: [],
      },
    ],
  })(e);
}
function _m(e) {
  return Se({
    attr: {
      viewBox: "0 0 512 512",
    },
    child: [
      {
        tag: "path",
        attr: {
          d: "M432,320H400a16,16,0,0,0-16,16V448H64V128H208a16,16,0,0,0,16-16V80a16,16,0,0,0-16-16H48A48,48,0,0,0,0,112V464a48,48,0,0,0,48,48H400a48,48,0,0,0,48-48V336A16,16,0,0,0,432,320ZM488,0h-128c-21.37,0-32.05,25.91-17,41l35.73,35.73L135,320.37a24,24,0,0,0,0,34L157.67,377a24,24,0,0,0,34,0L435.28,133.32,471,169c15,15,41,4.5,41-17V24A24,24,0,0,0,488,0Z",
        },
        child: [],
      },
    ],
  })(e);
}
function Wx(e) {
  return Se({
    attr: {
      viewBox: "0 0 640 512",
    },
    child: [
      {
        tag: "path",
        attr: {
          d: "M622.34 153.2L343.4 67.5c-15.2-4.67-31.6-4.67-46.79 0L17.66 153.2c-23.54 7.23-23.54 38.36 0 45.59l48.63 14.94c-10.67 13.19-17.23 29.28-17.88 46.9C38.78 266.15 32 276.11 32 288c0 10.78 5.68 19.85 13.86 25.65L20.33 428.53C18.11 438.52 25.71 448 35.94 448h56.11c10.24 0 17.84-9.48 15.62-19.47L82.14 313.65C90.32 307.85 96 298.78 96 288c0-11.57-6.47-21.25-15.66-26.87.76-15.02 8.44-28.3 20.69-36.72L296.6 284.5c9.06 2.78 26.44 6.25 46.79 0l278.95-85.7c23.55-7.24 23.55-38.36 0-45.6zM352.79 315.09c-28.53 8.76-52.84 3.92-65.59 0l-145.02-44.55L128 384c0 35.35 85.96 64 192 64s192-28.65 192-64l-14.18-113.47-145.03 44.56z",
        },
        child: [],
      },
    ],
  })(e);
}
function bd(e) {
  return Se({
    attr: {
      viewBox: "0 0 576 512",
    },
    child: [
      {
        tag: "path",
        attr: {
          d: "M259.3 17.8L194 150.2 47.9 171.5c-26.2 3.8-36.7 36.1-17.7 54.6l105.7 103-25 145.5c-4.5 26.3 23.2 46 46.4 33.7L288 439.6l130.7 68.7c23.2 12.2 50.9-7.4 46.4-33.7l-25-145.5 105.7-103c19-18.5 8.5-50.8-17.7-54.6L382 150.2 316.7 17.8c-11.7-23.6-45.6-23.9-57.4 0z",
        },
        child: [],
      },
    ],
  })(e);
}
function Gx(e) {
  return Se({
    attr: {
      viewBox: "0 0 448 512",
    },
    child: [
      {
        tag: "path",
        attr: {
          d: "M224 256c70.7 0 128-57.3 128-128S294.7 0 224 0 96 57.3 96 128s57.3 128 128 128zm89.6 32h-16.7c-22.2 10.2-46.9 16-72.9 16s-50.6-5.8-72.9-16h-16.7C60.2 288 0 348.2 0 422.4V464c0 26.5 21.5 48 48 48h352c26.5 0 48-21.5 48-48v-41.6c0-74.2-60.2-134.4-134.4-134.4z",
        },
        child: [],
      },
    ],
  })(e);
}
function Qx(e) {
  return Se({
    attr: {
      viewBox: "0 0 448 512",
    },
    child: [
      {
        tag: "path",
        attr: {
          d: "M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z",
        },
        child: [],
      },
    ],
  })(e);
}
function Xx(e) {
  return Se({
    attr: {
      viewBox: "0 0 512 512",
    },
    child: [
      {
        tag: "path",
        attr: {
          d: "M389.2 48h70.6L305.6 224.2 487 464H345L233.7 318.6 106.5 464H35.8L200.7 275.5 26.8 48H172.4L272.9 180.9 389.2 48zM364.4 421.8h39.1L151.1 88h-42L364.4 421.8z",
        },
        child: [],
      },
    ],
  })(e);
}
const Yx = "./img/profile.jpeg";
function Zx() {
  const e = {
      animate: {
        y: [0, -50, 0],
        opacity: [0, 0.7, 0],
        scale: [0.4, 1.3, 0.4],
        transition: {
          duration: 5 + Math.random() * 5,
          repeat: 1 / 0,
          ease: "easeInOut",
          delay: Math.random() * 6,
        },
      },
    },
    t = [
      {
        size: 100,
        color: "rgba(96, 239, 255, 0.15)",
        x: "15%",
        y: "15%",
      },
      {
        size: 180,
        color: "rgba(0, 255, 135, 0.1)",
        x: "75%",
        y: "25%",
      },
      {
        size: 140,
        color: "rgba(106, 17, 203, 0.12)",
        x: "25%",
        y: "65%",
      },
      {
        size: 160,
        color: "rgba(37, 117, 252, 0.12)",
        x: "65%",
        y: "75%",
      },
    ],
    n = [
      {
        icon: p.jsx(Fn, {
          className: "w-6 h-6",
        }),
        href: "https://github.com/MalleGowthami",
        bg: "bg-[#24292E]",
        hover: "hover:bg-[#2F363D]",
        border: "border-[#24292E] hover:border-[#2F363D]",
        shadow: "shadow-md hover:shadow-lg",
        ariaLabel: "Visit my GitHub profile",
      },
      {
        icon: p.jsx(Dm, {
          className: "w-6 h-6",
        }),
        href: "https://www.linkedin.com/in/malle-gowthami-828b8a32a/",
        bg: "bg-[#0A66C2]",
        hover: "hover:bg-[#004182]",
        border: "border-[#0A66C2] hover:border-[#004182]",
        shadow: "shadow-md hover:shadow-lg",
        ariaLabel: "Visit my LinkedIn profile",
      },
      {
        icon: p.jsx(Qx, {
          className: "w-6 h-6",
        }),
        href: "https://www.instagram.com/mallegowthami/?hl=en",
        bg: "bg-gradient-to-r from-[#833AB4] via-[#FD1D1D] to-[#FCB045]",
        hover: "hover:opacity-85",
        border: "border-transparent hover:border-white/20",
        shadow: "shadow-md hover:shadow-lg",
        ariaLabel: "Visit my Instagram profile",
      },
      {
        icon: p.jsx(Rm, {
          className: "w-6 h-6",
        }),
        href: "mailto:mallegowthami8@gmail.com",
        bg: "bg-[#EA4335]",
        hover: "hover:bg-[#D14836]",
        border: "border-[#EA4335] hover:border-[#D14836]",
        shadow: "shadow-md hover:shadow-lg",
        ariaLabel: "Send me an email",
      },
      {
        icon: p.jsx(Xx, {
          className: "w-6 h-6",
        }),
        href: "https://x.com/mallegowthami8",
        bg: "bg-black",
        hover: "hover:bg-gray-800",
        border: "border-black hover:border-gray-800",
        shadow: "shadow-md hover:shadow-lg",
        ariaLabel: "Visit my Twitter profile",
      },
    ];
  return p.jsxs("header", {
    className:
      "relative py-12 px-4 sm:px-6 min-h-screen bg-gradient-to-br from-[#5a0fb4] via-[#2a1ab8] to-[#1a5fd9] overflow-hidden",
    children: [
      t.map((r, i) =>
        p.jsx(
          z.div,
          {
            className: "absolute rounded-full pointer-events-none",
            style: {
              width: r.size,
              height: r.size,
              left: r.x,
              top: r.y,
              background: r.color,
              filter: "blur(50px)",
            },
            animate: {
              y: [0, -40, 0],
              x: [0, 30, 0],
              transition: {
                duration: 12 + Math.random() * 8,
                repeat: 1 / 0,
                ease: "easeInOut",
                delay: Math.random() * 4,
              },
            },
          },
          i,
        ),
      ),
      [...Array(10)].map((r, i) =>
        p.jsx(
          z.div,
          {
            variants: e,
            animate: "animate",
            className: "absolute rounded-full pointer-events-none",
            style: {
              width: 3 + Math.random() * 3,
              height: 3 + Math.random() * 3,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              background: `rgba(255, 255, 255, ${0.15 + Math.random() * 0.25})`,
              boxShadow: "0 0 8px 1px rgba(255, 255, 255, 0.4)",
            },
          },
          i,
        ),
      ),
      p.jsx("div", {
        className:
          "relative z-10 max-w-7xl mx-auto flex flex-col items-center justify-center min-h-screen pt-24 pb-16 px-4 sm:px-6",
        children: p.jsxs(z.div, {
          initial: {
            opacity: 0,
          },
          animate: {
            opacity: 1,
          },
          transition: {
            duration: 1,
          },
          className: "text-center w-full",
          children: [
            p.jsxs(z.div, {
              initial: {
                scale: 0.8,
                opacity: 0,
              },
              animate: {
                scale: 1,
                opacity: 1,
              },
              transition: {
                type: "spring",
                stiffness: 120,
                damping: 12,
                delay: 0.3,
              },
              className: "mb-10 relative",
              children: [
                p.jsx("div", {
                  className:
                    "relative w-36 h-36 sm:w-44 sm:h-44 mx-auto rounded-full bg-gradient-to-r from-[#00ff87] via-[#60efff] to-[#00ff87] p-[4px] animate-gradient-xy",
                  children: p.jsx("div", {
                    className:
                      "w-full h-full rounded-full overflow-hidden border-2 border-white/30",
                    children: p.jsx("img", {
                      src: Yx,
                      alt: "Malle Gowthami",
                      className: "w-full h-full object-cover",
                    }),
                  }),
                }),
                p.jsx("div", {
                  className:
                    "absolute inset-0 -z-10 w-48 h-48 sm:w-56 sm:h-56 mx-auto rounded-full bg-[#00ff87] opacity-15 blur-3xl animate-pulse",
                }),
              ],
            }),
            p.jsx(z.h1, {
              initial: {
                y: 60,
                opacity: 0,
              },
              animate: {
                y: 0,
                opacity: 1,
              },
              transition: {
                duration: 0.9,
                ease: "easeOut",
                delay: 0.4,
              },
              className:
                "text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-5 text-transparent bg-clip-text bg-gradient-to-r from-[#00ff87] via-[#60efff] to-[#00ff87] animate-gradient-x",
              children: "MALLE GOWTHAMI",
            }),
            p.jsx(z.p, {
              initial: {
                y: 30,
                opacity: 0,
              },
              animate: {
                y: 0,
                opacity: 1,
              },
              transition: {
                delay: 0.6,
                duration: 0.9,
              },
              className:
                "text-lg sm:text-xl md:text-2xl text-white/90 mb-6 max-w-3xl mx-auto font-medium",
              children:
                "B.Tech Computer Science Student & Full Stack Developer",
            }),
            p.jsx(z.p, {
              initial: {
                y: 30,
                opacity: 0,
              },
              animate: {
                y: 0,
                opacity: 1,
              },
              transition: {
                delay: 0.8,
                duration: 0.9,
              },
              className:
                "text-base sm:text-lg text-white/70 mb-12 max-w-3xl mx-auto leading-relaxed",
              children:
                "Building scalable software solutions with clean code and modern technologies",
            }),
            p.jsx(z.div, {
              initial: {
                y: 30,
                opacity: 0,
              },
              animate: {
                y: 0,
                opacity: 1,
              },
              transition: {
                delay: 1,
                duration: 0.9,
              },
              className: "flex flex-wrap justify-center gap-3 sm:gap-5 mb-16",
              children: n.map((r, i) =>
                p.jsx(
                  z.a,
                  {
                    whileHover: {
                      scale: 1.15,
                      y: -4,
                    },
                    whileTap: {
                      scale: 0.9,
                    },
                    href: r.href,
                    target: "_blank",
                    rel: "noopener noreferrer",
                    "aria-label": r.ariaLabel,
                    className: `p-3 sm:p-4 rounded-full transition-all duration-300 text-white border-2 flex items-center justify-center ${r.bg} ${r.hover} ${r.border} ${r.shadow} focus:outline-none focus:ring-2 focus:ring-white/50`,
                    children: r.icon,
                  },
                  i,
                ),
              ),
            }),
            p.jsx(z.div, {
              initial: {
                opacity: 0,
                y: 30,
              },
              animate: {
                opacity: 1,
                y: 0,
              },
              transition: {
                delay: 1.3,
                duration: 0.9,
              },
              className:
                "absolute bottom-6 sm:bottom-8 left-1/2 transform -translate-x-1/2",
              children: p.jsxs("div", {
                className: "flex flex-col items-center",
                children: [
                  p.jsx(z.div, {
                    animate: {
                      y: [0, 12, 0],
                      opacity: [0.5, 1, 0.5],
                    },
                    transition: {
                      duration: 2.5,
                      repeat: 1 / 0,
                      ease: "easeInOut",
                    },
                    className: "text-white/80 mb-2",
                    children: p.jsx(Kx, {
                      className: "w-5 h-5 sm:w-6 sm:h-6",
                    }),
                  }),
                  p.jsx("span", {
                    className: "text-sm sm:text-base text-white/60",
                    children: "Scroll Down",
                  }),
                ],
              }),
            }),
          ],
        }),
      }),
    ],
  });
}
function Jx() {
  const e = [
      "React.js",
      "MongoDB",
      "Node.js",
      "Express.js",
      "Python",
      "JavaScript",
      "HTML/CSS",
      "Git",
      "SQL",
      "Java",
      "Tailwind CSS",
      "REST APIs",
      "Redux",
      "DSA",
    ],
    t = {
      hidden: {
        opacity: 0,
      },
      show: {
        opacity: 1,
        transition: {
          staggerChildren: 0.15,
          delayChildren: 0.2,
        },
      },
    },
    n = {
      hidden: {
        opacity: 0,
        y: 30,
      },
      show: {
        opacity: 1,
        y: 0,
        transition: {
          type: "spring",
          stiffness: 100,
        },
      },
    },
    r = {
      hidden: {
        opacity: 0,
        scale: 0.8,
      },
      show: {
        opacity: 1,
        scale: 1,
      },
    };
  return p.jsx("section", {
    id: "about",
    className:
      "py-20 px-4 sm:px-6 bg-gradient-to-br from-gray-50 via-white to-gray-100",
    children: p.jsxs(z.div, {
      variants: t,
      initial: "hidden",
      whileInView: "show",
      viewport: {
        once: !0,
        margin: "-100px",
      },
      className: "max-w-7xl mx-auto relative",
      children: [
        p.jsxs("div", {
          className: "text-center mb-16",
          children: [
            p.jsx(z.h2, {
              initial: {
                opacity: 0,
                y: 20,
              },
              animate: {
                opacity: 1,
                y: 0,
              },
              transition: {
                delay: 0.2,
              },
              className:
                "text-4xl md:text-5xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-4",
              children: "About Me",
            }),
            p.jsx(z.p, {
              initial: {
                opacity: 0,
              },
              animate: {
                opacity: 1,
              },
              transition: {
                delay: 0.4,
              },
              className: "text-lg text-gray-600 max-w-2xl mx-auto",
              children:
                "My journey in web development and passion for creating impactful solutions",
            }),
          ],
        }),
        p.jsxs("div", {
          className: "grid md:grid-cols-3 gap-8",
          children: [
            p.jsxs(z.div, {
              variants: n,
              className:
                "bg-white rounded-2xl p-8 shadow-xl relative overflow-hidden border border-gray-100 group hover:shadow-2xl transition-all duration-500",
              whileHover: {
                y: -10,
                transition: {
                  type: "spring",
                  stiffness: 300,
                },
              },
              children: [
                p.jsx("div", {
                  className:
                    "absolute inset-0 bg-gradient-to-br from-rose-50/30 to-indigo-50/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500",
                }),
                p.jsx("div", {
                  className:
                    "absolute -top-10 -right-10 w-32 h-32 rounded-full bg-rose-200/20 blur-xl",
                }),
                p.jsx("div", {
                  className:
                    "absolute -bottom-10 -left-10 w-40 h-40 rounded-full bg-indigo-200/20 blur-xl",
                }),
                p.jsxs("div", {
                  className: "flex items-center mb-6 relative",
                  children: [
                    p.jsx("div", {
                      className:
                        "p-4 rounded-xl bg-gradient-to-br from-rose-500 to-pink-600 shadow-lg",
                      children: p.jsx(Gx, {
                        className: "w-6 h-6 text-white",
                      }),
                    }),
                    p.jsx("h2", {
                      className: "text-2xl font-bold ml-4 text-gray-800",
                      children: "Profile",
                    }),
                  ],
                }),
                p.jsx("p", {
                  className:
                    "text-gray-700 leading-relaxed font-medium relative",
                  children:
                    "Full-Stack Developer with hands-on experience in building scalable web applications using modern technologies. Skilled in developing responsive user interfaces, RESTful APIs, and database-driven applications. Passionate about writing clean, maintainable code, solving real-world problems, and continuously learning emerging technologies to build impactful software solutions.",
                }),
                p.jsxs("div", {
                  className:
                    "mt-6 pt-6 border-t border-gray-100/50 flex items-center",
                  children: [
                    p.jsxs("div", {
                      className: "flex -space-x-2",
                      children: [
                        p.jsx("div", {
                          className:
                            "w-8 h-8 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500",
                        }),
                        p.jsx("div", {
                          className:
                            "w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-cyan-500",
                        }),
                        p.jsx("div", {
                          className:
                            "w-8 h-8 rounded-full bg-gradient-to-br from-purple-400 to-indigo-500",
                        }),
                      ],
                    }),
                    p.jsx("span", {
                      className: "ml-3 text-sm text-gray-500",
                      children: "Tech enthusiast",
                    }),
                  ],
                }),
              ],
            }),
            p.jsxs(z.div, {
              variants: n,
              className:
                "bg-white rounded-2xl p-8 shadow-xl relative overflow-hidden border border-gray-100 group hover:shadow-2xl transition-all duration-500",
              whileHover: {
                y: -10,
                transition: {
                  type: "spring",
                  stiffness: 300,
                },
              },
              children: [
                p.jsx("div", {
                  className:
                    "absolute inset-0 bg-gradient-to-br from-teal-50/30 to-cyan-50/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500",
                }),
                p.jsx("div", {
                  className:
                    "absolute -top-10 -left-10 w-32 h-32 rounded-full bg-teal-200/20 blur-xl",
                }),
                p.jsx("div", {
                  className:
                    "absolute -bottom-10 -right-10 w-40 h-40 rounded-full bg-cyan-200/20 blur-xl",
                }),
                p.jsxs("div", {
                  className: "flex items-center mb-6 relative",
                  children: [
                    p.jsx("div", {
                      className:
                        "p-4 rounded-xl bg-gradient-to-br from-teal-500 to-cyan-600 shadow-lg",
                      children: p.jsx(Il, {
                        className: "w-6 h-6 text-white",
                      }),
                    }),
                    p.jsx("h2", {
                      className: "text-2xl font-bold ml-4 text-gray-800",
                      children: "Skills",
                    }),
                  ],
                }),
                p.jsx("div", {
                  className: "grid grid-cols-2 gap-3 relative",
                  children: e.map((i) =>
                    p.jsx(
                      z.span,
                      {
                        variants: r,
                        whileHover: {
                          scale: 1.05,
                          boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
                        },
                        className:
                          "px-4 py-2 rounded-lg text-center text-sm font-medium bg-gradient-to-br from-teal-100 to-cyan-100 text-gray-800 border border-gray-200/50 hover:border-teal-300/50 transition-all cursor-default flex items-center justify-center",
                        children: i,
                      },
                      i,
                    ),
                  ),
                }),
                p.jsx("div", {
                  className: "mt-6 pt-6 border-t border-gray-100/50",
                  children: p.jsxs("div", {
                    className: "flex items-center",
                    children: [
                      p.jsx("div", {
                        className: "w-2 h-2 rounded-full bg-teal-500 mr-2",
                      }),
                      p.jsx("span", {
                        className: "text-sm text-gray-500",
                        children:
                          "Currently learning advanced backend concepts",
                      }),
                    ],
                  }),
                }),
              ],
            }),
            p.jsxs(z.div, {
              variants: n,
              className:
                "bg-white rounded-2xl p-8 shadow-xl relative overflow-hidden border border-gray-100 group hover:shadow-2xl transition-all duration-500",
              whileHover: {
                y: -10,
                transition: {
                  type: "spring",
                  stiffness: 300,
                },
              },
              children: [
                p.jsx("div", {
                  className:
                    "absolute inset-0 bg-gradient-to-br from-indigo-50/30 to-blue-50/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500",
                }),
                p.jsx("div", {
                  className:
                    "absolute -top-10 -right-10 w-32 h-32 rounded-full bg-indigo-200/20 blur-xl",
                }),
                p.jsx("div", {
                  className:
                    "absolute -bottom-10 -left-10 w-40 h-40 rounded-full bg-blue-200/20 blur-xl",
                }),
                p.jsxs("div", {
                  className: "flex items-center mb-6 relative",
                  children: [
                    p.jsx("div", {
                      className:
                        "p-4 rounded-xl bg-gradient-to-br from-indigo-500 to-blue-600 shadow-lg",
                      children: p.jsx(Wx, {
                        className: "w-6 h-6 text-white",
                      }),
                    }),
                    p.jsx("h2", {
                      className: "text-2xl font-bold ml-4 text-gray-800",
                      children: "Education",
                    }),
                  ],
                }),
                p.jsxs("div", {
                  className: "relative",
                  children: [
                    p.jsx("div", {
                      className:
                        "absolute left-5 top-0 h-full w-0.5 bg-gradient-to-b from-indigo-200 to-blue-200",
                    }),
                    p.jsxs("div", {
                      className: "relative pl-10 pb-6",
                      children: [
                        p.jsx("div", {
                          className:
                            "absolute left-5 top-1 w-3 h-3 rounded-full bg-indigo-500 border-4 border-indigo-100",
                        }),
                        p.jsx("h3", {
                          className: "text-lg font-semibold text-gray-800",
                          children: "B.Tech Computer Science",
                        }),
                        p.jsx("p", {
                          className: "text-blue-600 font-medium",
                          children: "Annamacharya Institute Of Technology",
                        }),
                        p.jsx("p", {
                          className: "text-gray-500 text-sm mt-1",
                          children: "2023 - 2026",
                        }),
                        p.jsx("p", {
                          className: "text-gray-600 mt-2",
                          children:
                            "Successfully completed the Bachelor's degree with a strong foundation in software engineering, web development, and modern programming technologies.",
                        }),
                      ],
                    }),
                    p.jsxs("div", {
                      className: "relative pl-10",
                      children: [
                        p.jsx("div", {
                          className:
                            "absolute left-5 top-1 w-3 h-3 rounded-full bg-blue-500 border-4 border-blue-100",
                        }),
                        p.jsx("h3", {
                          className: "text-lg font-semibold text-gray-800",
                          children: "Freelance Agency",
                        }),
                        p.jsx("p", {
                          className: "text-blue-600 font-medium",
                          children: "Freelance Full Stack Developer",
                        }),
                        p.jsx("p", {
                          className: "text-gray-500 text-sm mt-1",
                          children: "2026 - Present",
                        }),
                        p.jsx("p", {
                          className: "text-gray-600 mt-2",
                          children:
                            "Designed and developed custom web applications while delivering scalable solutions and collaborating with clients to meet project requirements.",
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
      ],
    }),
  });
}
function qx() {
  const e = [
    {
      title: " Generative AI",
      issuer: "Code Craft",
      date: "2024",
      image:
        "https://images.unsplash.com/photo-1564551713171-b1a90c34daa5?w=600&auto=format&fit=crop&q=60",
      link: "https://www.linkedin.com/posts/malle-gowthami-828b8a32a_googlecloud-generativeai-ugcPost-7317223303461380096-t8yj/",
      color: "indigo",
    },
    {
      title: " Google cloud computing",
      issuer: "Elevate",
      date: "2025",
      image: "./img/react.webp",
      link: "https://drive.google.com/file/d/1pzXQNkGsN8TAQbvid8tNuvk4hImxSHGP/view?usp=drive_link",
      color: "indigo",
    },
    {
      title: "Microsoft Azure AI",
      issuer: "Speech Recognition",
      date: "2024",
      image:
        "https://images.unsplash.com/photo-1642783327432-d269921e0f20?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0",
      link: "https://drive.google.com/file/d/1K6oRTS6qe0NshyittdbyMqJGog2-nGZ6/view?usp=drive_link",
      color: "indigo",
    },
    {
      title: "Java Programming",
      issuer: "HackerRank",
      date: "2025",
      image:
        "https://media.istockphoto.com/id/1088872274/photo/1-back-end-coding-workflow-of-the-web-developing-using-php-language-programming-concept.jpg",
      link: "https://www.hackerrank.com/certificates/iframe/5c4139117b49",
      color: "indigo",
    },
    {
      title: "Python Problem Solving",
      issuer: "HackerRank",
      date: "2024",
      image:
        "https://images.unsplash.com/photo-1650600538903-ec09f670c391?q=80",
      link: "https://www.hackerrank.com/certificates/iframe/993bb6562881",
      color: "indigo",
    },
    {
      title: "Java Intermediate Concepts",
      issuer: "edX",
      date: "2024",
      image:
        "https://plus.unsplash.com/premium_photo-1661548085671-33c9a95806da?w=600&auto=format&fit=crop&q=60",
      link: "https://courses.edx.org/certificates/fa730ad8e3574191b29c3d6ceea1f061",
      color: "indigo",
    },
    {
      title: "Java Object-oriented Design",
      issuer: "edX",
      date: "2025",
      image:
        "https://plus.unsplash.com/premium_photo-1678565202049-9e37b2da8060?w=600&auto=format&fit=crop&q=60",
      link: "https://courses.edx.org/certificates/ae577c437b6e4b02ba7f4e900fa33609",
      color: "indigo",
    },
    {
      title: "SOFTWARE ENGINEER",
      issuer: "HACKER RANK",
      date: "2025",
      image: "img/SE.avif",
      link: "https://www.hackerrank.com/certificates/90822f31a7b4",
      color: "indigo",
    },
  ];
  return p.jsx("section", {
    id: "certifications",
    className: "py-16 px-6 bg-gradient-to-b from-gray-50 to-white",
    children: p.jsxs("div", {
      className: "max-w-7xl mx-auto",
      children: [
        p.jsxs("div", {
          className: "text-center mb-12",
          children: [
            p.jsx(Id, {
              className: "w-12 h-12 text-indigo-500 mx-auto mb-4",
            }),
            p.jsx("h2", {
              className:
                "text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent",
              children: "Certifications",
            }),
          ],
        }),
        p.jsx("div", {
          className: "grid sm:grid-cols-2 lg:grid-cols-3 gap-6",
          children: e.map((t, n) =>
            p.jsxs(
              z.div,
              {
                className:
                  "bg-white/80 backdrop-blur-lg rounded-lg shadow-lg relative overflow-hidden transition-all duration-300 border border-gray-100/50 group",
                whileHover: {
                  scale: 1.05,
                  y: -5,
                  transition: {
                    duration: 0.3,
                  },
                },
                children: [
                  p.jsx("div", {
                    className: "absolute inset-0 -z-10",
                    children: p.jsx("div", {
                      className: `absolute top-1/2 left-1/2 w-0 h-0 rounded-full bg-${t.color}-300/30 transition-all duration-500 group-hover:w-[150%] group-hover:h-[150%] -translate-x-1/2 -translate-y-1/2`,
                    }),
                  }),
                  p.jsxs("div", {
                    className: "relative z-10",
                    children: [
                      p.jsxs("div", {
                        className: "relative",
                        children: [
                          p.jsx("img", {
                            src: t.image,
                            alt: t.title,
                            className: "w-full h-48 object-cover rounded-t-lg",
                          }),
                          p.jsx("div", {
                            className: "absolute top-4 left-4",
                            children: p.jsx(Id, {
                              className: `w-6 h-6 text-${t.color}-500`,
                            }),
                          }),
                        ],
                      }),
                      p.jsxs("div", {
                        className: "p-6",
                        children: [
                          p.jsx("h3", {
                            className: "text-xl font-bold mb-2 text-gray-800",
                            children: t.title,
                          }),
                          p.jsx("p", {
                            className: "text-gray-600 mb-1",
                            children: t.issuer,
                          }),
                          p.jsx("p", {
                            className: "text-gray-500 text-sm mb-4",
                            children: t.date,
                          }),
                          p.jsxs("a", {
                            href: t.link,
                            className: `inline-flex items-center text-${t.color}-500 hover:text-${t.color}-400 font-medium transition-colors`,
                            target: "_blank",
                            rel: "noopener noreferrer",
                            children: [
                              "View Certificate",
                              p.jsx(_m, {
                                className: "w-4 h-4 ml-2",
                              }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              },
              n,
            ),
          ),
        }),
      ],
    }),
  });
}
function ew() {
  const e = [
    {
      title: "Expense Tracker ",
      description: "expense management",
      image:
        "https://media.istockphoto.com/id/1527479239/photo/cash-in-dollars-and-a-notebook-with-handwriting-text-expense-tracker-concept-of-money.jpg",
      github: "https://github.com/MalleGowthami/Expense_Tracker.git",
      live: null,
    },
    {
      title: "library management System",
      description: "Web-based library management system",
      image:
        "https://plus.unsplash.com/premium_photo-1681681061635-a64755f982f1?q=80",
      github: "https://github.com/MalleGowthami/library-management.git",
      live: null,
    },
    {
      title: "Portfolio Website",
      description: "Personal portfolio showcase",
      image:
        "https://plus.unsplash.com/premium_photo-1661284815496-770277cd6d0c?q=80",
      github: null,
      live: "https://portfolio-website-mu-silk.vercel.app/",
    },
    {
      title: "food delivery application",
      description: "full filling customer needs",
      image:
        "https://images.unsplash.com/photo-1481487196290-c152efe083f5?q=80",
      github: null,
      live: "https://food-delivery-pied-beta.vercel.app/",
    },
    {
      title: "caltrack",
      description: "Google Gemini project",
      image:
        "https://images.unsplash.com/photo-1753955900090-7eda1c05b365?q=80",
      github: null,
      live: "https://youtu.be/pISmA1qsFPo?si=hVD3jOV4pUndrXzK",
    },
    {
      title: "Employee management system",
      description: "Secure user authentication",
      image: "./img/image.png",
      github: null,
      live: "https://employee-management-system-git-main-mallegowthami-dev.vercel.app",
    },
    {
      title: "google meet clone",
      description: "conferencing application",
      image: "./img/FMS.png",
      github: null,
      live: "https://drive.google.com/file/d/1_s8IXgcTv1cxMje1Fbu1irifIPl9vyg1/view?usp=drive_link",
    },
    {
      title: "online registration",
      description: "registration form",
      image: "./img/MotoLab.png",
      github: null,
      live: "https://registration-form-xi-pearl.vercel.app/",
    },
    {
      title: "job portal",
      description: "chances for job seekers",
      image: "./img/VEG.png",
      github: null,
      live: "https://job-portal-q67k63nyr-gowthami-4006a930.vercel.app/",
    },
  ];
  return p.jsx("section", {
    id: "projects",
    className: "py-32 px-6",
    children: p.jsxs("div", {
      className: "max-w-7xl mx-auto",
      children: [
        p.jsx(z.h2, {
          initial: {
            opacity: 0,
            y: 20,
          },
          whileInView: {
            opacity: 1,
            y: 0,
          },
          viewport: {
            once: !0,
          },
          className: "section-heading text-center text-black mb-16",
          children: "Projects",
        }),
        p.jsx("div", {
          className: "grid sm:grid-cols-2 lg:grid-cols-3 gap-8",
          children: e.map((t, n) =>
            p.jsxs(
              z.div,
              {
                initial: {
                  opacity: 0,
                  y: 20,
                },
                whileInView: {
                  opacity: 1,
                  y: 0,
                },
                viewport: {
                  once: !0,
                },
                transition: {
                  delay: n * 0.1,
                },
                className:
                  "glass-effect rounded-2xl overflow-hidden card-hover",
                children: [
                  p.jsxs("div", {
                    className: "relative group",
                    children: [
                      p.jsx("img", {
                        src: t.image,
                        alt: t.title,
                        className: "w-full h-48 object-cover",
                      }),
                      p.jsx("div", {
                        className:
                          "absolute inset-0 bg-black-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-start p-6",
                        children: p.jsxs("div", {
                          className: "flex space-x-4",
                          children: [
                            t.github &&
                              p.jsx("a", {
                                href: t.github,
                                className:
                                  "text-white hover:text-gray-300 transition-colors",
                                target: "_blank",
                                rel: "noopener noreferrer",
                                children: p.jsx(Fn, {
                                  className: "w-6 h-6",
                                }),
                              }),
                            t.live &&
                              p.jsx("a", {
                                href: t.live,
                                className:
                                  "text-white hover:text-gray-300 transition-colors",
                                target: "_blank",
                                rel: "noopener noreferrer",
                                children: p.jsx(_m, {
                                  className: "w-6 h-6",
                                }),
                              }),
                          ],
                        }),
                      }),
                    ],
                  }),
                  p.jsxs("div", {
                    className: "p-6 card-content",
                    children: [
                      p.jsx("h3", {
                        className: "text-xl font-bold mb-2 text-black",
                        children: t.title,
                      }),
                      p.jsx("p", {
                        className: "text-black",
                        children: t.description,
                      }),
                    ],
                  }),
                ],
              },
              n,
            ),
          ),
        }),
      ],
    }),
  });
}
function tw() {
  return p.jsx("footer", {
    className: "py-12 px-6 mt-20 bg-gradient-to-r from-[#6a11cb] to-[#2575fc]",
    children: p.jsxs("div", {
      className:
        "max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center",
      children: [
        p.jsx(z.p, {
          initial: {
            opacity: 0,
            y: 20,
          },
          whileInView: {
            opacity: 1,
            y: 0,
          },
          viewport: {
            once: !0,
          },
          className: "text-white text-lg font-semibold mb-4 sm:mb-0",
          children: "© 2026 MALLE GOWTHAMI",
        }),
        p.jsxs(z.div, {
          initial: {
            opacity: 0,
            y: 20,
          },
          whileInView: {
            opacity: 1,
            y: 0,
          },
          viewport: {
            once: !0,
          },
          className: "flex space-x-6",
          children: [
            p.jsx("a", {
              href: "https://github.com/MalleGowthami",
              target: "_blank",
              rel: "noopener noreferrer",
              className: "text-white hover:text-gray-300 transition-colors",
              children: p.jsx(Fn, {
                className: "w-10 h-10",
              }),
            }),
            p.jsx("a", {
              href: "https://www.linkedin.com/in/malle-gowthami-828b8a32a/",
              target: "_blank",
              rel: "noopener noreferrer",
              className: "text-white hover:text-gray-300 transition-colors",
              children: p.jsx(Dm, {
                className: "w-10 h-10",
              }),
            }),
            p.jsx("a", {
              href: "https://www.instagram.com/mallegowthami/?hl=en",
              target: "_blank",
              rel: "noopener noreferrer",
              className: "text-white hover:text-gray-300 transition-colors",
              children: p.jsx(Hx, {
                className: "w-10 h-10",
              }),
            }),
            p.jsx("a", {
              href: "mailto:mallegowthami8@gmail.com",
              className: "text-white hover:text-gray-300 transition-colors",
              children: p.jsx(Rm, {
                className: "w-10 h-10",
              }),
            }),
          ],
        }),
      ],
    }),
  });
}
const nw = [
    {
      title: "AI-Powered SQL Query Assistant",
      role: "Internship – Intellisql",
      description:
        " Developed an AI-powered SQL query assistant that converts natural language into SQL queries. Built a responsive frontend using React, developed secure REST APIs with Spring Boot, and integrated MySQL for efficient query execution and database management.",
      link: "https://github.com/MalleGowthami/IntelliSQL.git",
    },
    {
      title: "Innovate Intern!",
      role: "Full Stack Web Development Intern",
      description:
        "Designed and developed full-stack web applications using modern technologies, implementing responsive user interfaces, backend APIs, and database integration to deliver scalable and efficient solutions.",
    },
    {
      title: "Online Freelancing Platform",
      role: "Front-End Developer Intern",
      description:
        "Developed a full-stack freelancing platform enabling clients to post projects, freelancers to submit proposals, and secure user authentication using React, Node.js, Express.js, and MySQL.",
      link: "https://github.com/MalleGowthami/freelancing.git",
    },
    {
      title: "Food Delivery Management",
      role: "Front-End Developer Team Lead",
      description:
        "Developed a full-stack food delivery platform with secure authentication, cart management, order processing, and responsive user interfaces using React, Node.js, Express.js, and MySQL.",
      link: "https://food-delivery-pied-beta.vercel.app",
    },
  ],
  rw = [
    "Completed Google Cloud Computing Foundations Labs",
    "Solved 300+ LeetCode problems",
    "Developed AI-powered and Full-Stack web applications",
  ],
  iw = () =>
    p.jsxs("section", {
      className:
        "py-16 px-7 sm:px-6 max-w-6xl mx-auto bg-black-to-b from-gray-900 to-gray-800",
      children: [
        p.jsxs("div", {
          className: "text-center mb-12",
          children: [
            p.jsx("h1", {
              className:
                "text-5xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500",
              children: "Experience & Achievements",
            }),
            p.jsx("div", {
              className:
                "w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto rounded-full",
            }),
          ],
        }),
        p.jsx("div", {
          className: "grid md:grid-cols-2 gap-8 mb-20",
          children: nw.map((e, t) =>
            p.jsxs(
              "div",
              {
                className:
                  "p-8 rounded-xl bg-gray-800 border border-gray-700 hover:border-cyan-400 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10",
                children: [
                  p.jsxs("div", {
                    className: "flex items-start mb-4",
                    children: [
                      p.jsx("div", {
                        className:
                          "bg-gradient-to-br from-cyan-500 to-blue-600 p-3 rounded-lg mr-4",
                        children: p.jsx("svg", {
                          xmlns: "http://www.w3.org/2000/svg",
                          className: "h-6 w-6",
                          fill: "none",
                          viewBox: "0 0 24 24",
                          stroke: "currentColor",
                          children: p.jsx("path", {
                            strokeLinecap: "round",
                            strokeLinejoin: "round",
                            strokeWidth: 2,
                            d: "M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
                          }),
                        }),
                      }),
                      p.jsxs("div", {
                        children: [
                          p.jsx("h2", {
                            className: "text-2xl font-bold text-white mb-1",
                            children: e.title,
                          }),
                          p.jsx("p", {
                            className: "text-sm text-cyan-300 font-medium",
                            children: e.role,
                          }),
                        ],
                      }),
                    ],
                  }),
                  p.jsx("p", {
                    className: "text-gray-300 mb-6 pl-14",
                    children: e.description,
                  }),
                  e.link &&
                    p.jsxs("a", {
                      href: e.link,
                      target: "_blank",
                      rel: "noopener noreferrer",
                      className:
                        "inline-flex items-center text-cyan-400 hover:text-cyan-300 font-medium transition-colors duration-200 pl-14",
                      children: [
                        "View Project",
                        p.jsx("svg", {
                          xmlns: "http://www.w3.org/2000/svg",
                          className: "h-4 w-4 ml-1",
                          fill: "none",
                          viewBox: "0 0 24 24",
                          stroke: "currentColor",
                          children: p.jsx("path", {
                            strokeLinecap: "round",
                            strokeLinejoin: "round",
                            strokeWidth: 2,
                            d: "M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14",
                          }),
                        }),
                      ],
                    }),
                ],
              },
              t,
            ),
          ),
        }),
        p.jsxs("div", {
          className: "bg-gray-800 rounded-xl p-8 border border-gray-700",
          children: [
            p.jsxs("h2", {
              className:
                "text-3xl font-bold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400",
              children: [
                p.jsx("svg", {
                  xmlns: "http://www.w3.org/2000/svg",
                  className: "h-8 w-8 inline-block mr-2 -mt-1",
                  fill: "none",
                  viewBox: "0 0 24 24",
                  stroke: "currentColor",
                  children: p.jsx("path", {
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    strokeWidth: 2,
                    d: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z",
                  }),
                }),
                "Achievements",
              ],
            }),
            p.jsx("ul", {
              className: "space-y-4",
              children: rw.map((e, t) =>
                p.jsxs(
                  "li",
                  {
                    className: "flex items-start text-gray-200 text-lg pl-2",
                    children: [
                      p.jsx("span", {
                        className: "bg-cyan-500 rounded-full p-1 mr-3 mt-1",
                        children: p.jsx("svg", {
                          xmlns: "http://www.w3.org/2000/svg",
                          className: "h-3 w-3",
                          viewBox: "0 0 20 20",
                          fill: "currentColor",
                          children: p.jsx("path", {
                            fillRule: "evenodd",
                            d: "M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z",
                            clipRule: "evenodd",
                          }),
                        }),
                      }),
                      e,
                    ],
                  },
                  t,
                ),
              ),
            }),
          ],
        }),
      ],
    }),
  sw = {
    login: "MALLE-GOWTHAMI",
    followers: 5,
    public_repos: 31,
    bio: "Full Stack Developer | B.Tech CSE Student",
  },
  ow = [
    {
      id: 1,
      name: "portfolio_react",
      description:
        "🌐 My Portfolio Website Explore my projects, skills, and experiences on my portfolio website!",
      html_url: "https://github.com/MalleGowthami/Portfolio_Website.git",
      language: "JavaScript",
      stargazers_count: 0,
      forks_count: 0,
      updated_at: "2025-09-04T15:36:14Z",
      fork: !1,
    },
    {
      id: 2,
      name: "Employee management system",
      description: "managing of employee records",
      html_url:
        "https://github.com/MalleGowthami/employee-management-system.git",
      language: "JavaScript",
      stargazers_count: 0,
      forks_count: 0,
      updated_at: "2026-07-07T15:47:01Z",
      fork: !1,
    },
    {
      id: 3,
      name: "Quiz-App",
      description:
        "Quiz App is a responsive and interactive application designed to test users knowledge on various topics",
      html_url: "https://github.com/MalleGowthami/Quiz-App",
      language: "TypeScript",
      stargazers_count: 0,
      forks_count: 0,
      updated_at: "2025-01-06T17:42:04Z",
      fork: !1,
    },
    {
      id: 4,
      name: "ecommerce-webpage",
      description: "online shopping platform",
      html_url: "https://github.com/MalleGowthami/ecommerce-webpage.git",
      language: "TypeScript",
      stargazers_count: 0,
      forks_count: 0,
      updated_at: "2025-03-05T14:19:39Z",
      fork: !1,
    },
    {
      id: 5,
      name: "Daily pressence Tracker",
      description: "Smart attendance tracking application",
      html_url: "https://github.com/MalleGowthami/dailypressence-Tracking.git",
      language: "JavaScript",
      stargazers_count: 0,
      forks_count: 0,
      updated_at: "2026-07-20T15:29:25Z",
      fork: !1,
    },
    {
      id: 6,
      name: "AlarmClockApp",
      description: "Android alarm clock app with custom ringtones",
      html_url: "https://github.com/MalleGowthami/Login-page.git",
      language: "Java",
      stargazers_count: 0,
      forks_count: 0,
      updated_at: "2024-10-17T02:17:23Z",
      fork: !1,
    },
    {
      id: 7,
      name: "Examination system",
      description: "online exam pattern ",
      html_url:
        "https://github.com/MalleGowthami/online-examination-system.git",
      language: "java",
      stargazers_count: 0,
      forks_count: 0,
      updated_at: "2025-08-24T12:31:10Z",
      fork: !1,
    },
    {
      id: 8,
      name: "User-login",
      description: "User login page for web application",
      html_url: "https://github.com/MalleGowthami/Login-page.git",
      language: "JavaScript",
      stargazers_count: 0,
      forks_count: 0,
      updated_at: "2025-11-13T17:29:28Z",
      fork: !1,
    },
    {
      id: 9,
      name: "TOO-do-LIST",
      description: "To-Do List App for Android",
      html_url: "https://github.com/MalleGowthami/Login-page.git",
      language: "Java",
      stargazers_count: 0,
      forks_count: 0,
      updated_at: "2024-12-26T12:32:08Z",
      fork: !1,
    },
    {
      id: 10,
      name: "TASK-manager",
      description: "Task management application",
      html_url: "https://github.com/MalleGowthami/TASK-manager",
      language: "Python",
      stargazers_count: 0,
      forks_count: 0,
      updated_at: "2025-01-06T17:46:42Z",
      fork: !1,
    },
  ],
  Vm = "MALLE-GOWTHAMI",
  zm = "https://api.github.com",
  lw = async () => {
    try {
      const e = await fetch(`${zm}/users/${Vm}`);
      if (!e.ok) throw new Error("Failed to fetch profile");
      return await e.json();
    } catch {
      return (console.log("Using fallback GitHub profile data"), sw);
    }
  },
  aw = async () => {
    try {
      const e = await fetch(
        `${zm}/users/${Vm}/repos?sort=updated&per_page=100`,
      );
      if (!e.ok) throw new Error("Failed to fetch repositories");
      return await e.json();
    } catch {
      return (console.log("Using fallback GitHub repos data"), ow);
    }
  },
  uw = (e) => {
    const t = {};
    return (
      e.forEach((n) => {
        n.language && (t[n.language] = (t[n.language] || 0) + 1);
      }),
      Object.entries(t)
        .sort((n, r) => r[1] - n[1])
        .slice(0, 6)
        .map(([n, r]) => ({
          language: n,
          count: r,
        }))
    );
  },
  cw = (e, t = 6) =>
    e
      .filter((n) => !n.fork)
      .sort((n, r) => new Date(r.updated_at) - new Date(n.updated_at))
      .slice(0, t);
function dw() {
  const [e, t] = j.useState(null),
    [n, r] = j.useState([]),
    [i, s] = j.useState([]),
    [o, l] = j.useState([]),
    [a, u] = j.useState(!0);
  j.useEffect(() => {
    (async () => {
      u(!0);
      const [y, x] = await Promise.all([lw(), aw()]);
      (y && t(y), x && x.length > 0 && (r(x), s(uw(x)), l(cw(x, 6))), u(!1));
    })();
  }, []);
  const c = {
    JavaScript: "#f1e05a",
    TypeScript: "#3178c6",
    Python: "#3572A5",
    Java: "#b07219",
    HTML: "#e34c26",
    CSS: "#563d7c",
    Go: "#00ADD8",
    Ruby: "#701516",
  };
  if (a)
    return p.jsx("section", {
      className:
        "py-20 px-4 sm:px-6 bg-gradient-to-br from-gray-900 via-purple-900 to-indigo-900",
      children: p.jsx("div", {
        className: "max-w-7xl mx-auto text-center",
        children: p.jsxs("div", {
          className: "animate-pulse",
          children: [
            p.jsx("div", {
              className: "h-12 bg-gray-700 rounded w-64 mx-auto mb-8",
            }),
            p.jsx("div", {
              className: "grid md:grid-cols-3 gap-6",
              children: [1, 2, 3].map((v) =>
                p.jsx(
                  "div",
                  {
                    className: "h-48 bg-gray-800 rounded-2xl",
                  },
                  v,
                ),
              ),
            }),
          ],
        }),
      }),
    });
  const d = n.reduce((v, y) => v + (y.stargazers_count || 0), 0),
    f = n.reduce((v, y) => v + (y.forks_count || 0), 0);
  return p.jsxs("section", {
    id: "github",
    className:
      "py-20 px-4 sm:px-6 bg-gradient-to-br from-gray-900 via-purple-900 to-indigo-900 relative overflow-hidden",
    children: [
      p.jsxs("div", {
        className: "absolute inset-0 overflow-hidden pointer-events-none",
        children: [
          p.jsx("div", {
            className:
              "absolute -top-40 -right-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob",
          }),
          p.jsx("div", {
            className:
              "absolute -bottom-40 -left-40 w-80 h-80 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000",
          }),
          p.jsx("div", {
            className:
              "absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000",
          }),
        ],
      }),
      p.jsxs("div", {
        className: "max-w-7xl mx-auto relative z-10",
        children: [
          p.jsxs(z.div, {
            initial: {
              opacity: 0,
              y: 20,
            },
            whileInView: {
              opacity: 1,
              y: 0,
            },
            viewport: {
              once: !0,
            },
            className: "text-center mb-16",
            children: [
              p.jsx("h2", {
                className:
                  "text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-indigo-400 mb-4",
                children: "GitHub Portfolio",
              }),
              p.jsx("p", {
                className: "text-lg text-gray-300 max-w-2xl mx-auto",
                children:
                  "Explore my open-source contributions and project repositories",
              }),
            ],
          }),
          p.jsxs("div", {
            className: "grid md:grid-cols-4 gap-6 mb-12",
            children: [
              p.jsxs(z.div, {
                initial: {
                  opacity: 0,
                  y: 20,
                },
                whileInView: {
                  opacity: 1,
                  y: 0,
                },
                viewport: {
                  once: !0,
                },
                transition: {
                  delay: 0.1,
                },
                className:
                  "bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 hover:border-purple-400/50 transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/20",
                children: [
                  p.jsxs("div", {
                    className: "flex items-center justify-between mb-4",
                    children: [
                      p.jsx($x, {
                        className: "w-8 h-8 text-purple-400",
                      }),
                      p.jsx("span", {
                        className: "text-3xl font-bold text-white",
                        children: n.length,
                      }),
                    ],
                  }),
                  p.jsx("p", {
                    className: "text-gray-300 text-sm",
                    children: "Public Repositories",
                  }),
                ],
              }),
              p.jsxs(z.div, {
                initial: {
                  opacity: 0,
                  y: 20,
                },
                whileInView: {
                  opacity: 1,
                  y: 0,
                },
                viewport: {
                  once: !0,
                },
                transition: {
                  delay: 0.2,
                },
                className:
                  "bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 hover:border-yellow-400/50 transition-all duration-300 hover:shadow-2xl hover:shadow-yellow-500/20",
                children: [
                  p.jsxs("div", {
                    className: "flex items-center justify-between mb-4",
                    children: [
                      p.jsx(bd, {
                        className: "w-8 h-8 text-yellow-400",
                      }),
                      p.jsx("span", {
                        className: "text-3xl font-bold text-white",
                        children: d,
                      }),
                    ],
                  }),
                  p.jsx("p", {
                    className: "text-gray-300 text-sm",
                    children: "Total Stars",
                  }),
                ],
              }),
              p.jsxs(z.div, {
                initial: {
                  opacity: 0,
                  y: 20,
                },
                whileInView: {
                  opacity: 1,
                  y: 0,
                },
                viewport: {
                  once: !0,
                },
                transition: {
                  delay: 0.3,
                },
                className:
                  "bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 hover:border-green-400/50 transition-all duration-300 hover:shadow-2xl hover:shadow-green-500/20",
                children: [
                  p.jsxs("div", {
                    className: "flex items-center justify-between mb-4",
                    children: [
                      p.jsx(Od, {
                        className: "w-8 h-8 text-green-400",
                      }),
                      p.jsx("span", {
                        className: "text-3xl font-bold text-white",
                        children: f,
                      }),
                    ],
                  }),
                  p.jsx("p", {
                    className: "text-gray-300 text-sm",
                    children: "Total Forks",
                  }),
                ],
              }),
              p.jsxs(z.div, {
                initial: {
                  opacity: 0,
                  y: 20,
                },
                whileInView: {
                  opacity: 1,
                  y: 0,
                },
                viewport: {
                  once: !0,
                },
                transition: {
                  delay: 0.4,
                },
                className:
                  "bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 hover:border-blue-400/50 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/20",
                children: [
                  p.jsxs("div", {
                    className: "flex items-center justify-between mb-4",
                    children: [
                      p.jsx(Fn, {
                        className: "w-8 h-8 text-blue-400",
                      }),
                      p.jsx("span", {
                        className: "text-3xl font-bold text-white",
                        children: (e == null ? void 0 : e.followers) || 0,
                      }),
                    ],
                  }),
                  p.jsx("p", {
                    className: "text-gray-300 text-sm",
                    children: "Followers",
                  }),
                ],
              }),
            ],
          }),
          p.jsxs(z.div, {
            initial: {
              opacity: 0,
              y: 20,
            },
            whileInView: {
              opacity: 1,
              y: 0,
            },
            viewport: {
              once: !0,
            },
            transition: {
              delay: 0.5,
            },
            className:
              "bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 mb-12",
            children: [
              p.jsxs("div", {
                className: "flex items-center mb-6",
                children: [
                  p.jsx(Il, {
                    className: "w-6 h-6 text-purple-400 mr-3",
                  }),
                  p.jsx("h3", {
                    className: "text-2xl font-bold text-white",
                    children: "Top Languages",
                  }),
                ],
              }),
              p.jsx("div", {
                className:
                  "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4",
                children: i.map((v, y) =>
                  p.jsxs(
                    z.div,
                    {
                      initial: {
                        opacity: 0,
                        scale: 0.8,
                      },
                      whileInView: {
                        opacity: 1,
                        scale: 1,
                      },
                      viewport: {
                        once: !0,
                      },
                      transition: {
                        delay: 0.1 * y,
                      },
                      className:
                        "bg-white/5 rounded-xl p-4 text-center hover:bg-white/10 transition-all duration-300 border border-white/10",
                      children: [
                        p.jsx("div", {
                          className:
                            "w-12 h-12 rounded-full mx-auto mb-3 flex items-center justify-center",
                          style: {
                            backgroundColor: c[v.language] || "#6b7280",
                            boxShadow: `0 0 20px ${c[v.language] || "#6b7280"}40`,
                          },
                          children: p.jsx(Il, {
                            className: "w-6 h-6 text-white",
                          }),
                        }),
                        p.jsx("p", {
                          className: "text-white font-semibold text-sm mb-1",
                          children: v.language,
                        }),
                        p.jsxs("p", {
                          className: "text-gray-400 text-xs",
                          children: [v.count, " repos"],
                        }),
                      ],
                    },
                    v.language,
                  ),
                ),
              }),
            ],
          }),
          p.jsxs(z.div, {
            initial: {
              opacity: 0,
              y: 20,
            },
            whileInView: {
              opacity: 1,
              y: 0,
            },
            viewport: {
              once: !0,
            },
            transition: {
              delay: 0.6,
            },
            children: [
              p.jsx("h3", {
                className: "text-3xl font-bold text-white mb-8 text-center",
                children: "Recent Repositories",
              }),
              p.jsx("div", {
                className: "grid md:grid-cols-2 lg:grid-cols-3 gap-6",
                children: o.map((v, y) =>
                  p.jsxs(
                    z.a,
                    {
                      href: v.html_url,
                      target: "_blank",
                      rel: "noopener noreferrer",
                      initial: {
                        opacity: 0,
                        y: 20,
                      },
                      whileInView: {
                        opacity: 1,
                        y: 0,
                      },
                      viewport: {
                        once: !0,
                      },
                      transition: {
                        delay: 0.1 * y,
                      },
                      whileHover: {
                        y: -5,
                      },
                      className:
                        "bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 hover:border-purple-400/50 transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/20 group",
                      children: [
                        p.jsxs("div", {
                          className: "flex items-start justify-between mb-4",
                          children: [
                            p.jsxs("div", {
                              className: "flex-1",
                              children: [
                                p.jsx("h4", {
                                  className:
                                    "text-lg font-bold text-white group-hover:text-purple-300 transition-colors line-clamp-1",
                                  children: v.name,
                                }),
                                v.description &&
                                  p.jsx("p", {
                                    className:
                                      "text-gray-400 text-sm mt-2 line-clamp-2",
                                    children: v.description,
                                  }),
                              ],
                            }),
                            p.jsx(Fn, {
                              className:
                                "w-6 h-6 text-gray-400 group-hover:text-white transition-colors ml-2",
                            }),
                          ],
                        }),
                        p.jsxs("div", {
                          className:
                            "flex items-center gap-4 text-sm text-gray-400 mt-4",
                          children: [
                            v.language &&
                              p.jsxs("div", {
                                className: "flex items-center gap-2",
                                children: [
                                  p.jsx("span", {
                                    className: "w-3 h-3 rounded-full",
                                    style: {
                                      backgroundColor:
                                        c[v.language] || "#6b7280",
                                    },
                                  }),
                                  p.jsx("span", {
                                    children: v.language,
                                  }),
                                ],
                              }),
                            v.stargazers_count > 0 &&
                              p.jsxs("div", {
                                className: "flex items-center gap-1",
                                children: [
                                  p.jsx(bd, {
                                    className: "w-3 h-3 text-yellow-400",
                                  }),
                                  p.jsx("span", {
                                    children: v.stargazers_count,
                                  }),
                                ],
                              }),
                            v.forks_count > 0 &&
                              p.jsxs("div", {
                                className: "flex items-center gap-1",
                                children: [
                                  p.jsx(Od, {
                                    className: "w-3 h-3 text-green-400",
                                  }),
                                  p.jsx("span", {
                                    children: v.forks_count,
                                  }),
                                ],
                              }),
                          ],
                        }),
                      ],
                    },
                    v.id,
                  ),
                ),
              }),
            ],
          }),
          p.jsx(z.div, {
            initial: {
              opacity: 0,
            },
            whileInView: {
              opacity: 1,
            },
            viewport: {
              once: !0,
            },
            transition: {
              delay: 0.8,
            },
            className: "text-center mt-12",
            children: p.jsxs("a", {
              href: `https://github.com/MalleGowthami`,
              target: "_blank",
              rel: "noopener noreferrer",
              className:
                "inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold rounded-full hover:from-purple-700 hover:to-indigo-700 transition-all duration-300 shadow-lg hover:shadow-purple-500/50",
              children: [
                p.jsx(Fn, {
                  className: "w-5 h-5",
                }),
                "View All on GitHub",
              ],
            }),
          }),
        ],
      }),
    ],
  });
}
function fw() {
  return p.jsxs("div", {
    className: "min-h-screen bg-white",
    children: [
      p.jsx(Vx, {}),
      p.jsx(Zx, {}),
      p.jsx(Jx, {}),
      p.jsx(qx, {}),
      p.jsx(iw, {}),
      p.jsx(dw, {}),
      p.jsx(ew, {}),
      p.jsx(tw, {}),
    ],
  });
}
ep(document.getElementById("root")).render(
  p.jsx(j.StrictMode, {
    children: p.jsx(fw, {}),
  }),
);
