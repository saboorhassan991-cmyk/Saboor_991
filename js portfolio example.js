(function() {
    const l = document.createElement("link").relList;
    if (l && l.supports && l.supports("modulepreload"))
        return;
    for (const c of document.querySelectorAll('link[rel="modulepreload"]'))
        r(c);
    new MutationObserver(c => {
        for (const d of c)
            if (d.type === "childList")
                for (const h of d.addedNodes)
                    h.tagName === "LINK" && h.rel === "modulepreload" && r(h)
    }
    ).observe(document, {
        childList: !0,
        subtree: !0
    });
    function u(c) {
        const d = {};
        return c.integrity && (d.integrity = c.integrity),
        c.referrerPolicy && (d.referrerPolicy = c.referrerPolicy),
        c.crossOrigin === "use-credentials" ? d.credentials = "include" : c.crossOrigin === "anonymous" ? d.credentials = "omit" : d.credentials = "same-origin",
        d
    }
    function r(c) {
        if (c.ep)
            return;
        c.ep = !0;
        const d = u(c);
        fetch(c.href, d)
    }
}
)();
function Ov(i) {
    return i && i.__esModule && Object.prototype.hasOwnProperty.call(i, "default") ? i.default : i
}
var Cr = {
    exports: {}
}
  , rl = {};
var $m;
function Nv() {
    if ($m)
        return rl;
    $m = 1;
    var i = Symbol.for("react.transitional.element")
      , l = Symbol.for("react.fragment");
    function u(r, c, d) {
        var h = null;
        if (d !== void 0 && (h = "" + d),
        c.key !== void 0 && (h = "" + c.key),
        "key"in c) {
            d = {};
            for (var g in c)
                g !== "key" && (d[g] = c[g])
        } else
            d = c;
        return c = d.ref,
        {
            $$typeof: i,
            type: r,
            key: h,
            ref: c !== void 0 ? c : null,
            props: d
        }
    }
    return rl.Fragment = l,
    rl.jsx = u,
    rl.jsxs = u,
    rl
}
var Im;
function Rv() {
    return Im || (Im = 1,
    Cr.exports = Nv()),
    Cr.exports
}
var A = Rv()
  , Or = {
    exports: {}
}
  , nt = {};
var tp;
function jv() {
    if (tp)
        return nt;
    tp = 1;
    var i = Symbol.for("react.transitional.element")
      , l = Symbol.for("react.portal")
      , u = Symbol.for("react.fragment")
      , r = Symbol.for("react.strict_mode")
      , c = Symbol.for("react.profiler")
      , d = Symbol.for("react.consumer")
      , h = Symbol.for("react.context")
      , g = Symbol.for("react.forward_ref")
      , p = Symbol.for("react.suspense")
      , y = Symbol.for("react.memo")
      , v = Symbol.for("react.lazy")
      , S = Symbol.for("react.activity")
      , M = Symbol.iterator;
    function _(x) {
        return x === null || typeof x != "object" ? null : (x = M && x[M] || x["@@iterator"],
        typeof x == "function" ? x : null)
    }
    var L = {
        isMounted: function() {
            return !1
        },
        enqueueForceUpdate: function() {},
        enqueueReplaceState: function() {},
        enqueueSetState: function() {}
    }
      , Y = Object.assign
      , X = {};
    function w(x, U, q) {
        this.props = x,
        this.context = U,
        this.refs = X,
        this.updater = q || L
    }
    w.prototype.isReactComponent = {},
    w.prototype.setState = function(x, U) {
        if (typeof x != "object" && typeof x != "function" && x != null)
            throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
        this.updater.enqueueSetState(this, x, U, "setState")
    }
    ,
    w.prototype.forceUpdate = function(x) {
        this.updater.enqueueForceUpdate(this, x, "forceUpdate")
    }
    ;
    function Z() {}
    Z.prototype = w.prototype;
    function H(x, U, q) {
        this.props = x,
        this.context = U,
        this.refs = X,
        this.updater = q || L
    }
    var et = H.prototype = new Z;
    et.constructor = H,
    Y(et, w.prototype),
    et.isPureReactComponent = !0;
    var k = Array.isArray;
    function lt() {}
    var P = {
        H: null,
        A: null,
        T: null,
        S: null
    }
      , $ = Object.prototype.hasOwnProperty;
    function Mt(x, U, q) {
        var K = q.ref;
        return {
            $$typeof: i,
            type: x,
            key: U,
            ref: K !== void 0 ? K : null,
            props: q
        }
    }
    function Gt(x, U) {
        return Mt(x.type, U, x.props)
    }
    function Jt(x) {
        return typeof x == "object" && x !== null && x.$$typeof === i
    }
    function Ft(x) {
        var U = {
            "=": "=0",
            ":": "=2"
        };
        return "$" + x.replace(/[=:]/g, function(q) {
            return U[q]
        })
    }
    var $e = /\/+/g;
    function De(x, U) {
        return typeof x == "object" && x !== null && x.key != null ? Ft("" + x.key) : U.toString(36)
    }
    function oe(x) {
        switch (x.status) {
        case "fulfilled":
            return x.value;
        case "rejected":
            throw x.reason;
        default:
            switch (typeof x.status == "string" ? x.then(lt, lt) : (x.status = "pending",
            x.then(function(U) {
                x.status === "pending" && (x.status = "fulfilled",
                x.value = U)
            }, function(U) {
                x.status === "pending" && (x.status = "rejected",
                x.reason = U)
            })),
            x.status) {
            case "fulfilled":
                return x.value;
            case "rejected":
                throw x.reason
            }
        }
        throw x
    }
    function R(x, U, q, K, at) {
        var ut = typeof x;
        (ut === "undefined" || ut === "boolean") && (x = null);
        var vt = !1;
        if (x === null)
            vt = !0;
        else
            switch (ut) {
            case "bigint":
            case "string":
            case "number":
                vt = !0;
                break;
            case "object":
                switch (x.$$typeof) {
                case i:
                case l:
                    vt = !0;
                    break;
                case v:
                    return vt = x._init,
                    R(vt(x._payload), U, q, K, at)
                }
            }
        if (vt)
            return at = at(x),
            vt = K === "" ? "." + De(x, 0) : K,
            k(at) ? (q = "",
            vt != null && (q = vt.replace($e, "$&/") + "/"),
            R(at, U, q, "", function(yi) {
                return yi
            })) : at != null && (Jt(at) && (at = Gt(at, q + (at.key == null || x && x.key === at.key ? "" : ("" + at.key).replace($e, "$&/") + "/") + vt)),
            U.push(at)),
            1;
        vt = 0;
        var ae = K === "" ? "." : K + ":";
        if (k(x))
            for (var _t = 0; _t < x.length; _t++)
                K = x[_t],
                ut = ae + De(K, _t),
                vt += R(K, U, q, ut, at);
        else if (_t = _(x),
        typeof _t == "function")
            for (x = _t.call(x),
            _t = 0; !(K = x.next()).done; )
                K = K.value,
                ut = ae + De(K, _t++),
                vt += R(K, U, q, ut, at);
        else if (ut === "object") {
            if (typeof x.then == "function")
                return R(oe(x), U, q, K, at);
            throw U = String(x),
            Error("Objects are not valid as a React child (found: " + (U === "[object Object]" ? "object with keys {" + Object.keys(x).join(", ") + "}" : U) + "). If you meant to render a collection of children, use an array instead.")
        }
        return vt
    }
    function B(x, U, q) {
        if (x == null)
            return x;
        var K = []
          , at = 0;
        return R(x, K, "", "", function(ut) {
            return U.call(q, ut, at++)
        }),
        K
    }
    function J(x) {
        if (x._status === -1) {
            var U = x._result;
            U = U(),
            U.then(function(q) {
                (x._status === 0 || x._status === -1) && (x._status = 1,
                x._result = q)
            }, function(q) {
                (x._status === 0 || x._status === -1) && (x._status = 2,
                x._result = q)
            }),
            x._status === -1 && (x._status = 0,
            x._result = U)
        }
        if (x._status === 1)
            return x._result.default;
        throw x._result
    }
    var ct = typeof reportError == "function" ? reportError : function(x) {
        if (typeof window == "object" && typeof window.ErrorEvent == "function") {
            var U = new window.ErrorEvent("error",{
                bubbles: !0,
                cancelable: !0,
                message: typeof x == "object" && x !== null && typeof x.message == "string" ? String(x.message) : String(x),
                error: x
            });
            if (!window.dispatchEvent(U))
                return
        } else if (typeof process == "object" && typeof process.emit == "function") {
            process.emit("uncaughtException", x);
            return
        }
        console.error(x)
    }
      , mt = {
        map: B,
        forEach: function(x, U, q) {
            B(x, function() {
                U.apply(this, arguments)
            }, q)
        },
        count: function(x) {
            var U = 0;
            return B(x, function() {
                U++
            }),
            U
        },
        toArray: function(x) {
            return B(x, function(U) {
                return U
            }) || []
        },
        only: function(x) {
            if (!Jt(x))
                throw Error("React.Children.only expected to receive a single React element child.");
            return x
        }
    };
    return nt.Activity = S,
    nt.Children = mt,
    nt.Component = w,
    nt.Fragment = u,
    nt.Profiler = c,
    nt.PureComponent = H,
    nt.StrictMode = r,
    nt.Suspense = p,
    nt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = P,
    nt.__COMPILER_RUNTIME = {
        __proto__: null,
        c: function(x) {
            return P.H.useMemoCache(x)
        }
    },
    nt.cache = function(x) {
        return function() {
            return x.apply(null, arguments)
        }
    }
    ,
    nt.cacheSignal = function() {
        return null
    }
    ,
    nt.cloneElement = function(x, U, q) {
        if (x == null)
            throw Error("The argument must be a React element, but you passed " + x + ".");
        var K = Y({}, x.props)
          , at = x.key;
        if (U != null)
            for (ut in U.key !== void 0 && (at = "" + U.key),
            U)
                !$.call(U, ut) || ut === "key" || ut === "__self" || ut === "__source" || ut === "ref" && U.ref === void 0 || (K[ut] = U[ut]);
        var ut = arguments.length - 2;
        if (ut === 1)
            K.children = q;
        else if (1 < ut) {
            for (var vt = Array(ut), ae = 0; ae < ut; ae++)
                vt[ae] = arguments[ae + 2];
            K.children = vt
        }
        return Mt(x.type, at, K)
    }
    ,
    nt.createContext = function(x) {
        return x = {
            $$typeof: h,
            _currentValue: x,
            _currentValue2: x,
            _threadCount: 0,
            Provider: null,
            Consumer: null
        },
        x.Provider = x,
        x.Consumer = {
            $$typeof: d,
            _context: x
        },
        x
    }
    ,
    nt.createElement = function(x, U, q) {
        var K, at = {}, ut = null;
        if (U != null)
            for (K in U.key !== void 0 && (ut = "" + U.key),
            U)
                $.call(U, K) && K !== "key" && K !== "__self" && K !== "__source" && (at[K] = U[K]);
        var vt = arguments.length - 2;
        if (vt === 1)
            at.children = q;
        else if (1 < vt) {
            for (var ae = Array(vt), _t = 0; _t < vt; _t++)
                ae[_t] = arguments[_t + 2];
            at.children = ae
        }
        if (x && x.defaultProps)
            for (K in vt = x.defaultProps,
            vt)
                at[K] === void 0 && (at[K] = vt[K]);
        return Mt(x, ut, at)
    }
    ,
    nt.createRef = function() {
        return {
            current: null
        }
    }
    ,
    nt.forwardRef = function(x) {
        return {
            $$typeof: g,
            render: x
        }
    }
    ,
    nt.isValidElement = Jt,
    nt.lazy = function(x) {
        return {
            $$typeof: v,
            _payload: {
                _status: -1,
                _result: x
            },
            _init: J
        }
    }
    ,
    nt.memo = function(x, U) {
        return {
            $$typeof: y,
            type: x,
            compare: U === void 0 ? null : U
        }
    }
    ,
    nt.startTransition = function(x) {
        var U = P.T
          , q = {};
        P.T = q;
        try {
            var K = x()
              , at = P.S;
            at !== null && at(q, K),
            typeof K == "object" && K !== null && typeof K.then == "function" && K.then(lt, ct)
        } catch (ut) {
            ct(ut)
        } finally {
            U !== null && q.types !== null && (U.types = q.types),
            P.T = U
        }
    }
    ,
    nt.unstable_useCacheRefresh = function() {
        return P.H.useCacheRefresh()
    }
    ,
    nt.use = function(x) {
        return P.H.use(x)
    }
    ,
    nt.useActionState = function(x, U, q) {
        return P.H.useActionState(x, U, q)
    }
    ,
    nt.useCallback = function(x, U) {
        return P.H.useCallback(x, U)
    }
    ,
    nt.useContext = function(x) {
        return P.H.useContext(x)
    }
    ,
    nt.useDebugValue = function() {}
    ,
    nt.useDeferredValue = function(x, U) {
        return P.H.useDeferredValue(x, U)
    }
    ,
    nt.useEffect = function(x, U) {
        return P.H.useEffect(x, U)
    }
    ,
    nt.useEffectEvent = function(x) {
        return P.H.useEffectEvent(x)
    }
    ,
    nt.useId = function() {
        return P.H.useId()
    }
    ,
    nt.useImperativeHandle = function(x, U, q) {
        return P.H.useImperativeHandle(x, U, q)
    }
    ,
    nt.useInsertionEffect = function(x, U) {
        return P.H.useInsertionEffect(x, U)
    }
    ,
    nt.useLayoutEffect = function(x, U) {
        return P.H.useLayoutEffect(x, U)
    }
    ,
    nt.useMemo = function(x, U) {
        return P.H.useMemo(x, U)
    }
    ,
    nt.useOptimistic = function(x, U) {
        return P.H.useOptimistic(x, U)
    }
    ,
    nt.useReducer = function(x, U, q) {
        return P.H.useReducer(x, U, q)
    }
    ,
    nt.useRef = function(x) {
        return P.H.useRef(x)
    }
    ,
    nt.useState = function(x) {
        return P.H.useState(x)
    }
    ,
    nt.useSyncExternalStore = function(x, U, q) {
        return P.H.useSyncExternalStore(x, U, q)
    }
    ,
    nt.useTransition = function() {
        return P.H.useTransition()
    }
    ,
    nt.version = "19.2.3",
    nt
}
var ep;
function vc() {
    return ep || (ep = 1,
    Or.exports = jv()),
    Or.exports
}
var tt = vc();
const Ta = Ov(tt);
var Nr = {
    exports: {}
}
  , cl = {}
  , Rr = {
    exports: {}
}
  , jr = {};
var np;
function Vv() {
    return np || (np = 1,
    (function(i) {
        function l(R, B) {
            var J = R.length;
            R.push(B);
            t: for (; 0 < J; ) {
                var ct = J - 1 >>> 1
                  , mt = R[ct];
                if (0 < c(mt, B))
                    R[ct] = B,
                    R[J] = mt,
                    J = ct;
                else
                    break t
            }
        }
        function u(R) {
            return R.length === 0 ? null : R[0]
        }
        function r(R) {
            if (R.length === 0)
                return null;
            var B = R[0]
              , J = R.pop();
            if (J !== B) {
                R[0] = J;
                t: for (var ct = 0, mt = R.length, x = mt >>> 1; ct < x; ) {
                    var U = 2 * (ct + 1) - 1
                      , q = R[U]
                      , K = U + 1
                      , at = R[K];
                    if (0 > c(q, J))
                        K < mt && 0 > c(at, q) ? (R[ct] = at,
                        R[K] = J,
                        ct = K) : (R[ct] = q,
                        R[U] = J,
                        ct = U);
                    else if (K < mt && 0 > c(at, J))
                        R[ct] = at,
                        R[K] = J,
                        ct = K;
                    else
                        break t
                }
            }
            return B
        }
        function c(R, B) {
            var J = R.sortIndex - B.sortIndex;
            return J !== 0 ? J : R.id - B.id
        }
        if (i.unstable_now = void 0,
        typeof performance == "object" && typeof performance.now == "function") {
            var d = performance;
            i.unstable_now = function() {
                return d.now()
            }
        } else {
            var h = Date
              , g = h.now();
            i.unstable_now = function() {
                return h.now() - g
            }
        }
        var p = []
          , y = []
          , v = 1
          , S = null
          , M = 3
          , _ = !1
          , L = !1
          , Y = !1
          , X = !1
          , w = typeof setTimeout == "function" ? setTimeout : null
          , Z = typeof clearTimeout == "function" ? clearTimeout : null
          , H = typeof setImmediate < "u" ? setImmediate : null;
        function et(R) {
            for (var B = u(y); B !== null; ) {
                if (B.callback === null)
                    r(y);
                else if (B.startTime <= R)
                    r(y),
                    B.sortIndex = B.expirationTime,
                    l(p, B);
                else
                    break;
                B = u(y)
            }
        }
        function k(R) {
            if (Y = !1,
            et(R),
            !L)
                if (u(p) !== null)
                    L = !0,
                    lt || (lt = !0,
                    Ft());
                else {
                    var B = u(y);
                    B !== null && oe(k, B.startTime - R)
                }
        }
        var lt = !1
          , P = -1
          , $ = 5
          , Mt = -1;
        function Gt() {
            return X ? !0 : !(i.unstable_now() - Mt < $)
        }
        function Jt() {
            if (X = !1,
            lt) {
                var R = i.unstable_now();
                Mt = R;
                var B = !0;
                try {
                    t: {
                        L = !1,
                        Y && (Y = !1,
                        Z(P),
                        P = -1),
                        _ = !0;
                        var J = M;
                        try {
                            e: {
                                for (et(R),
                                S = u(p); S !== null && !(S.expirationTime > R && Gt()); ) {
                                    var ct = S.callback;
                                    if (typeof ct == "function") {
                                        S.callback = null,
                                        M = S.priorityLevel;
                                        var mt = ct(S.expirationTime <= R);
                                        if (R = i.unstable_now(),
                                        typeof mt == "function") {
                                            S.callback = mt,
                                            et(R),
                                            B = !0;
                                            break e
                                        }
                                        S === u(p) && r(p),
                                        et(R)
                                    } else
                                        r(p);
                                    S = u(p)
                                }
                                if (S !== null)
                                    B = !0;
                                else {
                                    var x = u(y);
                                    x !== null && oe(k, x.startTime - R),
                                    B = !1
                                }
                            }
                            break t
                        } finally {
                            S = null,
                            M = J,
                            _ = !1
                        }
                        B = void 0
                    }
                } finally {
                    B ? Ft() : lt = !1
                }
            }
        }
        var Ft;
        if (typeof H == "function")
            Ft = function() {
                H(Jt)
            }
            ;
        else if (typeof MessageChannel < "u") {
            var $e = new MessageChannel
              , De = $e.port2;
            $e.port1.onmessage = Jt,
            Ft = function() {
                De.postMessage(null)
            }
        } else
            Ft = function() {
                w(Jt, 0)
            }
            ;
        function oe(R, B) {
            P = w(function() {
                R(i.unstable_now())
            }, B)
        }
        i.unstable_IdlePriority = 5,
        i.unstable_ImmediatePriority = 1,
        i.unstable_LowPriority = 4,
        i.unstable_NormalPriority = 3,
        i.unstable_Profiling = null,
        i.unstable_UserBlockingPriority = 2,
        i.unstable_cancelCallback = function(R) {
            R.callback = null
        }
        ,
        i.unstable_forceFrameRate = function(R) {
            0 > R || 125 < R ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : $ = 0 < R ? Math.floor(1e3 / R) : 5
        }
        ,
        i.unstable_getCurrentPriorityLevel = function() {
            return M
        }
        ,
        i.unstable_next = function(R) {
            switch (M) {
            case 1:
            case 2:
            case 3:
                var B = 3;
                break;
            default:
                B = M
            }
            var J = M;
            M = B;
            try {
                return R()
            } finally {
                M = J
            }
        }
        ,
        i.unstable_requestPaint = function() {
            X = !0
        }
        ,
        i.unstable_runWithPriority = function(R, B) {
            switch (R) {
            case 1:
            case 2:
            case 3:
            case 4:
            case 5:
                break;
            default:
                R = 3
            }
            var J = M;
            M = R;
            try {
                return B()
            } finally {
                M = J
            }
        }
        ,
        i.unstable_scheduleCallback = function(R, B, J) {
            var ct = i.unstable_now();
            switch (typeof J == "object" && J !== null ? (J = J.delay,
            J = typeof J == "number" && 0 < J ? ct + J : ct) : J = ct,
            R) {
            case 1:
                var mt = -1;
                break;
            case 2:
                mt = 250;
                break;
            case 5:
                mt = 1073741823;
                break;
            case 4:
                mt = 1e4;
                break;
            default:
                mt = 5e3
            }
            return mt = J + mt,
            R = {
                id: v++,
                callback: B,
                priorityLevel: R,
                startTime: J,
                expirationTime: mt,
                sortIndex: -1
            },
            J > ct ? (R.sortIndex = J,
            l(y, R),
            u(p) === null && R === u(y) && (Y ? (Z(P),
            P = -1) : Y = !0,
            oe(k, J - ct))) : (R.sortIndex = mt,
            l(p, R),
            L || _ || (L = !0,
            lt || (lt = !0,
            Ft()))),
            R
        }
        ,
        i.unstable_shouldYield = Gt,
        i.unstable_wrapCallback = function(R) {
            var B = M;
            return function() {
                var J = M;
                M = B;
                try {
                    return R.apply(this, arguments)
                } finally {
                    M = J
                }
            }
        }
    }
    )(jr)),
    jr
}
var ap;
function _v() {
    return ap || (ap = 1,
    Rr.exports = Vv()),
    Rr.exports
}
var Vr = {
    exports: {}
}
  , ee = {};
var ip;
function Uv() {
    if (ip)
        return ee;
    ip = 1;
    var i = vc();
    function l(p) {
        var y = "https://react.dev/errors/" + p;
        if (1 < arguments.length) {
            y += "?args[]=" + encodeURIComponent(arguments[1]);
            for (var v = 2; v < arguments.length; v++)
                y += "&args[]=" + encodeURIComponent(arguments[v])
        }
        return "Minified React error #" + p + "; visit " + y + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    }
    function u() {}
    var r = {
        d: {
            f: u,
            r: function() {
                throw Error(l(522))
            },
            D: u,
            C: u,
            L: u,
            m: u,
            X: u,
            S: u,
            M: u
        },
        p: 0,
        findDOMNode: null
    }
      , c = Symbol.for("react.portal");
    function d(p, y, v) {
        var S = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
        return {
            $$typeof: c,
            key: S == null ? null : "" + S,
            children: p,
            containerInfo: y,
            implementation: v
        }
    }
    var h = i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
    function g(p, y) {
        if (p === "font")
            return "";
        if (typeof y == "string")
            return y === "use-credentials" ? y : ""
    }
    return ee.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = r,
    ee.createPortal = function(p, y) {
        var v = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
        if (!y || y.nodeType !== 1 && y.nodeType !== 9 && y.nodeType !== 11)
            throw Error(l(299));
        return d(p, y, null, v)
    }
    ,
    ee.flushSync = function(p) {
        var y = h.T
          , v = r.p;
        try {
            if (h.T = null,
            r.p = 2,
            p)
                return p()
        } finally {
            h.T = y,
            r.p = v,
            r.d.f()
        }
    }
    ,
    ee.preconnect = function(p, y) {
        typeof p == "string" && (y ? (y = y.crossOrigin,
        y = typeof y == "string" ? y === "use-credentials" ? y : "" : void 0) : y = null,
        r.d.C(p, y))
    }
    ,
    ee.prefetchDNS = function(p) {
        typeof p == "string" && r.d.D(p)
    }
    ,
    ee.preinit = function(p, y) {
        if (typeof p == "string" && y && typeof y.as == "string") {
            var v = y.as
              , S = g(v, y.crossOrigin)
              , M = typeof y.integrity == "string" ? y.integrity : void 0
              , _ = typeof y.fetchPriority == "string" ? y.fetchPriority : void 0;
            v === "style" ? r.d.S(p, typeof y.precedence == "string" ? y.precedence : void 0, {
                crossOrigin: S,
                integrity: M,
                fetchPriority: _
            }) : v === "script" && r.d.X(p, {
                crossOrigin: S,
                integrity: M,
                fetchPriority: _,
                nonce: typeof y.nonce == "string" ? y.nonce : void 0
            })
        }
    }
    ,
    ee.preinitModule = function(p, y) {
        if (typeof p == "string")
            if (typeof y == "object" && y !== null) {
                if (y.as == null || y.as === "script") {
                    var v = g(y.as, y.crossOrigin);
                    r.d.M(p, {
                        crossOrigin: v,
                        integrity: typeof y.integrity == "string" ? y.integrity : void 0,
                        nonce: typeof y.nonce == "string" ? y.nonce : void 0
                    })
                }
            } else
                y == null && r.d.M(p)
    }
    ,
    ee.preload = function(p, y) {
        if (typeof p == "string" && typeof y == "object" && y !== null && typeof y.as == "string") {
            var v = y.as
              , S = g(v, y.crossOrigin);
            r.d.L(p, v, {
                crossOrigin: S,
                integrity: typeof y.integrity == "string" ? y.integrity : void 0,
                nonce: typeof y.nonce == "string" ? y.nonce : void 0,
                type: typeof y.type == "string" ? y.type : void 0,
                fetchPriority: typeof y.fetchPriority == "string" ? y.fetchPriority : void 0,
                referrerPolicy: typeof y.referrerPolicy == "string" ? y.referrerPolicy : void 0,
                imageSrcSet: typeof y.imageSrcSet == "string" ? y.imageSrcSet : void 0,
                imageSizes: typeof y.imageSizes == "string" ? y.imageSizes : void 0,
                media: typeof y.media == "string" ? y.media : void 0
            })
        }
    }
    ,
    ee.preloadModule = function(p, y) {
        if (typeof p == "string")
            if (y) {
                var v = g(y.as, y.crossOrigin);
                r.d.m(p, {
                    as: typeof y.as == "string" && y.as !== "script" ? y.as : void 0,
                    crossOrigin: v,
                    integrity: typeof y.integrity == "string" ? y.integrity : void 0
                })
            } else
                r.d.m(p)
    }
    ,
    ee.requestFormReset = function(p) {
        r.d.r(p)
    }
    ,
    ee.unstable_batchedUpdates = function(p, y) {
        return p(y)
    }
    ,
    ee.useFormState = function(p, y, v) {
        return h.H.useFormState(p, y, v)
    }
    ,
    ee.useFormStatus = function() {
        return h.H.useHostTransitionStatus()
    }
    ,
    ee.version = "19.2.3",
    ee
}
var lp;
function Bv() {
    if (lp)
        return Vr.exports;
    lp = 1;
    function i() {
        if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
            try {
                __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i)
            } catch (l) {
                console.error(l)
            }
    }
    return i(),
    Vr.exports = Uv(),
    Vr.exports
}
var sp;
function Lv() {
    if (sp)
        return cl;
    sp = 1;
    var i = _v()
      , l = vc()
      , u = Bv();
    function r(t) {
        var e = "https://react.dev/errors/" + t;
        if (1 < arguments.length) {
            e += "?args[]=" + encodeURIComponent(arguments[1]);
            for (var n = 2; n < arguments.length; n++)
                e += "&args[]=" + encodeURIComponent(arguments[n])
        }
        return "Minified React error #" + t + "; visit " + e + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    }
    function c(t) {
        return !(!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11)
    }
    function d(t) {
        var e = t
          , n = t;
        if (t.alternate)
            for (; e.return; )
                e = e.return;
        else {
            t = e;
            do
                e = t,
                (e.flags & 4098) !== 0 && (n = e.return),
                t = e.return;
            while (t)
        }
        return e.tag === 3 ? n : null
    }
    function h(t) {
        if (t.tag === 13) {
            var e = t.memoizedState;
            if (e === null && (t = t.alternate,
            t !== null && (e = t.memoizedState)),
            e !== null)
                return e.dehydrated
        }
        return null
    }
    function g(t) {
        if (t.tag === 31) {
            var e = t.memoizedState;
            if (e === null && (t = t.alternate,
            t !== null && (e = t.memoizedState)),
            e !== null)
                return e.dehydrated
        }
        return null
    }
    function p(t) {
        if (d(t) !== t)
            throw Error(r(188))
    }
    function y(t) {
        var e = t.alternate;
        if (!e) {
            if (e = d(t),
            e === null)
                throw Error(r(188));
            return e !== t ? null : t
        }
        for (var n = t, a = e; ; ) {
            var s = n.return;
            if (s === null)
                break;
            var o = s.alternate;
            if (o === null) {
                if (a = s.return,
                a !== null) {
                    n = a;
                    continue
                }
                break
            }
            if (s.child === o.child) {
                for (o = s.child; o; ) {
                    if (o === n)
                        return p(s),
                        t;
                    if (o === a)
                        return p(s),
                        e;
                    o = o.sibling
                }
                throw Error(r(188))
            }
            if (n.return !== a.return)
                n = s,
                a = o;
            else {
                for (var f = !1, m = s.child; m; ) {
                    if (m === n) {
                        f = !0,
                        n = s,
                        a = o;
                        break
                    }
                    if (m === a) {
                        f = !0,
                        a = s,
                        n = o;
                        break
                    }
                    m = m.sibling
                }
                if (!f) {
                    for (m = o.child; m; ) {
                        if (m === n) {
                            f = !0,
                            n = o,
                            a = s;
                            break
                        }
                        if (m === a) {
                            f = !0,
                            a = o,
                            n = s;
                            break
                        }
                        m = m.sibling
                    }
                    if (!f)
                        throw Error(r(189))
                }
            }
            if (n.alternate !== a)
                throw Error(r(190))
        }
        if (n.tag !== 3)
            throw Error(r(188));
        return n.stateNode.current === n ? t : e
    }
    function v(t) {
        var e = t.tag;
        if (e === 5 || e === 26 || e === 27 || e === 6)
            return t;
        for (t = t.child; t !== null; ) {
            if (e = v(t),
            e !== null)
                return e;
            t = t.sibling
        }
        return null
    }
    var S = Object.assign
      , M = Symbol.for("react.element")
      , _ = Symbol.for("react.transitional.element")
      , L = Symbol.for("react.portal")
      , Y = Symbol.for("react.fragment")
      , X = Symbol.for("react.strict_mode")
      , w = Symbol.for("react.profiler")
      , Z = Symbol.for("react.consumer")
      , H = Symbol.for("react.context")
      , et = Symbol.for("react.forward_ref")
      , k = Symbol.for("react.suspense")
      , lt = Symbol.for("react.suspense_list")
      , P = Symbol.for("react.memo")
      , $ = Symbol.for("react.lazy")
      , Mt = Symbol.for("react.activity")
      , Gt = Symbol.for("react.memo_cache_sentinel")
      , Jt = Symbol.iterator;
    function Ft(t) {
        return t === null || typeof t != "object" ? null : (t = Jt && t[Jt] || t["@@iterator"],
        typeof t == "function" ? t : null)
    }
    var $e = Symbol.for("react.client.reference");
    function De(t) {
        if (t == null)
            return null;
        if (typeof t == "function")
            return t.$$typeof === $e ? null : t.displayName || t.name || null;
        if (typeof t == "string")
            return t;
        switch (t) {
        case Y:
            return "Fragment";
        case w:
            return "Profiler";
        case X:
            return "StrictMode";
        case k:
            return "Suspense";
        case lt:
            return "SuspenseList";
        case Mt:
            return "Activity"
        }
        if (typeof t == "object")
            switch (t.$$typeof) {
            case L:
                return "Portal";
            case H:
                return t.displayName || "Context";
            case Z:
                return (t._context.displayName || "Context") + ".Consumer";
            case et:
                var e = t.render;
                return t = t.displayName,
                t || (t = e.displayName || e.name || "",
                t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"),
                t;
            case P:
                return e = t.displayName || null,
                e !== null ? e : De(t.type) || "Memo";
            case $:
                e = t._payload,
                t = t._init;
                try {
                    return De(t(e))
                } catch {}
            }
        return null
    }
    var oe = Array.isArray
      , R = l.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE
      , B = u.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE
      , J = {
        pending: !1,
        data: null,
        method: null,
        action: null
    }
      , ct = []
      , mt = -1;
    function x(t) {
        return {
            current: t
        }
    }
    function U(t) {
        0 > mt || (t.current = ct[mt],
        ct[mt] = null,
        mt--)
    }
    function q(t, e) {
        mt++,
        ct[mt] = t.current,
        t.current = e
    }
    var K = x(null)
      , at = x(null)
      , ut = x(null)
      , vt = x(null);
    function ae(t, e) {
        switch (q(ut, e),
        q(at, t),
        q(K, null),
        e.nodeType) {
        case 9:
        case 11:
            t = (t = e.documentElement) && (t = t.namespaceURI) ? bm(t) : 0;
            break;
        default:
            if (t = e.tagName,
            e = e.namespaceURI)
                e = bm(e),
                t = xm(e, t);
            else
                switch (t) {
                case "svg":
                    t = 1;
                    break;
                case "math":
                    t = 2;
                    break;
                default:
                    t = 0
                }
        }
        U(K),
        q(K, t)
    }
    function _t() {
        U(K),
        U(at),
        U(ut)
    }
    function yi(t) {
        t.memoizedState !== null && q(vt, t);
        var e = K.current
          , n = xm(e, t.type);
        e !== n && (q(at, t),
        q(K, n))
    }
    function zl(t) {
        at.current === t && (U(K),
        U(at)),
        vt.current === t && (U(vt),
        ll._currentValue = J)
    }
    var ru, Pc;
    function Wn(t) {
        if (ru === void 0)
            try {
                throw Error()
            } catch (n) {
                var e = n.stack.trim().match(/\n( *(at )?)/);
                ru = e && e[1] || "",
                Pc = -1 < n.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < n.stack.indexOf("@") ? "@unknown:0:0" : ""
            }
        return `
` + ru + t + Pc
    }
    var cu = !1;
    function fu(t, e) {
        if (!t || cu)
            return "";
        cu = !0;
        var n = Error.prepareStackTrace;
        Error.prepareStackTrace = void 0;
        try {
            var a = {
                DetermineComponentFrameRoot: function() {
                    try {
                        if (e) {
                            var V = function() {
                                throw Error()
                            };
                            if (Object.defineProperty(V.prototype, "props", {
                                set: function() {
                                    throw Error()
                                }
                            }),
                            typeof Reflect == "object" && Reflect.construct) {
                                try {
                                    Reflect.construct(V, [])
                                } catch (O) {
                                    var C = O
                                }
                                Reflect.construct(t, [], V)
                            } else {
                                try {
                                    V.call()
                                } catch (O) {
                                    C = O
                                }
                                t.call(V.prototype)
                            }
                        } else {
                            try {
                                throw Error()
                            } catch (O) {
                                C = O
                            }
                            (V = t()) && typeof V.catch == "function" && V.catch(function() {})
                        }
                    } catch (O) {
                        if (O && C && typeof O.stack == "string")
                            return [O.stack, C.stack]
                    }
                    return [null, null]
                }
            };
            a.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
            var s = Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot, "name");
            s && s.configurable && Object.defineProperty(a.DetermineComponentFrameRoot, "name", {
                value: "DetermineComponentFrameRoot"
            });
            var o = a.DetermineComponentFrameRoot()
              , f = o[0]
              , m = o[1];
            if (f && m) {
                var T = f.split(`
`)
                  , z = m.split(`
`);
                for (s = a = 0; a < T.length && !T[a].includes("DetermineComponentFrameRoot"); )
                    a++;
                for (; s < z.length && !z[s].includes("DetermineComponentFrameRoot"); )
                    s++;
                if (a === T.length || s === z.length)
                    for (a = T.length - 1,
                    s = z.length - 1; 1 <= a && 0 <= s && T[a] !== z[s]; )
                        s--;
                for (; 1 <= a && 0 <= s; a--,
                s--)
                    if (T[a] !== z[s]) {
                        if (a !== 1 || s !== 1)
                            do
                                if (a--,
                                s--,
                                0 > s || T[a] !== z[s]) {
                                    var N = `
` + T[a].replace(" at new ", " at ");
                                    return t.displayName && N.includes("<anonymous>") && (N = N.replace("<anonymous>", t.displayName)),
                                    N
                                }
                            while (1 <= a && 0 <= s);
                        break
                    }
            }
        } finally {
            cu = !1,
            Error.prepareStackTrace = n
        }
        return (n = t ? t.displayName || t.name : "") ? Wn(n) : ""
    }
    function sy(t, e) {
        switch (t.tag) {
        case 26:
        case 27:
        case 5:
            return Wn(t.type);
        case 16:
            return Wn("Lazy");
        case 13:
            return t.child !== e && e !== null ? Wn("Suspense Fallback") : Wn("Suspense");
        case 19:
            return Wn("SuspenseList");
        case 0:
        case 15:
            return fu(t.type, !1);
        case 11:
            return fu(t.type.render, !1);
        case 1:
            return fu(t.type, !0);
        case 31:
            return Wn("Activity");
        default:
            return ""
        }
    }
    function Wc(t) {
        try {
            var e = ""
              , n = null;
            do
                e += sy(t, n),
                n = t,
                t = t.return;
            while (t);
            return e
        } catch (a) {
            return `
Error generating stack: ` + a.message + `
` + a.stack
        }
    }
    var hu = Object.prototype.hasOwnProperty
      , du = i.unstable_scheduleCallback
      , mu = i.unstable_cancelCallback
      , uy = i.unstable_shouldYield
      , oy = i.unstable_requestPaint
      , ye = i.unstable_now
      , ry = i.unstable_getCurrentPriorityLevel
      , $c = i.unstable_ImmediatePriority
      , Ic = i.unstable_UserBlockingPriority
      , Cl = i.unstable_NormalPriority
      , cy = i.unstable_LowPriority
      , tf = i.unstable_IdlePriority
      , fy = i.log
      , hy = i.unstable_setDisableYieldValue
      , gi = null
      , ge = null;
    function Tn(t) {
        if (typeof fy == "function" && hy(t),
        ge && typeof ge.setStrictMode == "function")
            try {
                ge.setStrictMode(gi, t)
            } catch {}
    }
    var ve = Math.clz32 ? Math.clz32 : py
      , dy = Math.log
      , my = Math.LN2;
    function py(t) {
        return t >>>= 0,
        t === 0 ? 32 : 31 - (dy(t) / my | 0) | 0
    }
    var Ol = 256
      , Nl = 262144
      , Rl = 4194304;
    function $n(t) {
        var e = t & 42;
        if (e !== 0)
            return e;
        switch (t & -t) {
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
            return 64;
        case 128:
            return 128;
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
            return t & 261888;
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
            return t & 3932160;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
            return t & 62914560;
        case 67108864:
            return 67108864;
        case 134217728:
            return 134217728;
        case 268435456:
            return 268435456;
        case 536870912:
            return 536870912;
        case 1073741824:
            return 0;
        default:
            return t
        }
    }
    function jl(t, e, n) {
        var a = t.pendingLanes;
        if (a === 0)
            return 0;
        var s = 0
          , o = t.suspendedLanes
          , f = t.pingedLanes;
        t = t.warmLanes;
        var m = a & 134217727;
        return m !== 0 ? (a = m & ~o,
        a !== 0 ? s = $n(a) : (f &= m,
        f !== 0 ? s = $n(f) : n || (n = m & ~t,
        n !== 0 && (s = $n(n))))) : (m = a & ~o,
        m !== 0 ? s = $n(m) : f !== 0 ? s = $n(f) : n || (n = a & ~t,
        n !== 0 && (s = $n(n)))),
        s === 0 ? 0 : e !== 0 && e !== s && (e & o) === 0 && (o = s & -s,
        n = e & -e,
        o >= n || o === 32 && (n & 4194048) !== 0) ? e : s
    }
    function vi(t, e) {
        return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0
    }
    function yy(t, e) {
        switch (t) {
        case 1:
        case 2:
        case 4:
        case 8:
        case 64:
            return e + 250;
        case 16:
        case 32:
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
            return e + 5e3;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
            return -1;
        case 67108864:
        case 134217728:
        case 268435456:
        case 536870912:
        case 1073741824:
            return -1;
        default:
            return -1
        }
    }
    function ef() {
        var t = Rl;
        return Rl <<= 1,
        (Rl & 62914560) === 0 && (Rl = 4194304),
        t
    }
    function pu(t) {
        for (var e = [], n = 0; 31 > n; n++)
            e.push(t);
        return e
    }
    function Si(t, e) {
        t.pendingLanes |= e,
        e !== 268435456 && (t.suspendedLanes = 0,
        t.pingedLanes = 0,
        t.warmLanes = 0)
    }
    function gy(t, e, n, a, s, o) {
        var f = t.pendingLanes;
        t.pendingLanes = n,
        t.suspendedLanes = 0,
        t.pingedLanes = 0,
        t.warmLanes = 0,
        t.expiredLanes &= n,
        t.entangledLanes &= n,
        t.errorRecoveryDisabledLanes &= n,
        t.shellSuspendCounter = 0;
        var m = t.entanglements
          , T = t.expirationTimes
          , z = t.hiddenUpdates;
        for (n = f & ~n; 0 < n; ) {
            var N = 31 - ve(n)
              , V = 1 << N;
            m[N] = 0,
            T[N] = -1;
            var C = z[N];
            if (C !== null)
                for (z[N] = null,
                N = 0; N < C.length; N++) {
                    var O = C[N];
                    O !== null && (O.lane &= -536870913)
                }
            n &= ~V
        }
        a !== 0 && nf(t, a, 0),
        o !== 0 && s === 0 && t.tag !== 0 && (t.suspendedLanes |= o & ~(f & ~e))
    }
    function nf(t, e, n) {
        t.pendingLanes |= e,
        t.suspendedLanes &= ~e;
        var a = 31 - ve(e);
        t.entangledLanes |= e,
        t.entanglements[a] = t.entanglements[a] | 1073741824 | n & 261930
    }
    function af(t, e) {
        var n = t.entangledLanes |= e;
        for (t = t.entanglements; n; ) {
            var a = 31 - ve(n)
              , s = 1 << a;
            s & e | t[a] & e && (t[a] |= e),
            n &= ~s
        }
    }
    function lf(t, e) {
        var n = e & -e;
        return n = (n & 42) !== 0 ? 1 : yu(n),
        (n & (t.suspendedLanes | e)) !== 0 ? 0 : n
    }
    function yu(t) {
        switch (t) {
        case 2:
            t = 1;
            break;
        case 8:
            t = 4;
            break;
        case 32:
            t = 16;
            break;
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
            t = 128;
            break;
        case 268435456:
            t = 134217728;
            break;
        default:
            t = 0
        }
        return t
    }
    function gu(t) {
        return t &= -t,
        2 < t ? 8 < t ? (t & 134217727) !== 0 ? 32 : 268435456 : 8 : 2
    }
    function sf() {
        var t = B.p;
        return t !== 0 ? t : (t = window.event,
        t === void 0 ? 32 : Zm(t.type))
    }
    function uf(t, e) {
        var n = B.p;
        try {
            return B.p = t,
            e()
        } finally {
            B.p = n
        }
    }
    var bn = Math.random().toString(36).slice(2)
      , kt = "__reactFiber$" + bn
      , re = "__reactProps$" + bn
      , xa = "__reactContainer$" + bn
      , vu = "__reactEvents$" + bn
      , vy = "__reactListeners$" + bn
      , Sy = "__reactHandles$" + bn
      , of = "__reactResources$" + bn
      , Ti = "__reactMarker$" + bn;
    function Su(t) {
        delete t[kt],
        delete t[re],
        delete t[vu],
        delete t[vy],
        delete t[Sy]
    }
    function Aa(t) {
        var e = t[kt];
        if (e)
            return e;
        for (var n = t.parentNode; n; ) {
            if (e = n[xa] || n[kt]) {
                if (n = e.alternate,
                e.child !== null || n !== null && n.child !== null)
                    for (t = Om(t); t !== null; ) {
                        if (n = t[kt])
                            return n;
                        t = Om(t)
                    }
                return e
            }
            t = n,
            n = t.parentNode
        }
        return null
    }
    function Ea(t) {
        if (t = t[kt] || t[xa]) {
            var e = t.tag;
            if (e === 5 || e === 6 || e === 13 || e === 31 || e === 26 || e === 27 || e === 3)
                return t
        }
        return null
    }
    function bi(t) {
        var e = t.tag;
        if (e === 5 || e === 26 || e === 27 || e === 6)
            return t.stateNode;
        throw Error(r(33))
    }
    function Ma(t) {
        var e = t[of];
        return e || (e = t[of] = {
            hoistableStyles: new Map,
            hoistableScripts: new Map
        }),
        e
    }
    function Zt(t) {
        t[Ti] = !0
    }
    var rf = new Set
      , cf = {};
    function In(t, e) {
        Da(t, e),
        Da(t + "Capture", e)
    }
    function Da(t, e) {
        for (cf[t] = e,
        t = 0; t < e.length; t++)
            rf.add(e[t])
    }
    var Ty = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$")
      , ff = {}
      , hf = {};
    function by(t) {
        return hu.call(hf, t) ? !0 : hu.call(ff, t) ? !1 : Ty.test(t) ? hf[t] = !0 : (ff[t] = !0,
        !1)
    }
    function Vl(t, e, n) {
        if (by(e))
            if (n === null)
                t.removeAttribute(e);
            else {
                switch (typeof n) {
                case "undefined":
                case "function":
                case "symbol":
                    t.removeAttribute(e);
                    return;
                case "boolean":
                    var a = e.toLowerCase().slice(0, 5);
                    if (a !== "data-" && a !== "aria-") {
                        t.removeAttribute(e);
                        return
                    }
                }
                t.setAttribute(e, "" + n)
            }
    }
    function _l(t, e, n) {
        if (n === null)
            t.removeAttribute(e);
        else {
            switch (typeof n) {
            case "undefined":
            case "function":
            case "symbol":
            case "boolean":
                t.removeAttribute(e);
                return
            }
            t.setAttribute(e, "" + n)
        }
    }
    function Ie(t, e, n, a) {
        if (a === null)
            t.removeAttribute(n);
        else {
            switch (typeof a) {
            case "undefined":
            case "function":
            case "symbol":
            case "boolean":
                t.removeAttribute(n);
                return
            }
            t.setAttributeNS(e, n, "" + a)
        }
    }
    function ze(t) {
        switch (typeof t) {
        case "bigint":
        case "boolean":
        case "number":
        case "string":
        case "undefined":
            return t;
        case "object":
            return t;
        default:
            return ""
        }
    }
    function df(t) {
        var e = t.type;
        return (t = t.nodeName) && t.toLowerCase() === "input" && (e === "checkbox" || e === "radio")
    }
    function xy(t, e, n) {
        var a = Object.getOwnPropertyDescriptor(t.constructor.prototype, e);
        if (!t.hasOwnProperty(e) && typeof a < "u" && typeof a.get == "function" && typeof a.set == "function") {
            var s = a.get
              , o = a.set;
            return Object.defineProperty(t, e, {
                configurable: !0,
                get: function() {
                    return s.call(this)
                },
                set: function(f) {
                    n = "" + f,
                    o.call(this, f)
                }
            }),
            Object.defineProperty(t, e, {
                enumerable: a.enumerable
            }),
            {
                getValue: function() {
                    return n
                },
                setValue: function(f) {
                    n = "" + f
                },
                stopTracking: function() {
                    t._valueTracker = null,
                    delete t[e]
                }
            }
        }
    }
    function Tu(t) {
        if (!t._valueTracker) {
            var e = df(t) ? "checked" : "value";
            t._valueTracker = xy(t, e, "" + t[e])
        }
    }
    function mf(t) {
        if (!t)
            return !1;
        var e = t._valueTracker;
        if (!e)
            return !0;
        var n = e.getValue()
          , a = "";
        return t && (a = df(t) ? t.checked ? "true" : "false" : t.value),
        t = a,
        t !== n ? (e.setValue(t),
        !0) : !1
    }
    function Ul(t) {
        if (t = t || (typeof document < "u" ? document : void 0),
        typeof t > "u")
            return null;
        try {
            return t.activeElement || t.body
        } catch {
            return t.body
        }
    }
    var Ay = /[\n"\\]/g;
    function Ce(t) {
        return t.replace(Ay, function(e) {
            return "\\" + e.charCodeAt(0).toString(16) + " "
        })
    }
    function bu(t, e, n, a, s, o, f, m) {
        t.name = "",
        f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" ? t.type = f : t.removeAttribute("type"),
        e != null ? f === "number" ? (e === 0 && t.value === "" || t.value != e) && (t.value = "" + ze(e)) : t.value !== "" + ze(e) && (t.value = "" + ze(e)) : f !== "submit" && f !== "reset" || t.removeAttribute("value"),
        e != null ? xu(t, f, ze(e)) : n != null ? xu(t, f, ze(n)) : a != null && t.removeAttribute("value"),
        s == null && o != null && (t.defaultChecked = !!o),
        s != null && (t.checked = s && typeof s != "function" && typeof s != "symbol"),
        m != null && typeof m != "function" && typeof m != "symbol" && typeof m != "boolean" ? t.name = "" + ze(m) : t.removeAttribute("name")
    }
    function pf(t, e, n, a, s, o, f, m) {
        if (o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (t.type = o),
        e != null || n != null) {
            if (!(o !== "submit" && o !== "reset" || e != null)) {
                Tu(t);
                return
            }
            n = n != null ? "" + ze(n) : "",
            e = e != null ? "" + ze(e) : n,
            m || e === t.value || (t.value = e),
            t.defaultValue = e
        }
        a = a ?? s,
        a = typeof a != "function" && typeof a != "symbol" && !!a,
        t.checked = m ? t.checked : !!a,
        t.defaultChecked = !!a,
        f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" && (t.name = f),
        Tu(t)
    }
    function xu(t, e, n) {
        e === "number" && Ul(t.ownerDocument) === t || t.defaultValue === "" + n || (t.defaultValue = "" + n)
    }
    function za(t, e, n, a) {
        if (t = t.options,
        e) {
            e = {};
            for (var s = 0; s < n.length; s++)
                e["$" + n[s]] = !0;
            for (n = 0; n < t.length; n++)
                s = e.hasOwnProperty("$" + t[n].value),
                t[n].selected !== s && (t[n].selected = s),
                s && a && (t[n].defaultSelected = !0)
        } else {
            for (n = "" + ze(n),
            e = null,
            s = 0; s < t.length; s++) {
                if (t[s].value === n) {
                    t[s].selected = !0,
                    a && (t[s].defaultSelected = !0);
                    return
                }
                e !== null || t[s].disabled || (e = t[s])
            }
            e !== null && (e.selected = !0)
        }
    }
    function yf(t, e, n) {
        if (e != null && (e = "" + ze(e),
        e !== t.value && (t.value = e),
        n == null)) {
            t.defaultValue !== e && (t.defaultValue = e);
            return
        }
        t.defaultValue = n != null ? "" + ze(n) : ""
    }
    function gf(t, e, n, a) {
        if (e == null) {
            if (a != null) {
                if (n != null)
                    throw Error(r(92));
                if (oe(a)) {
                    if (1 < a.length)
                        throw Error(r(93));
                    a = a[0]
                }
                n = a
            }
            n == null && (n = ""),
            e = n
        }
        n = ze(e),
        t.defaultValue = n,
        a = t.textContent,
        a === n && a !== "" && a !== null && (t.value = a),
        Tu(t)
    }
    function Ca(t, e) {
        if (e) {
            var n = t.firstChild;
            if (n && n === t.lastChild && n.nodeType === 3) {
                n.nodeValue = e;
                return
            }
        }
        t.textContent = e
    }
    var Ey = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
    function vf(t, e, n) {
        var a = e.indexOf("--") === 0;
        n == null || typeof n == "boolean" || n === "" ? a ? t.setProperty(e, "") : e === "float" ? t.cssFloat = "" : t[e] = "" : a ? t.setProperty(e, n) : typeof n != "number" || n === 0 || Ey.has(e) ? e === "float" ? t.cssFloat = n : t[e] = ("" + n).trim() : t[e] = n + "px"
    }
    function Sf(t, e, n) {
        if (e != null && typeof e != "object")
            throw Error(r(62));
        if (t = t.style,
        n != null) {
            for (var a in n)
                !n.hasOwnProperty(a) || e != null && e.hasOwnProperty(a) || (a.indexOf("--") === 0 ? t.setProperty(a, "") : a === "float" ? t.cssFloat = "" : t[a] = "");
            for (var s in e)
                a = e[s],
                e.hasOwnProperty(s) && n[s] !== a && vf(t, s, a)
        } else
            for (var o in e)
                e.hasOwnProperty(o) && vf(t, o, e[o])
    }
    function Au(t) {
        if (t.indexOf("-") === -1)
            return !1;
        switch (t) {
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
            return !0
        }
    }
    var My = new Map([["acceptCharset", "accept-charset"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"], ["crossOrigin", "crossorigin"], ["accentHeight", "accent-height"], ["alignmentBaseline", "alignment-baseline"], ["arabicForm", "arabic-form"], ["baselineShift", "baseline-shift"], ["capHeight", "cap-height"], ["clipPath", "clip-path"], ["clipRule", "clip-rule"], ["colorInterpolation", "color-interpolation"], ["colorInterpolationFilters", "color-interpolation-filters"], ["colorProfile", "color-profile"], ["colorRendering", "color-rendering"], ["dominantBaseline", "dominant-baseline"], ["enableBackground", "enable-background"], ["fillOpacity", "fill-opacity"], ["fillRule", "fill-rule"], ["floodColor", "flood-color"], ["floodOpacity", "flood-opacity"], ["fontFamily", "font-family"], ["fontSize", "font-size"], ["fontSizeAdjust", "font-size-adjust"], ["fontStretch", "font-stretch"], ["fontStyle", "font-style"], ["fontVariant", "font-variant"], ["fontWeight", "font-weight"], ["glyphName", "glyph-name"], ["glyphOrientationHorizontal", "glyph-orientation-horizontal"], ["glyphOrientationVertical", "glyph-orientation-vertical"], ["horizAdvX", "horiz-adv-x"], ["horizOriginX", "horiz-origin-x"], ["imageRendering", "image-rendering"], ["letterSpacing", "letter-spacing"], ["lightingColor", "lighting-color"], ["markerEnd", "marker-end"], ["markerMid", "marker-mid"], ["markerStart", "marker-start"], ["overlinePosition", "overline-position"], ["overlineThickness", "overline-thickness"], ["paintOrder", "paint-order"], ["panose-1", "panose-1"], ["pointerEvents", "pointer-events"], ["renderingIntent", "rendering-intent"], ["shapeRendering", "shape-rendering"], ["stopColor", "stop-color"], ["stopOpacity", "stop-opacity"], ["strikethroughPosition", "strikethrough-position"], ["strikethroughThickness", "strikethrough-thickness"], ["strokeDasharray", "stroke-dasharray"], ["strokeDashoffset", "stroke-dashoffset"], ["strokeLinecap", "stroke-linecap"], ["strokeLinejoin", "stroke-linejoin"], ["strokeMiterlimit", "stroke-miterlimit"], ["strokeOpacity", "stroke-opacity"], ["strokeWidth", "stroke-width"], ["textAnchor", "text-anchor"], ["textDecoration", "text-decoration"], ["textRendering", "text-rendering"], ["transformOrigin", "transform-origin"], ["underlinePosition", "underline-position"], ["underlineThickness", "underline-thickness"], ["unicodeBidi", "unicode-bidi"], ["unicodeRange", "unicode-range"], ["unitsPerEm", "units-per-em"], ["vAlphabetic", "v-alphabetic"], ["vHanging", "v-hanging"], ["vIdeographic", "v-ideographic"], ["vMathematical", "v-mathematical"], ["vectorEffect", "vector-effect"], ["vertAdvY", "vert-adv-y"], ["vertOriginX", "vert-origin-x"], ["vertOriginY", "vert-origin-y"], ["wordSpacing", "word-spacing"], ["writingMode", "writing-mode"], ["xmlnsXlink", "xmlns:xlink"], ["xHeight", "x-height"]])
      , Dy = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
    function Bl(t) {
        return Dy.test("" + t) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : t
    }
    function tn() {}
    var Eu = null;
    function Mu(t) {
        return t = t.target || t.srcElement || window,
        t.correspondingUseElement && (t = t.correspondingUseElement),
        t.nodeType === 3 ? t.parentNode : t
    }
    var Oa = null
      , Na = null;
    function Tf(t) {
        var e = Ea(t);
        if (e && (t = e.stateNode)) {
            var n = t[re] || null;
            t: switch (t = e.stateNode,
            e.type) {
            case "input":
                if (bu(t, n.value, n.defaultValue, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name),
                e = n.name,
                n.type === "radio" && e != null) {
                    for (n = t; n.parentNode; )
                        n = n.parentNode;
                    for (n = n.querySelectorAll('input[name="' + Ce("" + e) + '"][type="radio"]'),
                    e = 0; e < n.length; e++) {
                        var a = n[e];
                        if (a !== t && a.form === t.form) {
                            var s = a[re] || null;
                            if (!s)
                                throw Error(r(90));
                            bu(a, s.value, s.defaultValue, s.defaultValue, s.checked, s.defaultChecked, s.type, s.name)
                        }
                    }
                    for (e = 0; e < n.length; e++)
                        a = n[e],
                        a.form === t.form && mf(a)
                }
                break t;
            case "textarea":
                yf(t, n.value, n.defaultValue);
                break t;
            case "select":
                e = n.value,
                e != null && za(t, !!n.multiple, e, !1)
            }
        }
    }
    var Du = !1;
    function bf(t, e, n) {
        if (Du)
            return t(e, n);
        Du = !0;
        try {
            var a = t(e);
            return a
        } finally {
            if (Du = !1,
            (Oa !== null || Na !== null) && (As(),
            Oa && (e = Oa,
            t = Na,
            Na = Oa = null,
            Tf(e),
            t)))
                for (e = 0; e < t.length; e++)
                    Tf(t[e])
        }
    }
    function xi(t, e) {
        var n = t.stateNode;
        if (n === null)
            return null;
        var a = n[re] || null;
        if (a === null)
            return null;
        n = a[e];
        t: switch (e) {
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
            (a = !a.disabled) || (t = t.type,
            a = !(t === "button" || t === "input" || t === "select" || t === "textarea")),
            t = !a;
            break t;
        default:
            t = !1
        }
        if (t)
            return null;
        if (n && typeof n != "function")
            throw Error(r(231, e, typeof n));
        return n
    }
    var en = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u")
      , zu = !1;
    if (en)
        try {
            var Ai = {};
            Object.defineProperty(Ai, "passive", {
                get: function() {
                    zu = !0
                }
            }),
            window.addEventListener("test", Ai, Ai),
            window.removeEventListener("test", Ai, Ai)
        } catch {
            zu = !1
        }
    var xn = null
      , Cu = null
      , Ll = null;
    function xf() {
        if (Ll)
            return Ll;
        var t, e = Cu, n = e.length, a, s = "value"in xn ? xn.value : xn.textContent, o = s.length;
        for (t = 0; t < n && e[t] === s[t]; t++)
            ;
        var f = n - t;
        for (a = 1; a <= f && e[n - a] === s[o - a]; a++)
            ;
        return Ll = s.slice(t, 1 < a ? 1 - a : void 0)
    }
    function Hl(t) {
        var e = t.keyCode;
        return "charCode"in t ? (t = t.charCode,
        t === 0 && e === 13 && (t = 13)) : t = e,
        t === 10 && (t = 13),
        32 <= t || t === 13 ? t : 0
    }
    function wl() {
        return !0
    }
    function Af() {
        return !1
    }
    function ce(t) {
        function e(n, a, s, o, f) {
            this._reactName = n,
            this._targetInst = s,
            this.type = a,
            this.nativeEvent = o,
            this.target = f,
            this.currentTarget = null;
            for (var m in t)
                t.hasOwnProperty(m) && (n = t[m],
                this[m] = n ? n(o) : o[m]);
            return this.isDefaultPrevented = (o.defaultPrevented != null ? o.defaultPrevented : o.returnValue === !1) ? wl : Af,
            this.isPropagationStopped = Af,
            this
        }
        return S(e.prototype, {
            preventDefault: function() {
                this.defaultPrevented = !0;
                var n = this.nativeEvent;
                n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1),
                this.isDefaultPrevented = wl)
            },
            stopPropagation: function() {
                var n = this.nativeEvent;
                n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0),
                this.isPropagationStopped = wl)
            },
            persist: function() {},
            isPersistent: wl
        }),
        e
    }
    var ta = {
        eventPhase: 0,
        bubbles: 0,
        cancelable: 0,
        timeStamp: function(t) {
            return t.timeStamp || Date.now()
        },
        defaultPrevented: 0,
        isTrusted: 0
    }, Yl = ce(ta), Ei = S({}, ta, {
        view: 0,
        detail: 0
    }), zy = ce(Ei), Ou, Nu, Mi, ql = S({}, Ei, {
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
        getModifierState: ju,
        button: 0,
        buttons: 0,
        relatedTarget: function(t) {
            return t.relatedTarget === void 0 ? t.fromElement === t.srcElement ? t.toElement : t.fromElement : t.relatedTarget
        },
        movementX: function(t) {
            return "movementX"in t ? t.movementX : (t !== Mi && (Mi && t.type === "mousemove" ? (Ou = t.screenX - Mi.screenX,
            Nu = t.screenY - Mi.screenY) : Nu = Ou = 0,
            Mi = t),
            Ou)
        },
        movementY: function(t) {
            return "movementY"in t ? t.movementY : Nu
        }
    }), Ef = ce(ql), Cy = S({}, ql, {
        dataTransfer: 0
    }), Oy = ce(Cy), Ny = S({}, Ei, {
        relatedTarget: 0
    }), Ru = ce(Ny), Ry = S({}, ta, {
        animationName: 0,
        elapsedTime: 0,
        pseudoElement: 0
    }), jy = ce(Ry), Vy = S({}, ta, {
        clipboardData: function(t) {
            return "clipboardData"in t ? t.clipboardData : window.clipboardData
        }
    }), _y = ce(Vy), Uy = S({}, ta, {
        data: 0
    }), Mf = ce(Uy), By = {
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
        MozPrintableKey: "Unidentified"
    }, Ly = {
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
        224: "Meta"
    }, Hy = {
        Alt: "altKey",
        Control: "ctrlKey",
        Meta: "metaKey",
        Shift: "shiftKey"
    };
    function wy(t) {
        var e = this.nativeEvent;
        return e.getModifierState ? e.getModifierState(t) : (t = Hy[t]) ? !!e[t] : !1
    }
    function ju() {
        return wy
    }
    var Yy = S({}, Ei, {
        key: function(t) {
            if (t.key) {
                var e = By[t.key] || t.key;
                if (e !== "Unidentified")
                    return e
            }
            return t.type === "keypress" ? (t = Hl(t),
            t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? Ly[t.keyCode] || "Unidentified" : ""
        },
        code: 0,
        location: 0,
        ctrlKey: 0,
        shiftKey: 0,
        altKey: 0,
        metaKey: 0,
        repeat: 0,
        locale: 0,
        getModifierState: ju,
        charCode: function(t) {
            return t.type === "keypress" ? Hl(t) : 0
        },
        keyCode: function(t) {
            return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0
        },
        which: function(t) {
            return t.type === "keypress" ? Hl(t) : t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0
        }
    })
      , qy = ce(Yy)
      , Gy = S({}, ql, {
        pointerId: 0,
        width: 0,
        height: 0,
        pressure: 0,
        tangentialPressure: 0,
        tiltX: 0,
        tiltY: 0,
        twist: 0,
        pointerType: 0,
        isPrimary: 0
    })
      , Df = ce(Gy)
      , Xy = S({}, Ei, {
        touches: 0,
        targetTouches: 0,
        changedTouches: 0,
        altKey: 0,
        metaKey: 0,
        ctrlKey: 0,
        shiftKey: 0,
        getModifierState: ju
    })
      , Qy = ce(Xy)
      , Zy = S({}, ta, {
        propertyName: 0,
        elapsedTime: 0,
        pseudoElement: 0
    })
      , Ky = ce(Zy)
      , Jy = S({}, ql, {
        deltaX: function(t) {
            return "deltaX"in t ? t.deltaX : "wheelDeltaX"in t ? -t.wheelDeltaX : 0
        },
        deltaY: function(t) {
            return "deltaY"in t ? t.deltaY : "wheelDeltaY"in t ? -t.wheelDeltaY : "wheelDelta"in t ? -t.wheelDelta : 0
        },
        deltaZ: 0,
        deltaMode: 0
    })
      , Fy = ce(Jy)
      , ky = S({}, ta, {
        newState: 0,
        oldState: 0
    })
      , Py = ce(ky)
      , Wy = [9, 13, 27, 32]
      , Vu = en && "CompositionEvent"in window
      , Di = null;
    en && "documentMode"in document && (Di = document.documentMode);
    var $y = en && "TextEvent"in window && !Di
      , zf = en && (!Vu || Di && 8 < Di && 11 >= Di)
      , Cf = " "
      , Of = !1;
    function Nf(t, e) {
        switch (t) {
        case "keyup":
            return Wy.indexOf(e.keyCode) !== -1;
        case "keydown":
            return e.keyCode !== 229;
        case "keypress":
        case "mousedown":
        case "focusout":
            return !0;
        default:
            return !1
        }
    }
    function Rf(t) {
        return t = t.detail,
        typeof t == "object" && "data"in t ? t.data : null
    }
    var Ra = !1;
    function Iy(t, e) {
        switch (t) {
        case "compositionend":
            return Rf(e);
        case "keypress":
            return e.which !== 32 ? null : (Of = !0,
            Cf);
        case "textInput":
            return t = e.data,
            t === Cf && Of ? null : t;
        default:
            return null
        }
    }
    function tg(t, e) {
        if (Ra)
            return t === "compositionend" || !Vu && Nf(t, e) ? (t = xf(),
            Ll = Cu = xn = null,
            Ra = !1,
            t) : null;
        switch (t) {
        case "paste":
            return null;
        case "keypress":
            if (!(e.ctrlKey || e.altKey || e.metaKey) || e.ctrlKey && e.altKey) {
                if (e.char && 1 < e.char.length)
                    return e.char;
                if (e.which)
                    return String.fromCharCode(e.which)
            }
            return null;
        case "compositionend":
            return zf && e.locale !== "ko" ? null : e.data;
        default:
            return null
        }
    }
    var eg = {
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
        week: !0
    };
    function jf(t) {
        var e = t && t.nodeName && t.nodeName.toLowerCase();
        return e === "input" ? !!eg[t.type] : e === "textarea"
    }
    function Vf(t, e, n, a) {
        Oa ? Na ? Na.push(a) : Na = [a] : Oa = a,
        e = Ns(e, "onChange"),
        0 < e.length && (n = new Yl("onChange","change",null,n,a),
        t.push({
            event: n,
            listeners: e
        }))
    }
    var zi = null
      , Ci = null;
    function ng(t) {
        pm(t, 0)
    }
    function Gl(t) {
        var e = bi(t);
        if (mf(e))
            return t
    }
    function _f(t, e) {
        if (t === "change")
            return e
    }
    var Uf = !1;
    if (en) {
        var _u;
        if (en) {
            var Uu = "oninput"in document;
            if (!Uu) {
                var Bf = document.createElement("div");
                Bf.setAttribute("oninput", "return;"),
                Uu = typeof Bf.oninput == "function"
            }
            _u = Uu
        } else
            _u = !1;
        Uf = _u && (!document.documentMode || 9 < document.documentMode)
    }
    function Lf() {
        zi && (zi.detachEvent("onpropertychange", Hf),
        Ci = zi = null)
    }
    function Hf(t) {
        if (t.propertyName === "value" && Gl(Ci)) {
            var e = [];
            Vf(e, Ci, t, Mu(t)),
            bf(ng, e)
        }
    }
    function ag(t, e, n) {
        t === "focusin" ? (Lf(),
        zi = e,
        Ci = n,
        zi.attachEvent("onpropertychange", Hf)) : t === "focusout" && Lf()
    }
    function ig(t) {
        if (t === "selectionchange" || t === "keyup" || t === "keydown")
            return Gl(Ci)
    }
    function lg(t, e) {
        if (t === "click")
            return Gl(e)
    }
    function sg(t, e) {
        if (t === "input" || t === "change")
            return Gl(e)
    }
    function ug(t, e) {
        return t === e && (t !== 0 || 1 / t === 1 / e) || t !== t && e !== e
    }
    var Se = typeof Object.is == "function" ? Object.is : ug;
    function Oi(t, e) {
        if (Se(t, e))
            return !0;
        if (typeof t != "object" || t === null || typeof e != "object" || e === null)
            return !1;
        var n = Object.keys(t)
          , a = Object.keys(e);
        if (n.length !== a.length)
            return !1;
        for (a = 0; a < n.length; a++) {
            var s = n[a];
            if (!hu.call(e, s) || !Se(t[s], e[s]))
                return !1
        }
        return !0
    }
    function wf(t) {
        for (; t && t.firstChild; )
            t = t.firstChild;
        return t
    }
    function Yf(t, e) {
        var n = wf(t);
        t = 0;
        for (var a; n; ) {
            if (n.nodeType === 3) {
                if (a = t + n.textContent.length,
                t <= e && a >= e)
                    return {
                        node: n,
                        offset: e - t
                    };
                t = a
            }
            t: {
                for (; n; ) {
                    if (n.nextSibling) {
                        n = n.nextSibling;
                        break t
                    }
                    n = n.parentNode
                }
                n = void 0
            }
            n = wf(n)
        }
    }
    function qf(t, e) {
        return t && e ? t === e ? !0 : t && t.nodeType === 3 ? !1 : e && e.nodeType === 3 ? qf(t, e.parentNode) : "contains"in t ? t.contains(e) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(e) & 16) : !1 : !1
    }
    function Gf(t) {
        t = t != null && t.ownerDocument != null && t.ownerDocument.defaultView != null ? t.ownerDocument.defaultView : window;
        for (var e = Ul(t.document); e instanceof t.HTMLIFrameElement; ) {
            try {
                var n = typeof e.contentWindow.location.href == "string"
            } catch {
                n = !1
            }
            if (n)
                t = e.contentWindow;
            else
                break;
            e = Ul(t.document)
        }
        return e
    }
    function Bu(t) {
        var e = t && t.nodeName && t.nodeName.toLowerCase();
        return e && (e === "input" && (t.type === "text" || t.type === "search" || t.type === "tel" || t.type === "url" || t.type === "password") || e === "textarea" || t.contentEditable === "true")
    }
    var og = en && "documentMode"in document && 11 >= document.documentMode
      , ja = null
      , Lu = null
      , Ni = null
      , Hu = !1;
    function Xf(t, e, n) {
        var a = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
        Hu || ja == null || ja !== Ul(a) || (a = ja,
        "selectionStart"in a && Bu(a) ? a = {
            start: a.selectionStart,
            end: a.selectionEnd
        } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(),
        a = {
            anchorNode: a.anchorNode,
            anchorOffset: a.anchorOffset,
            focusNode: a.focusNode,
            focusOffset: a.focusOffset
        }),
        Ni && Oi(Ni, a) || (Ni = a,
        a = Ns(Lu, "onSelect"),
        0 < a.length && (e = new Yl("onSelect","select",null,e,n),
        t.push({
            event: e,
            listeners: a
        }),
        e.target = ja)))
    }
    function ea(t, e) {
        var n = {};
        return n[t.toLowerCase()] = e.toLowerCase(),
        n["Webkit" + t] = "webkit" + e,
        n["Moz" + t] = "moz" + e,
        n
    }
    var Va = {
        animationend: ea("Animation", "AnimationEnd"),
        animationiteration: ea("Animation", "AnimationIteration"),
        animationstart: ea("Animation", "AnimationStart"),
        transitionrun: ea("Transition", "TransitionRun"),
        transitionstart: ea("Transition", "TransitionStart"),
        transitioncancel: ea("Transition", "TransitionCancel"),
        transitionend: ea("Transition", "TransitionEnd")
    }
      , wu = {}
      , Qf = {};
    en && (Qf = document.createElement("div").style,
    "AnimationEvent"in window || (delete Va.animationend.animation,
    delete Va.animationiteration.animation,
    delete Va.animationstart.animation),
    "TransitionEvent"in window || delete Va.transitionend.transition);
    function na(t) {
        if (wu[t])
            return wu[t];
        if (!Va[t])
            return t;
        var e = Va[t], n;
        for (n in e)
            if (e.hasOwnProperty(n) && n in Qf)
                return wu[t] = e[n];
        return t
    }
    var Zf = na("animationend")
      , Kf = na("animationiteration")
      , Jf = na("animationstart")
      , rg = na("transitionrun")
      , cg = na("transitionstart")
      , fg = na("transitioncancel")
      , Ff = na("transitionend")
      , kf = new Map
      , Yu = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
    Yu.push("scrollEnd");
    function Ye(t, e) {
        kf.set(t, e),
        In(e, [t])
    }
    var Xl = typeof reportError == "function" ? reportError : function(t) {
        if (typeof window == "object" && typeof window.ErrorEvent == "function") {
            var e = new window.ErrorEvent("error",{
                bubbles: !0,
                cancelable: !0,
                message: typeof t == "object" && t !== null && typeof t.message == "string" ? String(t.message) : String(t),
                error: t
            });
            if (!window.dispatchEvent(e))
                return
        } else if (typeof process == "object" && typeof process.emit == "function") {
            process.emit("uncaughtException", t);
            return
        }
        console.error(t)
    }
      , Oe = []
      , _a = 0
      , qu = 0;
    function Ql() {
        for (var t = _a, e = qu = _a = 0; e < t; ) {
            var n = Oe[e];
            Oe[e++] = null;
            var a = Oe[e];
            Oe[e++] = null;
            var s = Oe[e];
            Oe[e++] = null;
            var o = Oe[e];
            if (Oe[e++] = null,
            a !== null && s !== null) {
                var f = a.pending;
                f === null ? s.next = s : (s.next = f.next,
                f.next = s),
                a.pending = s
            }
            o !== 0 && Pf(n, s, o)
        }
    }
    function Zl(t, e, n, a) {
        Oe[_a++] = t,
        Oe[_a++] = e,
        Oe[_a++] = n,
        Oe[_a++] = a,
        qu |= a,
        t.lanes |= a,
        t = t.alternate,
        t !== null && (t.lanes |= a)
    }
    function Gu(t, e, n, a) {
        return Zl(t, e, n, a),
        Kl(t)
    }
    function aa(t, e) {
        return Zl(t, null, null, e),
        Kl(t)
    }
    function Pf(t, e, n) {
        t.lanes |= n;
        var a = t.alternate;
        a !== null && (a.lanes |= n);
        for (var s = !1, o = t.return; o !== null; )
            o.childLanes |= n,
            a = o.alternate,
            a !== null && (a.childLanes |= n),
            o.tag === 22 && (t = o.stateNode,
            t === null || t._visibility & 1 || (s = !0)),
            t = o,
            o = o.return;
        return t.tag === 3 ? (o = t.stateNode,
        s && e !== null && (s = 31 - ve(n),
        t = o.hiddenUpdates,
        a = t[s],
        a === null ? t[s] = [e] : a.push(e),
        e.lane = n | 536870912),
        o) : null
    }
    function Kl(t) {
        if (50 < $i)
            throw $i = 0,
            $o = null,
            Error(r(185));
        for (var e = t.return; e !== null; )
            t = e,
            e = t.return;
        return t.tag === 3 ? t.stateNode : null
    }
    var Ua = {};
    function hg(t, e, n, a) {
        this.tag = t,
        this.key = n,
        this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null,
        this.index = 0,
        this.refCleanup = this.ref = null,
        this.pendingProps = e,
        this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null,
        this.mode = a,
        this.subtreeFlags = this.flags = 0,
        this.deletions = null,
        this.childLanes = this.lanes = 0,
        this.alternate = null
    }
    function Te(t, e, n, a) {
        return new hg(t,e,n,a)
    }
    function Xu(t) {
        return t = t.prototype,
        !(!t || !t.isReactComponent)
    }
    function nn(t, e) {
        var n = t.alternate;
        return n === null ? (n = Te(t.tag, e, t.key, t.mode),
        n.elementType = t.elementType,
        n.type = t.type,
        n.stateNode = t.stateNode,
        n.alternate = t,
        t.alternate = n) : (n.pendingProps = e,
        n.type = t.type,
        n.flags = 0,
        n.subtreeFlags = 0,
        n.deletions = null),
        n.flags = t.flags & 65011712,
        n.childLanes = t.childLanes,
        n.lanes = t.lanes,
        n.child = t.child,
        n.memoizedProps = t.memoizedProps,
        n.memoizedState = t.memoizedState,
        n.updateQueue = t.updateQueue,
        e = t.dependencies,
        n.dependencies = e === null ? null : {
            lanes: e.lanes,
            firstContext: e.firstContext
        },
        n.sibling = t.sibling,
        n.index = t.index,
        n.ref = t.ref,
        n.refCleanup = t.refCleanup,
        n
    }
    function Wf(t, e) {
        t.flags &= 65011714;
        var n = t.alternate;
        return n === null ? (t.childLanes = 0,
        t.lanes = e,
        t.child = null,
        t.subtreeFlags = 0,
        t.memoizedProps = null,
        t.memoizedState = null,
        t.updateQueue = null,
        t.dependencies = null,
        t.stateNode = null) : (t.childLanes = n.childLanes,
        t.lanes = n.lanes,
        t.child = n.child,
        t.subtreeFlags = 0,
        t.deletions = null,
        t.memoizedProps = n.memoizedProps,
        t.memoizedState = n.memoizedState,
        t.updateQueue = n.updateQueue,
        t.type = n.type,
        e = n.dependencies,
        t.dependencies = e === null ? null : {
            lanes: e.lanes,
            firstContext: e.firstContext
        }),
        t
    }
    function Jl(t, e, n, a, s, o) {
        var f = 0;
        if (a = t,
        typeof t == "function")
            Xu(t) && (f = 1);
        else if (typeof t == "string")
            f = gv(t, n, K.current) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;
        else
            t: switch (t) {
            case Mt:
                return t = Te(31, n, e, s),
                t.elementType = Mt,
                t.lanes = o,
                t;
            case Y:
                return ia(n.children, s, o, e);
            case X:
                f = 8,
                s |= 24;
                break;
            case w:
                return t = Te(12, n, e, s | 2),
                t.elementType = w,
                t.lanes = o,
                t;
            case k:
                return t = Te(13, n, e, s),
                t.elementType = k,
                t.lanes = o,
                t;
            case lt:
                return t = Te(19, n, e, s),
                t.elementType = lt,
                t.lanes = o,
                t;
            default:
                if (typeof t == "object" && t !== null)
                    switch (t.$$typeof) {
                    case H:
                        f = 10;
                        break t;
                    case Z:
                        f = 9;
                        break t;
                    case et:
                        f = 11;
                        break t;
                    case P:
                        f = 14;
                        break t;
                    case $:
                        f = 16,
                        a = null;
                        break t
                    }
                f = 29,
                n = Error(r(130, t === null ? "null" : typeof t, "")),
                a = null
            }
        return e = Te(f, n, e, s),
        e.elementType = t,
        e.type = a,
        e.lanes = o,
        e
    }
    function ia(t, e, n, a) {
        return t = Te(7, t, a, e),
        t.lanes = n,
        t
    }
    function Qu(t, e, n) {
        return t = Te(6, t, null, e),
        t.lanes = n,
        t
    }
    function $f(t) {
        var e = Te(18, null, null, 0);
        return e.stateNode = t,
        e
    }
    function Zu(t, e, n) {
        return e = Te(4, t.children !== null ? t.children : [], t.key, e),
        e.lanes = n,
        e.stateNode = {
            containerInfo: t.containerInfo,
            pendingChildren: null,
            implementation: t.implementation
        },
        e
    }
    var If = new WeakMap;
    function Ne(t, e) {
        if (typeof t == "object" && t !== null) {
            var n = If.get(t);
            return n !== void 0 ? n : (e = {
                value: t,
                source: e,
                stack: Wc(e)
            },
            If.set(t, e),
            e)
        }
        return {
            value: t,
            source: e,
            stack: Wc(e)
        }
    }
    var Ba = []
      , La = 0
      , Fl = null
      , Ri = 0
      , Re = []
      , je = 0
      , An = null
      , Ze = 1
      , Ke = "";
    function an(t, e) {
        Ba[La++] = Ri,
        Ba[La++] = Fl,
        Fl = t,
        Ri = e
    }
    function th(t, e, n) {
        Re[je++] = Ze,
        Re[je++] = Ke,
        Re[je++] = An,
        An = t;
        var a = Ze;
        t = Ke;
        var s = 32 - ve(a) - 1;
        a &= ~(1 << s),
        n += 1;
        var o = 32 - ve(e) + s;
        if (30 < o) {
            var f = s - s % 5;
            o = (a & (1 << f) - 1).toString(32),
            a >>= f,
            s -= f,
            Ze = 1 << 32 - ve(e) + s | n << s | a,
            Ke = o + t
        } else
            Ze = 1 << o | n << s | a,
            Ke = t
    }
    function Ku(t) {
        t.return !== null && (an(t, 1),
        th(t, 1, 0))
    }
    function Ju(t) {
        for (; t === Fl; )
            Fl = Ba[--La],
            Ba[La] = null,
            Ri = Ba[--La],
            Ba[La] = null;
        for (; t === An; )
            An = Re[--je],
            Re[je] = null,
            Ke = Re[--je],
            Re[je] = null,
            Ze = Re[--je],
            Re[je] = null
    }
    function eh(t, e) {
        Re[je++] = Ze,
        Re[je++] = Ke,
        Re[je++] = An,
        Ze = e.id,
        Ke = e.overflow,
        An = t
    }
    var Pt = null
      , Dt = null
      , dt = !1
      , En = null
      , Ve = !1
      , Fu = Error(r(519));
    function Mn(t) {
        var e = Error(r(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", ""));
        throw ji(Ne(e, t)),
        Fu
    }
    function nh(t) {
        var e = t.stateNode
          , n = t.type
          , a = t.memoizedProps;
        switch (e[kt] = t,
        e[re] = a,
        n) {
        case "dialog":
            rt("cancel", e),
            rt("close", e);
            break;
        case "iframe":
        case "object":
        case "embed":
            rt("load", e);
            break;
        case "video":
        case "audio":
            for (n = 0; n < tl.length; n++)
                rt(tl[n], e);
            break;
        case "source":
            rt("error", e);
            break;
        case "img":
        case "image":
        case "link":
            rt("error", e),
            rt("load", e);
            break;
        case "details":
            rt("toggle", e);
            break;
        case "input":
            rt("invalid", e),
            pf(e, a.value, a.defaultValue, a.checked, a.defaultChecked, a.type, a.name, !0);
            break;
        case "select":
            rt("invalid", e);
            break;
        case "textarea":
            rt("invalid", e),
            gf(e, a.value, a.defaultValue, a.children)
        }
        n = a.children,
        typeof n != "string" && typeof n != "number" && typeof n != "bigint" || e.textContent === "" + n || a.suppressHydrationWarning === !0 || Sm(e.textContent, n) ? (a.popover != null && (rt("beforetoggle", e),
        rt("toggle", e)),
        a.onScroll != null && rt("scroll", e),
        a.onScrollEnd != null && rt("scrollend", e),
        a.onClick != null && (e.onclick = tn),
        e = !0) : e = !1,
        e || Mn(t, !0)
    }
    function ah(t) {
        for (Pt = t.return; Pt; )
            switch (Pt.tag) {
            case 5:
            case 31:
            case 13:
                Ve = !1;
                return;
            case 27:
            case 3:
                Ve = !0;
                return;
            default:
                Pt = Pt.return
            }
    }
    function Ha(t) {
        if (t !== Pt)
            return !1;
        if (!dt)
            return ah(t),
            dt = !0,
            !1;
        var e = t.tag, n;
        if ((n = e !== 3 && e !== 27) && ((n = e === 5) && (n = t.type,
        n = !(n !== "form" && n !== "button") || dr(t.type, t.memoizedProps)),
        n = !n),
        n && Dt && Mn(t),
        ah(t),
        e === 13) {
            if (t = t.memoizedState,
            t = t !== null ? t.dehydrated : null,
            !t)
                throw Error(r(317));
            Dt = Cm(t)
        } else if (e === 31) {
            if (t = t.memoizedState,
            t = t !== null ? t.dehydrated : null,
            !t)
                throw Error(r(317));
            Dt = Cm(t)
        } else
            e === 27 ? (e = Dt,
            wn(t.type) ? (t = vr,
            vr = null,
            Dt = t) : Dt = e) : Dt = Pt ? Ue(t.stateNode.nextSibling) : null;
        return !0
    }
    function la() {
        Dt = Pt = null,
        dt = !1
    }
    function ku() {
        var t = En;
        return t !== null && (me === null ? me = t : me.push.apply(me, t),
        En = null),
        t
    }
    function ji(t) {
        En === null ? En = [t] : En.push(t)
    }
    var Pu = x(null)
      , sa = null
      , ln = null;
    function Dn(t, e, n) {
        q(Pu, e._currentValue),
        e._currentValue = n
    }
    function sn(t) {
        t._currentValue = Pu.current,
        U(Pu)
    }
    function Wu(t, e, n) {
        for (; t !== null; ) {
            var a = t.alternate;
            if ((t.childLanes & e) !== e ? (t.childLanes |= e,
            a !== null && (a.childLanes |= e)) : a !== null && (a.childLanes & e) !== e && (a.childLanes |= e),
            t === n)
                break;
            t = t.return
        }
    }
    function $u(t, e, n, a) {
        var s = t.child;
        for (s !== null && (s.return = t); s !== null; ) {
            var o = s.dependencies;
            if (o !== null) {
                var f = s.child;
                o = o.firstContext;
                t: for (; o !== null; ) {
                    var m = o;
                    o = s;
                    for (var T = 0; T < e.length; T++)
                        if (m.context === e[T]) {
                            o.lanes |= n,
                            m = o.alternate,
                            m !== null && (m.lanes |= n),
                            Wu(o.return, n, t),
                            a || (f = null);
                            break t
                        }
                    o = m.next
                }
            } else if (s.tag === 18) {
                if (f = s.return,
                f === null)
                    throw Error(r(341));
                f.lanes |= n,
                o = f.alternate,
                o !== null && (o.lanes |= n),
                Wu(f, n, t),
                f = null
            } else
                f = s.child;
            if (f !== null)
                f.return = s;
            else
                for (f = s; f !== null; ) {
                    if (f === t) {
                        f = null;
                        break
                    }
                    if (s = f.sibling,
                    s !== null) {
                        s.return = f.return,
                        f = s;
                        break
                    }
                    f = f.return
                }
            s = f
        }
    }
    function wa(t, e, n, a) {
        t = null;
        for (var s = e, o = !1; s !== null; ) {
            if (!o) {
                if ((s.flags & 524288) !== 0)
                    o = !0;
                else if ((s.flags & 262144) !== 0)
                    break
            }
            if (s.tag === 10) {
                var f = s.alternate;
                if (f === null)
                    throw Error(r(387));
                if (f = f.memoizedProps,
                f !== null) {
                    var m = s.type;
                    Se(s.pendingProps.value, f.value) || (t !== null ? t.push(m) : t = [m])
                }
            } else if (s === vt.current) {
                if (f = s.alternate,
                f === null)
                    throw Error(r(387));
                f.memoizedState.memoizedState !== s.memoizedState.memoizedState && (t !== null ? t.push(ll) : t = [ll])
            }
            s = s.return
        }
        t !== null && $u(e, t, n, a),
        e.flags |= 262144
    }
    function kl(t) {
        for (t = t.firstContext; t !== null; ) {
            if (!Se(t.context._currentValue, t.memoizedValue))
                return !0;
            t = t.next
        }
        return !1
    }
    function ua(t) {
        sa = t,
        ln = null,
        t = t.dependencies,
        t !== null && (t.firstContext = null)
    }
    function Wt(t) {
        return ih(sa, t)
    }
    function Pl(t, e) {
        return sa === null && ua(t),
        ih(t, e)
    }
    function ih(t, e) {
        var n = e._currentValue;
        if (e = {
            context: e,
            memoizedValue: n,
            next: null
        },
        ln === null) {
            if (t === null)
                throw Error(r(308));
            ln = e,
            t.dependencies = {
                lanes: 0,
                firstContext: e
            },
            t.flags |= 524288
        } else
            ln = ln.next = e;
        return n
    }
    var dg = typeof AbortController < "u" ? AbortController : function() {
        var t = []
          , e = this.signal = {
            aborted: !1,
            addEventListener: function(n, a) {
                t.push(a)
            }
        };
        this.abort = function() {
            e.aborted = !0,
            t.forEach(function(n) {
                return n()
            })
        }
    }
      , mg = i.unstable_scheduleCallback
      , pg = i.unstable_NormalPriority
      , Lt = {
        $$typeof: H,
        Consumer: null,
        Provider: null,
        _currentValue: null,
        _currentValue2: null,
        _threadCount: 0
    };
    function Iu() {
        return {
            controller: new dg,
            data: new Map,
            refCount: 0
        }
    }
    function Vi(t) {
        t.refCount--,
        t.refCount === 0 && mg(pg, function() {
            t.controller.abort()
        })
    }
    var _i = null
      , to = 0
      , Ya = 0
      , qa = null;
    function yg(t, e) {
        if (_i === null) {
            var n = _i = [];
            to = 0,
            Ya = ir(),
            qa = {
                status: "pending",
                value: void 0,
                then: function(a) {
                    n.push(a)
                }
            }
        }
        return to++,
        e.then(lh, lh),
        e
    }
    function lh() {
        if (--to === 0 && _i !== null) {
            qa !== null && (qa.status = "fulfilled");
            var t = _i;
            _i = null,
            Ya = 0,
            qa = null;
            for (var e = 0; e < t.length; e++)
                (0,
                t[e])()
        }
    }
    function gg(t, e) {
        var n = []
          , a = {
            status: "pending",
            value: null,
            reason: null,
            then: function(s) {
                n.push(s)
            }
        };
        return t.then(function() {
            a.status = "fulfilled",
            a.value = e;
            for (var s = 0; s < n.length; s++)
                (0,
                n[s])(e)
        }, function(s) {
            for (a.status = "rejected",
            a.reason = s,
            s = 0; s < n.length; s++)
                (0,
                n[s])(void 0)
        }),
        a
    }
    var sh = R.S;
    R.S = function(t, e) {
        Xd = ye(),
        typeof e == "object" && e !== null && typeof e.then == "function" && yg(t, e),
        sh !== null && sh(t, e)
    }
    ;
    var oa = x(null);
    function eo() {
        var t = oa.current;
        return t !== null ? t : Et.pooledCache
    }
    function Wl(t, e) {
        e === null ? q(oa, oa.current) : q(oa, e.pool)
    }
    function uh() {
        var t = eo();
        return t === null ? null : {
            parent: Lt._currentValue,
            pool: t
        }
    }
    var Ga = Error(r(460))
      , no = Error(r(474))
      , $l = Error(r(542))
      , Il = {
        then: function() {}
    };
    function oh(t) {
        return t = t.status,
        t === "fulfilled" || t === "rejected"
    }
    function rh(t, e, n) {
        switch (n = t[n],
        n === void 0 ? t.push(e) : n !== e && (e.then(tn, tn),
        e = n),
        e.status) {
        case "fulfilled":
            return e.value;
        case "rejected":
            throw t = e.reason,
            fh(t),
            t;
        default:
            if (typeof e.status == "string")
                e.then(tn, tn);
            else {
                if (t = Et,
                t !== null && 100 < t.shellSuspendCounter)
                    throw Error(r(482));
                t = e,
                t.status = "pending",
                t.then(function(a) {
                    if (e.status === "pending") {
                        var s = e;
                        s.status = "fulfilled",
                        s.value = a
                    }
                }, function(a) {
                    if (e.status === "pending") {
                        var s = e;
                        s.status = "rejected",
                        s.reason = a
                    }
                })
            }
            switch (e.status) {
            case "fulfilled":
                return e.value;
            case "rejected":
                throw t = e.reason,
                fh(t),
                t
            }
            throw ca = e,
            Ga
        }
    }
    function ra(t) {
        try {
            var e = t._init;
            return e(t._payload)
        } catch (n) {
            throw n !== null && typeof n == "object" && typeof n.then == "function" ? (ca = n,
            Ga) : n
        }
    }
    var ca = null;
    function ch() {
        if (ca === null)
            throw Error(r(459));
        var t = ca;
        return ca = null,
        t
    }
    function fh(t) {
        if (t === Ga || t === $l)
            throw Error(r(483))
    }
    var Xa = null
      , Ui = 0;
    function ts(t) {
        var e = Ui;
        return Ui += 1,
        Xa === null && (Xa = []),
        rh(Xa, t, e)
    }
    function Bi(t, e) {
        e = e.props.ref,
        t.ref = e !== void 0 ? e : null
    }
    function es(t, e) {
        throw e.$$typeof === M ? Error(r(525)) : (t = Object.prototype.toString.call(e),
        Error(r(31, t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t)))
    }
    function hh(t) {
        function e(E, b) {
            if (t) {
                var D = E.deletions;
                D === null ? (E.deletions = [b],
                E.flags |= 16) : D.push(b)
            }
        }
        function n(E, b) {
            if (!t)
                return null;
            for (; b !== null; )
                e(E, b),
                b = b.sibling;
            return null
        }
        function a(E) {
            for (var b = new Map; E !== null; )
                E.key !== null ? b.set(E.key, E) : b.set(E.index, E),
                E = E.sibling;
            return b
        }
        function s(E, b) {
            return E = nn(E, b),
            E.index = 0,
            E.sibling = null,
            E
        }
        function o(E, b, D) {
            return E.index = D,
            t ? (D = E.alternate,
            D !== null ? (D = D.index,
            D < b ? (E.flags |= 67108866,
            b) : D) : (E.flags |= 67108866,
            b)) : (E.flags |= 1048576,
            b)
        }
        function f(E) {
            return t && E.alternate === null && (E.flags |= 67108866),
            E
        }
        function m(E, b, D, j) {
            return b === null || b.tag !== 6 ? (b = Qu(D, E.mode, j),
            b.return = E,
            b) : (b = s(b, D),
            b.return = E,
            b)
        }
        function T(E, b, D, j) {
            var W = D.type;
            return W === Y ? N(E, b, D.props.children, j, D.key) : b !== null && (b.elementType === W || typeof W == "object" && W !== null && W.$$typeof === $ && ra(W) === b.type) ? (b = s(b, D.props),
            Bi(b, D),
            b.return = E,
            b) : (b = Jl(D.type, D.key, D.props, null, E.mode, j),
            Bi(b, D),
            b.return = E,
            b)
        }
        function z(E, b, D, j) {
            return b === null || b.tag !== 4 || b.stateNode.containerInfo !== D.containerInfo || b.stateNode.implementation !== D.implementation ? (b = Zu(D, E.mode, j),
            b.return = E,
            b) : (b = s(b, D.children || []),
            b.return = E,
            b)
        }
        function N(E, b, D, j, W) {
            return b === null || b.tag !== 7 ? (b = ia(D, E.mode, j, W),
            b.return = E,
            b) : (b = s(b, D),
            b.return = E,
            b)
        }
        function V(E, b, D) {
            if (typeof b == "string" && b !== "" || typeof b == "number" || typeof b == "bigint")
                return b = Qu("" + b, E.mode, D),
                b.return = E,
                b;
            if (typeof b == "object" && b !== null) {
                switch (b.$$typeof) {
                case _:
                    return D = Jl(b.type, b.key, b.props, null, E.mode, D),
                    Bi(D, b),
                    D.return = E,
                    D;
                case L:
                    return b = Zu(b, E.mode, D),
                    b.return = E,
                    b;
                case $:
                    return b = ra(b),
                    V(E, b, D)
                }
                if (oe(b) || Ft(b))
                    return b = ia(b, E.mode, D, null),
                    b.return = E,
                    b;
                if (typeof b.then == "function")
                    return V(E, ts(b), D);
                if (b.$$typeof === H)
                    return V(E, Pl(E, b), D);
                es(E, b)
            }
            return null
        }
        function C(E, b, D, j) {
            var W = b !== null ? b.key : null;
            if (typeof D == "string" && D !== "" || typeof D == "number" || typeof D == "bigint")
                return W !== null ? null : m(E, b, "" + D, j);
            if (typeof D == "object" && D !== null) {
                switch (D.$$typeof) {
                case _:
                    return D.key === W ? T(E, b, D, j) : null;
                case L:
                    return D.key === W ? z(E, b, D, j) : null;
                case $:
                    return D = ra(D),
                    C(E, b, D, j)
                }
                if (oe(D) || Ft(D))
                    return W !== null ? null : N(E, b, D, j, null);
                if (typeof D.then == "function")
                    return C(E, b, ts(D), j);
                if (D.$$typeof === H)
                    return C(E, b, Pl(E, D), j);
                es(E, D)
            }
            return null
        }
        function O(E, b, D, j, W) {
            if (typeof j == "string" && j !== "" || typeof j == "number" || typeof j == "bigint")
                return E = E.get(D) || null,
                m(b, E, "" + j, W);
            if (typeof j == "object" && j !== null) {
                switch (j.$$typeof) {
                case _:
                    return E = E.get(j.key === null ? D : j.key) || null,
                    T(b, E, j, W);
                case L:
                    return E = E.get(j.key === null ? D : j.key) || null,
                    z(b, E, j, W);
                case $:
                    return j = ra(j),
                    O(E, b, D, j, W)
                }
                if (oe(j) || Ft(j))
                    return E = E.get(D) || null,
                    N(b, E, j, W, null);
                if (typeof j.then == "function")
                    return O(E, b, D, ts(j), W);
                if (j.$$typeof === H)
                    return O(E, b, D, Pl(b, j), W);
                es(b, j)
            }
            return null
        }
        function Q(E, b, D, j) {
            for (var W = null, pt = null, F = b, st = b = 0, ht = null; F !== null && st < D.length; st++) {
                F.index > st ? (ht = F,
                F = null) : ht = F.sibling;
                var yt = C(E, F, D[st], j);
                if (yt === null) {
                    F === null && (F = ht);
                    break
                }
                t && F && yt.alternate === null && e(E, F),
                b = o(yt, b, st),
                pt === null ? W = yt : pt.sibling = yt,
                pt = yt,
                F = ht
            }
            if (st === D.length)
                return n(E, F),
                dt && an(E, st),
                W;
            if (F === null) {
                for (; st < D.length; st++)
                    F = V(E, D[st], j),
                    F !== null && (b = o(F, b, st),
                    pt === null ? W = F : pt.sibling = F,
                    pt = F);
                return dt && an(E, st),
                W
            }
            for (F = a(F); st < D.length; st++)
                ht = O(F, E, st, D[st], j),
                ht !== null && (t && ht.alternate !== null && F.delete(ht.key === null ? st : ht.key),
                b = o(ht, b, st),
                pt === null ? W = ht : pt.sibling = ht,
                pt = ht);
            return t && F.forEach(function(Qn) {
                return e(E, Qn)
            }),
            dt && an(E, st),
            W
        }
        function I(E, b, D, j) {
            if (D == null)
                throw Error(r(151));
            for (var W = null, pt = null, F = b, st = b = 0, ht = null, yt = D.next(); F !== null && !yt.done; st++,
            yt = D.next()) {
                F.index > st ? (ht = F,
                F = null) : ht = F.sibling;
                var Qn = C(E, F, yt.value, j);
                if (Qn === null) {
                    F === null && (F = ht);
                    break
                }
                t && F && Qn.alternate === null && e(E, F),
                b = o(Qn, b, st),
                pt === null ? W = Qn : pt.sibling = Qn,
                pt = Qn,
                F = ht
            }
            if (yt.done)
                return n(E, F),
                dt && an(E, st),
                W;
            if (F === null) {
                for (; !yt.done; st++,
                yt = D.next())
                    yt = V(E, yt.value, j),
                    yt !== null && (b = o(yt, b, st),
                    pt === null ? W = yt : pt.sibling = yt,
                    pt = yt);
                return dt && an(E, st),
                W
            }
            for (F = a(F); !yt.done; st++,
            yt = D.next())
                yt = O(F, E, st, yt.value, j),
                yt !== null && (t && yt.alternate !== null && F.delete(yt.key === null ? st : yt.key),
                b = o(yt, b, st),
                pt === null ? W = yt : pt.sibling = yt,
                pt = yt);
            return t && F.forEach(function(Cv) {
                return e(E, Cv)
            }),
            dt && an(E, st),
            W
        }
        function At(E, b, D, j) {
            if (typeof D == "object" && D !== null && D.type === Y && D.key === null && (D = D.props.children),
            typeof D == "object" && D !== null) {
                switch (D.$$typeof) {
                case _:
                    t: {
                        for (var W = D.key; b !== null; ) {
                            if (b.key === W) {
                                if (W = D.type,
                                W === Y) {
                                    if (b.tag === 7) {
                                        n(E, b.sibling),
                                        j = s(b, D.props.children),
                                        j.return = E,
                                        E = j;
                                        break t
                                    }
                                } else if (b.elementType === W || typeof W == "object" && W !== null && W.$$typeof === $ && ra(W) === b.type) {
                                    n(E, b.sibling),
                                    j = s(b, D.props),
                                    Bi(j, D),
                                    j.return = E,
                                    E = j;
                                    break t
                                }
                                n(E, b);
                                break
                            } else
                                e(E, b);
                            b = b.sibling
                        }
                        D.type === Y ? (j = ia(D.props.children, E.mode, j, D.key),
                        j.return = E,
                        E = j) : (j = Jl(D.type, D.key, D.props, null, E.mode, j),
                        Bi(j, D),
                        j.return = E,
                        E = j)
                    }
                    return f(E);
                case L:
                    t: {
                        for (W = D.key; b !== null; ) {
                            if (b.key === W)
                                if (b.tag === 4 && b.stateNode.containerInfo === D.containerInfo && b.stateNode.implementation === D.implementation) {
                                    n(E, b.sibling),
                                    j = s(b, D.children || []),
                                    j.return = E,
                                    E = j;
                                    break t
                                } else {
                                    n(E, b);
                                    break
                                }
                            else
                                e(E, b);
                            b = b.sibling
                        }
                        j = Zu(D, E.mode, j),
                        j.return = E,
                        E = j
                    }
                    return f(E);
                case $:
                    return D = ra(D),
                    At(E, b, D, j)
                }
                if (oe(D))
                    return Q(E, b, D, j);
                if (Ft(D)) {
                    if (W = Ft(D),
                    typeof W != "function")
                        throw Error(r(150));
                    return D = W.call(D),
                    I(E, b, D, j)
                }
                if (typeof D.then == "function")
                    return At(E, b, ts(D), j);
                if (D.$$typeof === H)
                    return At(E, b, Pl(E, D), j);
                es(E, D)
            }
            return typeof D == "string" && D !== "" || typeof D == "number" || typeof D == "bigint" ? (D = "" + D,
            b !== null && b.tag === 6 ? (n(E, b.sibling),
            j = s(b, D),
            j.return = E,
            E = j) : (n(E, b),
            j = Qu(D, E.mode, j),
            j.return = E,
            E = j),
            f(E)) : n(E, b)
        }
        return function(E, b, D, j) {
            try {
                Ui = 0;
                var W = At(E, b, D, j);
                return Xa = null,
                W
            } catch (F) {
                if (F === Ga || F === $l)
                    throw F;
                var pt = Te(29, F, null, E.mode);
                return pt.lanes = j,
                pt.return = E,
                pt
            }
        }
    }
    var fa = hh(!0)
      , dh = hh(!1)
      , zn = !1;
    function ao(t) {
        t.updateQueue = {
            baseState: t.memoizedState,
            firstBaseUpdate: null,
            lastBaseUpdate: null,
            shared: {
                pending: null,
                lanes: 0,
                hiddenCallbacks: null
            },
            callbacks: null
        }
    }
    function io(t, e) {
        t = t.updateQueue,
        e.updateQueue === t && (e.updateQueue = {
            baseState: t.baseState,
            firstBaseUpdate: t.firstBaseUpdate,
            lastBaseUpdate: t.lastBaseUpdate,
            shared: t.shared,
            callbacks: null
        })
    }
    function Cn(t) {
        return {
            lane: t,
            tag: 0,
            payload: null,
            callback: null,
            next: null
        }
    }
    function On(t, e, n) {
        var a = t.updateQueue;
        if (a === null)
            return null;
        if (a = a.shared,
        (gt & 2) !== 0) {
            var s = a.pending;
            return s === null ? e.next = e : (e.next = s.next,
            s.next = e),
            a.pending = e,
            e = Kl(t),
            Pf(t, null, n),
            e
        }
        return Zl(t, a, e, n),
        Kl(t)
    }
    function Li(t, e, n) {
        if (e = e.updateQueue,
        e !== null && (e = e.shared,
        (n & 4194048) !== 0)) {
            var a = e.lanes;
            a &= t.pendingLanes,
            n |= a,
            e.lanes = n,
            af(t, n)
        }
    }
    function lo(t, e) {
        var n = t.updateQueue
          , a = t.alternate;
        if (a !== null && (a = a.updateQueue,
        n === a)) {
            var s = null
              , o = null;
            if (n = n.firstBaseUpdate,
            n !== null) {
                do {
                    var f = {
                        lane: n.lane,
                        tag: n.tag,
                        payload: n.payload,
                        callback: null,
                        next: null
                    };
                    o === null ? s = o = f : o = o.next = f,
                    n = n.next
                } while (n !== null);
                o === null ? s = o = e : o = o.next = e
            } else
                s = o = e;
            n = {
                baseState: a.baseState,
                firstBaseUpdate: s,
                lastBaseUpdate: o,
                shared: a.shared,
                callbacks: a.callbacks
            },
            t.updateQueue = n;
            return
        }
        t = n.lastBaseUpdate,
        t === null ? n.firstBaseUpdate = e : t.next = e,
        n.lastBaseUpdate = e
    }
    var so = !1;
    function Hi() {
        if (so) {
            var t = qa;
            if (t !== null)
                throw t
        }
    }
    function wi(t, e, n, a) {
        so = !1;
        var s = t.updateQueue;
        zn = !1;
        var o = s.firstBaseUpdate
          , f = s.lastBaseUpdate
          , m = s.shared.pending;
        if (m !== null) {
            s.shared.pending = null;
            var T = m
              , z = T.next;
            T.next = null,
            f === null ? o = z : f.next = z,
            f = T;
            var N = t.alternate;
            N !== null && (N = N.updateQueue,
            m = N.lastBaseUpdate,
            m !== f && (m === null ? N.firstBaseUpdate = z : m.next = z,
            N.lastBaseUpdate = T))
        }
        if (o !== null) {
            var V = s.baseState;
            f = 0,
            N = z = T = null,
            m = o;
            do {
                var C = m.lane & -536870913
                  , O = C !== m.lane;
                if (O ? (ft & C) === C : (a & C) === C) {
                    C !== 0 && C === Ya && (so = !0),
                    N !== null && (N = N.next = {
                        lane: 0,
                        tag: m.tag,
                        payload: m.payload,
                        callback: null,
                        next: null
                    });
                    t: {
                        var Q = t
                          , I = m;
                        C = e;
                        var At = n;
                        switch (I.tag) {
                        case 1:
                            if (Q = I.payload,
                            typeof Q == "function") {
                                V = Q.call(At, V, C);
                                break t
                            }
                            V = Q;
                            break t;
                        case 3:
                            Q.flags = Q.flags & -65537 | 128;
                        case 0:
                            if (Q = I.payload,
                            C = typeof Q == "function" ? Q.call(At, V, C) : Q,
                            C == null)
                                break t;
                            V = S({}, V, C);
                            break t;
                        case 2:
                            zn = !0
                        }
                    }
                    C = m.callback,
                    C !== null && (t.flags |= 64,
                    O && (t.flags |= 8192),
                    O = s.callbacks,
                    O === null ? s.callbacks = [C] : O.push(C))
                } else
                    O = {
                        lane: C,
                        tag: m.tag,
                        payload: m.payload,
                        callback: m.callback,
                        next: null
                    },
                    N === null ? (z = N = O,
                    T = V) : N = N.next = O,
                    f |= C;
                if (m = m.next,
                m === null) {
                    if (m = s.shared.pending,
                    m === null)
                        break;
                    O = m,
                    m = O.next,
                    O.next = null,
                    s.lastBaseUpdate = O,
                    s.shared.pending = null
                }
            } while (!0);
            N === null && (T = V),
            s.baseState = T,
            s.firstBaseUpdate = z,
            s.lastBaseUpdate = N,
            o === null && (s.shared.lanes = 0),
            _n |= f,
            t.lanes = f,
            t.memoizedState = V
        }
    }
    function mh(t, e) {
        if (typeof t != "function")
            throw Error(r(191, t));
        t.call(e)
    }
    function ph(t, e) {
        var n = t.callbacks;
        if (n !== null)
            for (t.callbacks = null,
            t = 0; t < n.length; t++)
                mh(n[t], e)
    }
    var Qa = x(null)
      , ns = x(0);
    function yh(t, e) {
        t = pn,
        q(ns, t),
        q(Qa, e),
        pn = t | e.baseLanes
    }
    function uo() {
        q(ns, pn),
        q(Qa, Qa.current)
    }
    function oo() {
        pn = ns.current,
        U(Qa),
        U(ns)
    }
    var be = x(null)
      , _e = null;
    function Nn(t) {
        var e = t.alternate;
        q(Ut, Ut.current & 1),
        q(be, t),
        _e === null && (e === null || Qa.current !== null || e.memoizedState !== null) && (_e = t)
    }
    function ro(t) {
        q(Ut, Ut.current),
        q(be, t),
        _e === null && (_e = t)
    }
    function gh(t) {
        t.tag === 22 ? (q(Ut, Ut.current),
        q(be, t),
        _e === null && (_e = t)) : Rn()
    }
    function Rn() {
        q(Ut, Ut.current),
        q(be, be.current)
    }
    function xe(t) {
        U(be),
        _e === t && (_e = null),
        U(Ut)
    }
    var Ut = x(0);
    function as(t) {
        for (var e = t; e !== null; ) {
            if (e.tag === 13) {
                var n = e.memoizedState;
                if (n !== null && (n = n.dehydrated,
                n === null || yr(n) || gr(n)))
                    return e
            } else if (e.tag === 19 && (e.memoizedProps.revealOrder === "forwards" || e.memoizedProps.revealOrder === "backwards" || e.memoizedProps.revealOrder === "unstable_legacy-backwards" || e.memoizedProps.revealOrder === "together")) {
                if ((e.flags & 128) !== 0)
                    return e
            } else if (e.child !== null) {
                e.child.return = e,
                e = e.child;
                continue
            }
            if (e === t)
                break;
            for (; e.sibling === null; ) {
                if (e.return === null || e.return === t)
                    return null;
                e = e.return
            }
            e.sibling.return = e.return,
            e = e.sibling
        }
        return null
    }
    var un = 0
      , it = null
      , bt = null
      , Ht = null
      , is = !1
      , Za = !1
      , ha = !1
      , ls = 0
      , Yi = 0
      , Ka = null
      , vg = 0;
    function Rt() {
        throw Error(r(321))
    }
    function co(t, e) {
        if (e === null)
            return !1;
        for (var n = 0; n < e.length && n < t.length; n++)
            if (!Se(t[n], e[n]))
                return !1;
        return !0
    }
    function fo(t, e, n, a, s, o) {
        return un = o,
        it = e,
        e.memoizedState = null,
        e.updateQueue = null,
        e.lanes = 0,
        R.H = t === null || t.memoizedState === null ? td : zo,
        ha = !1,
        o = n(a, s),
        ha = !1,
        Za && (o = Sh(e, n, a, s)),
        vh(t),
        o
    }
    function vh(t) {
        R.H = Xi;
        var e = bt !== null && bt.next !== null;
        if (un = 0,
        Ht = bt = it = null,
        is = !1,
        Yi = 0,
        Ka = null,
        e)
            throw Error(r(300));
        t === null || wt || (t = t.dependencies,
        t !== null && kl(t) && (wt = !0))
    }
    function Sh(t, e, n, a) {
        it = t;
        var s = 0;
        do {
            if (Za && (Ka = null),
            Yi = 0,
            Za = !1,
            25 <= s)
                throw Error(r(301));
            if (s += 1,
            Ht = bt = null,
            t.updateQueue != null) {
                var o = t.updateQueue;
                o.lastEffect = null,
                o.events = null,
                o.stores = null,
                o.memoCache != null && (o.memoCache.index = 0)
            }
            R.H = ed,
            o = e(n, a)
        } while (Za);
        return o
    }
    function Sg() {
        var t = R.H
          , e = t.useState()[0];
        return e = typeof e.then == "function" ? qi(e) : e,
        t = t.useState()[0],
        (bt !== null ? bt.memoizedState : null) !== t && (it.flags |= 1024),
        e
    }
    function ho() {
        var t = ls !== 0;
        return ls = 0,
        t
    }
    function mo(t, e, n) {
        e.updateQueue = t.updateQueue,
        e.flags &= -2053,
        t.lanes &= ~n
    }
    function po(t) {
        if (is) {
            for (t = t.memoizedState; t !== null; ) {
                var e = t.queue;
                e !== null && (e.pending = null),
                t = t.next
            }
            is = !1
        }
        un = 0,
        Ht = bt = it = null,
        Za = !1,
        Yi = ls = 0,
        Ka = null
    }
    function ie() {
        var t = {
            memoizedState: null,
            baseState: null,
            baseQueue: null,
            queue: null,
            next: null
        };
        return Ht === null ? it.memoizedState = Ht = t : Ht = Ht.next = t,
        Ht
    }
    function Bt() {
        if (bt === null) {
            var t = it.alternate;
            t = t !== null ? t.memoizedState : null
        } else
            t = bt.next;
        var e = Ht === null ? it.memoizedState : Ht.next;
        if (e !== null)
            Ht = e,
            bt = t;
        else {
            if (t === null)
                throw it.alternate === null ? Error(r(467)) : Error(r(310));
            bt = t,
            t = {
                memoizedState: bt.memoizedState,
                baseState: bt.baseState,
                baseQueue: bt.baseQueue,
                queue: bt.queue,
                next: null
            },
            Ht === null ? it.memoizedState = Ht = t : Ht = Ht.next = t
        }
        return Ht
    }
    function ss() {
        return {
            lastEffect: null,
            events: null,
            stores: null,
            memoCache: null
        }
    }
    function qi(t) {
        var e = Yi;
        return Yi += 1,
        Ka === null && (Ka = []),
        t = rh(Ka, t, e),
        e = it,
        (Ht === null ? e.memoizedState : Ht.next) === null && (e = e.alternate,
        R.H = e === null || e.memoizedState === null ? td : zo),
        t
    }
    function us(t) {
        if (t !== null && typeof t == "object") {
            if (typeof t.then == "function")
                return qi(t);
            if (t.$$typeof === H)
                return Wt(t)
        }
        throw Error(r(438, String(t)))
    }
    function yo(t) {
        var e = null
          , n = it.updateQueue;
        if (n !== null && (e = n.memoCache),
        e == null) {
            var a = it.alternate;
            a !== null && (a = a.updateQueue,
            a !== null && (a = a.memoCache,
            a != null && (e = {
                data: a.data.map(function(s) {
                    return s.slice()
                }),
                index: 0
            })))
        }
        if (e == null && (e = {
            data: [],
            index: 0
        }),
        n === null && (n = ss(),
        it.updateQueue = n),
        n.memoCache = e,
        n = e.data[e.index],
        n === void 0)
            for (n = e.data[e.index] = Array(t),
            a = 0; a < t; a++)
                n[a] = Gt;
        return e.index++,
        n
    }
    function on(t, e) {
        return typeof e == "function" ? e(t) : e
    }
    function os(t) {
        var e = Bt();
        return go(e, bt, t)
    }
    function go(t, e, n) {
        var a = t.queue;
        if (a === null)
            throw Error(r(311));
        a.lastRenderedReducer = n;
        var s = t.baseQueue
          , o = a.pending;
        if (o !== null) {
            if (s !== null) {
                var f = s.next;
                s.next = o.next,
                o.next = f
            }
            e.baseQueue = s = o,
            a.pending = null
        }
        if (o = t.baseState,
        s === null)
            t.memoizedState = o;
        else {
            e = s.next;
            var m = f = null
              , T = null
              , z = e
              , N = !1;
            do {
                var V = z.lane & -536870913;
                if (V !== z.lane ? (ft & V) === V : (un & V) === V) {
                    var C = z.revertLane;
                    if (C === 0)
                        T !== null && (T = T.next = {
                            lane: 0,
                            revertLane: 0,
                            gesture: null,
                            action: z.action,
                            hasEagerState: z.hasEagerState,
                            eagerState: z.eagerState,
                            next: null
                        }),
                        V === Ya && (N = !0);
                    else if ((un & C) === C) {
                        z = z.next,
                        C === Ya && (N = !0);
                        continue
                    } else
                        V = {
                            lane: 0,
                            revertLane: z.revertLane,
                            gesture: null,
                            action: z.action,
                            hasEagerState: z.hasEagerState,
                            eagerState: z.eagerState,
                            next: null
                        },
                        T === null ? (m = T = V,
                        f = o) : T = T.next = V,
                        it.lanes |= C,
                        _n |= C;
                    V = z.action,
                    ha && n(o, V),
                    o = z.hasEagerState ? z.eagerState : n(o, V)
                } else
                    C = {
                        lane: V,
                        revertLane: z.revertLane,
                        gesture: z.gesture,
                        action: z.action,
                        hasEagerState: z.hasEagerState,
                        eagerState: z.eagerState,
                        next: null
                    },
                    T === null ? (m = T = C,
                    f = o) : T = T.next = C,
                    it.lanes |= V,
                    _n |= V;
                z = z.next
            } while (z !== null && z !== e);
            if (T === null ? f = o : T.next = m,
            !Se(o, t.memoizedState) && (wt = !0,
            N && (n = qa,
            n !== null)))
                throw n;
            t.memoizedState = o,
            t.baseState = f,
            t.baseQueue = T,
            a.lastRenderedState = o
        }
        return s === null && (a.lanes = 0),
        [t.memoizedState, a.dispatch]
    }
    function vo(t) {
        var e = Bt()
          , n = e.queue;
        if (n === null)
            throw Error(r(311));
        n.lastRenderedReducer = t;
        var a = n.dispatch
          , s = n.pending
          , o = e.memoizedState;
        if (s !== null) {
            n.pending = null;
            var f = s = s.next;
            do
                o = t(o, f.action),
                f = f.next;
            while (f !== s);
            Se(o, e.memoizedState) || (wt = !0),
            e.memoizedState = o,
            e.baseQueue === null && (e.baseState = o),
            n.lastRenderedState = o
        }
        return [o, a]
    }
    function Th(t, e, n) {
        var a = it
          , s = Bt()
          , o = dt;
        if (o) {
            if (n === void 0)
                throw Error(r(407));
            n = n()
        } else
            n = e();
        var f = !Se((bt || s).memoizedState, n);
        if (f && (s.memoizedState = n,
        wt = !0),
        s = s.queue,
        bo(Ah.bind(null, a, s, t), [t]),
        s.getSnapshot !== e || f || Ht !== null && Ht.memoizedState.tag & 1) {
            if (a.flags |= 2048,
            Ja(9, {
                destroy: void 0
            }, xh.bind(null, a, s, n, e), null),
            Et === null)
                throw Error(r(349));
            o || (un & 127) !== 0 || bh(a, e, n)
        }
        return n
    }
    function bh(t, e, n) {
        t.flags |= 16384,
        t = {
            getSnapshot: e,
            value: n
        },
        e = it.updateQueue,
        e === null ? (e = ss(),
        it.updateQueue = e,
        e.stores = [t]) : (n = e.stores,
        n === null ? e.stores = [t] : n.push(t))
    }
    function xh(t, e, n, a) {
        e.value = n,
        e.getSnapshot = a,
        Eh(e) && Mh(t)
    }
    function Ah(t, e, n) {
        return n(function() {
            Eh(e) && Mh(t)
        })
    }
    function Eh(t) {
        var e = t.getSnapshot;
        t = t.value;
        try {
            var n = e();
            return !Se(t, n)
        } catch {
            return !0
        }
    }
    function Mh(t) {
        var e = aa(t, 2);
        e !== null && pe(e, t, 2)
    }
    function So(t) {
        var e = ie();
        if (typeof t == "function") {
            var n = t;
            if (t = n(),
            ha) {
                Tn(!0);
                try {
                    n()
                } finally {
                    Tn(!1)
                }
            }
        }
        return e.memoizedState = e.baseState = t,
        e.queue = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: on,
            lastRenderedState: t
        },
        e
    }
    function Dh(t, e, n, a) {
        return t.baseState = n,
        go(t, bt, typeof a == "function" ? a : on)
    }
    function Tg(t, e, n, a, s) {
        if (fs(t))
            throw Error(r(485));
        if (t = e.action,
        t !== null) {
            var o = {
                payload: s,
                action: t,
                next: null,
                isTransition: !0,
                status: "pending",
                value: null,
                reason: null,
                listeners: [],
                then: function(f) {
                    o.listeners.push(f)
                }
            };
            R.T !== null ? n(!0) : o.isTransition = !1,
            a(o),
            n = e.pending,
            n === null ? (o.next = e.pending = o,
            zh(e, o)) : (o.next = n.next,
            e.pending = n.next = o)
        }
    }
    function zh(t, e) {
        var n = e.action
          , a = e.payload
          , s = t.state;
        if (e.isTransition) {
            var o = R.T
              , f = {};
            R.T = f;
            try {
                var m = n(s, a)
                  , T = R.S;
                T !== null && T(f, m),
                Ch(t, e, m)
            } catch (z) {
                To(t, e, z)
            } finally {
                o !== null && f.types !== null && (o.types = f.types),
                R.T = o
            }
        } else
            try {
                o = n(s, a),
                Ch(t, e, o)
            } catch (z) {
                To(t, e, z)
            }
    }
    function Ch(t, e, n) {
        n !== null && typeof n == "object" && typeof n.then == "function" ? n.then(function(a) {
            Oh(t, e, a)
        }, function(a) {
            return To(t, e, a)
        }) : Oh(t, e, n)
    }
    function Oh(t, e, n) {
        e.status = "fulfilled",
        e.value = n,
        Nh(e),
        t.state = n,
        e = t.pending,
        e !== null && (n = e.next,
        n === e ? t.pending = null : (n = n.next,
        e.next = n,
        zh(t, n)))
    }
    function To(t, e, n) {
        var a = t.pending;
        if (t.pending = null,
        a !== null) {
            a = a.next;
            do
                e.status = "rejected",
                e.reason = n,
                Nh(e),
                e = e.next;
            while (e !== a)
        }
        t.action = null
    }
    function Nh(t) {
        t = t.listeners;
        for (var e = 0; e < t.length; e++)
            (0,
            t[e])()
    }
    function Rh(t, e) {
        return e
    }
    function jh(t, e) {
        if (dt) {
            var n = Et.formState;
            if (n !== null) {
                t: {
                    var a = it;
                    if (dt) {
                        if (Dt) {
                            e: {
                                for (var s = Dt, o = Ve; s.nodeType !== 8; ) {
                                    if (!o) {
                                        s = null;
                                        break e
                                    }
                                    if (s = Ue(s.nextSibling),
                                    s === null) {
                                        s = null;
                                        break e
                                    }
                                }
                                o = s.data,
                                s = o === "F!" || o === "F" ? s : null
                            }
                            if (s) {
                                Dt = Ue(s.nextSibling),
                                a = s.data === "F!";
                                break t
                            }
                        }
                        Mn(a)
                    }
                    a = !1
                }
                a && (e = n[0])
            }
        }
        return n = ie(),
        n.memoizedState = n.baseState = e,
        a = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: Rh,
            lastRenderedState: e
        },
        n.queue = a,
        n = Wh.bind(null, it, a),
        a.dispatch = n,
        a = So(!1),
        o = Do.bind(null, it, !1, a.queue),
        a = ie(),
        s = {
            state: e,
            dispatch: null,
            action: t,
            pending: null
        },
        a.queue = s,
        n = Tg.bind(null, it, s, o, n),
        s.dispatch = n,
        a.memoizedState = t,
        [e, n, !1]
    }
    function Vh(t) {
        var e = Bt();
        return _h(e, bt, t)
    }
    function _h(t, e, n) {
        if (e = go(t, e, Rh)[0],
        t = os(on)[0],
        typeof e == "object" && e !== null && typeof e.then == "function")
            try {
                var a = qi(e)
            } catch (f) {
                throw f === Ga ? $l : f
            }
        else
            a = e;
        e = Bt();
        var s = e.queue
          , o = s.dispatch;
        return n !== e.memoizedState && (it.flags |= 2048,
        Ja(9, {
            destroy: void 0
        }, bg.bind(null, s, n), null)),
        [a, o, t]
    }
    function bg(t, e) {
        t.action = e
    }
    function Uh(t) {
        var e = Bt()
          , n = bt;
        if (n !== null)
            return _h(e, n, t);
        Bt(),
        e = e.memoizedState,
        n = Bt();
        var a = n.queue.dispatch;
        return n.memoizedState = t,
        [e, a, !1]
    }
    function Ja(t, e, n, a) {
        return t = {
            tag: t,
            create: n,
            deps: a,
            inst: e,
            next: null
        },
        e = it.updateQueue,
        e === null && (e = ss(),
        it.updateQueue = e),
        n = e.lastEffect,
        n === null ? e.lastEffect = t.next = t : (a = n.next,
        n.next = t,
        t.next = a,
        e.lastEffect = t),
        t
    }
    function Bh() {
        return Bt().memoizedState
    }
    function rs(t, e, n, a) {
        var s = ie();
        it.flags |= t,
        s.memoizedState = Ja(1 | e, {
            destroy: void 0
        }, n, a === void 0 ? null : a)
    }
    function cs(t, e, n, a) {
        var s = Bt();
        a = a === void 0 ? null : a;
        var o = s.memoizedState.inst;
        bt !== null && a !== null && co(a, bt.memoizedState.deps) ? s.memoizedState = Ja(e, o, n, a) : (it.flags |= t,
        s.memoizedState = Ja(1 | e, o, n, a))
    }
    function Lh(t, e) {
        rs(8390656, 8, t, e)
    }
    function bo(t, e) {
        cs(2048, 8, t, e)
    }
    function xg(t) {
        it.flags |= 4;
        var e = it.updateQueue;
        if (e === null)
            e = ss(),
            it.updateQueue = e,
            e.events = [t];
        else {
            var n = e.events;
            n === null ? e.events = [t] : n.push(t)
        }
    }
    function Hh(t) {
        var e = Bt().memoizedState;
        return xg({
            ref: e,
            nextImpl: t
        }),
        function() {
            if ((gt & 2) !== 0)
                throw Error(r(440));
            return e.impl.apply(void 0, arguments)
        }
    }
    function wh(t, e) {
        return cs(4, 2, t, e)
    }
    function Yh(t, e) {
        return cs(4, 4, t, e)
    }
    function qh(t, e) {
        if (typeof e == "function") {
            t = t();
            var n = e(t);
            return function() {
                typeof n == "function" ? n() : e(null)
            }
        }
        if (e != null)
            return t = t(),
            e.current = t,
            function() {
                e.current = null
            }
    }
    function Gh(t, e, n) {
        n = n != null ? n.concat([t]) : null,
        cs(4, 4, qh.bind(null, e, t), n)
    }
    function xo() {}
    function Xh(t, e) {
        var n = Bt();
        e = e === void 0 ? null : e;
        var a = n.memoizedState;
        return e !== null && co(e, a[1]) ? a[0] : (n.memoizedState = [t, e],
        t)
    }
    function Qh(t, e) {
        var n = Bt();
        e = e === void 0 ? null : e;
        var a = n.memoizedState;
        if (e !== null && co(e, a[1]))
            return a[0];
        if (a = t(),
        ha) {
            Tn(!0);
            try {
                t()
            } finally {
                Tn(!1)
            }
        }
        return n.memoizedState = [a, e],
        a
    }
    function Ao(t, e, n) {
        return n === void 0 || (un & 1073741824) !== 0 && (ft & 261930) === 0 ? t.memoizedState = e : (t.memoizedState = n,
        t = Zd(),
        it.lanes |= t,
        _n |= t,
        n)
    }
    function Zh(t, e, n, a) {
        return Se(n, e) ? n : Qa.current !== null ? (t = Ao(t, n, a),
        Se(t, e) || (wt = !0),
        t) : (un & 42) === 0 || (un & 1073741824) !== 0 && (ft & 261930) === 0 ? (wt = !0,
        t.memoizedState = n) : (t = Zd(),
        it.lanes |= t,
        _n |= t,
        e)
    }
    function Kh(t, e, n, a, s) {
        var o = B.p;
        B.p = o !== 0 && 8 > o ? o : 8;
        var f = R.T
          , m = {};
        R.T = m,
        Do(t, !1, e, n);
        try {
            var T = s()
              , z = R.S;
            if (z !== null && z(m, T),
            T !== null && typeof T == "object" && typeof T.then == "function") {
                var N = gg(T, a);
                Gi(t, e, N, Me(t))
            } else
                Gi(t, e, a, Me(t))
        } catch (V) {
            Gi(t, e, {
                then: function() {},
                status: "rejected",
                reason: V
            }, Me())
        } finally {
            B.p = o,
            f !== null && m.types !== null && (f.types = m.types),
            R.T = f
        }
    }
    function Ag() {}
    function Eo(t, e, n, a) {
        if (t.tag !== 5)
            throw Error(r(476));
        var s = Jh(t).queue;
        Kh(t, s, e, J, n === null ? Ag : function() {
            return Fh(t),
            n(a)
        }
        )
    }
    function Jh(t) {
        var e = t.memoizedState;
        if (e !== null)
            return e;
        e = {
            memoizedState: J,
            baseState: J,
            baseQueue: null,
            queue: {
                pending: null,
                lanes: 0,
                dispatch: null,
                lastRenderedReducer: on,
                lastRenderedState: J
            },
            next: null
        };
        var n = {};
        return e.next = {
            memoizedState: n,
            baseState: n,
            baseQueue: null,
            queue: {
                pending: null,
                lanes: 0,
                dispatch: null,
                lastRenderedReducer: on,
                lastRenderedState: n
            },
            next: null
        },
        t.memoizedState = e,
        t = t.alternate,
        t !== null && (t.memoizedState = e),
        e
    }
    function Fh(t) {
        var e = Jh(t);
        e.next === null && (e = t.alternate.memoizedState),
        Gi(t, e.next.queue, {}, Me())
    }
    function Mo() {
        return Wt(ll)
    }
    function kh() {
        return Bt().memoizedState
    }
    function Ph() {
        return Bt().memoizedState
    }
    function Eg(t) {
        for (var e = t.return; e !== null; ) {
            switch (e.tag) {
            case 24:
            case 3:
                var n = Me();
                t = Cn(n);
                var a = On(e, t, n);
                a !== null && (pe(a, e, n),
                Li(a, e, n)),
                e = {
                    cache: Iu()
                },
                t.payload = e;
                return
            }
            e = e.return
        }
    }
    function Mg(t, e, n) {
        var a = Me();
        n = {
            lane: a,
            revertLane: 0,
            gesture: null,
            action: n,
            hasEagerState: !1,
            eagerState: null,
            next: null
        },
        fs(t) ? $h(e, n) : (n = Gu(t, e, n, a),
        n !== null && (pe(n, t, a),
        Ih(n, e, a)))
    }
    function Wh(t, e, n) {
        var a = Me();
        Gi(t, e, n, a)
    }
    function Gi(t, e, n, a) {
        var s = {
            lane: a,
            revertLane: 0,
            gesture: null,
            action: n,
            hasEagerState: !1,
            eagerState: null,
            next: null
        };
        if (fs(t))
            $h(e, s);
        else {
            var o = t.alternate;
            if (t.lanes === 0 && (o === null || o.lanes === 0) && (o = e.lastRenderedReducer,
            o !== null))
                try {
                    var f = e.lastRenderedState
                      , m = o(f, n);
                    if (s.hasEagerState = !0,
                    s.eagerState = m,
                    Se(m, f))
                        return Zl(t, e, s, 0),
                        Et === null && Ql(),
                        !1
                } catch {}
            if (n = Gu(t, e, s, a),
            n !== null)
                return pe(n, t, a),
                Ih(n, e, a),
                !0
        }
        return !1
    }
    function Do(t, e, n, a) {
        if (a = {
            lane: 2,
            revertLane: ir(),
            gesture: null,
            action: a,
            hasEagerState: !1,
            eagerState: null,
            next: null
        },
        fs(t)) {
            if (e)
                throw Error(r(479))
        } else
            e = Gu(t, n, a, 2),
            e !== null && pe(e, t, 2)
    }
    function fs(t) {
        var e = t.alternate;
        return t === it || e !== null && e === it
    }
    function $h(t, e) {
        Za = is = !0;
        var n = t.pending;
        n === null ? e.next = e : (e.next = n.next,
        n.next = e),
        t.pending = e
    }
    function Ih(t, e, n) {
        if ((n & 4194048) !== 0) {
            var a = e.lanes;
            a &= t.pendingLanes,
            n |= a,
            e.lanes = n,
            af(t, n)
        }
    }
    var Xi = {
        readContext: Wt,
        use: us,
        useCallback: Rt,
        useContext: Rt,
        useEffect: Rt,
        useImperativeHandle: Rt,
        useLayoutEffect: Rt,
        useInsertionEffect: Rt,
        useMemo: Rt,
        useReducer: Rt,
        useRef: Rt,
        useState: Rt,
        useDebugValue: Rt,
        useDeferredValue: Rt,
        useTransition: Rt,
        useSyncExternalStore: Rt,
        useId: Rt,
        useHostTransitionStatus: Rt,
        useFormState: Rt,
        useActionState: Rt,
        useOptimistic: Rt,
        useMemoCache: Rt,
        useCacheRefresh: Rt
    };
    Xi.useEffectEvent = Rt;
    var td = {
        readContext: Wt,
        use: us,
        useCallback: function(t, e) {
            return ie().memoizedState = [t, e === void 0 ? null : e],
            t
        },
        useContext: Wt,
        useEffect: Lh,
        useImperativeHandle: function(t, e, n) {
            n = n != null ? n.concat([t]) : null,
            rs(4194308, 4, qh.bind(null, e, t), n)
        },
        useLayoutEffect: function(t, e) {
            return rs(4194308, 4, t, e)
        },
        useInsertionEffect: function(t, e) {
            rs(4, 2, t, e)
        },
        useMemo: function(t, e) {
            var n = ie();
            e = e === void 0 ? null : e;
            var a = t();
            if (ha) {
                Tn(!0);
                try {
                    t()
                } finally {
                    Tn(!1)
                }
            }
            return n.memoizedState = [a, e],
            a
        },
        useReducer: function(t, e, n) {
            var a = ie();
            if (n !== void 0) {
                var s = n(e);
                if (ha) {
                    Tn(!0);
                    try {
                        n(e)
                    } finally {
                        Tn(!1)
                    }
                }
            } else
                s = e;
            return a.memoizedState = a.baseState = s,
            t = {
                pending: null,
                lanes: 0,
                dispatch: null,
                lastRenderedReducer: t,
                lastRenderedState: s
            },
            a.queue = t,
            t = t.dispatch = Mg.bind(null, it, t),
            [a.memoizedState, t]
        },
        useRef: function(t) {
            var e = ie();
            return t = {
                current: t
            },
            e.memoizedState = t
        },
        useState: function(t) {
            t = So(t);
            var e = t.queue
              , n = Wh.bind(null, it, e);
            return e.dispatch = n,
            [t.memoizedState, n]
        },
        useDebugValue: xo,
        useDeferredValue: function(t, e) {
            var n = ie();
            return Ao(n, t, e)
        },
        useTransition: function() {
            var t = So(!1);
            return t = Kh.bind(null, it, t.queue, !0, !1),
            ie().memoizedState = t,
            [!1, t]
        },
        useSyncExternalStore: function(t, e, n) {
            var a = it
              , s = ie();
            if (dt) {
                if (n === void 0)
                    throw Error(r(407));
                n = n()
            } else {
                if (n = e(),
                Et === null)
                    throw Error(r(349));
                (ft & 127) !== 0 || bh(a, e, n)
            }
            s.memoizedState = n;
            var o = {
                value: n,
                getSnapshot: e
            };
            return s.queue = o,
            Lh(Ah.bind(null, a, o, t), [t]),
            a.flags |= 2048,
            Ja(9, {
                destroy: void 0
            }, xh.bind(null, a, o, n, e), null),
            n
        },
        useId: function() {
            var t = ie()
              , e = Et.identifierPrefix;
            if (dt) {
                var n = Ke
                  , a = Ze;
                n = (a & ~(1 << 32 - ve(a) - 1)).toString(32) + n,
                e = "_" + e + "R_" + n,
                n = ls++,
                0 < n && (e += "H" + n.toString(32)),
                e += "_"
            } else
                n = vg++,
                e = "_" + e + "r_" + n.toString(32) + "_";
            return t.memoizedState = e
        },
        useHostTransitionStatus: Mo,
        useFormState: jh,
        useActionState: jh,
        useOptimistic: function(t) {
            var e = ie();
            e.memoizedState = e.baseState = t;
            var n = {
                pending: null,
                lanes: 0,
                dispatch: null,
                lastRenderedReducer: null,
                lastRenderedState: null
            };
            return e.queue = n,
            e = Do.bind(null, it, !0, n),
            n.dispatch = e,
            [t, e]
        },
        useMemoCache: yo,
        useCacheRefresh: function() {
            return ie().memoizedState = Eg.bind(null, it)
        },
        useEffectEvent: function(t) {
            var e = ie()
              , n = {
                impl: t
            };
            return e.memoizedState = n,
            function() {
                if ((gt & 2) !== 0)
                    throw Error(r(440));
                return n.impl.apply(void 0, arguments)
            }
        }
    }
      , zo = {
        readContext: Wt,
        use: us,
        useCallback: Xh,
        useContext: Wt,
        useEffect: bo,
        useImperativeHandle: Gh,
        useInsertionEffect: wh,
        useLayoutEffect: Yh,
        useMemo: Qh,
        useReducer: os,
        useRef: Bh,
        useState: function() {
            return os(on)
        },
        useDebugValue: xo,
        useDeferredValue: function(t, e) {
            var n = Bt();
            return Zh(n, bt.memoizedState, t, e)
        },
        useTransition: function() {
            var t = os(on)[0]
              , e = Bt().memoizedState;
            return [typeof t == "boolean" ? t : qi(t), e]
        },
        useSyncExternalStore: Th,
        useId: kh,
        useHostTransitionStatus: Mo,
        useFormState: Vh,
        useActionState: Vh,
        useOptimistic: function(t, e) {
            var n = Bt();
            return Dh(n, bt, t, e)
        },
        useMemoCache: yo,
        useCacheRefresh: Ph
    };
    zo.useEffectEvent = Hh;
    var ed = {
        readContext: Wt,
        use: us,
        useCallback: Xh,
        useContext: Wt,
        useEffect: bo,
        useImperativeHandle: Gh,
        useInsertionEffect: wh,
        useLayoutEffect: Yh,
        useMemo: Qh,
        useReducer: vo,
        useRef: Bh,
        useState: function() {
            return vo(on)
        },
        useDebugValue: xo,
        useDeferredValue: function(t, e) {
            var n = Bt();
            return bt === null ? Ao(n, t, e) : Zh(n, bt.memoizedState, t, e)
        },
        useTransition: function() {
            var t = vo(on)[0]
              , e = Bt().memoizedState;
            return [typeof t == "boolean" ? t : qi(t), e]
        },
        useSyncExternalStore: Th,
        useId: kh,
        useHostTransitionStatus: Mo,
        useFormState: Uh,
        useActionState: Uh,
        useOptimistic: function(t, e) {
            var n = Bt();
            return bt !== null ? Dh(n, bt, t, e) : (n.baseState = t,
            [t, n.queue.dispatch])
        },
        useMemoCache: yo,
        useCacheRefresh: Ph
    };
    ed.useEffectEvent = Hh;
    function Co(t, e, n, a) {
        e = t.memoizedState,
        n = n(a, e),
        n = n == null ? e : S({}, e, n),
        t.memoizedState = n,
        t.lanes === 0 && (t.updateQueue.baseState = n)
    }
    var Oo = {
        enqueueSetState: function(t, e, n) {
            t = t._reactInternals;
            var a = Me()
              , s = Cn(a);
            s.payload = e,
            n != null && (s.callback = n),
            e = On(t, s, a),
            e !== null && (pe(e, t, a),
            Li(e, t, a))
        },
        enqueueReplaceState: function(t, e, n) {
            t = t._reactInternals;
            var a = Me()
              , s = Cn(a);
            s.tag = 1,
            s.payload = e,
            n != null && (s.callback = n),
            e = On(t, s, a),
            e !== null && (pe(e, t, a),
            Li(e, t, a))
        },
        enqueueForceUpdate: function(t, e) {
            t = t._reactInternals;
            var n = Me()
              , a = Cn(n);
            a.tag = 2,
            e != null && (a.callback = e),
            e = On(t, a, n),
            e !== null && (pe(e, t, n),
            Li(e, t, n))
        }
    };
    function nd(t, e, n, a, s, o, f) {
        return t = t.stateNode,
        typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(a, o, f) : e.prototype && e.prototype.isPureReactComponent ? !Oi(n, a) || !Oi(s, o) : !0
    }
    function ad(t, e, n, a) {
        t = e.state,
        typeof e.componentWillReceiveProps == "function" && e.componentWillReceiveProps(n, a),
        typeof e.UNSAFE_componentWillReceiveProps == "function" && e.UNSAFE_componentWillReceiveProps(n, a),
        e.state !== t && Oo.enqueueReplaceState(e, e.state, null)
    }
    function da(t, e) {
        var n = e;
        if ("ref"in e) {
            n = {};
            for (var a in e)
                a !== "ref" && (n[a] = e[a])
        }
        if (t = t.defaultProps) {
            n === e && (n = S({}, n));
            for (var s in t)
                n[s] === void 0 && (n[s] = t[s])
        }
        return n
    }
    function id(t) {
        Xl(t)
    }
    function ld(t) {
        console.error(t)
    }
    function sd(t) {
        Xl(t)
    }
    function hs(t, e) {
        try {
            var n = t.onUncaughtError;
            n(e.value, {
                componentStack: e.stack
            })
        } catch (a) {
            setTimeout(function() {
                throw a
            })
        }
    }
    function ud(t, e, n) {
        try {
            var a = t.onCaughtError;
            a(n.value, {
                componentStack: n.stack,
                errorBoundary: e.tag === 1 ? e.stateNode : null
            })
        } catch (s) {
            setTimeout(function() {
                throw s
            })
        }
    }
    function No(t, e, n) {
        return n = Cn(n),
        n.tag = 3,
        n.payload = {
            element: null
        },
        n.callback = function() {
            hs(t, e)
        }
        ,
        n
    }
    function od(t) {
        return t = Cn(t),
        t.tag = 3,
        t
    }
    function rd(t, e, n, a) {
        var s = n.type.getDerivedStateFromError;
        if (typeof s == "function") {
            var o = a.value;
            t.payload = function() {
                return s(o)
            }
            ,
            t.callback = function() {
                ud(e, n, a)
            }
        }
        var f = n.stateNode;
        f !== null && typeof f.componentDidCatch == "function" && (t.callback = function() {
            ud(e, n, a),
            typeof s != "function" && (Un === null ? Un = new Set([this]) : Un.add(this));
            var m = a.stack;
            this.componentDidCatch(a.value, {
                componentStack: m !== null ? m : ""
            })
        }
        )
    }
    function Dg(t, e, n, a, s) {
        if (n.flags |= 32768,
        a !== null && typeof a == "object" && typeof a.then == "function") {
            if (e = n.alternate,
            e !== null && wa(e, n, s, !0),
            n = be.current,
            n !== null) {
                switch (n.tag) {
                case 31:
                case 13:
                    return _e === null ? Es() : n.alternate === null && jt === 0 && (jt = 3),
                    n.flags &= -257,
                    n.flags |= 65536,
                    n.lanes = s,
                    a === Il ? n.flags |= 16384 : (e = n.updateQueue,
                    e === null ? n.updateQueue = new Set([a]) : e.add(a),
                    er(t, a, s)),
                    !1;
                case 22:
                    return n.flags |= 65536,
                    a === Il ? n.flags |= 16384 : (e = n.updateQueue,
                    e === null ? (e = {
                        transitions: null,
                        markerInstances: null,
                        retryQueue: new Set([a])
                    },
                    n.updateQueue = e) : (n = e.retryQueue,
                    n === null ? e.retryQueue = new Set([a]) : n.add(a)),
                    er(t, a, s)),
                    !1
                }
                throw Error(r(435, n.tag))
            }
            return er(t, a, s),
            Es(),
            !1
        }
        if (dt)
            return e = be.current,
            e !== null ? ((e.flags & 65536) === 0 && (e.flags |= 256),
            e.flags |= 65536,
            e.lanes = s,
            a !== Fu && (t = Error(r(422), {
                cause: a
            }),
            ji(Ne(t, n)))) : (a !== Fu && (e = Error(r(423), {
                cause: a
            }),
            ji(Ne(e, n))),
            t = t.current.alternate,
            t.flags |= 65536,
            s &= -s,
            t.lanes |= s,
            a = Ne(a, n),
            s = No(t.stateNode, a, s),
            lo(t, s),
            jt !== 4 && (jt = 2)),
            !1;
        var o = Error(r(520), {
            cause: a
        });
        if (o = Ne(o, n),
        Wi === null ? Wi = [o] : Wi.push(o),
        jt !== 4 && (jt = 2),
        e === null)
            return !0;
        a = Ne(a, n),
        n = e;
        do {
            switch (n.tag) {
            case 3:
                return n.flags |= 65536,
                t = s & -s,
                n.lanes |= t,
                t = No(n.stateNode, a, t),
                lo(n, t),
                !1;
            case 1:
                if (e = n.type,
                o = n.stateNode,
                (n.flags & 128) === 0 && (typeof e.getDerivedStateFromError == "function" || o !== null && typeof o.componentDidCatch == "function" && (Un === null || !Un.has(o))))
                    return n.flags |= 65536,
                    s &= -s,
                    n.lanes |= s,
                    s = od(s),
                    rd(s, t, n, a),
                    lo(n, s),
                    !1
            }
            n = n.return
        } while (n !== null);
        return !1
    }
    var Ro = Error(r(461))
      , wt = !1;
    function $t(t, e, n, a) {
        e.child = t === null ? dh(e, null, n, a) : fa(e, t.child, n, a)
    }
    function cd(t, e, n, a, s) {
        n = n.render;
        var o = e.ref;
        if ("ref"in a) {
            var f = {};
            for (var m in a)
                m !== "ref" && (f[m] = a[m])
        } else
            f = a;
        return ua(e),
        a = fo(t, e, n, f, o, s),
        m = ho(),
        t !== null && !wt ? (mo(t, e, s),
        rn(t, e, s)) : (dt && m && Ku(e),
        e.flags |= 1,
        $t(t, e, a, s),
        e.child)
    }
    function fd(t, e, n, a, s) {
        if (t === null) {
            var o = n.type;
            return typeof o == "function" && !Xu(o) && o.defaultProps === void 0 && n.compare === null ? (e.tag = 15,
            e.type = o,
            hd(t, e, o, a, s)) : (t = Jl(n.type, null, a, e, e.mode, s),
            t.ref = e.ref,
            t.return = e,
            e.child = t)
        }
        if (o = t.child,
        !wo(t, s)) {
            var f = o.memoizedProps;
            if (n = n.compare,
            n = n !== null ? n : Oi,
            n(f, a) && t.ref === e.ref)
                return rn(t, e, s)
        }
        return e.flags |= 1,
        t = nn(o, a),
        t.ref = e.ref,
        t.return = e,
        e.child = t
    }
    function hd(t, e, n, a, s) {
        if (t !== null) {
            var o = t.memoizedProps;
            if (Oi(o, a) && t.ref === e.ref)
                if (wt = !1,
                e.pendingProps = a = o,
                wo(t, s))
                    (t.flags & 131072) !== 0 && (wt = !0);
                else
                    return e.lanes = t.lanes,
                    rn(t, e, s)
        }
        return jo(t, e, n, a, s)
    }
    function dd(t, e, n, a) {
        var s = a.children
          , o = t !== null ? t.memoizedState : null;
        if (t === null && e.stateNode === null && (e.stateNode = {
            _visibility: 1,
            _pendingMarkers: null,
            _retryCache: null,
            _transitions: null
        }),
        a.mode === "hidden") {
            if ((e.flags & 128) !== 0) {
                if (o = o !== null ? o.baseLanes | n : n,
                t !== null) {
                    for (a = e.child = t.child,
                    s = 0; a !== null; )
                        s = s | a.lanes | a.childLanes,
                        a = a.sibling;
                    a = s & ~o
                } else
                    a = 0,
                    e.child = null;
                return md(t, e, o, n, a)
            }
            if ((n & 536870912) !== 0)
                e.memoizedState = {
                    baseLanes: 0,
                    cachePool: null
                },
                t !== null && Wl(e, o !== null ? o.cachePool : null),
                o !== null ? yh(e, o) : uo(),
                gh(e);
            else
                return a = e.lanes = 536870912,
                md(t, e, o !== null ? o.baseLanes | n : n, n, a)
        } else
            o !== null ? (Wl(e, o.cachePool),
            yh(e, o),
            Rn(),
            e.memoizedState = null) : (t !== null && Wl(e, null),
            uo(),
            Rn());
        return $t(t, e, s, n),
        e.child
    }
    function Qi(t, e) {
        return t !== null && t.tag === 22 || e.stateNode !== null || (e.stateNode = {
            _visibility: 1,
            _pendingMarkers: null,
            _retryCache: null,
            _transitions: null
        }),
        e.sibling
    }
    function md(t, e, n, a, s) {
        var o = eo();
        return o = o === null ? null : {
            parent: Lt._currentValue,
            pool: o
        },
        e.memoizedState = {
            baseLanes: n,
            cachePool: o
        },
        t !== null && Wl(e, null),
        uo(),
        gh(e),
        t !== null && wa(t, e, a, !0),
        e.childLanes = s,
        null
    }
    function ds(t, e) {
        return e = ps({
            mode: e.mode,
            children: e.children
        }, t.mode),
        e.ref = t.ref,
        t.child = e,
        e.return = t,
        e
    }
    function pd(t, e, n) {
        return fa(e, t.child, null, n),
        t = ds(e, e.pendingProps),
        t.flags |= 2,
        xe(e),
        e.memoizedState = null,
        t
    }
    function zg(t, e, n) {
        var a = e.pendingProps
          , s = (e.flags & 128) !== 0;
        if (e.flags &= -129,
        t === null) {
            if (dt) {
                if (a.mode === "hidden")
                    return t = ds(e, a),
                    e.lanes = 536870912,
                    Qi(null, t);
                if (ro(e),
                (t = Dt) ? (t = zm(t, Ve),
                t = t !== null && t.data === "&" ? t : null,
                t !== null && (e.memoizedState = {
                    dehydrated: t,
                    treeContext: An !== null ? {
                        id: Ze,
                        overflow: Ke
                    } : null,
                    retryLane: 536870912,
                    hydrationErrors: null
                },
                n = $f(t),
                n.return = e,
                e.child = n,
                Pt = e,
                Dt = null)) : t = null,
                t === null)
                    throw Mn(e);
                return e.lanes = 536870912,
                null
            }
            return ds(e, a)
        }
        var o = t.memoizedState;
        if (o !== null) {
            var f = o.dehydrated;
            if (ro(e),
            s)
                if (e.flags & 256)
                    e.flags &= -257,
                    e = pd(t, e, n);
                else if (e.memoizedState !== null)
                    e.child = t.child,
                    e.flags |= 128,
                    e = null;
                else
                    throw Error(r(558));
            else if (wt || wa(t, e, n, !1),
            s = (n & t.childLanes) !== 0,
            wt || s) {
                if (a = Et,
                a !== null && (f = lf(a, n),
                f !== 0 && f !== o.retryLane))
                    throw o.retryLane = f,
                    aa(t, f),
                    pe(a, t, f),
                    Ro;
                Es(),
                e = pd(t, e, n)
            } else
                t = o.treeContext,
                Dt = Ue(f.nextSibling),
                Pt = e,
                dt = !0,
                En = null,
                Ve = !1,
                t !== null && eh(e, t),
                e = ds(e, a),
                e.flags |= 4096;
            return e
        }
        return t = nn(t.child, {
            mode: a.mode,
            children: a.children
        }),
        t.ref = e.ref,
        e.child = t,
        t.return = e,
        t
    }
    function ms(t, e) {
        var n = e.ref;
        if (n === null)
            t !== null && t.ref !== null && (e.flags |= 4194816);
        else {
            if (typeof n != "function" && typeof n != "object")
                throw Error(r(284));
            (t === null || t.ref !== n) && (e.flags |= 4194816)
        }
    }
    function jo(t, e, n, a, s) {
        return ua(e),
        n = fo(t, e, n, a, void 0, s),
        a = ho(),
        t !== null && !wt ? (mo(t, e, s),
        rn(t, e, s)) : (dt && a && Ku(e),
        e.flags |= 1,
        $t(t, e, n, s),
        e.child)
    }
    function yd(t, e, n, a, s, o) {
        return ua(e),
        e.updateQueue = null,
        n = Sh(e, a, n, s),
        vh(t),
        a = ho(),
        t !== null && !wt ? (mo(t, e, o),
        rn(t, e, o)) : (dt && a && Ku(e),
        e.flags |= 1,
        $t(t, e, n, o),
        e.child)
    }
    function gd(t, e, n, a, s) {
        if (ua(e),
        e.stateNode === null) {
            var o = Ua
              , f = n.contextType;
            typeof f == "object" && f !== null && (o = Wt(f)),
            o = new n(a,o),
            e.memoizedState = o.state !== null && o.state !== void 0 ? o.state : null,
            o.updater = Oo,
            e.stateNode = o,
            o._reactInternals = e,
            o = e.stateNode,
            o.props = a,
            o.state = e.memoizedState,
            o.refs = {},
            ao(e),
            f = n.contextType,
            o.context = typeof f == "object" && f !== null ? Wt(f) : Ua,
            o.state = e.memoizedState,
            f = n.getDerivedStateFromProps,
            typeof f == "function" && (Co(e, n, f, a),
            o.state = e.memoizedState),
            typeof n.getDerivedStateFromProps == "function" || typeof o.getSnapshotBeforeUpdate == "function" || typeof o.UNSAFE_componentWillMount != "function" && typeof o.componentWillMount != "function" || (f = o.state,
            typeof o.componentWillMount == "function" && o.componentWillMount(),
            typeof o.UNSAFE_componentWillMount == "function" && o.UNSAFE_componentWillMount(),
            f !== o.state && Oo.enqueueReplaceState(o, o.state, null),
            wi(e, a, o, s),
            Hi(),
            o.state = e.memoizedState),
            typeof o.componentDidMount == "function" && (e.flags |= 4194308),
            a = !0
        } else if (t === null) {
            o = e.stateNode;
            var m = e.memoizedProps
              , T = da(n, m);
            o.props = T;
            var z = o.context
              , N = n.contextType;
            f = Ua,
            typeof N == "object" && N !== null && (f = Wt(N));
            var V = n.getDerivedStateFromProps;
            N = typeof V == "function" || typeof o.getSnapshotBeforeUpdate == "function",
            m = e.pendingProps !== m,
            N || typeof o.UNSAFE_componentWillReceiveProps != "function" && typeof o.componentWillReceiveProps != "function" || (m || z !== f) && ad(e, o, a, f),
            zn = !1;
            var C = e.memoizedState;
            o.state = C,
            wi(e, a, o, s),
            Hi(),
            z = e.memoizedState,
            m || C !== z || zn ? (typeof V == "function" && (Co(e, n, V, a),
            z = e.memoizedState),
            (T = zn || nd(e, n, T, a, C, z, f)) ? (N || typeof o.UNSAFE_componentWillMount != "function" && typeof o.componentWillMount != "function" || (typeof o.componentWillMount == "function" && o.componentWillMount(),
            typeof o.UNSAFE_componentWillMount == "function" && o.UNSAFE_componentWillMount()),
            typeof o.componentDidMount == "function" && (e.flags |= 4194308)) : (typeof o.componentDidMount == "function" && (e.flags |= 4194308),
            e.memoizedProps = a,
            e.memoizedState = z),
            o.props = a,
            o.state = z,
            o.context = f,
            a = T) : (typeof o.componentDidMount == "function" && (e.flags |= 4194308),
            a = !1)
        } else {
            o = e.stateNode,
            io(t, e),
            f = e.memoizedProps,
            N = da(n, f),
            o.props = N,
            V = e.pendingProps,
            C = o.context,
            z = n.contextType,
            T = Ua,
            typeof z == "object" && z !== null && (T = Wt(z)),
            m = n.getDerivedStateFromProps,
            (z = typeof m == "function" || typeof o.getSnapshotBeforeUpdate == "function") || typeof o.UNSAFE_componentWillReceiveProps != "function" && typeof o.componentWillReceiveProps != "function" || (f !== V || C !== T) && ad(e, o, a, T),
            zn = !1,
            C = e.memoizedState,
            o.state = C,
            wi(e, a, o, s),
            Hi();
            var O = e.memoizedState;
            f !== V || C !== O || zn || t !== null && t.dependencies !== null && kl(t.dependencies) ? (typeof m == "function" && (Co(e, n, m, a),
            O = e.memoizedState),
            (N = zn || nd(e, n, N, a, C, O, T) || t !== null && t.dependencies !== null && kl(t.dependencies)) ? (z || typeof o.UNSAFE_componentWillUpdate != "function" && typeof o.componentWillUpdate != "function" || (typeof o.componentWillUpdate == "function" && o.componentWillUpdate(a, O, T),
            typeof o.UNSAFE_componentWillUpdate == "function" && o.UNSAFE_componentWillUpdate(a, O, T)),
            typeof o.componentDidUpdate == "function" && (e.flags |= 4),
            typeof o.getSnapshotBeforeUpdate == "function" && (e.flags |= 1024)) : (typeof o.componentDidUpdate != "function" || f === t.memoizedProps && C === t.memoizedState || (e.flags |= 4),
            typeof o.getSnapshotBeforeUpdate != "function" || f === t.memoizedProps && C === t.memoizedState || (e.flags |= 1024),
            e.memoizedProps = a,
            e.memoizedState = O),
            o.props = a,
            o.state = O,
            o.context = T,
            a = N) : (typeof o.componentDidUpdate != "function" || f === t.memoizedProps && C === t.memoizedState || (e.flags |= 4),
            typeof o.getSnapshotBeforeUpdate != "function" || f === t.memoizedProps && C === t.memoizedState || (e.flags |= 1024),
            a = !1)
        }
        return o = a,
        ms(t, e),
        a = (e.flags & 128) !== 0,
        o || a ? (o = e.stateNode,
        n = a && typeof n.getDerivedStateFromError != "function" ? null : o.render(),
        e.flags |= 1,
        t !== null && a ? (e.child = fa(e, t.child, null, s),
        e.child = fa(e, null, n, s)) : $t(t, e, n, s),
        e.memoizedState = o.state,
        t = e.child) : t = rn(t, e, s),
        t
    }
    function vd(t, e, n, a) {
        return la(),
        e.flags |= 256,
        $t(t, e, n, a),
        e.child
    }
    var Vo = {
        dehydrated: null,
        treeContext: null,
        retryLane: 0,
        hydrationErrors: null
    };
    function _o(t) {
        return {
            baseLanes: t,
            cachePool: uh()
        }
    }
    function Uo(t, e, n) {
        return t = t !== null ? t.childLanes & ~n : 0,
        e && (t |= Ee),
        t
    }
    function Sd(t, e, n) {
        var a = e.pendingProps, s = !1, o = (e.flags & 128) !== 0, f;
        if ((f = o) || (f = t !== null && t.memoizedState === null ? !1 : (Ut.current & 2) !== 0),
        f && (s = !0,
        e.flags &= -129),
        f = (e.flags & 32) !== 0,
        e.flags &= -33,
        t === null) {
            if (dt) {
                if (s ? Nn(e) : Rn(),
                (t = Dt) ? (t = zm(t, Ve),
                t = t !== null && t.data !== "&" ? t : null,
                t !== null && (e.memoizedState = {
                    dehydrated: t,
                    treeContext: An !== null ? {
                        id: Ze,
                        overflow: Ke
                    } : null,
                    retryLane: 536870912,
                    hydrationErrors: null
                },
                n = $f(t),
                n.return = e,
                e.child = n,
                Pt = e,
                Dt = null)) : t = null,
                t === null)
                    throw Mn(e);
                return gr(t) ? e.lanes = 32 : e.lanes = 536870912,
                null
            }
            var m = a.children;
            return a = a.fallback,
            s ? (Rn(),
            s = e.mode,
            m = ps({
                mode: "hidden",
                children: m
            }, s),
            a = ia(a, s, n, null),
            m.return = e,
            a.return = e,
            m.sibling = a,
            e.child = m,
            a = e.child,
            a.memoizedState = _o(n),
            a.childLanes = Uo(t, f, n),
            e.memoizedState = Vo,
            Qi(null, a)) : (Nn(e),
            Bo(e, m))
        }
        var T = t.memoizedState;
        if (T !== null && (m = T.dehydrated,
        m !== null)) {
            if (o)
                e.flags & 256 ? (Nn(e),
                e.flags &= -257,
                e = Lo(t, e, n)) : e.memoizedState !== null ? (Rn(),
                e.child = t.child,
                e.flags |= 128,
                e = null) : (Rn(),
                m = a.fallback,
                s = e.mode,
                a = ps({
                    mode: "visible",
                    children: a.children
                }, s),
                m = ia(m, s, n, null),
                m.flags |= 2,
                a.return = e,
                m.return = e,
                a.sibling = m,
                e.child = a,
                fa(e, t.child, null, n),
                a = e.child,
                a.memoizedState = _o(n),
                a.childLanes = Uo(t, f, n),
                e.memoizedState = Vo,
                e = Qi(null, a));
            else if (Nn(e),
            gr(m)) {
                if (f = m.nextSibling && m.nextSibling.dataset,
                f)
                    var z = f.dgst;
                f = z,
                a = Error(r(419)),
                a.stack = "",
                a.digest = f,
                ji({
                    value: a,
                    source: null,
                    stack: null
                }),
                e = Lo(t, e, n)
            } else if (wt || wa(t, e, n, !1),
            f = (n & t.childLanes) !== 0,
            wt || f) {
                if (f = Et,
                f !== null && (a = lf(f, n),
                a !== 0 && a !== T.retryLane))
                    throw T.retryLane = a,
                    aa(t, a),
                    pe(f, t, a),
                    Ro;
                yr(m) || Es(),
                e = Lo(t, e, n)
            } else
                yr(m) ? (e.flags |= 192,
                e.child = t.child,
                e = null) : (t = T.treeContext,
                Dt = Ue(m.nextSibling),
                Pt = e,
                dt = !0,
                En = null,
                Ve = !1,
                t !== null && eh(e, t),
                e = Bo(e, a.children),
                e.flags |= 4096);
            return e
        }
        return s ? (Rn(),
        m = a.fallback,
        s = e.mode,
        T = t.child,
        z = T.sibling,
        a = nn(T, {
            mode: "hidden",
            children: a.children
        }),
        a.subtreeFlags = T.subtreeFlags & 65011712,
        z !== null ? m = nn(z, m) : (m = ia(m, s, n, null),
        m.flags |= 2),
        m.return = e,
        a.return = e,
        a.sibling = m,
        e.child = a,
        Qi(null, a),
        a = e.child,
        m = t.child.memoizedState,
        m === null ? m = _o(n) : (s = m.cachePool,
        s !== null ? (T = Lt._currentValue,
        s = s.parent !== T ? {
            parent: T,
            pool: T
        } : s) : s = uh(),
        m = {
            baseLanes: m.baseLanes | n,
            cachePool: s
        }),
        a.memoizedState = m,
        a.childLanes = Uo(t, f, n),
        e.memoizedState = Vo,
        Qi(t.child, a)) : (Nn(e),
        n = t.child,
        t = n.sibling,
        n = nn(n, {
            mode: "visible",
            children: a.children
        }),
        n.return = e,
        n.sibling = null,
        t !== null && (f = e.deletions,
        f === null ? (e.deletions = [t],
        e.flags |= 16) : f.push(t)),
        e.child = n,
        e.memoizedState = null,
        n)
    }
    function Bo(t, e) {
        return e = ps({
            mode: "visible",
            children: e
        }, t.mode),
        e.return = t,
        t.child = e
    }
    function ps(t, e) {
        return t = Te(22, t, null, e),
        t.lanes = 0,
        t
    }
    function Lo(t, e, n) {
        return fa(e, t.child, null, n),
        t = Bo(e, e.pendingProps.children),
        t.flags |= 2,
        e.memoizedState = null,
        t
    }
    function Td(t, e, n) {
        t.lanes |= e;
        var a = t.alternate;
        a !== null && (a.lanes |= e),
        Wu(t.return, e, n)
    }
    function Ho(t, e, n, a, s, o) {
        var f = t.memoizedState;
        f === null ? t.memoizedState = {
            isBackwards: e,
            rendering: null,
            renderingStartTime: 0,
            last: a,
            tail: n,
            tailMode: s,
            treeForkCount: o
        } : (f.isBackwards = e,
        f.rendering = null,
        f.renderingStartTime = 0,
        f.last = a,
        f.tail = n,
        f.tailMode = s,
        f.treeForkCount = o)
    }
    function bd(t, e, n) {
        var a = e.pendingProps
          , s = a.revealOrder
          , o = a.tail;
        a = a.children;
        var f = Ut.current
          , m = (f & 2) !== 0;
        if (m ? (f = f & 1 | 2,
        e.flags |= 128) : f &= 1,
        q(Ut, f),
        $t(t, e, a, n),
        a = dt ? Ri : 0,
        !m && t !== null && (t.flags & 128) !== 0)
            t: for (t = e.child; t !== null; ) {
                if (t.tag === 13)
                    t.memoizedState !== null && Td(t, n, e);
                else if (t.tag === 19)
                    Td(t, n, e);
                else if (t.child !== null) {
                    t.child.return = t,
                    t = t.child;
                    continue
                }
                if (t === e)
                    break t;
                for (; t.sibling === null; ) {
                    if (t.return === null || t.return === e)
                        break t;
                    t = t.return
                }
                t.sibling.return = t.return,
                t = t.sibling
            }
        switch (s) {
        case "forwards":
            for (n = e.child,
            s = null; n !== null; )
                t = n.alternate,
                t !== null && as(t) === null && (s = n),
                n = n.sibling;
            n = s,
            n === null ? (s = e.child,
            e.child = null) : (s = n.sibling,
            n.sibling = null),
            Ho(e, !1, s, n, o, a);
            break;
        case "backwards":
        case "unstable_legacy-backwards":
            for (n = null,
            s = e.child,
            e.child = null; s !== null; ) {
                if (t = s.alternate,
                t !== null && as(t) === null) {
                    e.child = s;
                    break
                }
                t = s.sibling,
                s.sibling = n,
                n = s,
                s = t
            }
            Ho(e, !0, n, null, o, a);
            break;
        case "together":
            Ho(e, !1, null, null, void 0, a);
            break;
        default:
            e.memoizedState = null
        }
        return e.child
    }
    function rn(t, e, n) {
        if (t !== null && (e.dependencies = t.dependencies),
        _n |= e.lanes,
        (n & e.childLanes) === 0)
            if (t !== null) {
                if (wa(t, e, n, !1),
                (n & e.childLanes) === 0)
                    return null
            } else
                return null;
        if (t !== null && e.child !== t.child)
            throw Error(r(153));
        if (e.child !== null) {
            for (t = e.child,
            n = nn(t, t.pendingProps),
            e.child = n,
            n.return = e; t.sibling !== null; )
                t = t.sibling,
                n = n.sibling = nn(t, t.pendingProps),
                n.return = e;
            n.sibling = null
        }
        return e.child
    }
    function wo(t, e) {
        return (t.lanes & e) !== 0 ? !0 : (t = t.dependencies,
        !!(t !== null && kl(t)))
    }
    function Cg(t, e, n) {
        switch (e.tag) {
        case 3:
            ae(e, e.stateNode.containerInfo),
            Dn(e, Lt, t.memoizedState.cache),
            la();
            break;
        case 27:
        case 5:
            yi(e);
            break;
        case 4:
            ae(e, e.stateNode.containerInfo);
            break;
        case 10:
            Dn(e, e.type, e.memoizedProps.value);
            break;
        case 31:
            if (e.memoizedState !== null)
                return e.flags |= 128,
                ro(e),
                null;
            break;
        case 13:
            var a = e.memoizedState;
            if (a !== null)
                return a.dehydrated !== null ? (Nn(e),
                e.flags |= 128,
                null) : (n & e.child.childLanes) !== 0 ? Sd(t, e, n) : (Nn(e),
                t = rn(t, e, n),
                t !== null ? t.sibling : null);
            Nn(e);
            break;
        case 19:
            var s = (t.flags & 128) !== 0;
            if (a = (n & e.childLanes) !== 0,
            a || (wa(t, e, n, !1),
            a = (n & e.childLanes) !== 0),
            s) {
                if (a)
                    return bd(t, e, n);
                e.flags |= 128
            }
            if (s = e.memoizedState,
            s !== null && (s.rendering = null,
            s.tail = null,
            s.lastEffect = null),
            q(Ut, Ut.current),
            a)
                break;
            return null;
        case 22:
            return e.lanes = 0,
            dd(t, e, n, e.pendingProps);
        case 24:
            Dn(e, Lt, t.memoizedState.cache)
        }
        return rn(t, e, n)
    }
    function xd(t, e, n) {
        if (t !== null)
            if (t.memoizedProps !== e.pendingProps)
                wt = !0;
            else {
                if (!wo(t, n) && (e.flags & 128) === 0)
                    return wt = !1,
                    Cg(t, e, n);
                wt = (t.flags & 131072) !== 0
            }
        else
            wt = !1,
            dt && (e.flags & 1048576) !== 0 && th(e, Ri, e.index);
        switch (e.lanes = 0,
        e.tag) {
        case 16:
            t: {
                var a = e.pendingProps;
                if (t = ra(e.elementType),
                e.type = t,
                typeof t == "function")
                    Xu(t) ? (a = da(t, a),
                    e.tag = 1,
                    e = gd(null, e, t, a, n)) : (e.tag = 0,
                    e = jo(null, e, t, a, n));
                else {
                    if (t != null) {
                        var s = t.$$typeof;
                        if (s === et) {
                            e.tag = 11,
                            e = cd(null, e, t, a, n);
                            break t
                        } else if (s === P) {
                            e.tag = 14,
                            e = fd(null, e, t, a, n);
                            break t
                        }
                    }
                    throw e = De(t) || t,
                    Error(r(306, e, ""))
                }
            }
            return e;
        case 0:
            return jo(t, e, e.type, e.pendingProps, n);
        case 1:
            return a = e.type,
            s = da(a, e.pendingProps),
            gd(t, e, a, s, n);
        case 3:
            t: {
                if (ae(e, e.stateNode.containerInfo),
                t === null)
                    throw Error(r(387));
                a = e.pendingProps;
                var o = e.memoizedState;
                s = o.element,
                io(t, e),
                wi(e, a, null, n);
                var f = e.memoizedState;
                if (a = f.cache,
                Dn(e, Lt, a),
                a !== o.cache && $u(e, [Lt], n, !0),
                Hi(),
                a = f.element,
                o.isDehydrated)
                    if (o = {
                        element: a,
                        isDehydrated: !1,
                        cache: f.cache
                    },
                    e.updateQueue.baseState = o,
                    e.memoizedState = o,
                    e.flags & 256) {
                        e = vd(t, e, a, n);
                        break t
                    } else if (a !== s) {
                        s = Ne(Error(r(424)), e),
                        ji(s),
                        e = vd(t, e, a, n);
                        break t
                    } else
                        for (t = e.stateNode.containerInfo,
                        t.nodeType === 9 ? t = t.body : t = t.nodeName === "HTML" ? t.ownerDocument.body : t,
                        Dt = Ue(t.firstChild),
                        Pt = e,
                        dt = !0,
                        En = null,
                        Ve = !0,
                        n = dh(e, null, a, n),
                        e.child = n; n; )
                            n.flags = n.flags & -3 | 4096,
                            n = n.sibling;
                else {
                    if (la(),
                    a === s) {
                        e = rn(t, e, n);
                        break t
                    }
                    $t(t, e, a, n)
                }
                e = e.child
            }
            return e;
        case 26:
            return ms(t, e),
            t === null ? (n = Vm(e.type, null, e.pendingProps, null)) ? e.memoizedState = n : dt || (n = e.type,
            t = e.pendingProps,
            a = Rs(ut.current).createElement(n),
            a[kt] = e,
            a[re] = t,
            It(a, n, t),
            Zt(a),
            e.stateNode = a) : e.memoizedState = Vm(e.type, t.memoizedProps, e.pendingProps, t.memoizedState),
            null;
        case 27:
            return yi(e),
            t === null && dt && (a = e.stateNode = Nm(e.type, e.pendingProps, ut.current),
            Pt = e,
            Ve = !0,
            s = Dt,
            wn(e.type) ? (vr = s,
            Dt = Ue(a.firstChild)) : Dt = s),
            $t(t, e, e.pendingProps.children, n),
            ms(t, e),
            t === null && (e.flags |= 4194304),
            e.child;
        case 5:
            return t === null && dt && ((s = a = Dt) && (a = iv(a, e.type, e.pendingProps, Ve),
            a !== null ? (e.stateNode = a,
            Pt = e,
            Dt = Ue(a.firstChild),
            Ve = !1,
            s = !0) : s = !1),
            s || Mn(e)),
            yi(e),
            s = e.type,
            o = e.pendingProps,
            f = t !== null ? t.memoizedProps : null,
            a = o.children,
            dr(s, o) ? a = null : f !== null && dr(s, f) && (e.flags |= 32),
            e.memoizedState !== null && (s = fo(t, e, Sg, null, null, n),
            ll._currentValue = s),
            ms(t, e),
            $t(t, e, a, n),
            e.child;
        case 6:
            return t === null && dt && ((t = n = Dt) && (n = lv(n, e.pendingProps, Ve),
            n !== null ? (e.stateNode = n,
            Pt = e,
            Dt = null,
            t = !0) : t = !1),
            t || Mn(e)),
            null;
        case 13:
            return Sd(t, e, n);
        case 4:
            return ae(e, e.stateNode.containerInfo),
            a = e.pendingProps,
            t === null ? e.child = fa(e, null, a, n) : $t(t, e, a, n),
            e.child;
        case 11:
            return cd(t, e, e.type, e.pendingProps, n);
        case 7:
            return $t(t, e, e.pendingProps, n),
            e.child;
        case 8:
            return $t(t, e, e.pendingProps.children, n),
            e.child;
        case 12:
            return $t(t, e, e.pendingProps.children, n),
            e.child;
        case 10:
            return a = e.pendingProps,
            Dn(e, e.type, a.value),
            $t(t, e, a.children, n),
            e.child;
        case 9:
            return s = e.type._context,
            a = e.pendingProps.children,
            ua(e),
            s = Wt(s),
            a = a(s),
            e.flags |= 1,
            $t(t, e, a, n),
            e.child;
        case 14:
            return fd(t, e, e.type, e.pendingProps, n);
        case 15:
            return hd(t, e, e.type, e.pendingProps, n);
        case 19:
            return bd(t, e, n);
        case 31:
            return zg(t, e, n);
        case 22:
            return dd(t, e, n, e.pendingProps);
        case 24:
            return ua(e),
            a = Wt(Lt),
            t === null ? (s = eo(),
            s === null && (s = Et,
            o = Iu(),
            s.pooledCache = o,
            o.refCount++,
            o !== null && (s.pooledCacheLanes |= n),
            s = o),
            e.memoizedState = {
                parent: a,
                cache: s
            },
            ao(e),
            Dn(e, Lt, s)) : ((t.lanes & n) !== 0 && (io(t, e),
            wi(e, null, null, n),
            Hi()),
            s = t.memoizedState,
            o = e.memoizedState,
            s.parent !== a ? (s = {
                parent: a,
                cache: a
            },
            e.memoizedState = s,
            e.lanes === 0 && (e.memoizedState = e.updateQueue.baseState = s),
            Dn(e, Lt, a)) : (a = o.cache,
            Dn(e, Lt, a),
            a !== s.cache && $u(e, [Lt], n, !0))),
            $t(t, e, e.pendingProps.children, n),
            e.child;
        case 29:
            throw e.pendingProps
        }
        throw Error(r(156, e.tag))
    }
    function cn(t) {
        t.flags |= 4
    }
    function Yo(t, e, n, a, s) {
        if ((e = (t.mode & 32) !== 0) && (e = !1),
        e) {
            if (t.flags |= 16777216,
            (s & 335544128) === s)
                if (t.stateNode.complete)
                    t.flags |= 8192;
                else if (kd())
                    t.flags |= 8192;
                else
                    throw ca = Il,
                    no
        } else
            t.flags &= -16777217
    }
    function Ad(t, e) {
        if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
            t.flags &= -16777217;
        else if (t.flags |= 16777216,
        !Hm(e))
            if (kd())
                t.flags |= 8192;
            else
                throw ca = Il,
                no
    }
    function ys(t, e) {
        e !== null && (t.flags |= 4),
        t.flags & 16384 && (e = t.tag !== 22 ? ef() : 536870912,
        t.lanes |= e,
        Wa |= e)
    }
    function Zi(t, e) {
        if (!dt)
            switch (t.tailMode) {
            case "hidden":
                e = t.tail;
                for (var n = null; e !== null; )
                    e.alternate !== null && (n = e),
                    e = e.sibling;
                n === null ? t.tail = null : n.sibling = null;
                break;
            case "collapsed":
                n = t.tail;
                for (var a = null; n !== null; )
                    n.alternate !== null && (a = n),
                    n = n.sibling;
                a === null ? e || t.tail === null ? t.tail = null : t.tail.sibling = null : a.sibling = null
            }
    }
    function zt(t) {
        var e = t.alternate !== null && t.alternate.child === t.child
          , n = 0
          , a = 0;
        if (e)
            for (var s = t.child; s !== null; )
                n |= s.lanes | s.childLanes,
                a |= s.subtreeFlags & 65011712,
                a |= s.flags & 65011712,
                s.return = t,
                s = s.sibling;
        else
            for (s = t.child; s !== null; )
                n |= s.lanes | s.childLanes,
                a |= s.subtreeFlags,
                a |= s.flags,
                s.return = t,
                s = s.sibling;
        return t.subtreeFlags |= a,
        t.childLanes = n,
        e
    }
    function Og(t, e, n) {
        var a = e.pendingProps;
        switch (Ju(e),
        e.tag) {
        case 16:
        case 15:
        case 0:
        case 11:
        case 7:
        case 8:
        case 12:
        case 9:
        case 14:
            return zt(e),
            null;
        case 1:
            return zt(e),
            null;
        case 3:
            return n = e.stateNode,
            a = null,
            t !== null && (a = t.memoizedState.cache),
            e.memoizedState.cache !== a && (e.flags |= 2048),
            sn(Lt),
            _t(),
            n.pendingContext && (n.context = n.pendingContext,
            n.pendingContext = null),
            (t === null || t.child === null) && (Ha(e) ? cn(e) : t === null || t.memoizedState.isDehydrated && (e.flags & 256) === 0 || (e.flags |= 1024,
            ku())),
            zt(e),
            null;
        case 26:
            var s = e.type
              , o = e.memoizedState;
            return t === null ? (cn(e),
            o !== null ? (zt(e),
            Ad(e, o)) : (zt(e),
            Yo(e, s, null, a, n))) : o ? o !== t.memoizedState ? (cn(e),
            zt(e),
            Ad(e, o)) : (zt(e),
            e.flags &= -16777217) : (t = t.memoizedProps,
            t !== a && cn(e),
            zt(e),
            Yo(e, s, t, a, n)),
            null;
        case 27:
            if (zl(e),
            n = ut.current,
            s = e.type,
            t !== null && e.stateNode != null)
                t.memoizedProps !== a && cn(e);
            else {
                if (!a) {
                    if (e.stateNode === null)
                        throw Error(r(166));
                    return zt(e),
                    null
                }
                t = K.current,
                Ha(e) ? nh(e) : (t = Nm(s, a, n),
                e.stateNode = t,
                cn(e))
            }
            return zt(e),
            null;
        case 5:
            if (zl(e),
            s = e.type,
            t !== null && e.stateNode != null)
                t.memoizedProps !== a && cn(e);
            else {
                if (!a) {
                    if (e.stateNode === null)
                        throw Error(r(166));
                    return zt(e),
                    null
                }
                if (o = K.current,
                Ha(e))
                    nh(e);
                else {
                    var f = Rs(ut.current);
                    switch (o) {
                    case 1:
                        o = f.createElementNS("http://www.w3.org/2000/svg", s);
                        break;
                    case 2:
                        o = f.createElementNS("http://www.w3.org/1998/Math/MathML", s);
                        break;
                    default:
                        switch (s) {
                        case "svg":
                            o = f.createElementNS("http://www.w3.org/2000/svg", s);
                            break;
                        case "math":
                            o = f.createElementNS("http://www.w3.org/1998/Math/MathML", s);
                            break;
                        case "script":
                            o = f.createElement("div"),
                            o.innerHTML = "<script><\/script>",
                            o = o.removeChild(o.firstChild);
                            break;
                        case "select":
                            o = typeof a.is == "string" ? f.createElement("select", {
                                is: a.is
                            }) : f.createElement("select"),
                            a.multiple ? o.multiple = !0 : a.size && (o.size = a.size);
                            break;
                        default:
                            o = typeof a.is == "string" ? f.createElement(s, {
                                is: a.is
                            }) : f.createElement(s)
                        }
                    }
                    o[kt] = e,
                    o[re] = a;
                    t: for (f = e.child; f !== null; ) {
                        if (f.tag === 5 || f.tag === 6)
                            o.appendChild(f.stateNode);
                        else if (f.tag !== 4 && f.tag !== 27 && f.child !== null) {
                            f.child.return = f,
                            f = f.child;
                            continue
                        }
                        if (f === e)
                            break t;
                        for (; f.sibling === null; ) {
                            if (f.return === null || f.return === e)
                                break t;
                            f = f.return
                        }
                        f.sibling.return = f.return,
                        f = f.sibling
                    }
                    e.stateNode = o;
                    t: switch (It(o, s, a),
                    s) {
                    case "button":
                    case "input":
                    case "select":
                    case "textarea":
                        a = !!a.autoFocus;
                        break t;
                    case "img":
                        a = !0;
                        break t;
                    default:
                        a = !1
                    }
                    a && cn(e)
                }
            }
            return zt(e),
            Yo(e, e.type, t === null ? null : t.memoizedProps, e.pendingProps, n),
            null;
        case 6:
            if (t && e.stateNode != null)
                t.memoizedProps !== a && cn(e);
            else {
                if (typeof a != "string" && e.stateNode === null)
                    throw Error(r(166));
                if (t = ut.current,
                Ha(e)) {
                    if (t = e.stateNode,
                    n = e.memoizedProps,
                    a = null,
                    s = Pt,
                    s !== null)
                        switch (s.tag) {
                        case 27:
                        case 5:
                            a = s.memoizedProps
                        }
                    t[kt] = e,
                    t = !!(t.nodeValue === n || a !== null && a.suppressHydrationWarning === !0 || Sm(t.nodeValue, n)),
                    t || Mn(e, !0)
                } else
                    t = Rs(t).createTextNode(a),
                    t[kt] = e,
                    e.stateNode = t
            }
            return zt(e),
            null;
        case 31:
            if (n = e.memoizedState,
            t === null || t.memoizedState !== null) {
                if (a = Ha(e),
                n !== null) {
                    if (t === null) {
                        if (!a)
                            throw Error(r(318));
                        if (t = e.memoizedState,
                        t = t !== null ? t.dehydrated : null,
                        !t)
                            throw Error(r(557));
                        t[kt] = e
                    } else
                        la(),
                        (e.flags & 128) === 0 && (e.memoizedState = null),
                        e.flags |= 4;
                    zt(e),
                    t = !1
                } else
                    n = ku(),
                    t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = n),
                    t = !0;
                if (!t)
                    return e.flags & 256 ? (xe(e),
                    e) : (xe(e),
                    null);
                if ((e.flags & 128) !== 0)
                    throw Error(r(558))
            }
            return zt(e),
            null;
        case 13:
            if (a = e.memoizedState,
            t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
                if (s = Ha(e),
                a !== null && a.dehydrated !== null) {
                    if (t === null) {
                        if (!s)
                            throw Error(r(318));
                        if (s = e.memoizedState,
                        s = s !== null ? s.dehydrated : null,
                        !s)
                            throw Error(r(317));
                        s[kt] = e
                    } else
                        la(),
                        (e.flags & 128) === 0 && (e.memoizedState = null),
                        e.flags |= 4;
                    zt(e),
                    s = !1
                } else
                    s = ku(),
                    t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = s),
                    s = !0;
                if (!s)
                    return e.flags & 256 ? (xe(e),
                    e) : (xe(e),
                    null)
            }
            return xe(e),
            (e.flags & 128) !== 0 ? (e.lanes = n,
            e) : (n = a !== null,
            t = t !== null && t.memoizedState !== null,
            n && (a = e.child,
            s = null,
            a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (s = a.alternate.memoizedState.cachePool.pool),
            o = null,
            a.memoizedState !== null && a.memoizedState.cachePool !== null && (o = a.memoizedState.cachePool.pool),
            o !== s && (a.flags |= 2048)),
            n !== t && n && (e.child.flags |= 8192),
            ys(e, e.updateQueue),
            zt(e),
            null);
        case 4:
            return _t(),
            t === null && or(e.stateNode.containerInfo),
            zt(e),
            null;
        case 10:
            return sn(e.type),
            zt(e),
            null;
        case 19:
            if (U(Ut),
            a = e.memoizedState,
            a === null)
                return zt(e),
                null;
            if (s = (e.flags & 128) !== 0,
            o = a.rendering,
            o === null)
                if (s)
                    Zi(a, !1);
                else {
                    if (jt !== 0 || t !== null && (t.flags & 128) !== 0)
                        for (t = e.child; t !== null; ) {
                            if (o = as(t),
                            o !== null) {
                                for (e.flags |= 128,
                                Zi(a, !1),
                                t = o.updateQueue,
                                e.updateQueue = t,
                                ys(e, t),
                                e.subtreeFlags = 0,
                                t = n,
                                n = e.child; n !== null; )
                                    Wf(n, t),
                                    n = n.sibling;
                                return q(Ut, Ut.current & 1 | 2),
                                dt && an(e, a.treeForkCount),
                                e.child
                            }
                            t = t.sibling
                        }
                    a.tail !== null && ye() > bs && (e.flags |= 128,
                    s = !0,
                    Zi(a, !1),
                    e.lanes = 4194304)
                }
            else {
                if (!s)
                    if (t = as(o),
                    t !== null) {
                        if (e.flags |= 128,
                        s = !0,
                        t = t.updateQueue,
                        e.updateQueue = t,
                        ys(e, t),
                        Zi(a, !0),
                        a.tail === null && a.tailMode === "hidden" && !o.alternate && !dt)
                            return zt(e),
                            null
                    } else
                        2 * ye() - a.renderingStartTime > bs && n !== 536870912 && (e.flags |= 128,
                        s = !0,
                        Zi(a, !1),
                        e.lanes = 4194304);
                a.isBackwards ? (o.sibling = e.child,
                e.child = o) : (t = a.last,
                t !== null ? t.sibling = o : e.child = o,
                a.last = o)
            }
            return a.tail !== null ? (t = a.tail,
            a.rendering = t,
            a.tail = t.sibling,
            a.renderingStartTime = ye(),
            t.sibling = null,
            n = Ut.current,
            q(Ut, s ? n & 1 | 2 : n & 1),
            dt && an(e, a.treeForkCount),
            t) : (zt(e),
            null);
        case 22:
        case 23:
            return xe(e),
            oo(),
            a = e.memoizedState !== null,
            t !== null ? t.memoizedState !== null !== a && (e.flags |= 8192) : a && (e.flags |= 8192),
            a ? (n & 536870912) !== 0 && (e.flags & 128) === 0 && (zt(e),
            e.subtreeFlags & 6 && (e.flags |= 8192)) : zt(e),
            n = e.updateQueue,
            n !== null && ys(e, n.retryQueue),
            n = null,
            t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (n = t.memoizedState.cachePool.pool),
            a = null,
            e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool),
            a !== n && (e.flags |= 2048),
            t !== null && U(oa),
            null;
        case 24:
            return n = null,
            t !== null && (n = t.memoizedState.cache),
            e.memoizedState.cache !== n && (e.flags |= 2048),
            sn(Lt),
            zt(e),
            null;
        case 25:
            return null;
        case 30:
            return null
        }
        throw Error(r(156, e.tag))
    }
    function Ng(t, e) {
        switch (Ju(e),
        e.tag) {
        case 1:
            return t = e.flags,
            t & 65536 ? (e.flags = t & -65537 | 128,
            e) : null;
        case 3:
            return sn(Lt),
            _t(),
            t = e.flags,
            (t & 65536) !== 0 && (t & 128) === 0 ? (e.flags = t & -65537 | 128,
            e) : null;
        case 26:
        case 27:
        case 5:
            return zl(e),
            null;
        case 31:
            if (e.memoizedState !== null) {
                if (xe(e),
                e.alternate === null)
                    throw Error(r(340));
                la()
            }
            return t = e.flags,
            t & 65536 ? (e.flags = t & -65537 | 128,
            e) : null;
        case 13:
            if (xe(e),
            t = e.memoizedState,
            t !== null && t.dehydrated !== null) {
                if (e.alternate === null)
                    throw Error(r(340));
                la()
            }
            return t = e.flags,
            t & 65536 ? (e.flags = t & -65537 | 128,
            e) : null;
        case 19:
            return U(Ut),
            null;
        case 4:
            return _t(),
            null;
        case 10:
            return sn(e.type),
            null;
        case 22:
        case 23:
            return xe(e),
            oo(),
            t !== null && U(oa),
            t = e.flags,
            t & 65536 ? (e.flags = t & -65537 | 128,
            e) : null;
        case 24:
            return sn(Lt),
            null;
        case 25:
            return null;
        default:
            return null
        }
    }
    function Ed(t, e) {
        switch (Ju(e),
        e.tag) {
        case 3:
            sn(Lt),
            _t();
            break;
        case 26:
        case 27:
        case 5:
            zl(e);
            break;
        case 4:
            _t();
            break;
        case 31:
            e.memoizedState !== null && xe(e);
            break;
        case 13:
            xe(e);
            break;
        case 19:
            U(Ut);
            break;
        case 10:
            sn(e.type);
            break;
        case 22:
        case 23:
            xe(e),
            oo(),
            t !== null && U(oa);
            break;
        case 24:
            sn(Lt)
        }
    }
    function Ki(t, e) {
        try {
            var n = e.updateQueue
              , a = n !== null ? n.lastEffect : null;
            if (a !== null) {
                var s = a.next;
                n = s;
                do {
                    if ((n.tag & t) === t) {
                        a = void 0;
                        var o = n.create
                          , f = n.inst;
                        a = o(),
                        f.destroy = a
                    }
                    n = n.next
                } while (n !== s)
            }
        } catch (m) {
            Tt(e, e.return, m)
        }
    }
    function jn(t, e, n) {
        try {
            var a = e.updateQueue
              , s = a !== null ? a.lastEffect : null;
            if (s !== null) {
                var o = s.next;
                a = o;
                do {
                    if ((a.tag & t) === t) {
                        var f = a.inst
                          , m = f.destroy;
                        if (m !== void 0) {
                            f.destroy = void 0,
                            s = e;
                            var T = n
                              , z = m;
                            try {
                                z()
                            } catch (N) {
                                Tt(s, T, N)
                            }
                        }
                    }
                    a = a.next
                } while (a !== o)
            }
        } catch (N) {
            Tt(e, e.return, N)
        }
    }
    function Md(t) {
        var e = t.updateQueue;
        if (e !== null) {
            var n = t.stateNode;
            try {
                ph(e, n)
            } catch (a) {
                Tt(t, t.return, a)
            }
        }
    }
    function Dd(t, e, n) {
        n.props = da(t.type, t.memoizedProps),
        n.state = t.memoizedState;
        try {
            n.componentWillUnmount()
        } catch (a) {
            Tt(t, e, a)
        }
    }
    function Ji(t, e) {
        try {
            var n = t.ref;
            if (n !== null) {
                switch (t.tag) {
                case 26:
                case 27:
                case 5:
                    var a = t.stateNode;
                    break;
                case 30:
                    a = t.stateNode;
                    break;
                default:
                    a = t.stateNode
                }
                typeof n == "function" ? t.refCleanup = n(a) : n.current = a
            }
        } catch (s) {
            Tt(t, e, s)
        }
    }
    function Je(t, e) {
        var n = t.ref
          , a = t.refCleanup;
        if (n !== null)
            if (typeof a == "function")
                try {
                    a()
                } catch (s) {
                    Tt(t, e, s)
                } finally {
                    t.refCleanup = null,
                    t = t.alternate,
                    t != null && (t.refCleanup = null)
                }
            else if (typeof n == "function")
                try {
                    n(null)
                } catch (s) {
                    Tt(t, e, s)
                }
            else
                n.current = null
    }
    function zd(t) {
        var e = t.type
          , n = t.memoizedProps
          , a = t.stateNode;
        try {
            t: switch (e) {
            case "button":
            case "input":
            case "select":
            case "textarea":
                n.autoFocus && a.focus();
                break t;
            case "img":
                n.src ? a.src = n.src : n.srcSet && (a.srcset = n.srcSet)
            }
        } catch (s) {
            Tt(t, t.return, s)
        }
    }
    function qo(t, e, n) {
        try {
            var a = t.stateNode;
            $g(a, t.type, n, e),
            a[re] = e
        } catch (s) {
            Tt(t, t.return, s)
        }
    }
    function Cd(t) {
        return t.tag === 5 || t.tag === 3 || t.tag === 26 || t.tag === 27 && wn(t.type) || t.tag === 4
    }
    function Go(t) {
        t: for (; ; ) {
            for (; t.sibling === null; ) {
                if (t.return === null || Cd(t.return))
                    return null;
                t = t.return
            }
            for (t.sibling.return = t.return,
            t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18; ) {
                if (t.tag === 27 && wn(t.type) || t.flags & 2 || t.child === null || t.tag === 4)
                    continue t;
                t.child.return = t,
                t = t.child
            }
            if (!(t.flags & 2))
                return t.stateNode
        }
    }
    function Xo(t, e, n) {
        var a = t.tag;
        if (a === 5 || a === 6)
            t = t.stateNode,
            e ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(t, e) : (e = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n,
            e.appendChild(t),
            n = n._reactRootContainer,
            n != null || e.onclick !== null || (e.onclick = tn));
        else if (a !== 4 && (a === 27 && wn(t.type) && (n = t.stateNode,
        e = null),
        t = t.child,
        t !== null))
            for (Xo(t, e, n),
            t = t.sibling; t !== null; )
                Xo(t, e, n),
                t = t.sibling
    }
    function gs(t, e, n) {
        var a = t.tag;
        if (a === 5 || a === 6)
            t = t.stateNode,
            e ? n.insertBefore(t, e) : n.appendChild(t);
        else if (a !== 4 && (a === 27 && wn(t.type) && (n = t.stateNode),
        t = t.child,
        t !== null))
            for (gs(t, e, n),
            t = t.sibling; t !== null; )
                gs(t, e, n),
                t = t.sibling
    }
    function Od(t) {
        var e = t.stateNode
          , n = t.memoizedProps;
        try {
            for (var a = t.type, s = e.attributes; s.length; )
                e.removeAttributeNode(s[0]);
            It(e, a, n),
            e[kt] = t,
            e[re] = n
        } catch (o) {
            Tt(t, t.return, o)
        }
    }
    var fn = !1
      , Yt = !1
      , Qo = !1
      , Nd = typeof WeakSet == "function" ? WeakSet : Set
      , Kt = null;
    function Rg(t, e) {
        if (t = t.containerInfo,
        fr = Hs,
        t = Gf(t),
        Bu(t)) {
            if ("selectionStart"in t)
                var n = {
                    start: t.selectionStart,
                    end: t.selectionEnd
                };
            else
                t: {
                    n = (n = t.ownerDocument) && n.defaultView || window;
                    var a = n.getSelection && n.getSelection();
                    if (a && a.rangeCount !== 0) {
                        n = a.anchorNode;
                        var s = a.anchorOffset
                          , o = a.focusNode;
                        a = a.focusOffset;
                        try {
                            n.nodeType,
                            o.nodeType
                        } catch {
                            n = null;
                            break t
                        }
                        var f = 0
                          , m = -1
                          , T = -1
                          , z = 0
                          , N = 0
                          , V = t
                          , C = null;
                        e: for (; ; ) {
                            for (var O; V !== n || s !== 0 && V.nodeType !== 3 || (m = f + s),
                            V !== o || a !== 0 && V.nodeType !== 3 || (T = f + a),
                            V.nodeType === 3 && (f += V.nodeValue.length),
                            (O = V.firstChild) !== null; )
                                C = V,
                                V = O;
                            for (; ; ) {
                                if (V === t)
                                    break e;
                                if (C === n && ++z === s && (m = f),
                                C === o && ++N === a && (T = f),
                                (O = V.nextSibling) !== null)
                                    break;
                                V = C,
                                C = V.parentNode
                            }
                            V = O
                        }
                        n = m === -1 || T === -1 ? null : {
                            start: m,
                            end: T
                        }
                    } else
                        n = null
                }
            n = n || {
                start: 0,
                end: 0
            }
        } else
            n = null;
        for (hr = {
            focusedElem: t,
            selectionRange: n
        },
        Hs = !1,
        Kt = e; Kt !== null; )
            if (e = Kt,
            t = e.child,
            (e.subtreeFlags & 1028) !== 0 && t !== null)
                t.return = e,
                Kt = t;
            else
                for (; Kt !== null; ) {
                    switch (e = Kt,
                    o = e.alternate,
                    t = e.flags,
                    e.tag) {
                    case 0:
                        if ((t & 4) !== 0 && (t = e.updateQueue,
                        t = t !== null ? t.events : null,
                        t !== null))
                            for (n = 0; n < t.length; n++)
                                s = t[n],
                                s.ref.impl = s.nextImpl;
                        break;
                    case 11:
                    case 15:
                        break;
                    case 1:
                        if ((t & 1024) !== 0 && o !== null) {
                            t = void 0,
                            n = e,
                            s = o.memoizedProps,
                            o = o.memoizedState,
                            a = n.stateNode;
                            try {
                                var Q = da(n.type, s);
                                t = a.getSnapshotBeforeUpdate(Q, o),
                                a.__reactInternalSnapshotBeforeUpdate = t
                            } catch (I) {
                                Tt(n, n.return, I)
                            }
                        }
                        break;
                    case 3:
                        if ((t & 1024) !== 0) {
                            if (t = e.stateNode.containerInfo,
                            n = t.nodeType,
                            n === 9)
                                pr(t);
                            else if (n === 1)
                                switch (t.nodeName) {
                                case "HEAD":
                                case "HTML":
                                case "BODY":
                                    pr(t);
                                    break;
                                default:
                                    t.textContent = ""
                                }
                        }
                        break;
                    case 5:
                    case 26:
                    case 27:
                    case 6:
                    case 4:
                    case 17:
                        break;
                    default:
                        if ((t & 1024) !== 0)
                            throw Error(r(163))
                    }
                    if (t = e.sibling,
                    t !== null) {
                        t.return = e.return,
                        Kt = t;
                        break
                    }
                    Kt = e.return
                }
    }
    function Rd(t, e, n) {
        var a = n.flags;
        switch (n.tag) {
        case 0:
        case 11:
        case 15:
            dn(t, n),
            a & 4 && Ki(5, n);
            break;
        case 1:
            if (dn(t, n),
            a & 4)
                if (t = n.stateNode,
                e === null)
                    try {
                        t.componentDidMount()
                    } catch (f) {
                        Tt(n, n.return, f)
                    }
                else {
                    var s = da(n.type, e.memoizedProps);
                    e = e.memoizedState;
                    try {
                        t.componentDidUpdate(s, e, t.__reactInternalSnapshotBeforeUpdate)
                    } catch (f) {
                        Tt(n, n.return, f)
                    }
                }
            a & 64 && Md(n),
            a & 512 && Ji(n, n.return);
            break;
        case 3:
            if (dn(t, n),
            a & 64 && (t = n.updateQueue,
            t !== null)) {
                if (e = null,
                n.child !== null)
                    switch (n.child.tag) {
                    case 27:
                    case 5:
                        e = n.child.stateNode;
                        break;
                    case 1:
                        e = n.child.stateNode
                    }
                try {
                    ph(t, e)
                } catch (f) {
                    Tt(n, n.return, f)
                }
            }
            break;
        case 27:
            e === null && a & 4 && Od(n);
        case 26:
        case 5:
            dn(t, n),
            e === null && a & 4 && zd(n),
            a & 512 && Ji(n, n.return);
            break;
        case 12:
            dn(t, n);
            break;
        case 31:
            dn(t, n),
            a & 4 && _d(t, n);
            break;
        case 13:
            dn(t, n),
            a & 4 && Ud(t, n),
            a & 64 && (t = n.memoizedState,
            t !== null && (t = t.dehydrated,
            t !== null && (n = Yg.bind(null, n),
            sv(t, n))));
            break;
        case 22:
            if (a = n.memoizedState !== null || fn,
            !a) {
                e = e !== null && e.memoizedState !== null || Yt,
                s = fn;
                var o = Yt;
                fn = a,
                (Yt = e) && !o ? mn(t, n, (n.subtreeFlags & 8772) !== 0) : dn(t, n),
                fn = s,
                Yt = o
            }
            break;
        case 30:
            break;
        default:
            dn(t, n)
        }
    }
    function jd(t) {
        var e = t.alternate;
        e !== null && (t.alternate = null,
        jd(e)),
        t.child = null,
        t.deletions = null,
        t.sibling = null,
        t.tag === 5 && (e = t.stateNode,
        e !== null && Su(e)),
        t.stateNode = null,
        t.return = null,
        t.dependencies = null,
        t.memoizedProps = null,
        t.memoizedState = null,
        t.pendingProps = null,
        t.stateNode = null,
        t.updateQueue = null
    }
    var Ot = null
      , fe = !1;
    function hn(t, e, n) {
        for (n = n.child; n !== null; )
            Vd(t, e, n),
            n = n.sibling
    }
    function Vd(t, e, n) {
        if (ge && typeof ge.onCommitFiberUnmount == "function")
            try {
                ge.onCommitFiberUnmount(gi, n)
            } catch {}
        switch (n.tag) {
        case 26:
            Yt || Je(n, e),
            hn(t, e, n),
            n.memoizedState ? n.memoizedState.count-- : n.stateNode && (n = n.stateNode,
            n.parentNode.removeChild(n));
            break;
        case 27:
            Yt || Je(n, e);
            var a = Ot
              , s = fe;
            wn(n.type) && (Ot = n.stateNode,
            fe = !1),
            hn(t, e, n),
            nl(n.stateNode),
            Ot = a,
            fe = s;
            break;
        case 5:
            Yt || Je(n, e);
        case 6:
            if (a = Ot,
            s = fe,
            Ot = null,
            hn(t, e, n),
            Ot = a,
            fe = s,
            Ot !== null)
                if (fe)
                    try {
                        (Ot.nodeType === 9 ? Ot.body : Ot.nodeName === "HTML" ? Ot.ownerDocument.body : Ot).removeChild(n.stateNode)
                    } catch (o) {
                        Tt(n, e, o)
                    }
                else
                    try {
                        Ot.removeChild(n.stateNode)
                    } catch (o) {
                        Tt(n, e, o)
                    }
            break;
        case 18:
            Ot !== null && (fe ? (t = Ot,
            Mm(t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, n.stateNode),
            li(t)) : Mm(Ot, n.stateNode));
            break;
        case 4:
            a = Ot,
            s = fe,
            Ot = n.stateNode.containerInfo,
            fe = !0,
            hn(t, e, n),
            Ot = a,
            fe = s;
            break;
        case 0:
        case 11:
        case 14:
        case 15:
            jn(2, n, e),
            Yt || jn(4, n, e),
            hn(t, e, n);
            break;
        case 1:
            Yt || (Je(n, e),
            a = n.stateNode,
            typeof a.componentWillUnmount == "function" && Dd(n, e, a)),
            hn(t, e, n);
            break;
        case 21:
            hn(t, e, n);
            break;
        case 22:
            Yt = (a = Yt) || n.memoizedState !== null,
            hn(t, e, n),
            Yt = a;
            break;
        default:
            hn(t, e, n)
        }
    }
    function _d(t, e) {
        if (e.memoizedState === null && (t = e.alternate,
        t !== null && (t = t.memoizedState,
        t !== null))) {
            t = t.dehydrated;
            try {
                li(t)
            } catch (n) {
                Tt(e, e.return, n)
            }
        }
    }
    function Ud(t, e) {
        if (e.memoizedState === null && (t = e.alternate,
        t !== null && (t = t.memoizedState,
        t !== null && (t = t.dehydrated,
        t !== null))))
            try {
                li(t)
            } catch (n) {
                Tt(e, e.return, n)
            }
    }
    function jg(t) {
        switch (t.tag) {
        case 31:
        case 13:
        case 19:
            var e = t.stateNode;
            return e === null && (e = t.stateNode = new Nd),
            e;
        case 22:
            return t = t.stateNode,
            e = t._retryCache,
            e === null && (e = t._retryCache = new Nd),
            e;
        default:
            throw Error(r(435, t.tag))
        }
    }
    function vs(t, e) {
        var n = jg(t);
        e.forEach(function(a) {
            if (!n.has(a)) {
                n.add(a);
                var s = qg.bind(null, t, a);
                a.then(s, s)
            }
        })
    }
    function he(t, e) {
        var n = e.deletions;
        if (n !== null)
            for (var a = 0; a < n.length; a++) {
                var s = n[a]
                  , o = t
                  , f = e
                  , m = f;
                t: for (; m !== null; ) {
                    switch (m.tag) {
                    case 27:
                        if (wn(m.type)) {
                            Ot = m.stateNode,
                            fe = !1;
                            break t
                        }
                        break;
                    case 5:
                        Ot = m.stateNode,
                        fe = !1;
                        break t;
                    case 3:
                    case 4:
                        Ot = m.stateNode.containerInfo,
                        fe = !0;
                        break t
                    }
                    m = m.return
                }
                if (Ot === null)
                    throw Error(r(160));
                Vd(o, f, s),
                Ot = null,
                fe = !1,
                o = s.alternate,
                o !== null && (o.return = null),
                s.return = null
            }
        if (e.subtreeFlags & 13886)
            for (e = e.child; e !== null; )
                Bd(e, t),
                e = e.sibling
    }
    var qe = null;
    function Bd(t, e) {
        var n = t.alternate
          , a = t.flags;
        switch (t.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
            he(e, t),
            de(t),
            a & 4 && (jn(3, t, t.return),
            Ki(3, t),
            jn(5, t, t.return));
            break;
        case 1:
            he(e, t),
            de(t),
            a & 512 && (Yt || n === null || Je(n, n.return)),
            a & 64 && fn && (t = t.updateQueue,
            t !== null && (a = t.callbacks,
            a !== null && (n = t.shared.hiddenCallbacks,
            t.shared.hiddenCallbacks = n === null ? a : n.concat(a))));
            break;
        case 26:
            var s = qe;
            if (he(e, t),
            de(t),
            a & 512 && (Yt || n === null || Je(n, n.return)),
            a & 4) {
                var o = n !== null ? n.memoizedState : null;
                if (a = t.memoizedState,
                n === null)
                    if (a === null)
                        if (t.stateNode === null) {
                            t: {
                                a = t.type,
                                n = t.memoizedProps,
                                s = s.ownerDocument || s;
                                e: switch (a) {
                                case "title":
                                    o = s.getElementsByTagName("title")[0],
                                    (!o || o[Ti] || o[kt] || o.namespaceURI === "http://www.w3.org/2000/svg" || o.hasAttribute("itemprop")) && (o = s.createElement(a),
                                    s.head.insertBefore(o, s.querySelector("head > title"))),
                                    It(o, a, n),
                                    o[kt] = t,
                                    Zt(o),
                                    a = o;
                                    break t;
                                case "link":
                                    var f = Bm("link", "href", s).get(a + (n.href || ""));
                                    if (f) {
                                        for (var m = 0; m < f.length; m++)
                                            if (o = f[m],
                                            o.getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && o.getAttribute("rel") === (n.rel == null ? null : n.rel) && o.getAttribute("title") === (n.title == null ? null : n.title) && o.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
                                                f.splice(m, 1);
                                                break e
                                            }
                                    }
                                    o = s.createElement(a),
                                    It(o, a, n),
                                    s.head.appendChild(o);
                                    break;
                                case "meta":
                                    if (f = Bm("meta", "content", s).get(a + (n.content || ""))) {
                                        for (m = 0; m < f.length; m++)
                                            if (o = f[m],
                                            o.getAttribute("content") === (n.content == null ? null : "" + n.content) && o.getAttribute("name") === (n.name == null ? null : n.name) && o.getAttribute("property") === (n.property == null ? null : n.property) && o.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && o.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
                                                f.splice(m, 1);
                                                break e
                                            }
                                    }
                                    o = s.createElement(a),
                                    It(o, a, n),
                                    s.head.appendChild(o);
                                    break;
                                default:
                                    throw Error(r(468, a))
                                }
                                o[kt] = t,
                                Zt(o),
                                a = o
                            }
                            t.stateNode = a
                        } else
                            Lm(s, t.type, t.stateNode);
                    else
                        t.stateNode = Um(s, a, t.memoizedProps);
                else
                    o !== a ? (o === null ? n.stateNode !== null && (n = n.stateNode,
                    n.parentNode.removeChild(n)) : o.count--,
                    a === null ? Lm(s, t.type, t.stateNode) : Um(s, a, t.memoizedProps)) : a === null && t.stateNode !== null && qo(t, t.memoizedProps, n.memoizedProps)
            }
            break;
        case 27:
            he(e, t),
            de(t),
            a & 512 && (Yt || n === null || Je(n, n.return)),
            n !== null && a & 4 && qo(t, t.memoizedProps, n.memoizedProps);
            break;
        case 5:
            if (he(e, t),
            de(t),
            a & 512 && (Yt || n === null || Je(n, n.return)),
            t.flags & 32) {
                s = t.stateNode;
                try {
                    Ca(s, "")
                } catch (Q) {
                    Tt(t, t.return, Q)
                }
            }
            a & 4 && t.stateNode != null && (s = t.memoizedProps,
            qo(t, s, n !== null ? n.memoizedProps : s)),
            a & 1024 && (Qo = !0);
            break;
        case 6:
            if (he(e, t),
            de(t),
            a & 4) {
                if (t.stateNode === null)
                    throw Error(r(162));
                a = t.memoizedProps,
                n = t.stateNode;
                try {
                    n.nodeValue = a
                } catch (Q) {
                    Tt(t, t.return, Q)
                }
            }
            break;
        case 3:
            if (_s = null,
            s = qe,
            qe = js(e.containerInfo),
            he(e, t),
            qe = s,
            de(t),
            a & 4 && n !== null && n.memoizedState.isDehydrated)
                try {
                    li(e.containerInfo)
                } catch (Q) {
                    Tt(t, t.return, Q)
                }
            Qo && (Qo = !1,
            Ld(t));
            break;
        case 4:
            a = qe,
            qe = js(t.stateNode.containerInfo),
            he(e, t),
            de(t),
            qe = a;
            break;
        case 12:
            he(e, t),
            de(t);
            break;
        case 31:
            he(e, t),
            de(t),
            a & 4 && (a = t.updateQueue,
            a !== null && (t.updateQueue = null,
            vs(t, a)));
            break;
        case 13:
            he(e, t),
            de(t),
            t.child.flags & 8192 && t.memoizedState !== null != (n !== null && n.memoizedState !== null) && (Ts = ye()),
            a & 4 && (a = t.updateQueue,
            a !== null && (t.updateQueue = null,
            vs(t, a)));
            break;
        case 22:
            s = t.memoizedState !== null;
            var T = n !== null && n.memoizedState !== null
              , z = fn
              , N = Yt;
            if (fn = z || s,
            Yt = N || T,
            he(e, t),
            Yt = N,
            fn = z,
            de(t),
            a & 8192)
                t: for (e = t.stateNode,
                e._visibility = s ? e._visibility & -2 : e._visibility | 1,
                s && (n === null || T || fn || Yt || ma(t)),
                n = null,
                e = t; ; ) {
                    if (e.tag === 5 || e.tag === 26) {
                        if (n === null) {
                            T = n = e;
                            try {
                                if (o = T.stateNode,
                                s)
                                    f = o.style,
                                    typeof f.setProperty == "function" ? f.setProperty("display", "none", "important") : f.display = "none";
                                else {
                                    m = T.stateNode;
                                    var V = T.memoizedProps.style
                                      , C = V != null && V.hasOwnProperty("display") ? V.display : null;
                                    m.style.display = C == null || typeof C == "boolean" ? "" : ("" + C).trim()
                                }
                            } catch (Q) {
                                Tt(T, T.return, Q)
                            }
                        }
                    } else if (e.tag === 6) {
                        if (n === null) {
                            T = e;
                            try {
                                T.stateNode.nodeValue = s ? "" : T.memoizedProps
                            } catch (Q) {
                                Tt(T, T.return, Q)
                            }
                        }
                    } else if (e.tag === 18) {
                        if (n === null) {
                            T = e;
                            try {
                                var O = T.stateNode;
                                s ? Dm(O, !0) : Dm(T.stateNode, !1)
                            } catch (Q) {
                                Tt(T, T.return, Q)
                            }
                        }
                    } else if ((e.tag !== 22 && e.tag !== 23 || e.memoizedState === null || e === t) && e.child !== null) {
                        e.child.return = e,
                        e = e.child;
                        continue
                    }
                    if (e === t)
                        break t;
                    for (; e.sibling === null; ) {
                        if (e.return === null || e.return === t)
                            break t;
                        n === e && (n = null),
                        e = e.return
                    }
                    n === e && (n = null),
                    e.sibling.return = e.return,
                    e = e.sibling
                }
            a & 4 && (a = t.updateQueue,
            a !== null && (n = a.retryQueue,
            n !== null && (a.retryQueue = null,
            vs(t, n))));
            break;
        case 19:
            he(e, t),
            de(t),
            a & 4 && (a = t.updateQueue,
            a !== null && (t.updateQueue = null,
            vs(t, a)));
            break;
        case 30:
            break;
        case 21:
            break;
        default:
            he(e, t),
            de(t)
        }
    }
    function de(t) {
        var e = t.flags;
        if (e & 2) {
            try {
                for (var n, a = t.return; a !== null; ) {
                    if (Cd(a)) {
                        n = a;
                        break
                    }
                    a = a.return
                }
                if (n == null)
                    throw Error(r(160));
                switch (n.tag) {
                case 27:
                    var s = n.stateNode
                      , o = Go(t);
                    gs(t, o, s);
                    break;
                case 5:
                    var f = n.stateNode;
                    n.flags & 32 && (Ca(f, ""),
                    n.flags &= -33);
                    var m = Go(t);
                    gs(t, m, f);
                    break;
                case 3:
                case 4:
                    var T = n.stateNode.containerInfo
                      , z = Go(t);
                    Xo(t, z, T);
                    break;
                default:
                    throw Error(r(161))
                }
            } catch (N) {
                Tt(t, t.return, N)
            }
            t.flags &= -3
        }
        e & 4096 && (t.flags &= -4097)
    }
    function Ld(t) {
        if (t.subtreeFlags & 1024)
            for (t = t.child; t !== null; ) {
                var e = t;
                Ld(e),
                e.tag === 5 && e.flags & 1024 && e.stateNode.reset(),
                t = t.sibling
            }
    }
    function dn(t, e) {
        if (e.subtreeFlags & 8772)
            for (e = e.child; e !== null; )
                Rd(t, e.alternate, e),
                e = e.sibling
    }
    function ma(t) {
        for (t = t.child; t !== null; ) {
            var e = t;
            switch (e.tag) {
            case 0:
            case 11:
            case 14:
            case 15:
                jn(4, e, e.return),
                ma(e);
                break;
            case 1:
                Je(e, e.return);
                var n = e.stateNode;
                typeof n.componentWillUnmount == "function" && Dd(e, e.return, n),
                ma(e);
                break;
            case 27:
                nl(e.stateNode);
            case 26:
            case 5:
                Je(e, e.return),
                ma(e);
                break;
            case 22:
                e.memoizedState === null && ma(e);
                break;
            case 30:
                ma(e);
                break;
            default:
                ma(e)
            }
            t = t.sibling
        }
    }
    function mn(t, e, n) {
        for (n = n && (e.subtreeFlags & 8772) !== 0,
        e = e.child; e !== null; ) {
            var a = e.alternate
              , s = t
              , o = e
              , f = o.flags;
            switch (o.tag) {
            case 0:
            case 11:
            case 15:
                mn(s, o, n),
                Ki(4, o);
                break;
            case 1:
                if (mn(s, o, n),
                a = o,
                s = a.stateNode,
                typeof s.componentDidMount == "function")
                    try {
                        s.componentDidMount()
                    } catch (z) {
                        Tt(a, a.return, z)
                    }
                if (a = o,
                s = a.updateQueue,
                s !== null) {
                    var m = a.stateNode;
                    try {
                        var T = s.shared.hiddenCallbacks;
                        if (T !== null)
                            for (s.shared.hiddenCallbacks = null,
                            s = 0; s < T.length; s++)
                                mh(T[s], m)
                    } catch (z) {
                        Tt(a, a.return, z)
                    }
                }
                n && f & 64 && Md(o),
                Ji(o, o.return);
                break;
            case 27:
                Od(o);
            case 26:
            case 5:
                mn(s, o, n),
                n && a === null && f & 4 && zd(o),
                Ji(o, o.return);
                break;
            case 12:
                mn(s, o, n);
                break;
            case 31:
                mn(s, o, n),
                n && f & 4 && _d(s, o);
                break;
            case 13:
                mn(s, o, n),
                n && f & 4 && Ud(s, o);
                break;
            case 22:
                o.memoizedState === null && mn(s, o, n),
                Ji(o, o.return);
                break;
            case 30:
                break;
            default:
                mn(s, o, n)
            }
            e = e.sibling
        }
    }
    function Zo(t, e) {
        var n = null;
        t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (n = t.memoizedState.cachePool.pool),
        t = null,
        e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool),
        t !== n && (t != null && t.refCount++,
        n != null && Vi(n))
    }
    function Ko(t, e) {
        t = null,
        e.alternate !== null && (t = e.alternate.memoizedState.cache),
        e = e.memoizedState.cache,
        e !== t && (e.refCount++,
        t != null && Vi(t))
    }
    function Ge(t, e, n, a) {
        if (e.subtreeFlags & 10256)
            for (e = e.child; e !== null; )
                Hd(t, e, n, a),
                e = e.sibling
    }
    function Hd(t, e, n, a) {
        var s = e.flags;
        switch (e.tag) {
        case 0:
        case 11:
        case 15:
            Ge(t, e, n, a),
            s & 2048 && Ki(9, e);
            break;
        case 1:
            Ge(t, e, n, a);
            break;
        case 3:
            Ge(t, e, n, a),
            s & 2048 && (t = null,
            e.alternate !== null && (t = e.alternate.memoizedState.cache),
            e = e.memoizedState.cache,
            e !== t && (e.refCount++,
            t != null && Vi(t)));
            break;
        case 12:
            if (s & 2048) {
                Ge(t, e, n, a),
                t = e.stateNode;
                try {
                    var o = e.memoizedProps
                      , f = o.id
                      , m = o.onPostCommit;
                    typeof m == "function" && m(f, e.alternate === null ? "mount" : "update", t.passiveEffectDuration, -0)
                } catch (T) {
                    Tt(e, e.return, T)
                }
            } else
                Ge(t, e, n, a);
            break;
        case 31:
            Ge(t, e, n, a);
            break;
        case 13:
            Ge(t, e, n, a);
            break;
        case 23:
            break;
        case 22:
            o = e.stateNode,
            f = e.alternate,
            e.memoizedState !== null ? o._visibility & 2 ? Ge(t, e, n, a) : Fi(t, e) : o._visibility & 2 ? Ge(t, e, n, a) : (o._visibility |= 2,
            Fa(t, e, n, a, (e.subtreeFlags & 10256) !== 0 || !1)),
            s & 2048 && Zo(f, e);
            break;
        case 24:
            Ge(t, e, n, a),
            s & 2048 && Ko(e.alternate, e);
            break;
        default:
            Ge(t, e, n, a)
        }
    }
    function Fa(t, e, n, a, s) {
        for (s = s && ((e.subtreeFlags & 10256) !== 0 || !1),
        e = e.child; e !== null; ) {
            var o = t
              , f = e
              , m = n
              , T = a
              , z = f.flags;
            switch (f.tag) {
            case 0:
            case 11:
            case 15:
                Fa(o, f, m, T, s),
                Ki(8, f);
                break;
            case 23:
                break;
            case 22:
                var N = f.stateNode;
                f.memoizedState !== null ? N._visibility & 2 ? Fa(o, f, m, T, s) : Fi(o, f) : (N._visibility |= 2,
                Fa(o, f, m, T, s)),
                s && z & 2048 && Zo(f.alternate, f);
                break;
            case 24:
                Fa(o, f, m, T, s),
                s && z & 2048 && Ko(f.alternate, f);
                break;
            default:
                Fa(o, f, m, T, s)
            }
            e = e.sibling
        }
    }
    function Fi(t, e) {
        if (e.subtreeFlags & 10256)
            for (e = e.child; e !== null; ) {
                var n = t
                  , a = e
                  , s = a.flags;
                switch (a.tag) {
                case 22:
                    Fi(n, a),
                    s & 2048 && Zo(a.alternate, a);
                    break;
                case 24:
                    Fi(n, a),
                    s & 2048 && Ko(a.alternate, a);
                    break;
                default:
                    Fi(n, a)
                }
                e = e.sibling
            }
    }
    var ki = 8192;
    function ka(t, e, n) {
        if (t.subtreeFlags & ki)
            for (t = t.child; t !== null; )
                wd(t, e, n),
                t = t.sibling
    }
    function wd(t, e, n) {
        switch (t.tag) {
        case 26:
            ka(t, e, n),
            t.flags & ki && t.memoizedState !== null && vv(n, qe, t.memoizedState, t.memoizedProps);
            break;
        case 5:
            ka(t, e, n);
            break;
        case 3:
        case 4:
            var a = qe;
            qe = js(t.stateNode.containerInfo),
            ka(t, e, n),
            qe = a;
            break;
        case 22:
            t.memoizedState === null && (a = t.alternate,
            a !== null && a.memoizedState !== null ? (a = ki,
            ki = 16777216,
            ka(t, e, n),
            ki = a) : ka(t, e, n));
            break;
        default:
            ka(t, e, n)
        }
    }
    function Yd(t) {
        var e = t.alternate;
        if (e !== null && (t = e.child,
        t !== null)) {
            e.child = null;
            do
                e = t.sibling,
                t.sibling = null,
                t = e;
            while (t !== null)
        }
    }
    function Pi(t) {
        var e = t.deletions;
        if ((t.flags & 16) !== 0) {
            if (e !== null)
                for (var n = 0; n < e.length; n++) {
                    var a = e[n];
                    Kt = a,
                    Gd(a, t)
                }
            Yd(t)
        }
        if (t.subtreeFlags & 10256)
            for (t = t.child; t !== null; )
                qd(t),
                t = t.sibling
    }
    function qd(t) {
        switch (t.tag) {
        case 0:
        case 11:
        case 15:
            Pi(t),
            t.flags & 2048 && jn(9, t, t.return);
            break;
        case 3:
            Pi(t);
            break;
        case 12:
            Pi(t);
            break;
        case 22:
            var e = t.stateNode;
            t.memoizedState !== null && e._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (e._visibility &= -3,
            Ss(t)) : Pi(t);
            break;
        default:
            Pi(t)
        }
    }
    function Ss(t) {
        var e = t.deletions;
        if ((t.flags & 16) !== 0) {
            if (e !== null)
                for (var n = 0; n < e.length; n++) {
                    var a = e[n];
                    Kt = a,
                    Gd(a, t)
                }
            Yd(t)
        }
        for (t = t.child; t !== null; ) {
            switch (e = t,
            e.tag) {
            case 0:
            case 11:
            case 15:
                jn(8, e, e.return),
                Ss(e);
                break;
            case 22:
                n = e.stateNode,
                n._visibility & 2 && (n._visibility &= -3,
                Ss(e));
                break;
            default:
                Ss(e)
            }
            t = t.sibling
        }
    }
    function Gd(t, e) {
        for (; Kt !== null; ) {
            var n = Kt;
            switch (n.tag) {
            case 0:
            case 11:
            case 15:
                jn(8, n, e);
                break;
            case 23:
            case 22:
                if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
                    var a = n.memoizedState.cachePool.pool;
                    a != null && a.refCount++
                }
                break;
            case 24:
                Vi(n.memoizedState.cache)
            }
            if (a = n.child,
            a !== null)
                a.return = n,
                Kt = a;
            else
                t: for (n = t; Kt !== null; ) {
                    a = Kt;
                    var s = a.sibling
                      , o = a.return;
                    if (jd(a),
                    a === n) {
                        Kt = null;
                        break t
                    }
                    if (s !== null) {
                        s.return = o,
                        Kt = s;
                        break t
                    }
                    Kt = o
                }
        }
    }
    var Vg = {
        getCacheForType: function(t) {
            var e = Wt(Lt)
              , n = e.data.get(t);
            return n === void 0 && (n = t(),
            e.data.set(t, n)),
            n
        },
        cacheSignal: function() {
            return Wt(Lt).controller.signal
        }
    }
      , _g = typeof WeakMap == "function" ? WeakMap : Map
      , gt = 0
      , Et = null
      , ot = null
      , ft = 0
      , St = 0
      , Ae = null
      , Vn = !1
      , Pa = !1
      , Jo = !1
      , pn = 0
      , jt = 0
      , _n = 0
      , pa = 0
      , Fo = 0
      , Ee = 0
      , Wa = 0
      , Wi = null
      , me = null
      , ko = !1
      , Ts = 0
      , Xd = 0
      , bs = 1 / 0
      , xs = null
      , Un = null
      , Xt = 0
      , Bn = null
      , $a = null
      , yn = 0
      , Po = 0
      , Wo = null
      , Qd = null
      , $i = 0
      , $o = null;
    function Me() {
        return (gt & 2) !== 0 && ft !== 0 ? ft & -ft : R.T !== null ? ir() : sf()
    }
    function Zd() {
        if (Ee === 0)
            if ((ft & 536870912) === 0 || dt) {
                var t = Nl;
                Nl <<= 1,
                (Nl & 3932160) === 0 && (Nl = 262144),
                Ee = t
            } else
                Ee = 536870912;
        return t = be.current,
        t !== null && (t.flags |= 32),
        Ee
    }
    function pe(t, e, n) {
        (t === Et && (St === 2 || St === 9) || t.cancelPendingCommit !== null) && (Ia(t, 0),
        Ln(t, ft, Ee, !1)),
        Si(t, n),
        ((gt & 2) === 0 || t !== Et) && (t === Et && ((gt & 2) === 0 && (pa |= n),
        jt === 4 && Ln(t, ft, Ee, !1)),
        Fe(t))
    }
    function Kd(t, e, n) {
        if ((gt & 6) !== 0)
            throw Error(r(327));
        var a = !n && (e & 127) === 0 && (e & t.expiredLanes) === 0 || vi(t, e)
          , s = a ? Lg(t, e) : tr(t, e, !0)
          , o = a;
        do {
            if (s === 0) {
                Pa && !a && Ln(t, e, 0, !1);
                break
            } else {
                if (n = t.current.alternate,
                o && !Ug(n)) {
                    s = tr(t, e, !1),
                    o = !1;
                    continue
                }
                if (s === 2) {
                    if (o = e,
                    t.errorRecoveryDisabledLanes & o)
                        var f = 0;
                    else
                        f = t.pendingLanes & -536870913,
                        f = f !== 0 ? f : f & 536870912 ? 536870912 : 0;
                    if (f !== 0) {
                        e = f;
                        t: {
                            var m = t;
                            s = Wi;
                            var T = m.current.memoizedState.isDehydrated;
                            if (T && (Ia(m, f).flags |= 256),
                            f = tr(m, f, !1),
                            f !== 2) {
                                if (Jo && !T) {
                                    m.errorRecoveryDisabledLanes |= o,
                                    pa |= o,
                                    s = 4;
                                    break t
                                }
                                o = me,
                                me = s,
                                o !== null && (me === null ? me = o : me.push.apply(me, o))
                            }
                            s = f
                        }
                        if (o = !1,
                        s !== 2)
                            continue
                    }
                }
                if (s === 1) {
                    Ia(t, 0),
                    Ln(t, e, 0, !0);
                    break
                }
                t: {
                    switch (a = t,
                    o = s,
                    o) {
                    case 0:
                    case 1:
                        throw Error(r(345));
                    case 4:
                        if ((e & 4194048) !== e)
                            break;
                    case 6:
                        Ln(a, e, Ee, !Vn);
                        break t;
                    case 2:
                        me = null;
                        break;
                    case 3:
                    case 5:
                        break;
                    default:
                        throw Error(r(329))
                    }
                    if ((e & 62914560) === e && (s = Ts + 300 - ye(),
                    10 < s)) {
                        if (Ln(a, e, Ee, !Vn),
                        jl(a, 0, !0) !== 0)
                            break t;
                        yn = e,
                        a.timeoutHandle = Am(Jd.bind(null, a, n, me, xs, ko, e, Ee, pa, Wa, Vn, o, "Throttled", -0, 0), s);
                        break t
                    }
                    Jd(a, n, me, xs, ko, e, Ee, pa, Wa, Vn, o, null, -0, 0)
                }
            }
            break
        } while (!0);
        Fe(t)
    }
    function Jd(t, e, n, a, s, o, f, m, T, z, N, V, C, O) {
        if (t.timeoutHandle = -1,
        V = e.subtreeFlags,
        V & 8192 || (V & 16785408) === 16785408) {
            V = {
                stylesheets: null,
                count: 0,
                imgCount: 0,
                imgBytes: 0,
                suspenseyImages: [],
                waitingForImages: !0,
                waitingForViewTransition: !1,
                unsuspend: tn
            },
            wd(e, o, V);
            var Q = (o & 62914560) === o ? Ts - ye() : (o & 4194048) === o ? Xd - ye() : 0;
            if (Q = Sv(V, Q),
            Q !== null) {
                yn = o,
                t.cancelPendingCommit = Q(em.bind(null, t, e, o, n, a, s, f, m, T, N, V, null, C, O)),
                Ln(t, o, f, !z);
                return
            }
        }
        em(t, e, o, n, a, s, f, m, T)
    }
    function Ug(t) {
        for (var e = t; ; ) {
            var n = e.tag;
            if ((n === 0 || n === 11 || n === 15) && e.flags & 16384 && (n = e.updateQueue,
            n !== null && (n = n.stores,
            n !== null)))
                for (var a = 0; a < n.length; a++) {
                    var s = n[a]
                      , o = s.getSnapshot;
                    s = s.value;
                    try {
                        if (!Se(o(), s))
                            return !1
                    } catch {
                        return !1
                    }
                }
            if (n = e.child,
            e.subtreeFlags & 16384 && n !== null)
                n.return = e,
                e = n;
            else {
                if (e === t)
                    break;
                for (; e.sibling === null; ) {
                    if (e.return === null || e.return === t)
                        return !0;
                    e = e.return
                }
                e.sibling.return = e.return,
                e = e.sibling
            }
        }
        return !0
    }
    function Ln(t, e, n, a) {
        e &= ~Fo,
        e &= ~pa,
        t.suspendedLanes |= e,
        t.pingedLanes &= ~e,
        a && (t.warmLanes |= e),
        a = t.expirationTimes;
        for (var s = e; 0 < s; ) {
            var o = 31 - ve(s)
              , f = 1 << o;
            a[o] = -1,
            s &= ~f
        }
        n !== 0 && nf(t, n, e)
    }
    function As() {
        return (gt & 6) === 0 ? (Ii(0),
        !1) : !0
    }
    function Io() {
        if (ot !== null) {
            if (St === 0)
                var t = ot.return;
            else
                t = ot,
                ln = sa = null,
                po(t),
                Xa = null,
                Ui = 0,
                t = ot;
            for (; t !== null; )
                Ed(t.alternate, t),
                t = t.return;
            ot = null
        }
    }
    function Ia(t, e) {
        var n = t.timeoutHandle;
        n !== -1 && (t.timeoutHandle = -1,
        ev(n)),
        n = t.cancelPendingCommit,
        n !== null && (t.cancelPendingCommit = null,
        n()),
        yn = 0,
        Io(),
        Et = t,
        ot = n = nn(t.current, null),
        ft = e,
        St = 0,
        Ae = null,
        Vn = !1,
        Pa = vi(t, e),
        Jo = !1,
        Wa = Ee = Fo = pa = _n = jt = 0,
        me = Wi = null,
        ko = !1,
        (e & 8) !== 0 && (e |= e & 32);
        var a = t.entangledLanes;
        if (a !== 0)
            for (t = t.entanglements,
            a &= e; 0 < a; ) {
                var s = 31 - ve(a)
                  , o = 1 << s;
                e |= t[s],
                a &= ~o
            }
        return pn = e,
        Ql(),
        n
    }
    function Fd(t, e) {
        it = null,
        R.H = Xi,
        e === Ga || e === $l ? (e = ch(),
        St = 3) : e === no ? (e = ch(),
        St = 4) : St = e === Ro ? 8 : e !== null && typeof e == "object" && typeof e.then == "function" ? 6 : 1,
        Ae = e,
        ot === null && (jt = 1,
        hs(t, Ne(e, t.current)))
    }
    function kd() {
        var t = be.current;
        return t === null ? !0 : (ft & 4194048) === ft ? _e === null : (ft & 62914560) === ft || (ft & 536870912) !== 0 ? t === _e : !1
    }
    function Pd() {
        var t = R.H;
        return R.H = Xi,
        t === null ? Xi : t
    }
    function Wd() {
        var t = R.A;
        return R.A = Vg,
        t
    }
    function Es() {
        jt = 4,
        Vn || (ft & 4194048) !== ft && be.current !== null || (Pa = !0),
        (_n & 134217727) === 0 && (pa & 134217727) === 0 || Et === null || Ln(Et, ft, Ee, !1)
    }
    function tr(t, e, n) {
        var a = gt;
        gt |= 2;
        var s = Pd()
          , o = Wd();
        (Et !== t || ft !== e) && (xs = null,
        Ia(t, e)),
        e = !1;
        var f = jt;
        t: do
            try {
                if (St !== 0 && ot !== null) {
                    var m = ot
                      , T = Ae;
                    switch (St) {
                    case 8:
                        Io(),
                        f = 6;
                        break t;
                    case 3:
                    case 2:
                    case 9:
                    case 6:
                        be.current === null && (e = !0);
                        var z = St;
                        if (St = 0,
                        Ae = null,
                        ti(t, m, T, z),
                        n && Pa) {
                            f = 0;
                            break t
                        }
                        break;
                    default:
                        z = St,
                        St = 0,
                        Ae = null,
                        ti(t, m, T, z)
                    }
                }
                Bg(),
                f = jt;
                break
            } catch (N) {
                Fd(t, N)
            }
        while (!0);
        return e && t.shellSuspendCounter++,
        ln = sa = null,
        gt = a,
        R.H = s,
        R.A = o,
        ot === null && (Et = null,
        ft = 0,
        Ql()),
        f
    }
    function Bg() {
        for (; ot !== null; )
            $d(ot)
    }
    function Lg(t, e) {
        var n = gt;
        gt |= 2;
        var a = Pd()
          , s = Wd();
        Et !== t || ft !== e ? (xs = null,
        bs = ye() + 500,
        Ia(t, e)) : Pa = vi(t, e);
        t: do
            try {
                if (St !== 0 && ot !== null) {
                    e = ot;
                    var o = Ae;
                    e: switch (St) {
                    case 1:
                        St = 0,
                        Ae = null,
                        ti(t, e, o, 1);
                        break;
                    case 2:
                    case 9:
                        if (oh(o)) {
                            St = 0,
                            Ae = null,
                            Id(e);
                            break
                        }
                        e = function() {
                            St !== 2 && St !== 9 || Et !== t || (St = 7),
                            Fe(t)
                        }
                        ,
                        o.then(e, e);
                        break t;
                    case 3:
                        St = 7;
                        break t;
                    case 4:
                        St = 5;
                        break t;
                    case 7:
                        oh(o) ? (St = 0,
                        Ae = null,
                        Id(e)) : (St = 0,
                        Ae = null,
                        ti(t, e, o, 7));
                        break;
                    case 5:
                        var f = null;
                        switch (ot.tag) {
                        case 26:
                            f = ot.memoizedState;
                        case 5:
                        case 27:
                            var m = ot;
                            if (f ? Hm(f) : m.stateNode.complete) {
                                St = 0,
                                Ae = null;
                                var T = m.sibling;
                                if (T !== null)
                                    ot = T;
                                else {
                                    var z = m.return;
                                    z !== null ? (ot = z,
                                    Ms(z)) : ot = null
                                }
                                break e
                            }
                        }
                        St = 0,
                        Ae = null,
                        ti(t, e, o, 5);
                        break;
                    case 6:
                        St = 0,
                        Ae = null,
                        ti(t, e, o, 6);
                        break;
                    case 8:
                        Io(),
                        jt = 6;
                        break t;
                    default:
                        throw Error(r(462))
                    }
                }
                Hg();
                break
            } catch (N) {
                Fd(t, N)
            }
        while (!0);
        return ln = sa = null,
        R.H = a,
        R.A = s,
        gt = n,
        ot !== null ? 0 : (Et = null,
        ft = 0,
        Ql(),
        jt)
    }
    function Hg() {
        for (; ot !== null && !uy(); )
            $d(ot)
    }
    function $d(t) {
        var e = xd(t.alternate, t, pn);
        t.memoizedProps = t.pendingProps,
        e === null ? Ms(t) : ot = e
    }
    function Id(t) {
        var e = t
          , n = e.alternate;
        switch (e.tag) {
        case 15:
        case 0:
            e = yd(n, e, e.pendingProps, e.type, void 0, ft);
            break;
        case 11:
            e = yd(n, e, e.pendingProps, e.type.render, e.ref, ft);
            break;
        case 5:
            po(e);
        default:
            Ed(n, e),
            e = ot = Wf(e, pn),
            e = xd(n, e, pn)
        }
        t.memoizedProps = t.pendingProps,
        e === null ? Ms(t) : ot = e
    }
    function ti(t, e, n, a) {
        ln = sa = null,
        po(e),
        Xa = null,
        Ui = 0;
        var s = e.return;
        try {
            if (Dg(t, s, e, n, ft)) {
                jt = 1,
                hs(t, Ne(n, t.current)),
                ot = null;
                return
            }
        } catch (o) {
            if (s !== null)
                throw ot = s,
                o;
            jt = 1,
            hs(t, Ne(n, t.current)),
            ot = null;
            return
        }
        e.flags & 32768 ? (dt || a === 1 ? t = !0 : Pa || (ft & 536870912) !== 0 ? t = !1 : (Vn = t = !0,
        (a === 2 || a === 9 || a === 3 || a === 6) && (a = be.current,
        a !== null && a.tag === 13 && (a.flags |= 16384))),
        tm(e, t)) : Ms(e)
    }
    function Ms(t) {
        var e = t;
        do {
            if ((e.flags & 32768) !== 0) {
                tm(e, Vn);
                return
            }
            t = e.return;
            var n = Og(e.alternate, e, pn);
            if (n !== null) {
                ot = n;
                return
            }
            if (e = e.sibling,
            e !== null) {
                ot = e;
                return
            }
            ot = e = t
        } while (e !== null);
        jt === 0 && (jt = 5)
    }
    function tm(t, e) {
        do {
            var n = Ng(t.alternate, t);
            if (n !== null) {
                n.flags &= 32767,
                ot = n;
                return
            }
            if (n = t.return,
            n !== null && (n.flags |= 32768,
            n.subtreeFlags = 0,
            n.deletions = null),
            !e && (t = t.sibling,
            t !== null)) {
                ot = t;
                return
            }
            ot = t = n
        } while (t !== null);
        jt = 6,
        ot = null
    }
    function em(t, e, n, a, s, o, f, m, T) {
        t.cancelPendingCommit = null;
        do
            Ds();
        while (Xt !== 0);
        if ((gt & 6) !== 0)
            throw Error(r(327));
        if (e !== null) {
            if (e === t.current)
                throw Error(r(177));
            if (o = e.lanes | e.childLanes,
            o |= qu,
            gy(t, n, o, f, m, T),
            t === Et && (ot = Et = null,
            ft = 0),
            $a = e,
            Bn = t,
            yn = n,
            Po = o,
            Wo = s,
            Qd = a,
            (e.subtreeFlags & 10256) !== 0 || (e.flags & 10256) !== 0 ? (t.callbackNode = null,
            t.callbackPriority = 0,
            Gg(Cl, function() {
                return sm(),
                null
            })) : (t.callbackNode = null,
            t.callbackPriority = 0),
            a = (e.flags & 13878) !== 0,
            (e.subtreeFlags & 13878) !== 0 || a) {
                a = R.T,
                R.T = null,
                s = B.p,
                B.p = 2,
                f = gt,
                gt |= 4;
                try {
                    Rg(t, e, n)
                } finally {
                    gt = f,
                    B.p = s,
                    R.T = a
                }
            }
            Xt = 1,
            nm(),
            am(),
            im()
        }
    }
    function nm() {
        if (Xt === 1) {
            Xt = 0;
            var t = Bn
              , e = $a
              , n = (e.flags & 13878) !== 0;
            if ((e.subtreeFlags & 13878) !== 0 || n) {
                n = R.T,
                R.T = null;
                var a = B.p;
                B.p = 2;
                var s = gt;
                gt |= 4;
                try {
                    Bd(e, t);
                    var o = hr
                      , f = Gf(t.containerInfo)
                      , m = o.focusedElem
                      , T = o.selectionRange;
                    if (f !== m && m && m.ownerDocument && qf(m.ownerDocument.documentElement, m)) {
                        if (T !== null && Bu(m)) {
                            var z = T.start
                              , N = T.end;
                            if (N === void 0 && (N = z),
                            "selectionStart"in m)
                                m.selectionStart = z,
                                m.selectionEnd = Math.min(N, m.value.length);
                            else {
                                var V = m.ownerDocument || document
                                  , C = V && V.defaultView || window;
                                if (C.getSelection) {
                                    var O = C.getSelection()
                                      , Q = m.textContent.length
                                      , I = Math.min(T.start, Q)
                                      , At = T.end === void 0 ? I : Math.min(T.end, Q);
                                    !O.extend && I > At && (f = At,
                                    At = I,
                                    I = f);
                                    var E = Yf(m, I)
                                      , b = Yf(m, At);
                                    if (E && b && (O.rangeCount !== 1 || O.anchorNode !== E.node || O.anchorOffset !== E.offset || O.focusNode !== b.node || O.focusOffset !== b.offset)) {
                                        var D = V.createRange();
                                        D.setStart(E.node, E.offset),
                                        O.removeAllRanges(),
                                        I > At ? (O.addRange(D),
                                        O.extend(b.node, b.offset)) : (D.setEnd(b.node, b.offset),
                                        O.addRange(D))
                                    }
                                }
                            }
                        }
                        for (V = [],
                        O = m; O = O.parentNode; )
                            O.nodeType === 1 && V.push({
                                element: O,
                                left: O.scrollLeft,
                                top: O.scrollTop
                            });
                        for (typeof m.focus == "function" && m.focus(),
                        m = 0; m < V.length; m++) {
                            var j = V[m];
                            j.element.scrollLeft = j.left,
                            j.element.scrollTop = j.top
                        }
                    }
                    Hs = !!fr,
                    hr = fr = null
                } finally {
                    gt = s,
                    B.p = a,
                    R.T = n
                }
            }
            t.current = e,
            Xt = 2
        }
    }
    function am() {
        if (Xt === 2) {
            Xt = 0;
            var t = Bn
              , e = $a
              , n = (e.flags & 8772) !== 0;
            if ((e.subtreeFlags & 8772) !== 0 || n) {
                n = R.T,
                R.T = null;
                var a = B.p;
                B.p = 2;
                var s = gt;
                gt |= 4;
                try {
                    Rd(t, e.alternate, e)
                } finally {
                    gt = s,
                    B.p = a,
                    R.T = n
                }
            }
            Xt = 3
        }
    }
    function im() {
        if (Xt === 4 || Xt === 3) {
            Xt = 0,
            oy();
            var t = Bn
              , e = $a
              , n = yn
              , a = Qd;
            (e.subtreeFlags & 10256) !== 0 || (e.flags & 10256) !== 0 ? Xt = 5 : (Xt = 0,
            $a = Bn = null,
            lm(t, t.pendingLanes));
            var s = t.pendingLanes;
            if (s === 0 && (Un = null),
            gu(n),
            e = e.stateNode,
            ge && typeof ge.onCommitFiberRoot == "function")
                try {
                    ge.onCommitFiberRoot(gi, e, void 0, (e.current.flags & 128) === 128)
                } catch {}
            if (a !== null) {
                e = R.T,
                s = B.p,
                B.p = 2,
                R.T = null;
                try {
                    for (var o = t.onRecoverableError, f = 0; f < a.length; f++) {
                        var m = a[f];
                        o(m.value, {
                            componentStack: m.stack
                        })
                    }
                } finally {
                    R.T = e,
                    B.p = s
                }
            }
            (yn & 3) !== 0 && Ds(),
            Fe(t),
            s = t.pendingLanes,
            (n & 261930) !== 0 && (s & 42) !== 0 ? t === $o ? $i++ : ($i = 0,
            $o = t) : $i = 0,
            Ii(0)
        }
    }
    function lm(t, e) {
        (t.pooledCacheLanes &= e) === 0 && (e = t.pooledCache,
        e != null && (t.pooledCache = null,
        Vi(e)))
    }
    function Ds() {
        return nm(),
        am(),
        im(),
        sm()
    }
    function sm() {
        if (Xt !== 5)
            return !1;
        var t = Bn
          , e = Po;
        Po = 0;
        var n = gu(yn)
          , a = R.T
          , s = B.p;
        try {
            B.p = 32 > n ? 32 : n,
            R.T = null,
            n = Wo,
            Wo = null;
            var o = Bn
              , f = yn;
            if (Xt = 0,
            $a = Bn = null,
            yn = 0,
            (gt & 6) !== 0)
                throw Error(r(331));
            var m = gt;
            if (gt |= 4,
            qd(o.current),
            Hd(o, o.current, f, n),
            gt = m,
            Ii(0, !1),
            ge && typeof ge.onPostCommitFiberRoot == "function")
                try {
                    ge.onPostCommitFiberRoot(gi, o)
                } catch {}
            return !0
        } finally {
            B.p = s,
            R.T = a,
            lm(t, e)
        }
    }
    function um(t, e, n) {
        e = Ne(n, e),
        e = No(t.stateNode, e, 2),
        t = On(t, e, 2),
        t !== null && (Si(t, 2),
        Fe(t))
    }
    function Tt(t, e, n) {
        if (t.tag === 3)
            um(t, t, n);
        else
            for (; e !== null; ) {
                if (e.tag === 3) {
                    um(e, t, n);
                    break
                } else if (e.tag === 1) {
                    var a = e.stateNode;
                    if (typeof e.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (Un === null || !Un.has(a))) {
                        t = Ne(n, t),
                        n = od(2),
                        a = On(e, n, 2),
                        a !== null && (rd(n, a, e, t),
                        Si(a, 2),
                        Fe(a));
                        break
                    }
                }
                e = e.return
            }
    }
    function er(t, e, n) {
        var a = t.pingCache;
        if (a === null) {
            a = t.pingCache = new _g;
            var s = new Set;
            a.set(e, s)
        } else
            s = a.get(e),
            s === void 0 && (s = new Set,
            a.set(e, s));
        s.has(n) || (Jo = !0,
        s.add(n),
        t = wg.bind(null, t, e, n),
        e.then(t, t))
    }
    function wg(t, e, n) {
        var a = t.pingCache;
        a !== null && a.delete(e),
        t.pingedLanes |= t.suspendedLanes & n,
        t.warmLanes &= ~n,
        Et === t && (ft & n) === n && (jt === 4 || jt === 3 && (ft & 62914560) === ft && 300 > ye() - Ts ? (gt & 2) === 0 && Ia(t, 0) : Fo |= n,
        Wa === ft && (Wa = 0)),
        Fe(t)
    }
    function om(t, e) {
        e === 0 && (e = ef()),
        t = aa(t, e),
        t !== null && (Si(t, e),
        Fe(t))
    }
    function Yg(t) {
        var e = t.memoizedState
          , n = 0;
        e !== null && (n = e.retryLane),
        om(t, n)
    }
    function qg(t, e) {
        var n = 0;
        switch (t.tag) {
        case 31:
        case 13:
            var a = t.stateNode
              , s = t.memoizedState;
            s !== null && (n = s.retryLane);
            break;
        case 19:
            a = t.stateNode;
            break;
        case 22:
            a = t.stateNode._retryCache;
            break;
        default:
            throw Error(r(314))
        }
        a !== null && a.delete(e),
        om(t, n)
    }
    function Gg(t, e) {
        return du(t, e)
    }
    var zs = null
      , ei = null
      , nr = !1
      , Cs = !1
      , ar = !1
      , Hn = 0;
    function Fe(t) {
        t !== ei && t.next === null && (ei === null ? zs = ei = t : ei = ei.next = t),
        Cs = !0,
        nr || (nr = !0,
        Qg())
    }
    function Ii(t, e) {
        if (!ar && Cs) {
            ar = !0;
            do
                for (var n = !1, a = zs; a !== null; ) {
                    if (t !== 0) {
                        var s = a.pendingLanes;
                        if (s === 0)
                            var o = 0;
                        else {
                            var f = a.suspendedLanes
                              , m = a.pingedLanes;
                            o = (1 << 31 - ve(42 | t) + 1) - 1,
                            o &= s & ~(f & ~m),
                            o = o & 201326741 ? o & 201326741 | 1 : o ? o | 2 : 0
                        }
                        o !== 0 && (n = !0,
                        hm(a, o))
                    } else
                        o = ft,
                        o = jl(a, a === Et ? o : 0, a.cancelPendingCommit !== null || a.timeoutHandle !== -1),
                        (o & 3) === 0 || vi(a, o) || (n = !0,
                        hm(a, o));
                    a = a.next
                }
            while (n);
            ar = !1
        }
    }
    function Xg() {
        rm()
    }
    function rm() {
        Cs = nr = !1;
        var t = 0;
        Hn !== 0 && tv() && (t = Hn);
        for (var e = ye(), n = null, a = zs; a !== null; ) {
            var s = a.next
              , o = cm(a, e);
            o === 0 ? (a.next = null,
            n === null ? zs = s : n.next = s,
            s === null && (ei = n)) : (n = a,
            (t !== 0 || (o & 3) !== 0) && (Cs = !0)),
            a = s
        }
        Xt !== 0 && Xt !== 5 || Ii(t),
        Hn !== 0 && (Hn = 0)
    }
    function cm(t, e) {
        for (var n = t.suspendedLanes, a = t.pingedLanes, s = t.expirationTimes, o = t.pendingLanes & -62914561; 0 < o; ) {
            var f = 31 - ve(o)
              , m = 1 << f
              , T = s[f];
            T === -1 ? ((m & n) === 0 || (m & a) !== 0) && (s[f] = yy(m, e)) : T <= e && (t.expiredLanes |= m),
            o &= ~m
        }
        if (e = Et,
        n = ft,
        n = jl(t, t === e ? n : 0, t.cancelPendingCommit !== null || t.timeoutHandle !== -1),
        a = t.callbackNode,
        n === 0 || t === e && (St === 2 || St === 9) || t.cancelPendingCommit !== null)
            return a !== null && a !== null && mu(a),
            t.callbackNode = null,
            t.callbackPriority = 0;
        if ((n & 3) === 0 || vi(t, n)) {
            if (e = n & -n,
            e === t.callbackPriority)
                return e;
            switch (a !== null && mu(a),
            gu(n)) {
            case 2:
            case 8:
                n = Ic;
                break;
            case 32:
                n = Cl;
                break;
            case 268435456:
                n = tf;
                break;
            default:
                n = Cl
            }
            return a = fm.bind(null, t),
            n = du(n, a),
            t.callbackPriority = e,
            t.callbackNode = n,
            e
        }
        return a !== null && a !== null && mu(a),
        t.callbackPriority = 2,
        t.callbackNode = null,
        2
    }
    function fm(t, e) {
        if (Xt !== 0 && Xt !== 5)
            return t.callbackNode = null,
            t.callbackPriority = 0,
            null;
        var n = t.callbackNode;
        if (Ds() && t.callbackNode !== n)
            return null;
        var a = ft;
        return a = jl(t, t === Et ? a : 0, t.cancelPendingCommit !== null || t.timeoutHandle !== -1),
        a === 0 ? null : (Kd(t, a, e),
        cm(t, ye()),
        t.callbackNode != null && t.callbackNode === n ? fm.bind(null, t) : null)
    }
    function hm(t, e) {
        if (Ds())
            return null;
        Kd(t, e, !0)
    }
    function Qg() {
        nv(function() {
            (gt & 6) !== 0 ? du($c, Xg) : rm()
        })
    }
    function ir() {
        if (Hn === 0) {
            var t = Ya;
            t === 0 && (t = Ol,
            Ol <<= 1,
            (Ol & 261888) === 0 && (Ol = 256)),
            Hn = t
        }
        return Hn
    }
    function dm(t) {
        return t == null || typeof t == "symbol" || typeof t == "boolean" ? null : typeof t == "function" ? t : Bl("" + t)
    }
    function mm(t, e) {
        var n = e.ownerDocument.createElement("input");
        return n.name = e.name,
        n.value = e.value,
        t.id && n.setAttribute("form", t.id),
        e.parentNode.insertBefore(n, e),
        t = new FormData(t),
        n.parentNode.removeChild(n),
        t
    }
    function Zg(t, e, n, a, s) {
        if (e === "submit" && n && n.stateNode === s) {
            var o = dm((s[re] || null).action)
              , f = a.submitter;
            f && (e = (e = f[re] || null) ? dm(e.formAction) : f.getAttribute("formAction"),
            e !== null && (o = e,
            f = null));
            var m = new Yl("action","action",null,a,s);
            t.push({
                event: m,
                listeners: [{
                    instance: null,
                    listener: function() {
                        if (a.defaultPrevented) {
                            if (Hn !== 0) {
                                var T = f ? mm(s, f) : new FormData(s);
                                Eo(n, {
                                    pending: !0,
                                    data: T,
                                    method: s.method,
                                    action: o
                                }, null, T)
                            }
                        } else
                            typeof o == "function" && (m.preventDefault(),
                            T = f ? mm(s, f) : new FormData(s),
                            Eo(n, {
                                pending: !0,
                                data: T,
                                method: s.method,
                                action: o
                            }, o, T))
                    },
                    currentTarget: s
                }]
            })
        }
    }
    for (var lr = 0; lr < Yu.length; lr++) {
        var sr = Yu[lr]
          , Kg = sr.toLowerCase()
          , Jg = sr[0].toUpperCase() + sr.slice(1);
        Ye(Kg, "on" + Jg)
    }
    Ye(Zf, "onAnimationEnd"),
    Ye(Kf, "onAnimationIteration"),
    Ye(Jf, "onAnimationStart"),
    Ye("dblclick", "onDoubleClick"),
    Ye("focusin", "onFocus"),
    Ye("focusout", "onBlur"),
    Ye(rg, "onTransitionRun"),
    Ye(cg, "onTransitionStart"),
    Ye(fg, "onTransitionCancel"),
    Ye(Ff, "onTransitionEnd"),
    Da("onMouseEnter", ["mouseout", "mouseover"]),
    Da("onMouseLeave", ["mouseout", "mouseover"]),
    Da("onPointerEnter", ["pointerout", "pointerover"]),
    Da("onPointerLeave", ["pointerout", "pointerover"]),
    In("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")),
    In("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),
    In("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]),
    In("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")),
    In("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")),
    In("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
    var tl = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" ")
      , Fg = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(tl));
    function pm(t, e) {
        e = (e & 4) !== 0;
        for (var n = 0; n < t.length; n++) {
            var a = t[n]
              , s = a.event;
            a = a.listeners;
            t: {
                var o = void 0;
                if (e)
                    for (var f = a.length - 1; 0 <= f; f--) {
                        var m = a[f]
                          , T = m.instance
                          , z = m.currentTarget;
                        if (m = m.listener,
                        T !== o && s.isPropagationStopped())
                            break t;
                        o = m,
                        s.currentTarget = z;
                        try {
                            o(s)
                        } catch (N) {
                            Xl(N)
                        }
                        s.currentTarget = null,
                        o = T
                    }
                else
                    for (f = 0; f < a.length; f++) {
                        if (m = a[f],
                        T = m.instance,
                        z = m.currentTarget,
                        m = m.listener,
                        T !== o && s.isPropagationStopped())
                            break t;
                        o = m,
                        s.currentTarget = z;
                        try {
                            o(s)
                        } catch (N) {
                            Xl(N)
                        }
                        s.currentTarget = null,
                        o = T
                    }
            }
        }
    }
    function rt(t, e) {
        var n = e[vu];
        n === void 0 && (n = e[vu] = new Set);
        var a = t + "__bubble";
        n.has(a) || (ym(e, t, 2, !1),
        n.add(a))
    }
    function ur(t, e, n) {
        var a = 0;
        e && (a |= 4),
        ym(n, t, a, e)
    }
    var Os = "_reactListening" + Math.random().toString(36).slice(2);
    function or(t) {
        if (!t[Os]) {
            t[Os] = !0,
            rf.forEach(function(n) {
                n !== "selectionchange" && (Fg.has(n) || ur(n, !1, t),
                ur(n, !0, t))
            });
            var e = t.nodeType === 9 ? t : t.ownerDocument;
            e === null || e[Os] || (e[Os] = !0,
            ur("selectionchange", !1, e))
        }
    }
    function ym(t, e, n, a) {
        switch (Zm(e)) {
        case 2:
            var s = xv;
            break;
        case 8:
            s = Av;
            break;
        default:
            s = Ar
        }
        n = s.bind(null, e, n, t),
        s = void 0,
        !zu || e !== "touchstart" && e !== "touchmove" && e !== "wheel" || (s = !0),
        a ? s !== void 0 ? t.addEventListener(e, n, {
            capture: !0,
            passive: s
        }) : t.addEventListener(e, n, !0) : s !== void 0 ? t.addEventListener(e, n, {
            passive: s
        }) : t.addEventListener(e, n, !1)
    }
    function rr(t, e, n, a, s) {
        var o = a;
        if ((e & 1) === 0 && (e & 2) === 0 && a !== null)
            t: for (; ; ) {
                if (a === null)
                    return;
                var f = a.tag;
                if (f === 3 || f === 4) {
                    var m = a.stateNode.containerInfo;
                    if (m === s)
                        break;
                    if (f === 4)
                        for (f = a.return; f !== null; ) {
                            var T = f.tag;
                            if ((T === 3 || T === 4) && f.stateNode.containerInfo === s)
                                return;
                            f = f.return
                        }
                    for (; m !== null; ) {
                        if (f = Aa(m),
                        f === null)
                            return;
                        if (T = f.tag,
                        T === 5 || T === 6 || T === 26 || T === 27) {
                            a = o = f;
                            continue t
                        }
                        m = m.parentNode
                    }
                }
                a = a.return
            }
        bf(function() {
            var z = o
              , N = Mu(n)
              , V = [];
            t: {
                var C = kf.get(t);
                if (C !== void 0) {
                    var O = Yl
                      , Q = t;
                    switch (t) {
                    case "keypress":
                        if (Hl(n) === 0)
                            break t;
                    case "keydown":
                    case "keyup":
                        O = qy;
                        break;
                    case "focusin":
                        Q = "focus",
                        O = Ru;
                        break;
                    case "focusout":
                        Q = "blur",
                        O = Ru;
                        break;
                    case "beforeblur":
                    case "afterblur":
                        O = Ru;
                        break;
                    case "click":
                        if (n.button === 2)
                            break t;
                    case "auxclick":
                    case "dblclick":
                    case "mousedown":
                    case "mousemove":
                    case "mouseup":
                    case "mouseout":
                    case "mouseover":
                    case "contextmenu":
                        O = Ef;
                        break;
                    case "drag":
                    case "dragend":
                    case "dragenter":
                    case "dragexit":
                    case "dragleave":
                    case "dragover":
                    case "dragstart":
                    case "drop":
                        O = Oy;
                        break;
                    case "touchcancel":
                    case "touchend":
                    case "touchmove":
                    case "touchstart":
                        O = Qy;
                        break;
                    case Zf:
                    case Kf:
                    case Jf:
                        O = jy;
                        break;
                    case Ff:
                        O = Ky;
                        break;
                    case "scroll":
                    case "scrollend":
                        O = zy;
                        break;
                    case "wheel":
                        O = Fy;
                        break;
                    case "copy":
                    case "cut":
                    case "paste":
                        O = _y;
                        break;
                    case "gotpointercapture":
                    case "lostpointercapture":
                    case "pointercancel":
                    case "pointerdown":
                    case "pointermove":
                    case "pointerout":
                    case "pointerover":
                    case "pointerup":
                        O = Df;
                        break;
                    case "toggle":
                    case "beforetoggle":
                        O = Py
                    }
                    var I = (e & 4) !== 0
                      , At = !I && (t === "scroll" || t === "scrollend")
                      , E = I ? C !== null ? C + "Capture" : null : C;
                    I = [];
                    for (var b = z, D; b !== null; ) {
                        var j = b;
                        if (D = j.stateNode,
                        j = j.tag,
                        j !== 5 && j !== 26 && j !== 27 || D === null || E === null || (j = xi(b, E),
                        j != null && I.push(el(b, j, D))),
                        At)
                            break;
                        b = b.return
                    }
                    0 < I.length && (C = new O(C,Q,null,n,N),
                    V.push({
                        event: C,
                        listeners: I
                    }))
                }
            }
            if ((e & 7) === 0) {
                t: {
                    if (C = t === "mouseover" || t === "pointerover",
                    O = t === "mouseout" || t === "pointerout",
                    C && n !== Eu && (Q = n.relatedTarget || n.fromElement) && (Aa(Q) || Q[xa]))
                        break t;
                    if ((O || C) && (C = N.window === N ? N : (C = N.ownerDocument) ? C.defaultView || C.parentWindow : window,
                    O ? (Q = n.relatedTarget || n.toElement,
                    O = z,
                    Q = Q ? Aa(Q) : null,
                    Q !== null && (At = d(Q),
                    I = Q.tag,
                    Q !== At || I !== 5 && I !== 27 && I !== 6) && (Q = null)) : (O = null,
                    Q = z),
                    O !== Q)) {
                        if (I = Ef,
                        j = "onMouseLeave",
                        E = "onMouseEnter",
                        b = "mouse",
                        (t === "pointerout" || t === "pointerover") && (I = Df,
                        j = "onPointerLeave",
                        E = "onPointerEnter",
                        b = "pointer"),
                        At = O == null ? C : bi(O),
                        D = Q == null ? C : bi(Q),
                        C = new I(j,b + "leave",O,n,N),
                        C.target = At,
                        C.relatedTarget = D,
                        j = null,
                        Aa(N) === z && (I = new I(E,b + "enter",Q,n,N),
                        I.target = D,
                        I.relatedTarget = At,
                        j = I),
                        At = j,
                        O && Q)
                            e: {
                                for (I = kg,
                                E = O,
                                b = Q,
                                D = 0,
                                j = E; j; j = I(j))
                                    D++;
                                j = 0;
                                for (var W = b; W; W = I(W))
                                    j++;
                                for (; 0 < D - j; )
                                    E = I(E),
                                    D--;
                                for (; 0 < j - D; )
                                    b = I(b),
                                    j--;
                                for (; D--; ) {
                                    if (E === b || b !== null && E === b.alternate) {
                                        I = E;
                                        break e
                                    }
                                    E = I(E),
                                    b = I(b)
                                }
                                I = null
                            }
                        else
                            I = null;
                        O !== null && gm(V, C, O, I, !1),
                        Q !== null && At !== null && gm(V, At, Q, I, !0)
                    }
                }
                t: {
                    if (C = z ? bi(z) : window,
                    O = C.nodeName && C.nodeName.toLowerCase(),
                    O === "select" || O === "input" && C.type === "file")
                        var pt = _f;
                    else if (jf(C))
                        if (Uf)
                            pt = sg;
                        else {
                            pt = ig;
                            var F = ag
                        }
                    else
                        O = C.nodeName,
                        !O || O.toLowerCase() !== "input" || C.type !== "checkbox" && C.type !== "radio" ? z && Au(z.elementType) && (pt = _f) : pt = lg;
                    if (pt && (pt = pt(t, z))) {
                        Vf(V, pt, n, N);
                        break t
                    }
                    F && F(t, C, z),
                    t === "focusout" && z && C.type === "number" && z.memoizedProps.value != null && xu(C, "number", C.value)
                }
                switch (F = z ? bi(z) : window,
                t) {
                case "focusin":
                    (jf(F) || F.contentEditable === "true") && (ja = F,
                    Lu = z,
                    Ni = null);
                    break;
                case "focusout":
                    Ni = Lu = ja = null;
                    break;
                case "mousedown":
                    Hu = !0;
                    break;
                case "contextmenu":
                case "mouseup":
                case "dragend":
                    Hu = !1,
                    Xf(V, n, N);
                    break;
                case "selectionchange":
                    if (og)
                        break;
                case "keydown":
                case "keyup":
                    Xf(V, n, N)
                }
                var st;
                if (Vu)
                    t: {
                        switch (t) {
                        case "compositionstart":
                            var ht = "onCompositionStart";
                            break t;
                        case "compositionend":
                            ht = "onCompositionEnd";
                            break t;
                        case "compositionupdate":
                            ht = "onCompositionUpdate";
                            break t
                        }
                        ht = void 0
                    }
                else
                    Ra ? Nf(t, n) && (ht = "onCompositionEnd") : t === "keydown" && n.keyCode === 229 && (ht = "onCompositionStart");
                ht && (zf && n.locale !== "ko" && (Ra || ht !== "onCompositionStart" ? ht === "onCompositionEnd" && Ra && (st = xf()) : (xn = N,
                Cu = "value"in xn ? xn.value : xn.textContent,
                Ra = !0)),
                F = Ns(z, ht),
                0 < F.length && (ht = new Mf(ht,t,null,n,N),
                V.push({
                    event: ht,
                    listeners: F
                }),
                st ? ht.data = st : (st = Rf(n),
                st !== null && (ht.data = st)))),
                (st = $y ? Iy(t, n) : tg(t, n)) && (ht = Ns(z, "onBeforeInput"),
                0 < ht.length && (F = new Mf("onBeforeInput","beforeinput",null,n,N),
                V.push({
                    event: F,
                    listeners: ht
                }),
                F.data = st)),
                Zg(V, t, z, n, N)
            }
            pm(V, e)
        })
    }
    function el(t, e, n) {
        return {
            instance: t,
            listener: e,
            currentTarget: n
        }
    }
    function Ns(t, e) {
        for (var n = e + "Capture", a = []; t !== null; ) {
            var s = t
              , o = s.stateNode;
            if (s = s.tag,
            s !== 5 && s !== 26 && s !== 27 || o === null || (s = xi(t, n),
            s != null && a.unshift(el(t, s, o)),
            s = xi(t, e),
            s != null && a.push(el(t, s, o))),
            t.tag === 3)
                return a;
            t = t.return
        }
        return []
    }
    function kg(t) {
        if (t === null)
            return null;
        do
            t = t.return;
        while (t && t.tag !== 5 && t.tag !== 27);
        return t || null
    }
    function gm(t, e, n, a, s) {
        for (var o = e._reactName, f = []; n !== null && n !== a; ) {
            var m = n
              , T = m.alternate
              , z = m.stateNode;
            if (m = m.tag,
            T !== null && T === a)
                break;
            m !== 5 && m !== 26 && m !== 27 || z === null || (T = z,
            s ? (z = xi(n, o),
            z != null && f.unshift(el(n, z, T))) : s || (z = xi(n, o),
            z != null && f.push(el(n, z, T)))),
            n = n.return
        }
        f.length !== 0 && t.push({
            event: e,
            listeners: f
        })
    }
    var Pg = /\r\n?/g
      , Wg = /\u0000|\uFFFD/g;
    function vm(t) {
        return (typeof t == "string" ? t : "" + t).replace(Pg, `
`).replace(Wg, "")
    }
    function Sm(t, e) {
        return e = vm(e),
        vm(t) === e
    }
    function xt(t, e, n, a, s, o) {
        switch (n) {
        case "children":
            typeof a == "string" ? e === "body" || e === "textarea" && a === "" || Ca(t, a) : (typeof a == "number" || typeof a == "bigint") && e !== "body" && Ca(t, "" + a);
            break;
        case "className":
            _l(t, "class", a);
            break;
        case "tabIndex":
            _l(t, "tabindex", a);
            break;
        case "dir":
        case "role":
        case "viewBox":
        case "width":
        case "height":
            _l(t, n, a);
            break;
        case "style":
            Sf(t, a, o);
            break;
        case "data":
            if (e !== "object") {
                _l(t, "data", a);
                break
            }
        case "src":
        case "href":
            if (a === "" && (e !== "a" || n !== "href")) {
                t.removeAttribute(n);
                break
            }
            if (a == null || typeof a == "function" || typeof a == "symbol" || typeof a == "boolean") {
                t.removeAttribute(n);
                break
            }
            a = Bl("" + a),
            t.setAttribute(n, a);
            break;
        case "action":
        case "formAction":
            if (typeof a == "function") {
                t.setAttribute(n, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
                break
            } else
                typeof o == "function" && (n === "formAction" ? (e !== "input" && xt(t, e, "name", s.name, s, null),
                xt(t, e, "formEncType", s.formEncType, s, null),
                xt(t, e, "formMethod", s.formMethod, s, null),
                xt(t, e, "formTarget", s.formTarget, s, null)) : (xt(t, e, "encType", s.encType, s, null),
                xt(t, e, "method", s.method, s, null),
                xt(t, e, "target", s.target, s, null)));
            if (a == null || typeof a == "symbol" || typeof a == "boolean") {
                t.removeAttribute(n);
                break
            }
            a = Bl("" + a),
            t.setAttribute(n, a);
            break;
        case "onClick":
            a != null && (t.onclick = tn);
            break;
        case "onScroll":
            a != null && rt("scroll", t);
            break;
        case "onScrollEnd":
            a != null && rt("scrollend", t);
            break;
        case "dangerouslySetInnerHTML":
            if (a != null) {
                if (typeof a != "object" || !("__html"in a))
                    throw Error(r(61));
                if (n = a.__html,
                n != null) {
                    if (s.children != null)
                        throw Error(r(60));
                    t.innerHTML = n
                }
            }
            break;
        case "multiple":
            t.multiple = a && typeof a != "function" && typeof a != "symbol";
            break;
        case "muted":
            t.muted = a && typeof a != "function" && typeof a != "symbol";
            break;
        case "suppressContentEditableWarning":
        case "suppressHydrationWarning":
        case "defaultValue":
        case "defaultChecked":
        case "innerHTML":
        case "ref":
            break;
        case "autoFocus":
            break;
        case "xlinkHref":
            if (a == null || typeof a == "function" || typeof a == "boolean" || typeof a == "symbol") {
                t.removeAttribute("xlink:href");
                break
            }
            n = Bl("" + a),
            t.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", n);
            break;
        case "contentEditable":
        case "spellCheck":
        case "draggable":
        case "value":
        case "autoReverse":
        case "externalResourcesRequired":
        case "focusable":
        case "preserveAlpha":
            a != null && typeof a != "function" && typeof a != "symbol" ? t.setAttribute(n, "" + a) : t.removeAttribute(n);
            break;
        case "inert":
        case "allowFullScreen":
        case "async":
        case "autoPlay":
        case "controls":
        case "default":
        case "defer":
        case "disabled":
        case "disablePictureInPicture":
        case "disableRemotePlayback":
        case "formNoValidate":
        case "hidden":
        case "loop":
        case "noModule":
        case "noValidate":
        case "open":
        case "playsInline":
        case "readOnly":
        case "required":
        case "reversed":
        case "scoped":
        case "seamless":
        case "itemScope":
            a && typeof a != "function" && typeof a != "symbol" ? t.setAttribute(n, "") : t.removeAttribute(n);
            break;
        case "capture":
        case "download":
            a === !0 ? t.setAttribute(n, "") : a !== !1 && a != null && typeof a != "function" && typeof a != "symbol" ? t.setAttribute(n, a) : t.removeAttribute(n);
            break;
        case "cols":
        case "rows":
        case "size":
        case "span":
            a != null && typeof a != "function" && typeof a != "symbol" && !isNaN(a) && 1 <= a ? t.setAttribute(n, a) : t.removeAttribute(n);
            break;
        case "rowSpan":
        case "start":
            a == null || typeof a == "function" || typeof a == "symbol" || isNaN(a) ? t.removeAttribute(n) : t.setAttribute(n, a);
            break;
        case "popover":
            rt("beforetoggle", t),
            rt("toggle", t),
            Vl(t, "popover", a);
            break;
        case "xlinkActuate":
            Ie(t, "http://www.w3.org/1999/xlink", "xlink:actuate", a);
            break;
        case "xlinkArcrole":
            Ie(t, "http://www.w3.org/1999/xlink", "xlink:arcrole", a);
            break;
        case "xlinkRole":
            Ie(t, "http://www.w3.org/1999/xlink", "xlink:role", a);
            break;
        case "xlinkShow":
            Ie(t, "http://www.w3.org/1999/xlink", "xlink:show", a);
            break;
        case "xlinkTitle":
            Ie(t, "http://www.w3.org/1999/xlink", "xlink:title", a);
            break;
        case "xlinkType":
            Ie(t, "http://www.w3.org/1999/xlink", "xlink:type", a);
            break;
        case "xmlBase":
            Ie(t, "http://www.w3.org/XML/1998/namespace", "xml:base", a);
            break;
        case "xmlLang":
            Ie(t, "http://www.w3.org/XML/1998/namespace", "xml:lang", a);
            break;
        case "xmlSpace":
            Ie(t, "http://www.w3.org/XML/1998/namespace", "xml:space", a);
            break;
        case "is":
            Vl(t, "is", a);
            break;
        case "innerText":
        case "textContent":
            break;
        default:
            (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N") && (n = My.get(n) || n,
            Vl(t, n, a))
        }
    }
    function cr(t, e, n, a, s, o) {
        switch (n) {
        case "style":
            Sf(t, a, o);
            break;
        case "dangerouslySetInnerHTML":
            if (a != null) {
                if (typeof a != "object" || !("__html"in a))
                    throw Error(r(61));
                if (n = a.__html,
                n != null) {
                    if (s.children != null)
                        throw Error(r(60));
                    t.innerHTML = n
                }
            }
            break;
        case "children":
            typeof a == "string" ? Ca(t, a) : (typeof a == "number" || typeof a == "bigint") && Ca(t, "" + a);
            break;
        case "onScroll":
            a != null && rt("scroll", t);
            break;
        case "onScrollEnd":
            a != null && rt("scrollend", t);
            break;
        case "onClick":
            a != null && (t.onclick = tn);
            break;
        case "suppressContentEditableWarning":
        case "suppressHydrationWarning":
        case "innerHTML":
        case "ref":
            break;
        case "innerText":
        case "textContent":
            break;
        default:
            if (!cf.hasOwnProperty(n))
                t: {
                    if (n[0] === "o" && n[1] === "n" && (s = n.endsWith("Capture"),
                    e = n.slice(2, s ? n.length - 7 : void 0),
                    o = t[re] || null,
                    o = o != null ? o[n] : null,
                    typeof o == "function" && t.removeEventListener(e, o, s),
                    typeof a == "function")) {
                        typeof o != "function" && o !== null && (n in t ? t[n] = null : t.hasAttribute(n) && t.removeAttribute(n)),
                        t.addEventListener(e, a, s);
                        break t
                    }
                    n in t ? t[n] = a : a === !0 ? t.setAttribute(n, "") : Vl(t, n, a)
                }
        }
    }
    function It(t, e, n) {
        switch (e) {
        case "div":
        case "span":
        case "svg":
        case "path":
        case "a":
        case "g":
        case "p":
        case "li":
            break;
        case "img":
            rt("error", t),
            rt("load", t);
            var a = !1, s = !1, o;
            for (o in n)
                if (n.hasOwnProperty(o)) {
                    var f = n[o];
                    if (f != null)
                        switch (o) {
                        case "src":
                            a = !0;
                            break;
                        case "srcSet":
                            s = !0;
                            break;
                        case "children":
                        case "dangerouslySetInnerHTML":
                            throw Error(r(137, e));
                        default:
                            xt(t, e, o, f, n, null)
                        }
                }
            s && xt(t, e, "srcSet", n.srcSet, n, null),
            a && xt(t, e, "src", n.src, n, null);
            return;
        case "input":
            rt("invalid", t);
            var m = o = f = s = null
              , T = null
              , z = null;
            for (a in n)
                if (n.hasOwnProperty(a)) {
                    var N = n[a];
                    if (N != null)
                        switch (a) {
                        case "name":
                            s = N;
                            break;
                        case "type":
                            f = N;
                            break;
                        case "checked":
                            T = N;
                            break;
                        case "defaultChecked":
                            z = N;
                            break;
                        case "value":
                            o = N;
                            break;
                        case "defaultValue":
                            m = N;
                            break;
                        case "children":
                        case "dangerouslySetInnerHTML":
                            if (N != null)
                                throw Error(r(137, e));
                            break;
                        default:
                            xt(t, e, a, N, n, null)
                        }
                }
            pf(t, o, m, T, z, f, s, !1);
            return;
        case "select":
            rt("invalid", t),
            a = f = o = null;
            for (s in n)
                if (n.hasOwnProperty(s) && (m = n[s],
                m != null))
                    switch (s) {
                    case "value":
                        o = m;
                        break;
                    case "defaultValue":
                        f = m;
                        break;
                    case "multiple":
                        a = m;
                    default:
                        xt(t, e, s, m, n, null)
                    }
            e = o,
            n = f,
            t.multiple = !!a,
            e != null ? za(t, !!a, e, !1) : n != null && za(t, !!a, n, !0);
            return;
        case "textarea":
            rt("invalid", t),
            o = s = a = null;
            for (f in n)
                if (n.hasOwnProperty(f) && (m = n[f],
                m != null))
                    switch (f) {
                    case "value":
                        a = m;
                        break;
                    case "defaultValue":
                        s = m;
                        break;
                    case "children":
                        o = m;
                        break;
                    case "dangerouslySetInnerHTML":
                        if (m != null)
                            throw Error(r(91));
                        break;
                    default:
                        xt(t, e, f, m, n, null)
                    }
            gf(t, a, s, o);
            return;
        case "option":
            for (T in n)
                n.hasOwnProperty(T) && (a = n[T],
                a != null) && (T === "selected" ? t.selected = a && typeof a != "function" && typeof a != "symbol" : xt(t, e, T, a, n, null));
            return;
        case "dialog":
            rt("beforetoggle", t),
            rt("toggle", t),
            rt("cancel", t),
            rt("close", t);
            break;
        case "iframe":
        case "object":
            rt("load", t);
            break;
        case "video":
        case "audio":
            for (a = 0; a < tl.length; a++)
                rt(tl[a], t);
            break;
        case "image":
            rt("error", t),
            rt("load", t);
            break;
        case "details":
            rt("toggle", t);
            break;
        case "embed":
        case "source":
        case "link":
            rt("error", t),
            rt("load", t);
        case "area":
        case "base":
        case "br":
        case "col":
        case "hr":
        case "keygen":
        case "meta":
        case "param":
        case "track":
        case "wbr":
        case "menuitem":
            for (z in n)
                if (n.hasOwnProperty(z) && (a = n[z],
                a != null))
                    switch (z) {
                    case "children":
                    case "dangerouslySetInnerHTML":
                        throw Error(r(137, e));
                    default:
                        xt(t, e, z, a, n, null)
                    }
            return;
        default:
            if (Au(e)) {
                for (N in n)
                    n.hasOwnProperty(N) && (a = n[N],
                    a !== void 0 && cr(t, e, N, a, n, void 0));
                return
            }
        }
        for (m in n)
            n.hasOwnProperty(m) && (a = n[m],
            a != null && xt(t, e, m, a, n, null))
    }
    function $g(t, e, n, a) {
        switch (e) {
        case "div":
        case "span":
        case "svg":
        case "path":
        case "a":
        case "g":
        case "p":
        case "li":
            break;
        case "input":
            var s = null
              , o = null
              , f = null
              , m = null
              , T = null
              , z = null
              , N = null;
            for (O in n) {
                var V = n[O];
                if (n.hasOwnProperty(O) && V != null)
                    switch (O) {
                    case "checked":
                        break;
                    case "value":
                        break;
                    case "defaultValue":
                        T = V;
                    default:
                        a.hasOwnProperty(O) || xt(t, e, O, null, a, V)
                    }
            }
            for (var C in a) {
                var O = a[C];
                if (V = n[C],
                a.hasOwnProperty(C) && (O != null || V != null))
                    switch (C) {
                    case "type":
                        o = O;
                        break;
                    case "name":
                        s = O;
                        break;
                    case "checked":
                        z = O;
                        break;
                    case "defaultChecked":
                        N = O;
                        break;
                    case "value":
                        f = O;
                        break;
                    case "defaultValue":
                        m = O;
                        break;
                    case "children":
                    case "dangerouslySetInnerHTML":
                        if (O != null)
                            throw Error(r(137, e));
                        break;
                    default:
                        O !== V && xt(t, e, C, O, a, V)
                    }
            }
            bu(t, f, m, T, z, N, o, s);
            return;
        case "select":
            O = f = m = C = null;
            for (o in n)
                if (T = n[o],
                n.hasOwnProperty(o) && T != null)
                    switch (o) {
                    case "value":
                        break;
                    case "multiple":
                        O = T;
                    default:
                        a.hasOwnProperty(o) || xt(t, e, o, null, a, T)
                    }
            for (s in a)
                if (o = a[s],
                T = n[s],
                a.hasOwnProperty(s) && (o != null || T != null))
                    switch (s) {
                    case "value":
                        C = o;
                        break;
                    case "defaultValue":
                        m = o;
                        break;
                    case "multiple":
                        f = o;
                    default:
                        o !== T && xt(t, e, s, o, a, T)
                    }
            e = m,
            n = f,
            a = O,
            C != null ? za(t, !!n, C, !1) : !!a != !!n && (e != null ? za(t, !!n, e, !0) : za(t, !!n, n ? [] : "", !1));
            return;
        case "textarea":
            O = C = null;
            for (m in n)
                if (s = n[m],
                n.hasOwnProperty(m) && s != null && !a.hasOwnProperty(m))
                    switch (m) {
                    case "value":
                        break;
                    case "children":
                        break;
                    default:
                        xt(t, e, m, null, a, s)
                    }
            for (f in a)
                if (s = a[f],
                o = n[f],
                a.hasOwnProperty(f) && (s != null || o != null))
                    switch (f) {
                    case "value":
                        C = s;
                        break;
                    case "defaultValue":
                        O = s;
                        break;
                    case "children":
                        break;
                    case "dangerouslySetInnerHTML":
                        if (s != null)
                            throw Error(r(91));
                        break;
                    default:
                        s !== o && xt(t, e, f, s, a, o)
                    }
            yf(t, C, O);
            return;
        case "option":
            for (var Q in n)
                C = n[Q],
                n.hasOwnProperty(Q) && C != null && !a.hasOwnProperty(Q) && (Q === "selected" ? t.selected = !1 : xt(t, e, Q, null, a, C));
            for (T in a)
                C = a[T],
                O = n[T],
                a.hasOwnProperty(T) && C !== O && (C != null || O != null) && (T === "selected" ? t.selected = C && typeof C != "function" && typeof C != "symbol" : xt(t, e, T, C, a, O));
            return;
        case "img":
        case "link":
        case "area":
        case "base":
        case "br":
        case "col":
        case "embed":
        case "hr":
        case "keygen":
        case "meta":
        case "param":
        case "source":
        case "track":
        case "wbr":
        case "menuitem":
            for (var I in n)
                C = n[I],
                n.hasOwnProperty(I) && C != null && !a.hasOwnProperty(I) && xt(t, e, I, null, a, C);
            for (z in a)
                if (C = a[z],
                O = n[z],
                a.hasOwnProperty(z) && C !== O && (C != null || O != null))
                    switch (z) {
                    case "children":
                    case "dangerouslySetInnerHTML":
                        if (C != null)
                            throw Error(r(137, e));
                        break;
                    default:
                        xt(t, e, z, C, a, O)
                    }
            return;
        default:
            if (Au(e)) {
                for (var At in n)
                    C = n[At],
                    n.hasOwnProperty(At) && C !== void 0 && !a.hasOwnProperty(At) && cr(t, e, At, void 0, a, C);
                for (N in a)
                    C = a[N],
                    O = n[N],
                    !a.hasOwnProperty(N) || C === O || C === void 0 && O === void 0 || cr(t, e, N, C, a, O);
                return
            }
        }
        for (var E in n)
            C = n[E],
            n.hasOwnProperty(E) && C != null && !a.hasOwnProperty(E) && xt(t, e, E, null, a, C);
        for (V in a)
            C = a[V],
            O = n[V],
            !a.hasOwnProperty(V) || C === O || C == null && O == null || xt(t, e, V, C, a, O)
    }
    function Tm(t) {
        switch (t) {
        case "css":
        case "script":
        case "font":
        case "img":
        case "image":
        case "input":
        case "link":
            return !0;
        default:
            return !1
        }
    }
    function Ig() {
        if (typeof performance.getEntriesByType == "function") {
            for (var t = 0, e = 0, n = performance.getEntriesByType("resource"), a = 0; a < n.length; a++) {
                var s = n[a]
                  , o = s.transferSize
                  , f = s.initiatorType
                  , m = s.duration;
                if (o && m && Tm(f)) {
                    for (f = 0,
                    m = s.responseEnd,
                    a += 1; a < n.length; a++) {
                        var T = n[a]
                          , z = T.startTime;
                        if (z > m)
                            break;
                        var N = T.transferSize
                          , V = T.initiatorType;
                        N && Tm(V) && (T = T.responseEnd,
                        f += N * (T < m ? 1 : (m - z) / (T - z)))
                    }
                    if (--a,
                    e += 8 * (o + f) / (s.duration / 1e3),
                    t++,
                    10 < t)
                        break
                }
            }
            if (0 < t)
                return e / t / 1e6
        }
        return navigator.connection && (t = navigator.connection.downlink,
        typeof t == "number") ? t : 5
    }
    var fr = null
      , hr = null;
    function Rs(t) {
        return t.nodeType === 9 ? t : t.ownerDocument
    }
    function bm(t) {
        switch (t) {
        case "http://www.w3.org/2000/svg":
            return 1;
        case "http://www.w3.org/1998/Math/MathML":
            return 2;
        default:
            return 0
        }
    }
    function xm(t, e) {
        if (t === 0)
            switch (e) {
            case "svg":
                return 1;
            case "math":
                return 2;
            default:
                return 0
            }
        return t === 1 && e === "foreignObject" ? 0 : t
    }
    function dr(t, e) {
        return t === "textarea" || t === "noscript" || typeof e.children == "string" || typeof e.children == "number" || typeof e.children == "bigint" || typeof e.dangerouslySetInnerHTML == "object" && e.dangerouslySetInnerHTML !== null && e.dangerouslySetInnerHTML.__html != null
    }
    var mr = null;
    function tv() {
        var t = window.event;
        return t && t.type === "popstate" ? t === mr ? !1 : (mr = t,
        !0) : (mr = null,
        !1)
    }
    var Am = typeof setTimeout == "function" ? setTimeout : void 0
      , ev = typeof clearTimeout == "function" ? clearTimeout : void 0
      , Em = typeof Promise == "function" ? Promise : void 0
      , nv = typeof queueMicrotask == "function" ? queueMicrotask : typeof Em < "u" ? function(t) {
        return Em.resolve(null).then(t).catch(av)
    }
    : Am;
    function av(t) {
        setTimeout(function() {
            throw t
        })
    }
    function wn(t) {
        return t === "head"
    }
    function Mm(t, e) {
        var n = e
          , a = 0;
        do {
            var s = n.nextSibling;
            if (t.removeChild(n),
            s && s.nodeType === 8)
                if (n = s.data,
                n === "/$" || n === "/&") {
                    if (a === 0) {
                        t.removeChild(s),
                        li(e);
                        return
                    }
                    a--
                } else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&")
                    a++;
                else if (n === "html")
                    nl(t.ownerDocument.documentElement);
                else if (n === "head") {
                    n = t.ownerDocument.head,
                    nl(n);
                    for (var o = n.firstChild; o; ) {
                        var f = o.nextSibling
                          , m = o.nodeName;
                        o[Ti] || m === "SCRIPT" || m === "STYLE" || m === "LINK" && o.rel.toLowerCase() === "stylesheet" || n.removeChild(o),
                        o = f
                    }
                } else
                    n === "body" && nl(t.ownerDocument.body);
            n = s
        } while (n);
        li(e)
    }
    function Dm(t, e) {
        var n = t;
        t = 0;
        do {
            var a = n.nextSibling;
            if (n.nodeType === 1 ? e ? (n._stashedDisplay = n.style.display,
            n.style.display = "none") : (n.style.display = n._stashedDisplay || "",
            n.getAttribute("style") === "" && n.removeAttribute("style")) : n.nodeType === 3 && (e ? (n._stashedText = n.nodeValue,
            n.nodeValue = "") : n.nodeValue = n._stashedText || ""),
            a && a.nodeType === 8)
                if (n = a.data,
                n === "/$") {
                    if (t === 0)
                        break;
                    t--
                } else
                    n !== "$" && n !== "$?" && n !== "$~" && n !== "$!" || t++;
            n = a
        } while (n)
    }
    function pr(t) {
        var e = t.firstChild;
        for (e && e.nodeType === 10 && (e = e.nextSibling); e; ) {
            var n = e;
            switch (e = e.nextSibling,
            n.nodeName) {
            case "HTML":
            case "HEAD":
            case "BODY":
                pr(n),
                Su(n);
                continue;
            case "SCRIPT":
            case "STYLE":
                continue;
            case "LINK":
                if (n.rel.toLowerCase() === "stylesheet")
                    continue
            }
            t.removeChild(n)
        }
    }
    function iv(t, e, n, a) {
        for (; t.nodeType === 1; ) {
            var s = n;
            if (t.nodeName.toLowerCase() !== e.toLowerCase()) {
                if (!a && (t.nodeName !== "INPUT" || t.type !== "hidden"))
                    break
            } else if (a) {
                if (!t[Ti])
                    switch (e) {
                    case "meta":
                        if (!t.hasAttribute("itemprop"))
                            break;
                        return t;
                    case "link":
                        if (o = t.getAttribute("rel"),
                        o === "stylesheet" && t.hasAttribute("data-precedence"))
                            break;
                        if (o !== s.rel || t.getAttribute("href") !== (s.href == null || s.href === "" ? null : s.href) || t.getAttribute("crossorigin") !== (s.crossOrigin == null ? null : s.crossOrigin) || t.getAttribute("title") !== (s.title == null ? null : s.title))
                            break;
                        return t;
                    case "style":
                        if (t.hasAttribute("data-precedence"))
                            break;
                        return t;
                    case "script":
                        if (o = t.getAttribute("src"),
                        (o !== (s.src == null ? null : s.src) || t.getAttribute("type") !== (s.type == null ? null : s.type) || t.getAttribute("crossorigin") !== (s.crossOrigin == null ? null : s.crossOrigin)) && o && t.hasAttribute("async") && !t.hasAttribute("itemprop"))
                            break;
                        return t;
                    default:
                        return t
                    }
            } else if (e === "input" && t.type === "hidden") {
                var o = s.name == null ? null : "" + s.name;
                if (s.type === "hidden" && t.getAttribute("name") === o)
                    return t
            } else
                return t;
            if (t = Ue(t.nextSibling),
            t === null)
                break
        }
        return null
    }
    function lv(t, e, n) {
        if (e === "")
            return null;
        for (; t.nodeType !== 3; )
            if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !n || (t = Ue(t.nextSibling),
            t === null))
                return null;
        return t
    }
    function zm(t, e) {
        for (; t.nodeType !== 8; )
            if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !e || (t = Ue(t.nextSibling),
            t === null))
                return null;
        return t
    }
    function yr(t) {
        return t.data === "$?" || t.data === "$~"
    }
    function gr(t) {
        return t.data === "$!" || t.data === "$?" && t.ownerDocument.readyState !== "loading"
    }
    function sv(t, e) {
        var n = t.ownerDocument;
        if (t.data === "$~")
            t._reactRetry = e;
        else if (t.data !== "$?" || n.readyState !== "loading")
            e();
        else {
            var a = function() {
                e(),
                n.removeEventListener("DOMContentLoaded", a)
            };
            n.addEventListener("DOMContentLoaded", a),
            t._reactRetry = a
        }
    }
    function Ue(t) {
        for (; t != null; t = t.nextSibling) {
            var e = t.nodeType;
            if (e === 1 || e === 3)
                break;
            if (e === 8) {
                if (e = t.data,
                e === "$" || e === "$!" || e === "$?" || e === "$~" || e === "&" || e === "F!" || e === "F")
                    break;
                if (e === "/$" || e === "/&")
                    return null
            }
        }
        return t
    }
    var vr = null;
    function Cm(t) {
        t = t.nextSibling;
        for (var e = 0; t; ) {
            if (t.nodeType === 8) {
                var n = t.data;
                if (n === "/$" || n === "/&") {
                    if (e === 0)
                        return Ue(t.nextSibling);
                    e--
                } else
                    n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&" || e++
            }
            t = t.nextSibling
        }
        return null
    }
    function Om(t) {
        t = t.previousSibling;
        for (var e = 0; t; ) {
            if (t.nodeType === 8) {
                var n = t.data;
                if (n === "$" || n === "$!" || n === "$?" || n === "$~" || n === "&") {
                    if (e === 0)
                        return t;
                    e--
                } else
                    n !== "/$" && n !== "/&" || e++
            }
            t = t.previousSibling
        }
        return null
    }
    function Nm(t, e, n) {
        switch (e = Rs(n),
        t) {
        case "html":
            if (t = e.documentElement,
            !t)
                throw Error(r(452));
            return t;
        case "head":
            if (t = e.head,
            !t)
                throw Error(r(453));
            return t;
        case "body":
            if (t = e.body,
            !t)
                throw Error(r(454));
            return t;
        default:
            throw Error(r(451))
        }
    }
    function nl(t) {
        for (var e = t.attributes; e.length; )
            t.removeAttributeNode(e[0]);
        Su(t)
    }
    var Be = new Map
      , Rm = new Set;
    function js(t) {
        return typeof t.getRootNode == "function" ? t.getRootNode() : t.nodeType === 9 ? t : t.ownerDocument
    }
    var gn = B.d;
    B.d = {
        f: uv,
        r: ov,
        D: rv,
        C: cv,
        L: fv,
        m: hv,
        X: mv,
        S: dv,
        M: pv
    };
    function uv() {
        var t = gn.f()
          , e = As();
        return t || e
    }
    function ov(t) {
        var e = Ea(t);
        e !== null && e.tag === 5 && e.type === "form" ? Fh(e) : gn.r(t)
    }
    var ni = typeof document > "u" ? null : document;
    function jm(t, e, n) {
        var a = ni;
        if (a && typeof e == "string" && e) {
            var s = Ce(e);
            s = 'link[rel="' + t + '"][href="' + s + '"]',
            typeof n == "string" && (s += '[crossorigin="' + n + '"]'),
            Rm.has(s) || (Rm.add(s),
            t = {
                rel: t,
                crossOrigin: n,
                href: e
            },
            a.querySelector(s) === null && (e = a.createElement("link"),
            It(e, "link", t),
            Zt(e),
            a.head.appendChild(e)))
        }
    }
    function rv(t) {
        gn.D(t),
        jm("dns-prefetch", t, null)
    }
    function cv(t, e) {
        gn.C(t, e),
        jm("preconnect", t, e)
    }
    function fv(t, e, n) {
        gn.L(t, e, n);
        var a = ni;
        if (a && t && e) {
            var s = 'link[rel="preload"][as="' + Ce(e) + '"]';
            e === "image" && n && n.imageSrcSet ? (s += '[imagesrcset="' + Ce(n.imageSrcSet) + '"]',
            typeof n.imageSizes == "string" && (s += '[imagesizes="' + Ce(n.imageSizes) + '"]')) : s += '[href="' + Ce(t) + '"]';
            var o = s;
            switch (e) {
            case "style":
                o = ai(t);
                break;
            case "script":
                o = ii(t)
            }
            Be.has(o) || (t = S({
                rel: "preload",
                href: e === "image" && n && n.imageSrcSet ? void 0 : t,
                as: e
            }, n),
            Be.set(o, t),
            a.querySelector(s) !== null || e === "style" && a.querySelector(al(o)) || e === "script" && a.querySelector(il(o)) || (e = a.createElement("link"),
            It(e, "link", t),
            Zt(e),
            a.head.appendChild(e)))
        }
    }
    function hv(t, e) {
        gn.m(t, e);
        var n = ni;
        if (n && t) {
            var a = e && typeof e.as == "string" ? e.as : "script"
              , s = 'link[rel="modulepreload"][as="' + Ce(a) + '"][href="' + Ce(t) + '"]'
              , o = s;
            switch (a) {
            case "audioworklet":
            case "paintworklet":
            case "serviceworker":
            case "sharedworker":
            case "worker":
            case "script":
                o = ii(t)
            }
            if (!Be.has(o) && (t = S({
                rel: "modulepreload",
                href: t
            }, e),
            Be.set(o, t),
            n.querySelector(s) === null)) {
                switch (a) {
                case "audioworklet":
                case "paintworklet":
                case "serviceworker":
                case "sharedworker":
                case "worker":
                case "script":
                    if (n.querySelector(il(o)))
                        return
                }
                a = n.createElement("link"),
                It(a, "link", t),
                Zt(a),
                n.head.appendChild(a)
            }
        }
    }
    function dv(t, e, n) {
        gn.S(t, e, n);
        var a = ni;
        if (a && t) {
            var s = Ma(a).hoistableStyles
              , o = ai(t);
            e = e || "default";
            var f = s.get(o);
            if (!f) {
                var m = {
                    loading: 0,
                    preload: null
                };
                if (f = a.querySelector(al(o)))
                    m.loading = 5;
                else {
                    t = S({
                        rel: "stylesheet",
                        href: t,
                        "data-precedence": e
                    }, n),
                    (n = Be.get(o)) && Sr(t, n);
                    var T = f = a.createElement("link");
                    Zt(T),
                    It(T, "link", t),
                    T._p = new Promise(function(z, N) {
                        T.onload = z,
                        T.onerror = N
                    }
                    ),
                    T.addEventListener("load", function() {
                        m.loading |= 1
                    }),
                    T.addEventListener("error", function() {
                        m.loading |= 2
                    }),
                    m.loading |= 4,
                    Vs(f, e, a)
                }
                f = {
                    type: "stylesheet",
                    instance: f,
                    count: 1,
                    state: m
                },
                s.set(o, f)
            }
        }
    }
    function mv(t, e) {
        gn.X(t, e);
        var n = ni;
        if (n && t) {
            var a = Ma(n).hoistableScripts
              , s = ii(t)
              , o = a.get(s);
            o || (o = n.querySelector(il(s)),
            o || (t = S({
                src: t,
                async: !0
            }, e),
            (e = Be.get(s)) && Tr(t, e),
            o = n.createElement("script"),
            Zt(o),
            It(o, "link", t),
            n.head.appendChild(o)),
            o = {
                type: "script",
                instance: o,
                count: 1,
                state: null
            },
            a.set(s, o))
        }
    }
    function pv(t, e) {
        gn.M(t, e);
        var n = ni;
        if (n && t) {
            var a = Ma(n).hoistableScripts
              , s = ii(t)
              , o = a.get(s);
            o || (o = n.querySelector(il(s)),
            o || (t = S({
                src: t,
                async: !0,
                type: "module"
            }, e),
            (e = Be.get(s)) && Tr(t, e),
            o = n.createElement("script"),
            Zt(o),
            It(o, "link", t),
            n.head.appendChild(o)),
            o = {
                type: "script",
                instance: o,
                count: 1,
                state: null
            },
            a.set(s, o))
        }
    }
    function Vm(t, e, n, a) {
        var s = (s = ut.current) ? js(s) : null;
        if (!s)
            throw Error(r(446));
        switch (t) {
        case "meta":
        case "title":
            return null;
        case "style":
            return typeof n.precedence == "string" && typeof n.href == "string" ? (e = ai(n.href),
            n = Ma(s).hoistableStyles,
            a = n.get(e),
            a || (a = {
                type: "style",
                instance: null,
                count: 0,
                state: null
            },
            n.set(e, a)),
            a) : {
                type: "void",
                instance: null,
                count: 0,
                state: null
            };
        case "link":
            if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
                t = ai(n.href);
                var o = Ma(s).hoistableStyles
                  , f = o.get(t);
                if (f || (s = s.ownerDocument || s,
                f = {
                    type: "stylesheet",
                    instance: null,
                    count: 0,
                    state: {
                        loading: 0,
                        preload: null
                    }
                },
                o.set(t, f),
                (o = s.querySelector(al(t))) && !o._p && (f.instance = o,
                f.state.loading = 5),
                Be.has(t) || (n = {
                    rel: "preload",
                    as: "style",
                    href: n.href,
                    crossOrigin: n.crossOrigin,
                    integrity: n.integrity,
                    media: n.media,
                    hrefLang: n.hrefLang,
                    referrerPolicy: n.referrerPolicy
                },
                Be.set(t, n),
                o || yv(s, t, n, f.state))),
                e && a === null)
                    throw Error(r(528, ""));
                return f
            }
            if (e && a !== null)
                throw Error(r(529, ""));
            return null;
        case "script":
            return e = n.async,
            n = n.src,
            typeof n == "string" && e && typeof e != "function" && typeof e != "symbol" ? (e = ii(n),
            n = Ma(s).hoistableScripts,
            a = n.get(e),
            a || (a = {
                type: "script",
                instance: null,
                count: 0,
                state: null
            },
            n.set(e, a)),
            a) : {
                type: "void",
                instance: null,
                count: 0,
                state: null
            };
        default:
            throw Error(r(444, t))
        }
    }
    function ai(t) {
        return 'href="' + Ce(t) + '"'
    }
    function al(t) {
        return 'link[rel="stylesheet"][' + t + "]"
    }
    function _m(t) {
        return S({}, t, {
            "data-precedence": t.precedence,
            precedence: null
        })
    }
    function yv(t, e, n, a) {
        t.querySelector('link[rel="preload"][as="style"][' + e + "]") ? a.loading = 1 : (e = t.createElement("link"),
        a.preload = e,
        e.addEventListener("load", function() {
            return a.loading |= 1
        }),
        e.addEventListener("error", function() {
            return a.loading |= 2
        }),
        It(e, "link", n),
        Zt(e),
        t.head.appendChild(e))
    }
    function ii(t) {
        return '[src="' + Ce(t) + '"]'
    }
    function il(t) {
        return "script[async]" + t
    }
    function Um(t, e, n) {
        if (e.count++,
        e.instance === null)
            switch (e.type) {
            case "style":
                var a = t.querySelector('style[data-href~="' + Ce(n.href) + '"]');
                if (a)
                    return e.instance = a,
                    Zt(a),
                    a;
                var s = S({}, n, {
                    "data-href": n.href,
                    "data-precedence": n.precedence,
                    href: null,
                    precedence: null
                });
                return a = (t.ownerDocument || t).createElement("style"),
                Zt(a),
                It(a, "style", s),
                Vs(a, n.precedence, t),
                e.instance = a;
            case "stylesheet":
                s = ai(n.href);
                var o = t.querySelector(al(s));
                if (o)
                    return e.state.loading |= 4,
                    e.instance = o,
                    Zt(o),
                    o;
                a = _m(n),
                (s = Be.get(s)) && Sr(a, s),
                o = (t.ownerDocument || t).createElement("link"),
                Zt(o);
                var f = o;
                return f._p = new Promise(function(m, T) {
                    f.onload = m,
                    f.onerror = T
                }
                ),
                It(o, "link", a),
                e.state.loading |= 4,
                Vs(o, n.precedence, t),
                e.instance = o;
            case "script":
                return o = ii(n.src),
                (s = t.querySelector(il(o))) ? (e.instance = s,
                Zt(s),
                s) : (a = n,
                (s = Be.get(o)) && (a = S({}, n),
                Tr(a, s)),
                t = t.ownerDocument || t,
                s = t.createElement("script"),
                Zt(s),
                It(s, "link", a),
                t.head.appendChild(s),
                e.instance = s);
            case "void":
                return null;
            default:
                throw Error(r(443, e.type))
            }
        else
            e.type === "stylesheet" && (e.state.loading & 4) === 0 && (a = e.instance,
            e.state.loading |= 4,
            Vs(a, n.precedence, t));
        return e.instance
    }
    function Vs(t, e, n) {
        for (var a = n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'), s = a.length ? a[a.length - 1] : null, o = s, f = 0; f < a.length; f++) {
            var m = a[f];
            if (m.dataset.precedence === e)
                o = m;
            else if (o !== s)
                break
        }
        o ? o.parentNode.insertBefore(t, o.nextSibling) : (e = n.nodeType === 9 ? n.head : n,
        e.insertBefore(t, e.firstChild))
    }
    function Sr(t, e) {
        t.crossOrigin == null && (t.crossOrigin = e.crossOrigin),
        t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy),
        t.title == null && (t.title = e.title)
    }
    function Tr(t, e) {
        t.crossOrigin == null && (t.crossOrigin = e.crossOrigin),
        t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy),
        t.integrity == null && (t.integrity = e.integrity)
    }
    var _s = null;
    function Bm(t, e, n) {
        if (_s === null) {
            var a = new Map
              , s = _s = new Map;
            s.set(n, a)
        } else
            s = _s,
            a = s.get(n),
            a || (a = new Map,
            s.set(n, a));
        if (a.has(t))
            return a;
        for (a.set(t, null),
        n = n.getElementsByTagName(t),
        s = 0; s < n.length; s++) {
            var o = n[s];
            if (!(o[Ti] || o[kt] || t === "link" && o.getAttribute("rel") === "stylesheet") && o.namespaceURI !== "http://www.w3.org/2000/svg") {
                var f = o.getAttribute(e) || "";
                f = t + f;
                var m = a.get(f);
                m ? m.push(o) : a.set(f, [o])
            }
        }
        return a
    }
    function Lm(t, e, n) {
        t = t.ownerDocument || t,
        t.head.insertBefore(n, e === "title" ? t.querySelector("head > title") : null)
    }
    function gv(t, e, n) {
        if (n === 1 || e.itemProp != null)
            return !1;
        switch (t) {
        case "meta":
        case "title":
            return !0;
        case "style":
            if (typeof e.precedence != "string" || typeof e.href != "string" || e.href === "")
                break;
            return !0;
        case "link":
            if (typeof e.rel != "string" || typeof e.href != "string" || e.href === "" || e.onLoad || e.onError)
                break;
            return e.rel === "stylesheet" ? (t = e.disabled,
            typeof e.precedence == "string" && t == null) : !0;
        case "script":
            if (e.async && typeof e.async != "function" && typeof e.async != "symbol" && !e.onLoad && !e.onError && e.src && typeof e.src == "string")
                return !0
        }
        return !1
    }
    function Hm(t) {
        return !(t.type === "stylesheet" && (t.state.loading & 3) === 0)
    }
    function vv(t, e, n, a) {
        if (n.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (n.state.loading & 4) === 0) {
            if (n.instance === null) {
                var s = ai(a.href)
                  , o = e.querySelector(al(s));
                if (o) {
                    e = o._p,
                    e !== null && typeof e == "object" && typeof e.then == "function" && (t.count++,
                    t = Us.bind(t),
                    e.then(t, t)),
                    n.state.loading |= 4,
                    n.instance = o,
                    Zt(o);
                    return
                }
                o = e.ownerDocument || e,
                a = _m(a),
                (s = Be.get(s)) && Sr(a, s),
                o = o.createElement("link"),
                Zt(o);
                var f = o;
                f._p = new Promise(function(m, T) {
                    f.onload = m,
                    f.onerror = T
                }
                ),
                It(o, "link", a),
                n.instance = o
            }
            t.stylesheets === null && (t.stylesheets = new Map),
            t.stylesheets.set(n, e),
            (e = n.state.preload) && (n.state.loading & 3) === 0 && (t.count++,
            n = Us.bind(t),
            e.addEventListener("load", n),
            e.addEventListener("error", n))
        }
    }
    var br = 0;
    function Sv(t, e) {
        return t.stylesheets && t.count === 0 && Ls(t, t.stylesheets),
        0 < t.count || 0 < t.imgCount ? function(n) {
            var a = setTimeout(function() {
                if (t.stylesheets && Ls(t, t.stylesheets),
                t.unsuspend) {
                    var o = t.unsuspend;
                    t.unsuspend = null,
                    o()
                }
            }, 6e4 + e);
            0 < t.imgBytes && br === 0 && (br = 62500 * Ig());
            var s = setTimeout(function() {
                if (t.waitingForImages = !1,
                t.count === 0 && (t.stylesheets && Ls(t, t.stylesheets),
                t.unsuspend)) {
                    var o = t.unsuspend;
                    t.unsuspend = null,
                    o()
                }
            }, (t.imgBytes > br ? 50 : 800) + e);
            return t.unsuspend = n,
            function() {
                t.unsuspend = null,
                clearTimeout(a),
                clearTimeout(s)
            }
        }
        : null
    }
    function Us() {
        if (this.count--,
        this.count === 0 && (this.imgCount === 0 || !this.waitingForImages)) {
            if (this.stylesheets)
                Ls(this, this.stylesheets);
            else if (this.unsuspend) {
                var t = this.unsuspend;
                this.unsuspend = null,
                t()
            }
        }
    }
    var Bs = null;
    function Ls(t, e) {
        t.stylesheets = null,
        t.unsuspend !== null && (t.count++,
        Bs = new Map,
        e.forEach(Tv, t),
        Bs = null,
        Us.call(t))
    }
    function Tv(t, e) {
        if (!(e.state.loading & 4)) {
            var n = Bs.get(t);
            if (n)
                var a = n.get(null);
            else {
                n = new Map,
                Bs.set(t, n);
                for (var s = t.querySelectorAll("link[data-precedence],style[data-precedence]"), o = 0; o < s.length; o++) {
                    var f = s[o];
                    (f.nodeName === "LINK" || f.getAttribute("media") !== "not all") && (n.set(f.dataset.precedence, f),
                    a = f)
                }
                a && n.set(null, a)
            }
            s = e.instance,
            f = s.getAttribute("data-precedence"),
            o = n.get(f) || a,
            o === a && n.set(null, s),
            n.set(f, s),
            this.count++,
            a = Us.bind(this),
            s.addEventListener("load", a),
            s.addEventListener("error", a),
            o ? o.parentNode.insertBefore(s, o.nextSibling) : (t = t.nodeType === 9 ? t.head : t,
            t.insertBefore(s, t.firstChild)),
            e.state.loading |= 4
        }
    }
    var ll = {
        $$typeof: H,
        Provider: null,
        Consumer: null,
        _currentValue: J,
        _currentValue2: J,
        _threadCount: 0
    };
    function bv(t, e, n, a, s, o, f, m, T) {
        this.tag = 1,
        this.containerInfo = t,
        this.pingCache = this.current = this.pendingChildren = null,
        this.timeoutHandle = -1,
        this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null,
        this.callbackPriority = 0,
        this.expirationTimes = pu(-1),
        this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0,
        this.entanglements = pu(0),
        this.hiddenUpdates = pu(null),
        this.identifierPrefix = a,
        this.onUncaughtError = s,
        this.onCaughtError = o,
        this.onRecoverableError = f,
        this.pooledCache = null,
        this.pooledCacheLanes = 0,
        this.formState = T,
        this.incompleteTransitions = new Map
    }
    function wm(t, e, n, a, s, o, f, m, T, z, N, V) {
        return t = new bv(t,e,n,f,T,z,N,V,m),
        e = 1,
        o === !0 && (e |= 24),
        o = Te(3, null, null, e),
        t.current = o,
        o.stateNode = t,
        e = Iu(),
        e.refCount++,
        t.pooledCache = e,
        e.refCount++,
        o.memoizedState = {
            element: a,
            isDehydrated: n,
            cache: e
        },
        ao(o),
        t
    }
    function Ym(t) {
        return t ? (t = Ua,
        t) : Ua
    }
    function qm(t, e, n, a, s, o) {
        s = Ym(s),
        a.context === null ? a.context = s : a.pendingContext = s,
        a = Cn(e),
        a.payload = {
            element: n
        },
        o = o === void 0 ? null : o,
        o !== null && (a.callback = o),
        n = On(t, a, e),
        n !== null && (pe(n, t, e),
        Li(n, t, e))
    }
    function Gm(t, e) {
        if (t = t.memoizedState,
        t !== null && t.dehydrated !== null) {
            var n = t.retryLane;
            t.retryLane = n !== 0 && n < e ? n : e
        }
    }
    function xr(t, e) {
        Gm(t, e),
        (t = t.alternate) && Gm(t, e)
    }
    function Xm(t) {
        if (t.tag === 13 || t.tag === 31) {
            var e = aa(t, 67108864);
            e !== null && pe(e, t, 67108864),
            xr(t, 67108864)
        }
    }
    function Qm(t) {
        if (t.tag === 13 || t.tag === 31) {
            var e = Me();
            e = yu(e);
            var n = aa(t, e);
            n !== null && pe(n, t, e),
            xr(t, e)
        }
    }
    var Hs = !0;
    function xv(t, e, n, a) {
        var s = R.T;
        R.T = null;
        var o = B.p;
        try {
            B.p = 2,
            Ar(t, e, n, a)
        } finally {
            B.p = o,
            R.T = s
        }
    }
    function Av(t, e, n, a) {
        var s = R.T;
        R.T = null;
        var o = B.p;
        try {
            B.p = 8,
            Ar(t, e, n, a)
        } finally {
            B.p = o,
            R.T = s
        }
    }
    function Ar(t, e, n, a) {
        if (Hs) {
            var s = Er(a);
            if (s === null)
                rr(t, e, a, ws, n),
                Km(t, a);
            else if (Mv(s, t, e, n, a))
                a.stopPropagation();
            else if (Km(t, a),
            e & 4 && -1 < Ev.indexOf(t)) {
                for (; s !== null; ) {
                    var o = Ea(s);
                    if (o !== null)
                        switch (o.tag) {
                        case 3:
                            if (o = o.stateNode,
                            o.current.memoizedState.isDehydrated) {
                                var f = $n(o.pendingLanes);
                                if (f !== 0) {
                                    var m = o;
                                    for (m.pendingLanes |= 2,
                                    m.entangledLanes |= 2; f; ) {
                                        var T = 1 << 31 - ve(f);
                                        m.entanglements[1] |= T,
                                        f &= ~T
                                    }
                                    Fe(o),
                                    (gt & 6) === 0 && (bs = ye() + 500,
                                    Ii(0))
                                }
                            }
                            break;
                        case 31:
                        case 13:
                            m = aa(o, 2),
                            m !== null && pe(m, o, 2),
                            As(),
                            xr(o, 2)
                        }
                    if (o = Er(a),
                    o === null && rr(t, e, a, ws, n),
                    o === s)
                        break;
                    s = o
                }
                s !== null && a.stopPropagation()
            } else
                rr(t, e, a, null, n)
        }
    }
    function Er(t) {
        return t = Mu(t),
        Mr(t)
    }
    var ws = null;
    function Mr(t) {
        if (ws = null,
        t = Aa(t),
        t !== null) {
            var e = d(t);
            if (e === null)
                t = null;
            else {
                var n = e.tag;
                if (n === 13) {
                    if (t = h(e),
                    t !== null)
                        return t;
                    t = null
                } else if (n === 31) {
                    if (t = g(e),
                    t !== null)
                        return t;
                    t = null
                } else if (n === 3) {
                    if (e.stateNode.current.memoizedState.isDehydrated)
                        return e.tag === 3 ? e.stateNode.containerInfo : null;
                    t = null
                } else
                    e !== t && (t = null)
            }
        }
        return ws = t,
        null
    }
    function Zm(t) {
        switch (t) {
        case "beforetoggle":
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
        case "toggle":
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
            return 2;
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
        case "touchmove":
        case "wheel":
        case "mouseenter":
        case "mouseleave":
        case "pointerenter":
        case "pointerleave":
            return 8;
        case "message":
            switch (ry()) {
            case $c:
                return 2;
            case Ic:
                return 8;
            case Cl:
            case cy:
                return 32;
            case tf:
                return 268435456;
            default:
                return 32
            }
        default:
            return 32
        }
    }
    var Dr = !1
      , Yn = null
      , qn = null
      , Gn = null
      , sl = new Map
      , ul = new Map
      , Xn = []
      , Ev = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");
    function Km(t, e) {
        switch (t) {
        case "focusin":
        case "focusout":
            Yn = null;
            break;
        case "dragenter":
        case "dragleave":
            qn = null;
            break;
        case "mouseover":
        case "mouseout":
            Gn = null;
            break;
        case "pointerover":
        case "pointerout":
            sl.delete(e.pointerId);
            break;
        case "gotpointercapture":
        case "lostpointercapture":
            ul.delete(e.pointerId)
        }
    }
    function ol(t, e, n, a, s, o) {
        return t === null || t.nativeEvent !== o ? (t = {
            blockedOn: e,
            domEventName: n,
            eventSystemFlags: a,
            nativeEvent: o,
            targetContainers: [s]
        },
        e !== null && (e = Ea(e),
        e !== null && Xm(e)),
        t) : (t.eventSystemFlags |= a,
        e = t.targetContainers,
        s !== null && e.indexOf(s) === -1 && e.push(s),
        t)
    }
    function Mv(t, e, n, a, s) {
        switch (e) {
        case "focusin":
            return Yn = ol(Yn, t, e, n, a, s),
            !0;
        case "dragenter":
            return qn = ol(qn, t, e, n, a, s),
            !0;
        case "mouseover":
            return Gn = ol(Gn, t, e, n, a, s),
            !0;
        case "pointerover":
            var o = s.pointerId;
            return sl.set(o, ol(sl.get(o) || null, t, e, n, a, s)),
            !0;
        case "gotpointercapture":
            return o = s.pointerId,
            ul.set(o, ol(ul.get(o) || null, t, e, n, a, s)),
            !0
        }
        return !1
    }
    function Jm(t) {
        var e = Aa(t.target);
        if (e !== null) {
            var n = d(e);
            if (n !== null) {
                if (e = n.tag,
                e === 13) {
                    if (e = h(n),
                    e !== null) {
                        t.blockedOn = e,
                        uf(t.priority, function() {
                            Qm(n)
                        });
                        return
                    }
                } else if (e === 31) {
                    if (e = g(n),
                    e !== null) {
                        t.blockedOn = e,
                        uf(t.priority, function() {
                            Qm(n)
                        });
                        return
                    }
                } else if (e === 3 && n.stateNode.current.memoizedState.isDehydrated) {
                    t.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
                    return
                }
            }
        }
        t.blockedOn = null
    }
    function Ys(t) {
        if (t.blockedOn !== null)
            return !1;
        for (var e = t.targetContainers; 0 < e.length; ) {
            var n = Er(t.nativeEvent);
            if (n === null) {
                n = t.nativeEvent;
                var a = new n.constructor(n.type,n);
                Eu = a,
                n.target.dispatchEvent(a),
                Eu = null
            } else
                return e = Ea(n),
                e !== null && Xm(e),
                t.blockedOn = n,
                !1;
            e.shift()
        }
        return !0
    }
    function Fm(t, e, n) {
        Ys(t) && n.delete(e)
    }
    function Dv() {
        Dr = !1,
        Yn !== null && Ys(Yn) && (Yn = null),
        qn !== null && Ys(qn) && (qn = null),
        Gn !== null && Ys(Gn) && (Gn = null),
        sl.forEach(Fm),
        ul.forEach(Fm)
    }
    function qs(t, e) {
        t.blockedOn === e && (t.blockedOn = null,
        Dr || (Dr = !0,
        i.unstable_scheduleCallback(i.unstable_NormalPriority, Dv)))
    }
    var Gs = null;
    function km(t) {
        Gs !== t && (Gs = t,
        i.unstable_scheduleCallback(i.unstable_NormalPriority, function() {
            Gs === t && (Gs = null);
            for (var e = 0; e < t.length; e += 3) {
                var n = t[e]
                  , a = t[e + 1]
                  , s = t[e + 2];
                if (typeof a != "function") {
                    if (Mr(a || n) === null)
                        continue;
                    break
                }
                var o = Ea(n);
                o !== null && (t.splice(e, 3),
                e -= 3,
                Eo(o, {
                    pending: !0,
                    data: s,
                    method: n.method,
                    action: a
                }, a, s))
            }
        }))
    }
    function li(t) {
        function e(T) {
            return qs(T, t)
        }
        Yn !== null && qs(Yn, t),
        qn !== null && qs(qn, t),
        Gn !== null && qs(Gn, t),
        sl.forEach(e),
        ul.forEach(e);
        for (var n = 0; n < Xn.length; n++) {
            var a = Xn[n];
            a.blockedOn === t && (a.blockedOn = null)
        }
        for (; 0 < Xn.length && (n = Xn[0],
        n.blockedOn === null); )
            Jm(n),
            n.blockedOn === null && Xn.shift();
        if (n = (t.ownerDocument || t).$$reactFormReplay,
        n != null)
            for (a = 0; a < n.length; a += 3) {
                var s = n[a]
                  , o = n[a + 1]
                  , f = s[re] || null;
                if (typeof o == "function")
                    f || km(n);
                else if (f) {
                    var m = null;
                    if (o && o.hasAttribute("formAction")) {
                        if (s = o,
                        f = o[re] || null)
                            m = f.formAction;
                        else if (Mr(s) !== null)
                            continue
                    } else
                        m = f.action;
                    typeof m == "function" ? n[a + 1] = m : (n.splice(a, 3),
                    a -= 3),
                    km(n)
                }
            }
    }
    function Pm() {
        function t(o) {
            o.canIntercept && o.info === "react-transition" && o.intercept({
                handler: function() {
                    return new Promise(function(f) {
                        return s = f
                    }
                    )
                },
                focusReset: "manual",
                scroll: "manual"
            })
        }
        function e() {
            s !== null && (s(),
            s = null),
            a || setTimeout(n, 20)
        }
        function n() {
            if (!a && !navigation.transition) {
                var o = navigation.currentEntry;
                o && o.url != null && navigation.navigate(o.url, {
                    state: o.getState(),
                    info: "react-transition",
                    history: "replace"
                })
            }
        }
        if (typeof navigation == "object") {
            var a = !1
              , s = null;
            return navigation.addEventListener("navigate", t),
            navigation.addEventListener("navigatesuccess", e),
            navigation.addEventListener("navigateerror", e),
            setTimeout(n, 100),
            function() {
                a = !0,
                navigation.removeEventListener("navigate", t),
                navigation.removeEventListener("navigatesuccess", e),
                navigation.removeEventListener("navigateerror", e),
                s !== null && (s(),
                s = null)
            }
        }
    }
    function zr(t) {
        this._internalRoot = t
    }
    Xs.prototype.render = zr.prototype.render = function(t) {
        var e = this._internalRoot;
        if (e === null)
            throw Error(r(409));
        var n = e.current
          , a = Me();
        qm(n, a, t, e, null, null)
    }
    ,
    Xs.prototype.unmount = zr.prototype.unmount = function() {
        var t = this._internalRoot;
        if (t !== null) {
            this._internalRoot = null;
            var e = t.containerInfo;
            qm(t.current, 2, null, t, null, null),
            As(),
            e[xa] = null
        }
    }
    ;
    function Xs(t) {
        this._internalRoot = t
    }
    Xs.prototype.unstable_scheduleHydration = function(t) {
        if (t) {
            var e = sf();
            t = {
                blockedOn: null,
                target: t,
                priority: e
            };
            for (var n = 0; n < Xn.length && e !== 0 && e < Xn[n].priority; n++)
                ;
            Xn.splice(n, 0, t),
            n === 0 && Jm(t)
        }
    }
    ;
    var Wm = l.version;
    if (Wm !== "19.2.3")
        throw Error(r(527, Wm, "19.2.3"));
    B.findDOMNode = function(t) {
        var e = t._reactInternals;
        if (e === void 0)
            throw typeof t.render == "function" ? Error(r(188)) : (t = Object.keys(t).join(","),
            Error(r(268, t)));
        return t = y(e),
        t = t !== null ? v(t) : null,
        t = t === null ? null : t.stateNode,
        t
    }
    ;
    var zv = {
        bundleType: 0,
        version: "19.2.3",
        rendererPackageName: "react-dom",
        currentDispatcherRef: R,
        reconcilerVersion: "19.2.3"
    };
    if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
        var Qs = __REACT_DEVTOOLS_GLOBAL_HOOK__;
        if (!Qs.isDisabled && Qs.supportsFiber)
            try {
                gi = Qs.inject(zv),
                ge = Qs
            } catch {}
    }
    return cl.createRoot = function(t, e) {
        if (!c(t))
            throw Error(r(299));
        var n = !1
          , a = ""
          , s = id
          , o = ld
          , f = sd;
        return e != null && (e.unstable_strictMode === !0 && (n = !0),
        e.identifierPrefix !== void 0 && (a = e.identifierPrefix),
        e.onUncaughtError !== void 0 && (s = e.onUncaughtError),
        e.onCaughtError !== void 0 && (o = e.onCaughtError),
        e.onRecoverableError !== void 0 && (f = e.onRecoverableError)),
        e = wm(t, 1, !1, null, null, n, a, null, s, o, f, Pm),
        t[xa] = e.current,
        or(t),
        new zr(e)
    }
    ,
    cl.hydrateRoot = function(t, e, n) {
        if (!c(t))
            throw Error(r(299));
        var a = !1
          , s = ""
          , o = id
          , f = ld
          , m = sd
          , T = null;
        return n != null && (n.unstable_strictMode === !0 && (a = !0),
        n.identifierPrefix !== void 0 && (s = n.identifierPrefix),
        n.onUncaughtError !== void 0 && (o = n.onUncaughtError),
        n.onCaughtError !== void 0 && (f = n.onCaughtError),
        n.onRecoverableError !== void 0 && (m = n.onRecoverableError),
        n.formState !== void 0 && (T = n.formState)),
        e = wm(t, 1, !0, e, n ?? null, a, s, T, o, f, m, Pm),
        e.context = Ym(null),
        n = e.current,
        a = Me(),
        a = yu(a),
        s = Cn(a),
        s.callback = null,
        On(n, s, a),
        n = a,
        e.current.lanes = n,
        Si(e, n),
        Fe(e),
        t[xa] = e.current,
        or(t),
        new Xs(e)
    }
    ,
    cl.version = "19.2.3",
    cl
}
var up;
function Hv() {
    if (up)
        return Nr.exports;
    up = 1;
    function i() {
        if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
            try {
                __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i)
            } catch (l) {
                console.error(l)
            }
    }
    return i(),
    Nr.exports = Lv(),
    Nr.exports
}
var wv = Hv();
const x1 = tt.createContext({});
function Yv(i) {
    const l = tt.useRef(null);
    return l.current === null && (l.current = i()),
    l.current
}
const Sc = typeof window < "u"
  , qv = Sc ? tt.useLayoutEffect : tt.useEffect
  , Tc = tt.createContext(null);
function bc(i, l) {
    i.indexOf(l) === -1 && i.push(l)
}
function xc(i, l) {
    const u = i.indexOf(l);
    u > -1 && i.splice(u, 1)
}
const We = (i, l, u) => u > l ? l : u < i ? i : u;
let Ac = () => {}
;
const Sn = {}
  , A1 = i => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(i);
function E1(i) {
    return typeof i == "object" && i !== null
}
const M1 = i => /^0[^.\s]+$/u.test(i);
function Ec(i) {
    let l;
    return () => (l === void 0 && (l = i()),
    l)
}
const we = i => i
  , Gv = (i, l) => u => l(i(u))
  , Al = (...i) => i.reduce(Gv)
  , vl = (i, l, u) => {
    const r = l - i;
    return r === 0 ? 1 : (u - i) / r
}
;
class Mc {
    constructor() {
        this.subscriptions = []
    }
    add(l) {
        return bc(this.subscriptions, l),
        () => xc(this.subscriptions, l)
    }
    notify(l, u, r) {
        const c = this.subscriptions.length;
        if (c)
            if (c === 1)
                this.subscriptions[0](l, u, r);
            else
                for (let d = 0; d < c; d++) {
                    const h = this.subscriptions[d];
                    h && h(l, u, r)
                }
    }
    getSize() {
        return this.subscriptions.length
    }
    clear() {
        this.subscriptions.length = 0
    }
}
const vn = i => i * 1e3
  , He = i => i / 1e3;
function D1(i, l) {
    return l ? i * (1e3 / l) : 0
}
const z1 = (i, l, u) => (((1 - 3 * u + 3 * l) * i + (3 * u - 6 * l)) * i + 3 * l) * i
  , Xv = 1e-7
  , Qv = 12;
function Zv(i, l, u, r, c) {
    let d, h, g = 0;
    do
        h = l + (u - l) / 2,
        d = z1(h, r, c) - i,
        d > 0 ? u = h : l = h;
    while (Math.abs(d) > Xv && ++g < Qv);
    return h
}
function El(i, l, u, r) {
    if (i === l && u === r)
        return we;
    const c = d => Zv(d, 0, 1, i, u);
    return d => d === 0 || d === 1 ? d : z1(c(d), l, r)
}
const C1 = i => l => l <= .5 ? i(2 * l) / 2 : (2 - i(2 * (1 - l))) / 2
  , O1 = i => l => 1 - i(1 - l)
  , N1 = El(.33, 1.53, .69, .99)
  , Dc = O1(N1)
  , R1 = C1(Dc)
  , j1 = i => (i *= 2) < 1 ? .5 * Dc(i) : .5 * (2 - Math.pow(2, -10 * (i - 1)))
  , zc = i => 1 - Math.sin(Math.acos(i))
  , V1 = O1(zc)
  , _1 = C1(zc)
  , Kv = El(.42, 0, 1, 1)
  , Jv = El(0, 0, .58, 1)
  , U1 = El(.42, 0, .58, 1)
  , Fv = i => Array.isArray(i) && typeof i[0] != "number"
  , B1 = i => Array.isArray(i) && typeof i[0] == "number"
  , kv = {
    linear: we,
    easeIn: Kv,
    easeInOut: U1,
    easeOut: Jv,
    circIn: zc,
    circInOut: _1,
    circOut: V1,
    backIn: Dc,
    backInOut: R1,
    backOut: N1,
    anticipate: j1
}
  , Pv = i => typeof i == "string"
  , op = i => {
    if (B1(i)) {
        Ac(i.length === 4);
        const [l,u,r,c] = i;
        return El(l, u, r, c)
    } else if (Pv(i))
        return kv[i];
    return i
}
  , Zs = ["setup", "read", "resolveKeyframes", "preUpdate", "update", "preRender", "render", "postRender"];
function Wv(i, l) {
    let u = new Set
      , r = new Set
      , c = !1
      , d = !1;
    const h = new WeakSet;
    let g = {
        delta: 0,
        timestamp: 0,
        isProcessing: !1
    };
    function p(v) {
        h.has(v) && (y.schedule(v),
        i()),
        v(g)
    }
    const y = {
        schedule: (v, S=!1, M=!1) => {
            const L = M && c ? u : r;
            return S && h.add(v),
            L.has(v) || L.add(v),
            v
        }
        ,
        cancel: v => {
            r.delete(v),
            h.delete(v)
        }
        ,
        process: v => {
            if (g = v,
            c) {
                d = !0;
                return
            }
            c = !0,
            [u,r] = [r, u],
            u.forEach(p),
            u.clear(),
            c = !1,
            d && (d = !1,
            y.process(v))
        }
    };
    return y
}
const $v = 40;
function L1(i, l) {
    let u = !1
      , r = !0;
    const c = {
        delta: 0,
        timestamp: 0,
        isProcessing: !1
    }
      , d = () => u = !0
      , h = Zs.reduce( (H, et) => (H[et] = Wv(d),
    H), {})
      , {setup: g, read: p, resolveKeyframes: y, preUpdate: v, update: S, preRender: M, render: _, postRender: L} = h
      , Y = () => {
        const H = Sn.useManualTiming ? c.timestamp : performance.now();
        u = !1,
        Sn.useManualTiming || (c.delta = r ? 1e3 / 60 : Math.max(Math.min(H - c.timestamp, $v), 1)),
        c.timestamp = H,
        c.isProcessing = !0,
        g.process(c),
        p.process(c),
        y.process(c),
        v.process(c),
        S.process(c),
        M.process(c),
        _.process(c),
        L.process(c),
        c.isProcessing = !1,
        u && l && (r = !1,
        i(Y))
    }
      , X = () => {
        u = !0,
        r = !0,
        c.isProcessing || i(Y)
    }
    ;
    return {
        schedule: Zs.reduce( (H, et) => {
            const k = h[et];
            return H[et] = (lt, P=!1, $=!1) => (u || X(),
            k.schedule(lt, P, $)),
            H
        }
        , {}),
        cancel: H => {
            for (let et = 0; et < Zs.length; et++)
                h[Zs[et]].cancel(H)
        }
        ,
        state: c,
        steps: h
    }
}
const {schedule: Ct, cancel: Jn, state: te, steps: _r} = L1(typeof requestAnimationFrame < "u" ? requestAnimationFrame : we, !0);
let Fs;
function Iv() {
    Fs = void 0
}
const le = {
    now: () => (Fs === void 0 && le.set(te.isProcessing || Sn.useManualTiming ? te.timestamp : performance.now()),
    Fs),
    set: i => {
        Fs = i,
        queueMicrotask(Iv)
    }
}
  , H1 = i => l => typeof l == "string" && l.startsWith(i)
  , w1 = H1("--")
  , t2 = H1("var(--")
  , Cc = i => t2(i) ? e2.test(i.split("/*")[0].trim()) : !1
  , e2 = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;
function rp(i) {
    return typeof i != "string" ? !1 : i.split("/*")[0].includes("var(--")
}
const di = {
    test: i => typeof i == "number",
    parse: parseFloat,
    transform: i => i
}
  , Sl = {
    ...di,
    transform: i => We(0, 1, i)
}
  , Ks = {
    ...di,
    default: 1
}
  , ml = i => Math.round(i * 1e5) / 1e5
  , Oc = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu;
function n2(i) {
    return i == null
}
const a2 = /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu
  , Nc = (i, l) => u => !!(typeof u == "string" && a2.test(u) && u.startsWith(i) || l && !n2(u) && Object.prototype.hasOwnProperty.call(u, l))
  , Y1 = (i, l, u) => r => {
    if (typeof r != "string")
        return r;
    const [c,d,h,g] = r.match(Oc);
    return {
        [i]: parseFloat(c),
        [l]: parseFloat(d),
        [u]: parseFloat(h),
        alpha: g !== void 0 ? parseFloat(g) : 1
    }
}
  , i2 = i => We(0, 255, i)
  , Ur = {
    ...di,
    transform: i => Math.round(i2(i))
}
  , va = {
    test: Nc("rgb", "red"),
    parse: Y1("red", "green", "blue"),
    transform: ({red: i, green: l, blue: u, alpha: r=1}) => "rgba(" + Ur.transform(i) + ", " + Ur.transform(l) + ", " + Ur.transform(u) + ", " + ml(Sl.transform(r)) + ")"
};
function l2(i) {
    let l = ""
      , u = ""
      , r = ""
      , c = "";
    return i.length > 5 ? (l = i.substring(1, 3),
    u = i.substring(3, 5),
    r = i.substring(5, 7),
    c = i.substring(7, 9)) : (l = i.substring(1, 2),
    u = i.substring(2, 3),
    r = i.substring(3, 4),
    c = i.substring(4, 5),
    l += l,
    u += u,
    r += r,
    c += c),
    {
        red: parseInt(l, 16),
        green: parseInt(u, 16),
        blue: parseInt(r, 16),
        alpha: c ? parseInt(c, 16) / 255 : 1
    }
}
const Pr = {
    test: Nc("#"),
    parse: l2,
    transform: va.transform
}
  , Ml = i => ({
    test: l => typeof l == "string" && l.endsWith(i) && l.split(" ").length === 1,
    parse: parseFloat,
    transform: l => `${l}${i}`
})
  , Zn = Ml("deg")
  , Pe = Ml("%")
  , G = Ml("px")
  , s2 = Ml("vh")
  , u2 = Ml("vw")
  , cp = {
    ...Pe,
    parse: i => Pe.parse(i) / 100,
    transform: i => Pe.transform(i * 100)
}
  , si = {
    test: Nc("hsl", "hue"),
    parse: Y1("hue", "saturation", "lightness"),
    transform: ({hue: i, saturation: l, lightness: u, alpha: r=1}) => "hsla(" + Math.round(i) + ", " + Pe.transform(ml(l)) + ", " + Pe.transform(ml(u)) + ", " + ml(Sl.transform(r)) + ")"
}
  , qt = {
    test: i => va.test(i) || Pr.test(i) || si.test(i),
    parse: i => va.test(i) ? va.parse(i) : si.test(i) ? si.parse(i) : Pr.parse(i),
    transform: i => typeof i == "string" ? i : i.hasOwnProperty("red") ? va.transform(i) : si.transform(i),
    getAnimatableNone: i => {
        const l = qt.parse(i);
        return l.alpha = 0,
        qt.transform(l)
    }
}
  , o2 = /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;
function r2(i) {
    return isNaN(i) && typeof i == "string" && (i.match(Oc)?.length || 0) + (i.match(o2)?.length || 0) > 0
}
const q1 = "number"
  , G1 = "color"
  , c2 = "var"
  , f2 = "var("
  , fp = "${}"
  , h2 = /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;
function Tl(i) {
    const l = i.toString()
      , u = []
      , r = {
        color: [],
        number: [],
        var: []
    }
      , c = [];
    let d = 0;
    const g = l.replace(h2, p => (qt.test(p) ? (r.color.push(d),
    c.push(G1),
    u.push(qt.parse(p))) : p.startsWith(f2) ? (r.var.push(d),
    c.push(c2),
    u.push(p)) : (r.number.push(d),
    c.push(q1),
    u.push(parseFloat(p))),
    ++d,
    fp)).split(fp);
    return {
        values: u,
        split: g,
        indexes: r,
        types: c
    }
}
function X1(i) {
    return Tl(i).values
}
function Q1(i) {
    const {split: l, types: u} = Tl(i)
      , r = l.length;
    return c => {
        let d = "";
        for (let h = 0; h < r; h++)
            if (d += l[h],
            c[h] !== void 0) {
                const g = u[h];
                g === q1 ? d += ml(c[h]) : g === G1 ? d += qt.transform(c[h]) : d += c[h]
            }
        return d
    }
}
const d2 = i => typeof i == "number" ? 0 : qt.test(i) ? qt.getAnimatableNone(i) : i;
function m2(i) {
    const l = X1(i);
    return Q1(i)(l.map(d2))
}
const Fn = {
    test: r2,
    parse: X1,
    createTransformer: Q1,
    getAnimatableNone: m2
};
function Br(i, l, u) {
    return u < 0 && (u += 1),
    u > 1 && (u -= 1),
    u < 1 / 6 ? i + (l - i) * 6 * u : u < 1 / 2 ? l : u < 2 / 3 ? i + (l - i) * (2 / 3 - u) * 6 : i
}
function p2({hue: i, saturation: l, lightness: u, alpha: r}) {
    i /= 360,
    l /= 100,
    u /= 100;
    let c = 0
      , d = 0
      , h = 0;
    if (!l)
        c = d = h = u;
    else {
        const g = u < .5 ? u * (1 + l) : u + l - u * l
          , p = 2 * u - g;
        c = Br(p, g, i + 1 / 3),
        d = Br(p, g, i),
        h = Br(p, g, i - 1 / 3)
    }
    return {
        red: Math.round(c * 255),
        green: Math.round(d * 255),
        blue: Math.round(h * 255),
        alpha: r
    }
}
function $s(i, l) {
    return u => u > 0 ? l : i
}
const Nt = (i, l, u) => i + (l - i) * u
  , Lr = (i, l, u) => {
    const r = i * i
      , c = u * (l * l - r) + r;
    return c < 0 ? 0 : Math.sqrt(c)
}
  , y2 = [Pr, va, si]
  , g2 = i => y2.find(l => l.test(i));
function hp(i) {
    const l = g2(i);
    if (!l)
        return !1;
    let u = l.parse(i);
    return l === si && (u = p2(u)),
    u
}
const dp = (i, l) => {
    const u = hp(i)
      , r = hp(l);
    if (!u || !r)
        return $s(i, l);
    const c = {
        ...u
    };
    return d => (c.red = Lr(u.red, r.red, d),
    c.green = Lr(u.green, r.green, d),
    c.blue = Lr(u.blue, r.blue, d),
    c.alpha = Nt(u.alpha, r.alpha, d),
    va.transform(c))
}
  , Wr = new Set(["none", "hidden"]);
function v2(i, l) {
    return Wr.has(i) ? u => u <= 0 ? i : l : u => u >= 1 ? l : i
}
function S2(i, l) {
    return u => Nt(i, l, u)
}
function Rc(i) {
    return typeof i == "number" ? S2 : typeof i == "string" ? Cc(i) ? $s : qt.test(i) ? dp : x2 : Array.isArray(i) ? Z1 : typeof i == "object" ? qt.test(i) ? dp : T2 : $s
}
function Z1(i, l) {
    const u = [...i]
      , r = u.length
      , c = i.map( (d, h) => Rc(d)(d, l[h]));
    return d => {
        for (let h = 0; h < r; h++)
            u[h] = c[h](d);
        return u
    }
}
function T2(i, l) {
    const u = {
        ...i,
        ...l
    }
      , r = {};
    for (const c in u)
        i[c] !== void 0 && l[c] !== void 0 && (r[c] = Rc(i[c])(i[c], l[c]));
    return c => {
        for (const d in r)
            u[d] = r[d](c);
        return u
    }
}
function b2(i, l) {
    const u = []
      , r = {
        color: 0,
        var: 0,
        number: 0
    };
    for (let c = 0; c < l.values.length; c++) {
        const d = l.types[c]
          , h = i.indexes[d][r[d]]
          , g = i.values[h] ?? 0;
        u[c] = g,
        r[d]++
    }
    return u
}
const x2 = (i, l) => {
    const u = Fn.createTransformer(l)
      , r = Tl(i)
      , c = Tl(l);
    return r.indexes.var.length === c.indexes.var.length && r.indexes.color.length === c.indexes.color.length && r.indexes.number.length >= c.indexes.number.length ? Wr.has(i) && !c.values.length || Wr.has(l) && !r.values.length ? v2(i, l) : Al(Z1(b2(r, c), c.values), u) : $s(i, l)
}
;
function K1(i, l, u) {
    return typeof i == "number" && typeof l == "number" && typeof u == "number" ? Nt(i, l, u) : Rc(i)(i, l)
}
const A2 = i => {
    const l = ({timestamp: u}) => i(u);
    return {
        start: (u=!0) => Ct.update(l, u),
        stop: () => Jn(l),
        now: () => te.isProcessing ? te.timestamp : le.now()
    }
}
  , J1 = (i, l, u=10) => {
    let r = "";
    const c = Math.max(Math.round(l / u), 2);
    for (let d = 0; d < c; d++)
        r += Math.round(i(d / (c - 1)) * 1e4) / 1e4 + ", ";
    return `linear(${r.substring(0, r.length - 2)})`
}
  , Is = 2e4;
function jc(i) {
    let l = 0;
    const u = 50;
    let r = i.next(l);
    for (; !r.done && l < Is; )
        l += u,
        r = i.next(l);
    return l >= Is ? 1 / 0 : l
}
function E2(i, l=100, u) {
    const r = u({
        ...i,
        keyframes: [0, l]
    })
      , c = Math.min(jc(r), Is);
    return {
        type: "keyframes",
        ease: d => r.next(c * d).value / l,
        duration: He(c)
    }
}
const M2 = 5;
function F1(i, l, u) {
    const r = Math.max(l - M2, 0);
    return D1(u - i(r), l - r)
}
const Vt = {
    stiffness: 100,
    damping: 10,
    mass: 1,
    velocity: 0,
    duration: 800,
    bounce: .3,
    visualDuration: .3,
    restSpeed: {
        granular: .01,
        default: 2
    },
    restDelta: {
        granular: .005,
        default: .5
    },
    minDuration: .01,
    maxDuration: 10,
    minDamping: .05,
    maxDamping: 1
}
  , Hr = .001;
function D2({duration: i=Vt.duration, bounce: l=Vt.bounce, velocity: u=Vt.velocity, mass: r=Vt.mass}) {
    let c, d, h = 1 - l;
    h = We(Vt.minDamping, Vt.maxDamping, h),
    i = We(Vt.minDuration, Vt.maxDuration, He(i)),
    h < 1 ? (c = y => {
        const v = y * h
          , S = v * i
          , M = v - u
          , _ = $r(y, h)
          , L = Math.exp(-S);
        return Hr - M / _ * L
    }
    ,
    d = y => {
        const S = y * h * i
          , M = S * u + u
          , _ = Math.pow(h, 2) * Math.pow(y, 2) * i
          , L = Math.exp(-S)
          , Y = $r(Math.pow(y, 2), h);
        return (-c(y) + Hr > 0 ? -1 : 1) * ((M - _) * L) / Y
    }
    ) : (c = y => {
        const v = Math.exp(-y * i)
          , S = (y - u) * i + 1;
        return -Hr + v * S
    }
    ,
    d = y => {
        const v = Math.exp(-y * i)
          , S = (u - y) * (i * i);
        return v * S
    }
    );
    const g = 5 / i
      , p = C2(c, d, g);
    if (i = vn(i),
    isNaN(p))
        return {
            stiffness: Vt.stiffness,
            damping: Vt.damping,
            duration: i
        };
    {
        const y = Math.pow(p, 2) * r;
        return {
            stiffness: y,
            damping: h * 2 * Math.sqrt(r * y),
            duration: i
        }
    }
}
const z2 = 12;
function C2(i, l, u) {
    let r = u;
    for (let c = 1; c < z2; c++)
        r = r - i(r) / l(r);
    return r
}
function $r(i, l) {
    return i * Math.sqrt(1 - l * l)
}
const O2 = ["duration", "bounce"]
  , N2 = ["stiffness", "damping", "mass"];
function mp(i, l) {
    return l.some(u => i[u] !== void 0)
}
function R2(i) {
    let l = {
        velocity: Vt.velocity,
        stiffness: Vt.stiffness,
        damping: Vt.damping,
        mass: Vt.mass,
        isResolvedFromDuration: !1,
        ...i
    };
    if (!mp(i, N2) && mp(i, O2))
        if (i.visualDuration) {
            const u = i.visualDuration
              , r = 2 * Math.PI / (u * 1.2)
              , c = r * r
              , d = 2 * We(.05, 1, 1 - (i.bounce || 0)) * Math.sqrt(c);
            l = {
                ...l,
                mass: Vt.mass,
                stiffness: c,
                damping: d
            }
        } else {
            const u = D2(i);
            l = {
                ...l,
                ...u,
                mass: Vt.mass
            },
            l.isResolvedFromDuration = !0
        }
    return l
}
function tu(i=Vt.visualDuration, l=Vt.bounce) {
    const u = typeof i != "object" ? {
        visualDuration: i,
        keyframes: [0, 1],
        bounce: l
    } : i;
    let {restSpeed: r, restDelta: c} = u;
    const d = u.keyframes[0]
      , h = u.keyframes[u.keyframes.length - 1]
      , g = {
        done: !1,
        value: d
    }
      , {stiffness: p, damping: y, mass: v, duration: S, velocity: M, isResolvedFromDuration: _} = R2({
        ...u,
        velocity: -He(u.velocity || 0)
    })
      , L = M || 0
      , Y = y / (2 * Math.sqrt(p * v))
      , X = h - d
      , w = He(Math.sqrt(p / v))
      , Z = Math.abs(X) < 5;
    r || (r = Z ? Vt.restSpeed.granular : Vt.restSpeed.default),
    c || (c = Z ? Vt.restDelta.granular : Vt.restDelta.default);
    let H;
    if (Y < 1) {
        const k = $r(w, Y);
        H = lt => {
            const P = Math.exp(-Y * w * lt);
            return h - P * ((L + Y * w * X) / k * Math.sin(k * lt) + X * Math.cos(k * lt))
        }
    } else if (Y === 1)
        H = k => h - Math.exp(-w * k) * (X + (L + w * X) * k);
    else {
        const k = w * Math.sqrt(Y * Y - 1);
        H = lt => {
            const P = Math.exp(-Y * w * lt)
              , $ = Math.min(k * lt, 300);
            return h - P * ((L + Y * w * X) * Math.sinh($) + k * X * Math.cosh($)) / k
        }
    }
    const et = {
        calculatedDuration: _ && S || null,
        next: k => {
            const lt = H(k);
            if (_)
                g.done = k >= S;
            else {
                let P = k === 0 ? L : 0;
                Y < 1 && (P = k === 0 ? vn(L) : F1(H, k, lt));
                const $ = Math.abs(P) <= r
                  , Mt = Math.abs(h - lt) <= c;
                g.done = $ && Mt
            }
            return g.value = g.done ? h : lt,
            g
        }
        ,
        toString: () => {
            const k = Math.min(jc(et), Is)
              , lt = J1(P => et.next(k * P).value, k, 30);
            return k + "ms " + lt
        }
        ,
        toTransition: () => {}
    };
    return et
}
tu.applyToOptions = i => {
    const l = E2(i, 100, tu);
    return i.ease = l.ease,
    i.duration = vn(l.duration),
    i.type = "keyframes",
    i
}
;
function Ir({keyframes: i, velocity: l=0, power: u=.8, timeConstant: r=325, bounceDamping: c=10, bounceStiffness: d=500, modifyTarget: h, min: g, max: p, restDelta: y=.5, restSpeed: v}) {
    const S = i[0]
      , M = {
        done: !1,
        value: S
    }
      , _ = $ => g !== void 0 && $ < g || p !== void 0 && $ > p
      , L = $ => g === void 0 ? p : p === void 0 || Math.abs(g - $) < Math.abs(p - $) ? g : p;
    let Y = u * l;
    const X = S + Y
      , w = h === void 0 ? X : h(X);
    w !== X && (Y = w - S);
    const Z = $ => -Y * Math.exp(-$ / r)
      , H = $ => w + Z($)
      , et = $ => {
        const Mt = Z($)
          , Gt = H($);
        M.done = Math.abs(Mt) <= y,
        M.value = M.done ? w : Gt
    }
    ;
    let k, lt;
    const P = $ => {
        _(M.value) && (k = $,
        lt = tu({
            keyframes: [M.value, L(M.value)],
            velocity: F1(H, $, M.value),
            damping: c,
            stiffness: d,
            restDelta: y,
            restSpeed: v
        }))
    }
    ;
    return P(0),
    {
        calculatedDuration: null,
        next: $ => {
            let Mt = !1;
            return !lt && k === void 0 && (Mt = !0,
            et($),
            P($)),
            k !== void 0 && $ >= k ? lt.next($ - k) : (!Mt && et($),
            M)
        }
    }
}
function j2(i, l, u) {
    const r = []
      , c = u || Sn.mix || K1
      , d = i.length - 1;
    for (let h = 0; h < d; h++) {
        let g = c(i[h], i[h + 1]);
        if (l) {
            const p = Array.isArray(l) ? l[h] || we : l;
            g = Al(p, g)
        }
        r.push(g)
    }
    return r
}
function V2(i, l, {clamp: u=!0, ease: r, mixer: c}={}) {
    const d = i.length;
    if (Ac(d === l.length),
    d === 1)
        return () => l[0];
    if (d === 2 && l[0] === l[1])
        return () => l[1];
    const h = i[0] === i[1];
    i[0] > i[d - 1] && (i = [...i].reverse(),
    l = [...l].reverse());
    const g = j2(l, r, c)
      , p = g.length
      , y = v => {
        if (h && v < i[0])
            return l[0];
        let S = 0;
        if (p > 1)
            for (; S < i.length - 2 && !(v < i[S + 1]); S++)
                ;
        const M = vl(i[S], i[S + 1], v);
        return g[S](M)
    }
    ;
    return u ? v => y(We(i[0], i[d - 1], v)) : y
}
function _2(i, l) {
    const u = i[i.length - 1];
    for (let r = 1; r <= l; r++) {
        const c = vl(0, l, r);
        i.push(Nt(u, 1, c))
    }
}
function U2(i) {
    const l = [0];
    return _2(l, i.length - 1),
    l
}
function B2(i, l) {
    return i.map(u => u * l)
}
function L2(i, l) {
    return i.map( () => l || U1).splice(0, i.length - 1)
}
function pl({duration: i=300, keyframes: l, times: u, ease: r="easeInOut"}) {
    const c = Fv(r) ? r.map(op) : op(r)
      , d = {
        done: !1,
        value: l[0]
    }
      , h = B2(u && u.length === l.length ? u : U2(l), i)
      , g = V2(h, l, {
        ease: Array.isArray(c) ? c : L2(l, c)
    });
    return {
        calculatedDuration: i,
        next: p => (d.value = g(p),
        d.done = p >= i,
        d)
    }
}
const H2 = i => i !== null;
function Vc(i, {repeat: l, repeatType: u="loop"}, r, c=1) {
    const d = i.filter(H2)
      , g = c < 0 || l && u !== "loop" && l % 2 === 1 ? 0 : d.length - 1;
    return !g || r === void 0 ? d[g] : r
}
const w2 = {
    decay: Ir,
    inertia: Ir,
    tween: pl,
    keyframes: pl,
    spring: tu
};
function k1(i) {
    typeof i.type == "string" && (i.type = w2[i.type])
}
class _c {
    constructor() {
        this.updateFinished()
    }
    get finished() {
        return this._finished
    }
    updateFinished() {
        this._finished = new Promise(l => {
            this.resolve = l
        }
        )
    }
    notifyFinished() {
        this.resolve()
    }
    then(l, u) {
        return this.finished.then(l, u)
    }
}
const Y2 = i => i / 100;
class Uc extends _c {
    constructor(l) {
        super(),
        this.state = "idle",
        this.startTime = null,
        this.isStopped = !1,
        this.currentTime = 0,
        this.holdTime = null,
        this.playbackSpeed = 1,
        this.stop = () => {
            const {motionValue: u} = this.options;
            u && u.updatedAt !== le.now() && this.tick(le.now()),
            this.isStopped = !0,
            this.state !== "idle" && (this.teardown(),
            this.options.onStop?.())
        }
        ,
        this.options = l,
        this.initAnimation(),
        this.play(),
        l.autoplay === !1 && this.pause()
    }
    initAnimation() {
        const {options: l} = this;
        k1(l);
        const {type: u=pl, repeat: r=0, repeatDelay: c=0, repeatType: d, velocity: h=0} = l;
        let {keyframes: g} = l;
        const p = u || pl;
        p !== pl && typeof g[0] != "number" && (this.mixKeyframes = Al(Y2, K1(g[0], g[1])),
        g = [0, 100]);
        const y = p({
            ...l,
            keyframes: g
        });
        d === "mirror" && (this.mirroredGenerator = p({
            ...l,
            keyframes: [...g].reverse(),
            velocity: -h
        })),
        y.calculatedDuration === null && (y.calculatedDuration = jc(y));
        const {calculatedDuration: v} = y;
        this.calculatedDuration = v,
        this.resolvedDuration = v + c,
        this.totalDuration = this.resolvedDuration * (r + 1) - c,
        this.generator = y
    }
    updateTime(l) {
        const u = Math.round(l - this.startTime) * this.playbackSpeed;
        this.holdTime !== null ? this.currentTime = this.holdTime : this.currentTime = u
    }
    tick(l, u=!1) {
        const {generator: r, totalDuration: c, mixKeyframes: d, mirroredGenerator: h, resolvedDuration: g, calculatedDuration: p} = this;
        if (this.startTime === null)
            return r.next(0);
        const {delay: y=0, keyframes: v, repeat: S, repeatType: M, repeatDelay: _, type: L, onUpdate: Y, finalKeyframe: X} = this.options;
        this.speed > 0 ? this.startTime = Math.min(this.startTime, l) : this.speed < 0 && (this.startTime = Math.min(l - c / this.speed, this.startTime)),
        u ? this.currentTime = l : this.updateTime(l);
        const w = this.currentTime - y * (this.playbackSpeed >= 0 ? 1 : -1)
          , Z = this.playbackSpeed >= 0 ? w < 0 : w > c;
        this.currentTime = Math.max(w, 0),
        this.state === "finished" && this.holdTime === null && (this.currentTime = c);
        let H = this.currentTime
          , et = r;
        if (S) {
            const $ = Math.min(this.currentTime, c) / g;
            let Mt = Math.floor($)
              , Gt = $ % 1;
            !Gt && $ >= 1 && (Gt = 1),
            Gt === 1 && Mt--,
            Mt = Math.min(Mt, S + 1),
            Mt % 2 && (M === "reverse" ? (Gt = 1 - Gt,
            _ && (Gt -= _ / g)) : M === "mirror" && (et = h)),
            H = We(0, 1, Gt) * g
        }
        const k = Z ? {
            done: !1,
            value: v[0]
        } : et.next(H);
        d && (k.value = d(k.value));
        let {done: lt} = k;
        !Z && p !== null && (lt = this.playbackSpeed >= 0 ? this.currentTime >= c : this.currentTime <= 0);
        const P = this.holdTime === null && (this.state === "finished" || this.state === "running" && lt);
        return P && L !== Ir && (k.value = Vc(v, this.options, X, this.speed)),
        Y && Y(k.value),
        P && this.finish(),
        k
    }
    then(l, u) {
        return this.finished.then(l, u)
    }
    get duration() {
        return He(this.calculatedDuration)
    }
    get iterationDuration() {
        const {delay: l=0} = this.options || {};
        return this.duration + He(l)
    }
    get time() {
        return He(this.currentTime)
    }
    set time(l) {
        l = vn(l),
        this.currentTime = l,
        this.startTime === null || this.holdTime !== null || this.playbackSpeed === 0 ? this.holdTime = l : this.driver && (this.startTime = this.driver.now() - l / this.playbackSpeed),
        this.driver?.start(!1)
    }
    get speed() {
        return this.playbackSpeed
    }
    set speed(l) {
        this.updateTime(le.now());
        const u = this.playbackSpeed !== l;
        this.playbackSpeed = l,
        u && (this.time = He(this.currentTime))
    }
    play() {
        if (this.isStopped)
            return;
        const {driver: l=A2, startTime: u} = this.options;
        this.driver || (this.driver = l(c => this.tick(c))),
        this.options.onPlay?.();
        const r = this.driver.now();
        this.state === "finished" ? (this.updateFinished(),
        this.startTime = r) : this.holdTime !== null ? this.startTime = r - this.holdTime : this.startTime || (this.startTime = u ?? r),
        this.state === "finished" && this.speed < 0 && (this.startTime += this.calculatedDuration),
        this.holdTime = null,
        this.state = "running",
        this.driver.start()
    }
    pause() {
        this.state = "paused",
        this.updateTime(le.now()),
        this.holdTime = this.currentTime
    }
    complete() {
        this.state !== "running" && this.play(),
        this.state = "finished",
        this.holdTime = null
    }
    finish() {
        this.notifyFinished(),
        this.teardown(),
        this.state = "finished",
        this.options.onComplete?.()
    }
    cancel() {
        this.holdTime = null,
        this.startTime = 0,
        this.tick(0),
        this.teardown(),
        this.options.onCancel?.()
    }
    teardown() {
        this.state = "idle",
        this.stopDriver(),
        this.startTime = this.holdTime = null
    }
    stopDriver() {
        this.driver && (this.driver.stop(),
        this.driver = void 0)
    }
    sample(l) {
        return this.startTime = 0,
        this.tick(l, !0)
    }
    attachTimeline(l) {
        return this.options.allowFlatten && (this.options.type = "keyframes",
        this.options.ease = "linear",
        this.initAnimation()),
        this.driver?.stop(),
        l.observe(this)
    }
}
function q2(i) {
    for (let l = 1; l < i.length; l++)
        i[l] ?? (i[l] = i[l - 1])
}
const Sa = i => i * 180 / Math.PI
  , tc = i => {
    const l = Sa(Math.atan2(i[1], i[0]));
    return ec(l)
}
  , G2 = {
    x: 4,
    y: 5,
    translateX: 4,
    translateY: 5,
    scaleX: 0,
    scaleY: 3,
    scale: i => (Math.abs(i[0]) + Math.abs(i[3])) / 2,
    rotate: tc,
    rotateZ: tc,
    skewX: i => Sa(Math.atan(i[1])),
    skewY: i => Sa(Math.atan(i[2])),
    skew: i => (Math.abs(i[1]) + Math.abs(i[2])) / 2
}
  , ec = i => (i = i % 360,
i < 0 && (i += 360),
i)
  , pp = tc
  , yp = i => Math.sqrt(i[0] * i[0] + i[1] * i[1])
  , gp = i => Math.sqrt(i[4] * i[4] + i[5] * i[5])
  , X2 = {
    x: 12,
    y: 13,
    z: 14,
    translateX: 12,
    translateY: 13,
    translateZ: 14,
    scaleX: yp,
    scaleY: gp,
    scale: i => (yp(i) + gp(i)) / 2,
    rotateX: i => ec(Sa(Math.atan2(i[6], i[5]))),
    rotateY: i => ec(Sa(Math.atan2(-i[2], i[0]))),
    rotateZ: pp,
    rotate: pp,
    skewX: i => Sa(Math.atan(i[4])),
    skewY: i => Sa(Math.atan(i[1])),
    skew: i => (Math.abs(i[1]) + Math.abs(i[4])) / 2
};
function nc(i) {
    return i.includes("scale") ? 1 : 0
}
function ac(i, l) {
    if (!i || i === "none")
        return nc(l);
    const u = i.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);
    let r, c;
    if (u)
        r = X2,
        c = u;
    else {
        const g = i.match(/^matrix\(([-\d.e\s,]+)\)$/u);
        r = G2,
        c = g
    }
    if (!c)
        return nc(l);
    const d = r[l]
      , h = c[1].split(",").map(Z2);
    return typeof d == "function" ? d(h) : h[d]
}
const Q2 = (i, l) => {
    const {transform: u="none"} = getComputedStyle(i);
    return ac(u, l)
}
;
function Z2(i) {
    return parseFloat(i.trim())
}
const mi = ["transformPerspective", "x", "y", "z", "translateX", "translateY", "translateZ", "scale", "scaleX", "scaleY", "rotate", "rotateX", "rotateY", "rotateZ", "skew", "skewX", "skewY"]
  , pi = new Set(mi)
  , vp = i => i === di || i === G
  , K2 = new Set(["x", "y", "z"])
  , J2 = mi.filter(i => !K2.has(i));
function F2(i) {
    const l = [];
    return J2.forEach(u => {
        const r = i.getValue(u);
        r !== void 0 && (l.push([u, r.get()]),
        r.set(u.startsWith("scale") ? 1 : 0))
    }
    ),
    l
}
const Kn = {
    width: ({x: i}, {paddingLeft: l="0", paddingRight: u="0"}) => i.max - i.min - parseFloat(l) - parseFloat(u),
    height: ({y: i}, {paddingTop: l="0", paddingBottom: u="0"}) => i.max - i.min - parseFloat(l) - parseFloat(u),
    top: (i, {top: l}) => parseFloat(l),
    left: (i, {left: l}) => parseFloat(l),
    bottom: ({y: i}, {top: l}) => parseFloat(l) + (i.max - i.min),
    right: ({x: i}, {left: l}) => parseFloat(l) + (i.max - i.min),
    x: (i, {transform: l}) => ac(l, "x"),
    y: (i, {transform: l}) => ac(l, "y")
};
Kn.translateX = Kn.x;
Kn.translateY = Kn.y;
const ba = new Set;
let ic = !1
  , lc = !1
  , sc = !1;
function P1() {
    if (lc) {
        const i = Array.from(ba).filter(r => r.needsMeasurement)
          , l = new Set(i.map(r => r.element))
          , u = new Map;
        l.forEach(r => {
            const c = F2(r);
            c.length && (u.set(r, c),
            r.render())
        }
        ),
        i.forEach(r => r.measureInitialState()),
        l.forEach(r => {
            r.render();
            const c = u.get(r);
            c && c.forEach( ([d,h]) => {
                r.getValue(d)?.set(h)
            }
            )
        }
        ),
        i.forEach(r => r.measureEndState()),
        i.forEach(r => {
            r.suspendedScrollY !== void 0 && window.scrollTo(0, r.suspendedScrollY)
        }
        )
    }
    lc = !1,
    ic = !1,
    ba.forEach(i => i.complete(sc)),
    ba.clear()
}
function W1() {
    ba.forEach(i => {
        i.readKeyframes(),
        i.needsMeasurement && (lc = !0)
    }
    )
}
function k2() {
    sc = !0,
    W1(),
    P1(),
    sc = !1
}
class Bc {
    constructor(l, u, r, c, d, h=!1) {
        this.state = "pending",
        this.isAsync = !1,
        this.needsMeasurement = !1,
        this.unresolvedKeyframes = [...l],
        this.onComplete = u,
        this.name = r,
        this.motionValue = c,
        this.element = d,
        this.isAsync = h
    }
    scheduleResolve() {
        this.state = "scheduled",
        this.isAsync ? (ba.add(this),
        ic || (ic = !0,
        Ct.read(W1),
        Ct.resolveKeyframes(P1))) : (this.readKeyframes(),
        this.complete())
    }
    readKeyframes() {
        const {unresolvedKeyframes: l, name: u, element: r, motionValue: c} = this;
        if (l[0] === null) {
            const d = c?.get()
              , h = l[l.length - 1];
            if (d !== void 0)
                l[0] = d;
            else if (r && u) {
                const g = r.readValue(u, h);
                g != null && (l[0] = g)
            }
            l[0] === void 0 && (l[0] = h),
            c && d === void 0 && c.set(l[0])
        }
        q2(l)
    }
    setFinalKeyframe() {}
    measureInitialState() {}
    renderEndStyles() {}
    measureEndState() {}
    complete(l=!1) {
        this.state = "complete",
        this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, l),
        ba.delete(this)
    }
    cancel() {
        this.state === "scheduled" && (ba.delete(this),
        this.state = "pending")
    }
    resume() {
        this.state === "pending" && this.scheduleResolve()
    }
}
const P2 = i => i.startsWith("--");
function W2(i, l, u) {
    P2(l) ? i.style.setProperty(l, u) : i.style[l] = u
}
const $2 = Ec( () => window.ScrollTimeline !== void 0)
  , I2 = {};
function t3(i, l) {
    const u = Ec(i);
    return () => I2[l] ?? u()
}
const $1 = t3( () => {
    try {
        document.createElement("div").animate({
            opacity: 0
        }, {
            easing: "linear(0, 1)"
        })
    } catch {
        return !1
    }
    return !0
}
, "linearEasing")
  , hl = ([i,l,u,r]) => `cubic-bezier(${i}, ${l}, ${u}, ${r})`
  , Sp = {
    linear: "linear",
    ease: "ease",
    easeIn: "ease-in",
    easeOut: "ease-out",
    easeInOut: "ease-in-out",
    circIn: hl([0, .65, .55, 1]),
    circOut: hl([.55, 0, 1, .45]),
    backIn: hl([.31, .01, .66, -.59]),
    backOut: hl([.33, 1.53, .69, .99])
};
function I1(i, l) {
    if (i)
        return typeof i == "function" ? $1() ? J1(i, l) : "ease-out" : B1(i) ? hl(i) : Array.isArray(i) ? i.map(u => I1(u, l) || Sp.easeOut) : Sp[i]
}
function e3(i, l, u, {delay: r=0, duration: c=300, repeat: d=0, repeatType: h="loop", ease: g="easeOut", times: p}={}, y=void 0) {
    const v = {
        [l]: u
    };
    p && (v.offset = p);
    const S = I1(g, c);
    Array.isArray(S) && (v.easing = S);
    const M = {
        delay: r,
        duration: c,
        easing: Array.isArray(S) ? "linear" : S,
        fill: "both",
        iterations: d + 1,
        direction: h === "reverse" ? "alternate" : "normal"
    };
    return y && (M.pseudoElement = y),
    i.animate(v, M)
}
function t0(i) {
    return typeof i == "function" && "applyToOptions"in i
}
function n3({type: i, ...l}) {
    return t0(i) && $1() ? i.applyToOptions(l) : (l.duration ?? (l.duration = 300),
    l.ease ?? (l.ease = "easeOut"),
    l)
}
class a3 extends _c {
    constructor(l) {
        if (super(),
        this.finishedTime = null,
        this.isStopped = !1,
        this.manualStartTime = null,
        !l)
            return;
        const {element: u, name: r, keyframes: c, pseudoElement: d, allowFlatten: h=!1, finalKeyframe: g, onComplete: p} = l;
        this.isPseudoElement = !!d,
        this.allowFlatten = h,
        this.options = l,
        Ac(typeof l.type != "string");
        const y = n3(l);
        this.animation = e3(u, r, c, y, d),
        y.autoplay === !1 && this.animation.pause(),
        this.animation.onfinish = () => {
            if (this.finishedTime = this.time,
            !d) {
                const v = Vc(c, this.options, g, this.speed);
                this.updateMotionValue ? this.updateMotionValue(v) : W2(u, r, v),
                this.animation.cancel()
            }
            p?.(),
            this.notifyFinished()
        }
    }
    play() {
        this.isStopped || (this.manualStartTime = null,
        this.animation.play(),
        this.state === "finished" && this.updateFinished())
    }
    pause() {
        this.animation.pause()
    }
    complete() {
        this.animation.finish?.()
    }
    cancel() {
        try {
            this.animation.cancel()
        } catch {}
    }
    stop() {
        if (this.isStopped)
            return;
        this.isStopped = !0;
        const {state: l} = this;
        l === "idle" || l === "finished" || (this.updateMotionValue ? this.updateMotionValue() : this.commitStyles(),
        this.isPseudoElement || this.cancel())
    }
    commitStyles() {
        this.isPseudoElement || this.animation.commitStyles?.()
    }
    get duration() {
        const l = this.animation.effect?.getComputedTiming?.().duration || 0;
        return He(Number(l))
    }
    get iterationDuration() {
        const {delay: l=0} = this.options || {};
        return this.duration + He(l)
    }
    get time() {
        return He(Number(this.animation.currentTime) || 0)
    }
    set time(l) {
        this.manualStartTime = null,
        this.finishedTime = null,
        this.animation.currentTime = vn(l)
    }
    get speed() {
        return this.animation.playbackRate
    }
    set speed(l) {
        l < 0 && (this.finishedTime = null),
        this.animation.playbackRate = l
    }
    get state() {
        return this.finishedTime !== null ? "finished" : this.animation.playState
    }
    get startTime() {
        return this.manualStartTime ?? Number(this.animation.startTime)
    }
    set startTime(l) {
        this.manualStartTime = this.animation.startTime = l
    }
    attachTimeline({timeline: l, observe: u}) {
        return this.allowFlatten && this.animation.effect?.updateTiming({
            easing: "linear"
        }),
        this.animation.onfinish = null,
        l && $2() ? (this.animation.timeline = l,
        we) : u(this)
    }
}
const e0 = {
    anticipate: j1,
    backInOut: R1,
    circInOut: _1
};
function i3(i) {
    return i in e0
}
function l3(i) {
    typeof i.ease == "string" && i3(i.ease) && (i.ease = e0[i.ease])
}
const wr = 10;
class s3 extends a3 {
    constructor(l) {
        l3(l),
        k1(l),
        super(l),
        l.startTime !== void 0 && (this.startTime = l.startTime),
        this.options = l
    }
    updateMotionValue(l) {
        const {motionValue: u, onUpdate: r, onComplete: c, element: d, ...h} = this.options;
        if (!u)
            return;
        if (l !== void 0) {
            u.set(l);
            return
        }
        const g = new Uc({
            ...h,
            autoplay: !1
        })
          , p = Math.max(wr, le.now() - this.startTime)
          , y = We(0, wr, p - wr);
        u.setWithVelocity(g.sample(Math.max(0, p - y)).value, g.sample(p).value, y),
        g.stop()
    }
}
const Tp = (i, l) => l === "zIndex" ? !1 : !!(typeof i == "number" || Array.isArray(i) || typeof i == "string" && (Fn.test(i) || i === "0") && !i.startsWith("url("));
function u3(i) {
    const l = i[0];
    if (i.length === 1)
        return !0;
    for (let u = 0; u < i.length; u++)
        if (i[u] !== l)
            return !0
}
function o3(i, l, u, r) {
    const c = i[0];
    if (c === null)
        return !1;
    if (l === "display" || l === "visibility")
        return !0;
    const d = i[i.length - 1]
      , h = Tp(c, l)
      , g = Tp(d, l);
    return !h || !g ? !1 : u3(i) || (u === "spring" || t0(u)) && r
}
function uc(i) {
    i.duration = 0,
    i.type = "keyframes"
}
const r3 = new Set(["opacity", "clipPath", "filter", "transform"])
  , c3 = Ec( () => Object.hasOwnProperty.call(Element.prototype, "animate"));
function f3(i) {
    const {motionValue: l, name: u, repeatDelay: r, repeatType: c, damping: d, type: h} = i;
    if (!(l?.owner?.current instanceof HTMLElement))
        return !1;
    const {onUpdate: p, transformTemplate: y} = l.owner.getProps();
    return c3() && u && r3.has(u) && (u !== "transform" || !y) && !p && !r && c !== "mirror" && d !== 0 && h !== "inertia"
}
const h3 = 40;
class d3 extends _c {
    constructor({autoplay: l=!0, delay: u=0, type: r="keyframes", repeat: c=0, repeatDelay: d=0, repeatType: h="loop", keyframes: g, name: p, motionValue: y, element: v, ...S}) {
        super(),
        this.stop = () => {
            this._animation && (this._animation.stop(),
            this.stopTimeline?.()),
            this.keyframeResolver?.cancel()
        }
        ,
        this.createdAt = le.now();
        const M = {
            autoplay: l,
            delay: u,
            type: r,
            repeat: c,
            repeatDelay: d,
            repeatType: h,
            name: p,
            motionValue: y,
            element: v,
            ...S
        }
          , _ = v?.KeyframeResolver || Bc;
        this.keyframeResolver = new _(g, (L, Y, X) => this.onKeyframesResolved(L, Y, M, !X),p,y,v),
        this.keyframeResolver?.scheduleResolve()
    }
    onKeyframesResolved(l, u, r, c) {
        this.keyframeResolver = void 0;
        const {name: d, type: h, velocity: g, delay: p, isHandoff: y, onUpdate: v} = r;
        this.resolvedAt = le.now(),
        o3(l, d, h, g) || ((Sn.instantAnimations || !p) && v?.(Vc(l, r, u)),
        l[0] = l[l.length - 1],
        uc(r),
        r.repeat = 0);
        const M = {
            startTime: c ? this.resolvedAt ? this.resolvedAt - this.createdAt > h3 ? this.resolvedAt : this.createdAt : this.createdAt : void 0,
            finalKeyframe: u,
            ...r,
            keyframes: l
        }
          , _ = !y && f3(M) ? new s3({
            ...M,
            element: M.motionValue.owner.current
        }) : new Uc(M);
        _.finished.then( () => this.notifyFinished()).catch(we),
        this.pendingTimeline && (this.stopTimeline = _.attachTimeline(this.pendingTimeline),
        this.pendingTimeline = void 0),
        this._animation = _
    }
    get finished() {
        return this._animation ? this.animation.finished : this._finished
    }
    then(l, u) {
        return this.finished.finally(l).then( () => {}
        )
    }
    get animation() {
        return this._animation || (this.keyframeResolver?.resume(),
        k2()),
        this._animation
    }
    get duration() {
        return this.animation.duration
    }
    get iterationDuration() {
        return this.animation.iterationDuration
    }
    get time() {
        return this.animation.time
    }
    set time(l) {
        this.animation.time = l
    }
    get speed() {
        return this.animation.speed
    }
    get state() {
        return this.animation.state
    }
    set speed(l) {
        this.animation.speed = l
    }
    get startTime() {
        return this.animation.startTime
    }
    attachTimeline(l) {
        return this._animation ? this.stopTimeline = this.animation.attachTimeline(l) : this.pendingTimeline = l,
        () => this.stop()
    }
    play() {
        this.animation.play()
    }
    pause() {
        this.animation.pause()
    }
    complete() {
        this.animation.complete()
    }
    cancel() {
        this._animation && this.animation.cancel(),
        this.keyframeResolver?.cancel()
    }
}
const m3 = /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;
function p3(i) {
    const l = m3.exec(i);
    if (!l)
        return [, ];
    const [,u,r,c] = l;
    return [`--${u ?? r}`, c]
}
function n0(i, l, u=1) {
    const [r,c] = p3(i);
    if (!r)
        return;
    const d = window.getComputedStyle(l).getPropertyValue(r);
    if (d) {
        const h = d.trim();
        return A1(h) ? parseFloat(h) : h
    }
    return Cc(c) ? n0(c, l, u + 1) : c
}
function Lc(i, l) {
    return i?.[l] ?? i?.default ?? i
}
const a0 = new Set(["width", "height", "top", "left", "right", "bottom", ...mi])
  , y3 = {
    test: i => i === "auto",
    parse: i => i
}
  , i0 = i => l => l.test(i)
  , l0 = [di, G, Pe, Zn, u2, s2, y3]
  , bp = i => l0.find(i0(i));
function g3(i) {
    return typeof i == "number" ? i === 0 : i !== null ? i === "none" || i === "0" || M1(i) : !0
}
const v3 = new Set(["brightness", "contrast", "saturate", "opacity"]);
function S3(i) {
    const [l,u] = i.slice(0, -1).split("(");
    if (l === "drop-shadow")
        return i;
    const [r] = u.match(Oc) || [];
    if (!r)
        return i;
    const c = u.replace(r, "");
    let d = v3.has(l) ? 1 : 0;
    return r !== u && (d *= 100),
    l + "(" + d + c + ")"
}
const T3 = /\b([a-z-]*)\(.*?\)/gu
  , oc = {
    ...Fn,
    getAnimatableNone: i => {
        const l = i.match(T3);
        return l ? l.map(S3).join(" ") : i
    }
}
  , xp = {
    ...di,
    transform: Math.round
}
  , b3 = {
    rotate: Zn,
    rotateX: Zn,
    rotateY: Zn,
    rotateZ: Zn,
    scale: Ks,
    scaleX: Ks,
    scaleY: Ks,
    scaleZ: Ks,
    skew: Zn,
    skewX: Zn,
    skewY: Zn,
    distance: G,
    translateX: G,
    translateY: G,
    translateZ: G,
    x: G,
    y: G,
    z: G,
    perspective: G,
    transformPerspective: G,
    opacity: Sl,
    originX: cp,
    originY: cp,
    originZ: G
}
  , Hc = {
    borderWidth: G,
    borderTopWidth: G,
    borderRightWidth: G,
    borderBottomWidth: G,
    borderLeftWidth: G,
    borderRadius: G,
    radius: G,
    borderTopLeftRadius: G,
    borderTopRightRadius: G,
    borderBottomRightRadius: G,
    borderBottomLeftRadius: G,
    width: G,
    maxWidth: G,
    height: G,
    maxHeight: G,
    top: G,
    right: G,
    bottom: G,
    left: G,
    inset: G,
    insetBlock: G,
    insetBlockStart: G,
    insetBlockEnd: G,
    insetInline: G,
    insetInlineStart: G,
    insetInlineEnd: G,
    padding: G,
    paddingTop: G,
    paddingRight: G,
    paddingBottom: G,
    paddingLeft: G,
    paddingBlock: G,
    paddingBlockStart: G,
    paddingBlockEnd: G,
    paddingInline: G,
    paddingInlineStart: G,
    paddingInlineEnd: G,
    margin: G,
    marginTop: G,
    marginRight: G,
    marginBottom: G,
    marginLeft: G,
    marginBlock: G,
    marginBlockStart: G,
    marginBlockEnd: G,
    marginInline: G,
    marginInlineStart: G,
    marginInlineEnd: G,
    backgroundPositionX: G,
    backgroundPositionY: G,
    ...b3,
    zIndex: xp,
    fillOpacity: Sl,
    strokeOpacity: Sl,
    numOctaves: xp
}
  , x3 = {
    ...Hc,
    color: qt,
    backgroundColor: qt,
    outlineColor: qt,
    fill: qt,
    stroke: qt,
    borderColor: qt,
    borderTopColor: qt,
    borderRightColor: qt,
    borderBottomColor: qt,
    borderLeftColor: qt,
    filter: oc,
    WebkitFilter: oc
}
  , s0 = i => x3[i];
function u0(i, l) {
    let u = s0(i);
    return u !== oc && (u = Fn),
    u.getAnimatableNone ? u.getAnimatableNone(l) : void 0
}
const A3 = new Set(["auto", "none", "0"]);
function E3(i, l, u) {
    let r = 0, c;
    for (; r < i.length && !c; ) {
        const d = i[r];
        typeof d == "string" && !A3.has(d) && Tl(d).values.length && (c = i[r]),
        r++
    }
    if (c && u)
        for (const d of l)
            i[d] = u0(u, c)
}
class M3 extends Bc {
    constructor(l, u, r, c, d) {
        super(l, u, r, c, d, !0)
    }
    readKeyframes() {
        const {unresolvedKeyframes: l, element: u, name: r} = this;
        if (!u || !u.current)
            return;
        super.readKeyframes();
        for (let v = 0; v < l.length; v++) {
            let S = l[v];
            if (typeof S == "string" && (S = S.trim(),
            Cc(S))) {
                const M = n0(S, u.current);
                M !== void 0 && (l[v] = M),
                v === l.length - 1 && (this.finalKeyframe = S)
            }
        }
        if (this.resolveNoneKeyframes(),
        !a0.has(r) || l.length !== 2)
            return;
        const [c,d] = l
          , h = bp(c)
          , g = bp(d)
          , p = rp(c)
          , y = rp(d);
        if (p !== y && Kn[r]) {
            this.needsMeasurement = !0;
            return
        }
        if (h !== g)
            if (vp(h) && vp(g))
                for (let v = 0; v < l.length; v++) {
                    const S = l[v];
                    typeof S == "string" && (l[v] = parseFloat(S))
                }
            else
                Kn[r] && (this.needsMeasurement = !0)
    }
    resolveNoneKeyframes() {
        const {unresolvedKeyframes: l, name: u} = this
          , r = [];
        for (let c = 0; c < l.length; c++)
            (l[c] === null || g3(l[c])) && r.push(c);
        r.length && E3(l, r, u)
    }
    measureInitialState() {
        const {element: l, unresolvedKeyframes: u, name: r} = this;
        if (!l || !l.current)
            return;
        r === "height" && (this.suspendedScrollY = window.pageYOffset),
        this.measuredOrigin = Kn[r](l.measureViewportBox(), window.getComputedStyle(l.current)),
        u[0] = this.measuredOrigin;
        const c = u[u.length - 1];
        c !== void 0 && l.getValue(r, c).jump(c, !1)
    }
    measureEndState() {
        const {element: l, name: u, unresolvedKeyframes: r} = this;
        if (!l || !l.current)
            return;
        const c = l.getValue(u);
        c && c.jump(this.measuredOrigin, !1);
        const d = r.length - 1
          , h = r[d];
        r[d] = Kn[u](l.measureViewportBox(), window.getComputedStyle(l.current)),
        h !== null && this.finalKeyframe === void 0 && (this.finalKeyframe = h),
        this.removedTransforms?.length && this.removedTransforms.forEach( ([g,p]) => {
            l.getValue(g).set(p)
        }
        ),
        this.resolveNoneKeyframes()
    }
}
function D3(i, l, u) {
    if (i instanceof EventTarget)
        return [i];
    if (typeof i == "string") {
        let r = document;
        const c = u?.[i] ?? r.querySelectorAll(i);
        return c ? Array.from(c) : []
    }
    return Array.from(i)
}
const o0 = (i, l) => l && typeof i == "number" ? l.transform(i) : i;
function z3(i) {
    return E1(i) && "offsetHeight"in i
}
const Ap = 30
  , C3 = i => !isNaN(parseFloat(i));
class O3 {
    constructor(l, u={}) {
        this.canTrackVelocity = null,
        this.events = {},
        this.updateAndNotify = r => {
            const c = le.now();
            if (this.updatedAt !== c && this.setPrevFrameValue(),
            this.prev = this.current,
            this.setCurrent(r),
            this.current !== this.prev && (this.events.change?.notify(this.current),
            this.dependents))
                for (const d of this.dependents)
                    d.dirty()
        }
        ,
        this.hasAnimated = !1,
        this.setCurrent(l),
        this.owner = u.owner
    }
    setCurrent(l) {
        this.current = l,
        this.updatedAt = le.now(),
        this.canTrackVelocity === null && l !== void 0 && (this.canTrackVelocity = C3(this.current))
    }
    setPrevFrameValue(l=this.current) {
        this.prevFrameValue = l,
        this.prevUpdatedAt = this.updatedAt
    }
    onChange(l) {
        return this.on("change", l)
    }
    on(l, u) {
        this.events[l] || (this.events[l] = new Mc);
        const r = this.events[l].add(u);
        return l === "change" ? () => {
            r(),
            Ct.read( () => {
                this.events.change.getSize() || this.stop()
            }
            )
        }
        : r
    }
    clearListeners() {
        for (const l in this.events)
            this.events[l].clear()
    }
    attach(l, u) {
        this.passiveEffect = l,
        this.stopPassiveEffect = u
    }
    set(l) {
        this.passiveEffect ? this.passiveEffect(l, this.updateAndNotify) : this.updateAndNotify(l)
    }
    setWithVelocity(l, u, r) {
        this.set(u),
        this.prev = void 0,
        this.prevFrameValue = l,
        this.prevUpdatedAt = this.updatedAt - r
    }
    jump(l, u=!0) {
        this.updateAndNotify(l),
        this.prev = l,
        this.prevUpdatedAt = this.prevFrameValue = void 0,
        u && this.stop(),
        this.stopPassiveEffect && this.stopPassiveEffect()
    }
    dirty() {
        this.events.change?.notify(this.current)
    }
    addDependent(l) {
        this.dependents || (this.dependents = new Set),
        this.dependents.add(l)
    }
    removeDependent(l) {
        this.dependents && this.dependents.delete(l)
    }
    get() {
        return this.current
    }
    getPrevious() {
        return this.prev
    }
    getVelocity() {
        const l = le.now();
        if (!this.canTrackVelocity || this.prevFrameValue === void 0 || l - this.updatedAt > Ap)
            return 0;
        const u = Math.min(this.updatedAt - this.prevUpdatedAt, Ap);
        return D1(parseFloat(this.current) - parseFloat(this.prevFrameValue), u)
    }
    start(l) {
        return this.stop(),
        new Promise(u => {
            this.hasAnimated = !0,
            this.animation = l(u),
            this.events.animationStart && this.events.animationStart.notify()
        }
        ).then( () => {
            this.events.animationComplete && this.events.animationComplete.notify(),
            this.clearAnimation()
        }
        )
    }
    stop() {
        this.animation && (this.animation.stop(),
        this.events.animationCancel && this.events.animationCancel.notify()),
        this.clearAnimation()
    }
    isAnimating() {
        return !!this.animation
    }
    clearAnimation() {
        delete this.animation
    }
    destroy() {
        this.dependents?.clear(),
        this.events.destroy?.notify(),
        this.clearListeners(),
        this.stop(),
        this.stopPassiveEffect && this.stopPassiveEffect()
    }
}
function fi(i, l) {
    return new O3(i,l)
}
const {schedule: wc} = L1(queueMicrotask, !1)
  , Qe = {
    x: !1,
    y: !1
};
function r0() {
    return Qe.x || Qe.y
}
function N3(i) {
    return i === "x" || i === "y" ? Qe[i] ? null : (Qe[i] = !0,
    () => {
        Qe[i] = !1
    }
    ) : Qe.x || Qe.y ? null : (Qe.x = Qe.y = !0,
    () => {
        Qe.x = Qe.y = !1
    }
    )
}
function c0(i, l) {
    const u = D3(i)
      , r = new AbortController
      , c = {
        passive: !0,
        ...l,
        signal: r.signal
    };
    return [u, c, () => r.abort()]
}
function Ep(i) {
    return !(i.pointerType === "touch" || r0())
}
function R3(i, l, u={}) {
    const [r,c,d] = c0(i, u)
      , h = g => {
        if (!Ep(g))
            return;
        const {target: p} = g
          , y = l(p, g);
        if (typeof y != "function" || !p)
            return;
        const v = S => {
            Ep(S) && (y(S),
            p.removeEventListener("pointerleave", v))
        }
        ;
        p.addEventListener("pointerleave", v, c)
    }
    ;
    return r.forEach(g => {
        g.addEventListener("pointerenter", h, c)
    }
    ),
    d
}
const f0 = (i, l) => l ? i === l ? !0 : f0(i, l.parentElement) : !1
  , Yc = i => i.pointerType === "mouse" ? typeof i.button != "number" || i.button <= 0 : i.isPrimary !== !1
  , j3 = new Set(["BUTTON", "INPUT", "SELECT", "TEXTAREA", "A"]);
function h0(i) {
    return j3.has(i.tagName) || i.isContentEditable === !0
}
const ks = new WeakSet;
function Mp(i) {
    return l => {
        l.key === "Enter" && i(l)
    }
}
function Yr(i, l) {
    i.dispatchEvent(new PointerEvent("pointer" + l,{
        isPrimary: !0,
        bubbles: !0
    }))
}
const V3 = (i, l) => {
    const u = i.currentTarget;
    if (!u)
        return;
    const r = Mp( () => {
        if (ks.has(u))
            return;
        Yr(u, "down");
        const c = Mp( () => {
            Yr(u, "up")
        }
        )
          , d = () => Yr(u, "cancel");
        u.addEventListener("keyup", c, l),
        u.addEventListener("blur", d, l)
    }
    );
    u.addEventListener("keydown", r, l),
    u.addEventListener("blur", () => u.removeEventListener("keydown", r), l)
}
;
function Dp(i) {
    return Yc(i) && !r0()
}
function _3(i, l, u={}) {
    const [r,c,d] = c0(i, u)
      , h = g => {
        const p = g.currentTarget;
        if (!Dp(g))
            return;
        ks.add(p);
        const y = l(p, g)
          , v = (_, L) => {
            window.removeEventListener("pointerup", S),
            window.removeEventListener("pointercancel", M),
            ks.has(p) && ks.delete(p),
            Dp(_) && typeof y == "function" && y(_, {
                success: L
            })
        }
          , S = _ => {
            v(_, p === window || p === document || u.useGlobalTarget || f0(p, _.target))
        }
          , M = _ => {
            v(_, !1)
        }
        ;
        window.addEventListener("pointerup", S, c),
        window.addEventListener("pointercancel", M, c)
    }
    ;
    return r.forEach(g => {
        (u.useGlobalTarget ? window : g).addEventListener("pointerdown", h, c),
        z3(g) && (g.addEventListener("focus", y => V3(y, c)),
        !h0(g) && !g.hasAttribute("tabindex") && (g.tabIndex = 0))
    }
    ),
    d
}
function d0(i) {
    return E1(i) && "ownerSVGElement"in i
}
function U3(i) {
    return d0(i) && i.tagName === "svg"
}
const ne = i => !!(i && i.getVelocity)
  , B3 = [...l0, qt, Fn]
  , L3 = i => B3.find(i0(i))
  , m0 = tt.createContext({
    transformPagePoint: i => i,
    isStatic: !1,
    reducedMotion: "never"
});
function H3(i=!0) {
    const l = tt.useContext(Tc);
    if (l === null)
        return [!0, null];
    const {isPresent: u, onExitComplete: r, register: c} = l
      , d = tt.useId();
    tt.useEffect( () => {
        if (i)
            return c(d)
    }
    , [i]);
    const h = tt.useCallback( () => i && r && r(d), [d, r, i]);
    return !u && r ? [!1, h] : [!0]
}
const p0 = tt.createContext({
    strict: !1
})
  , zp = {
    animation: ["animate", "variants", "whileHover", "whileTap", "exit", "whileInView", "whileFocus", "whileDrag"],
    exit: ["exit"],
    drag: ["drag", "dragControls"],
    focus: ["whileFocus"],
    hover: ["whileHover", "onHoverStart", "onHoverEnd"],
    tap: ["whileTap", "onTap", "onTapStart", "onTapCancel"],
    pan: ["onPan", "onPanStart", "onPanSessionStart", "onPanEnd"],
    inView: ["whileInView", "onViewportEnter", "onViewportLeave"],
    layout: ["layout", "layoutId"]
}
  , hi = {};
for (const i in zp)
    hi[i] = {
        isEnabled: l => zp[i].some(u => !!l[u])
    };
function w3(i) {
    for (const l in i)
        hi[l] = {
            ...hi[l],
            ...i[l]
        }
}
const Y3 = new Set(["animate", "exit", "variants", "initial", "style", "values", "variants", "transition", "transformTemplate", "custom", "inherit", "onBeforeLayoutMeasure", "onAnimationStart", "onAnimationComplete", "onUpdate", "onDragStart", "onDrag", "onDragEnd", "onMeasureDragConstraints", "onDirectionLock", "onDragTransitionEnd", "_dragX", "_dragY", "onHoverStart", "onHoverEnd", "onViewportEnter", "onViewportLeave", "globalTapTarget", "ignoreStrict", "viewport"]);
function eu(i) {
    return i.startsWith("while") || i.startsWith("drag") && i !== "draggable" || i.startsWith("layout") || i.startsWith("onTap") || i.startsWith("onPan") || i.startsWith("onLayout") || Y3.has(i)
}
let y0 = i => !eu(i);
function q3(i) {
    typeof i == "function" && (y0 = l => l.startsWith("on") ? !eu(l) : i(l))
}
try {
    q3(require("@emotion/is-prop-valid").default)
} catch {}
function G3(i, l, u) {
    const r = {};
    for (const c in i)
        c === "values" && typeof i.values == "object" || (y0(c) || u === !0 && eu(c) || !l && !eu(c) || i.draggable && c.startsWith("onDrag")) && (r[c] = i[c]);
    return r
}
const su = tt.createContext({});
function uu(i) {
    return i !== null && typeof i == "object" && typeof i.start == "function"
}
function bl(i) {
    return typeof i == "string" || Array.isArray(i)
}
const qc = ["animate", "whileInView", "whileFocus", "whileHover", "whileTap", "whileDrag", "exit"]
  , Gc = ["initial", ...qc];
function ou(i) {
    return uu(i.animate) || Gc.some(l => bl(i[l]))
}
function g0(i) {
    return !!(ou(i) || i.variants)
}
function X3(i, l) {
    if (ou(i)) {
        const {initial: u, animate: r} = i;
        return {
            initial: u === !1 || bl(u) ? u : void 0,
            animate: bl(r) ? r : void 0
        }
    }
    return i.inherit !== !1 ? l : {}
}
function Q3(i) {
    const {initial: l, animate: u} = X3(i, tt.useContext(su));
    return tt.useMemo( () => ({
        initial: l,
        animate: u
    }), [Cp(l), Cp(u)])
}
function Cp(i) {
    return Array.isArray(i) ? i.join(" ") : i
}
function Op(i, l) {
    return l.max === l.min ? 0 : i / (l.max - l.min) * 100
}
const fl = {
    correct: (i, l) => {
        if (!l.target)
            return i;
        if (typeof i == "string")
            if (G.test(i))
                i = parseFloat(i);
            else
                return i;
        const u = Op(i, l.target.x)
          , r = Op(i, l.target.y);
        return `${u}% ${r}%`
    }
}
  , Z3 = {
    correct: (i, {treeScale: l, projectionDelta: u}) => {
        const r = i
          , c = Fn.parse(i);
        if (c.length > 5)
            return r;
        const d = Fn.createTransformer(i)
          , h = typeof c[0] != "number" ? 1 : 0
          , g = u.x.scale * l.x
          , p = u.y.scale * l.y;
        c[0 + h] /= g,
        c[1 + h] /= p;
        const y = Nt(g, p, .5);
        return typeof c[2 + h] == "number" && (c[2 + h] /= y),
        typeof c[3 + h] == "number" && (c[3 + h] /= y),
        d(c)
    }
}
  , rc = {
    borderRadius: {
        ...fl,
        applyTo: ["borderTopLeftRadius", "borderTopRightRadius", "borderBottomLeftRadius", "borderBottomRightRadius"]
    },
    borderTopLeftRadius: fl,
    borderTopRightRadius: fl,
    borderBottomLeftRadius: fl,
    borderBottomRightRadius: fl,
    boxShadow: Z3
};
function v0(i, {layout: l, layoutId: u}) {
    return pi.has(i) || i.startsWith("origin") || (l || u !== void 0) && (!!rc[i] || i === "opacity")
}
const K3 = {
    x: "translateX",
    y: "translateY",
    z: "translateZ",
    transformPerspective: "perspective"
}
  , J3 = mi.length;
function F3(i, l, u) {
    let r = ""
      , c = !0;
    for (let d = 0; d < J3; d++) {
        const h = mi[d]
          , g = i[h];
        if (g === void 0)
            continue;
        let p = !0;
        if (typeof g == "number" ? p = g === (h.startsWith("scale") ? 1 : 0) : p = parseFloat(g) === 0,
        !p || u) {
            const y = o0(g, Hc[h]);
            if (!p) {
                c = !1;
                const v = K3[h] || h;
                r += `${v}(${y}) `
            }
            u && (l[h] = y)
        }
    }
    return r = r.trim(),
    u ? r = u(l, c ? "" : r) : c && (r = "none"),
    r
}
function Xc(i, l, u) {
    const {style: r, vars: c, transformOrigin: d} = i;
    let h = !1
      , g = !1;
    for (const p in l) {
        const y = l[p];
        if (pi.has(p)) {
            h = !0;
            continue
        } else if (w1(p)) {
            c[p] = y;
            continue
        } else {
            const v = o0(y, Hc[p]);
            p.startsWith("origin") ? (g = !0,
            d[p] = v) : r[p] = v
        }
    }
    if (l.transform || (h || u ? r.transform = F3(l, i.transform, u) : r.transform && (r.transform = "none")),
    g) {
        const {originX: p="50%", originY: y="50%", originZ: v=0} = d;
        r.transformOrigin = `${p} ${y} ${v}`
    }
}
const Qc = () => ({
    style: {},
    transform: {},
    transformOrigin: {},
    vars: {}
});
function S0(i, l, u) {
    for (const r in l)
        !ne(l[r]) && !v0(r, u) && (i[r] = l[r])
}
function k3({transformTemplate: i}, l) {
    return tt.useMemo( () => {
        const u = Qc();
        return Xc(u, l, i),
        Object.assign({}, u.vars, u.style)
    }
    , [l])
}
function P3(i, l) {
    const u = i.style || {}
      , r = {};
    return S0(r, u, i),
    Object.assign(r, k3(i, l)),
    r
}
function W3(i, l) {
    const u = {}
      , r = P3(i, l);
    return i.drag && i.dragListener !== !1 && (u.draggable = !1,
    r.userSelect = r.WebkitUserSelect = r.WebkitTouchCallout = "none",
    r.touchAction = i.drag === !0 ? "none" : `pan-${i.drag === "x" ? "y" : "x"}`),
    i.tabIndex === void 0 && (i.onTap || i.onTapStart || i.whileTap) && (u.tabIndex = 0),
    u.style = r,
    u
}
const $3 = {
    offset: "stroke-dashoffset",
    array: "stroke-dasharray"
}
  , I3 = {
    offset: "strokeDashoffset",
    array: "strokeDasharray"
};
function t4(i, l, u=1, r=0, c=!0) {
    i.pathLength = 1;
    const d = c ? $3 : I3;
    i[d.offset] = G.transform(-r);
    const h = G.transform(l)
      , g = G.transform(u);
    i[d.array] = `${h} ${g}`
}
const e4 = ["offsetDistance", "offsetPath", "offsetRotate", "offsetAnchor"];
function T0(i, {attrX: l, attrY: u, attrScale: r, pathLength: c, pathSpacing: d=1, pathOffset: h=0, ...g}, p, y, v) {
    if (Xc(i, g, y),
    p) {
        i.style.viewBox && (i.attrs.viewBox = i.style.viewBox);
        return
    }
    i.attrs = i.style,
    i.style = {};
    const {attrs: S, style: M} = i;
    S.transform && (M.transform = S.transform,
    delete S.transform),
    (M.transform || S.transformOrigin) && (M.transformOrigin = S.transformOrigin ?? "50% 50%",
    delete S.transformOrigin),
    M.transform && (M.transformBox = v?.transformBox ?? "fill-box",
    delete S.transformBox);
    for (const _ of e4)
        S[_] !== void 0 && (M[_] = S[_],
        delete S[_]);
    l !== void 0 && (S.x = l),
    u !== void 0 && (S.y = u),
    r !== void 0 && (S.scale = r),
    c !== void 0 && t4(S, c, d, h, !1)
}
const b0 = () => ({
    ...Qc(),
    attrs: {}
})
  , x0 = i => typeof i == "string" && i.toLowerCase() === "svg";
function n4(i, l, u, r) {
    const c = tt.useMemo( () => {
        const d = b0();
        return T0(d, l, x0(r), i.transformTemplate, i.style),
        {
            ...d.attrs,
            style: {
                ...d.style
            }
        }
    }
    , [l]);
    if (i.style) {
        const d = {};
        S0(d, i.style, i),
        c.style = {
            ...d,
            ...c.style
        }
    }
    return c
}
const a4 = ["animate", "circle", "defs", "desc", "ellipse", "g", "image", "line", "filter", "marker", "mask", "metadata", "path", "pattern", "polygon", "polyline", "rect", "stop", "switch", "symbol", "svg", "text", "tspan", "use", "view"];
function Zc(i) {
    return typeof i != "string" || i.includes("-") ? !1 : !!(a4.indexOf(i) > -1 || /[A-Z]/u.test(i))
}
function i4(i, l, u, {latestValues: r}, c, d=!1, h) {
    const p = (h ?? Zc(i) ? n4 : W3)(l, r, c, i)
      , y = G3(l, typeof i == "string", d)
      , v = i !== tt.Fragment ? {
        ...y,
        ...p,
        ref: u
    } : {}
      , {children: S} = l
      , M = tt.useMemo( () => ne(S) ? S.get() : S, [S]);
    return tt.createElement(i, {
        ...v,
        children: M
    })
}
function Np(i) {
    const l = [{}, {}];
    return i?.values.forEach( (u, r) => {
        l[0][r] = u.get(),
        l[1][r] = u.getVelocity()
    }
    ),
    l
}
function Kc(i, l, u, r) {
    if (typeof l == "function") {
        const [c,d] = Np(r);
        l = l(u !== void 0 ? u : i.custom, c, d)
    }
    if (typeof l == "string" && (l = i.variants && i.variants[l]),
    typeof l == "function") {
        const [c,d] = Np(r);
        l = l(u !== void 0 ? u : i.custom, c, d)
    }
    return l
}
function Ps(i) {
    return ne(i) ? i.get() : i
}
function l4({scrapeMotionValuesFromProps: i, createRenderState: l}, u, r, c) {
    return {
        latestValues: s4(u, r, c, i),
        renderState: l()
    }
}
function s4(i, l, u, r) {
    const c = {}
      , d = r(i, {});
    for (const M in d)
        c[M] = Ps(d[M]);
    let {initial: h, animate: g} = i;
    const p = ou(i)
      , y = g0(i);
    l && y && !p && i.inherit !== !1 && (h === void 0 && (h = l.initial),
    g === void 0 && (g = l.animate));
    let v = u ? u.initial === !1 : !1;
    v = v || h === !1;
    const S = v ? g : h;
    if (S && typeof S != "boolean" && !uu(S)) {
        const M = Array.isArray(S) ? S : [S];
        for (let _ = 0; _ < M.length; _++) {
            const L = Kc(i, M[_]);
            if (L) {
                const {transitionEnd: Y, transition: X, ...w} = L;
                for (const Z in w) {
                    let H = w[Z];
                    if (Array.isArray(H)) {
                        const et = v ? H.length - 1 : 0;
                        H = H[et]
                    }
                    H !== null && (c[Z] = H)
                }
                for (const Z in Y)
                    c[Z] = Y[Z]
            }
        }
    }
    return c
}
const A0 = i => (l, u) => {
    const r = tt.useContext(su)
      , c = tt.useContext(Tc)
      , d = () => l4(i, l, r, c);
    return u ? d() : Yv(d)
}
;
function Jc(i, l, u) {
    const {style: r} = i
      , c = {};
    for (const d in r)
        (ne(r[d]) || l.style && ne(l.style[d]) || v0(d, i) || u?.getValue(d)?.liveStyle !== void 0) && (c[d] = r[d]);
    return c
}
const u4 = A0({
    scrapeMotionValuesFromProps: Jc,
    createRenderState: Qc
});
function E0(i, l, u) {
    const r = Jc(i, l, u);
    for (const c in i)
        if (ne(i[c]) || ne(l[c])) {
            const d = mi.indexOf(c) !== -1 ? "attr" + c.charAt(0).toUpperCase() + c.substring(1) : c;
            r[d] = i[c]
        }
    return r
}
const o4 = A0({
    scrapeMotionValuesFromProps: E0,
    createRenderState: b0
})
  , r4 = Symbol.for("motionComponentSymbol");
function c4(i, l, u) {
    const r = tt.useRef(u);
    tt.useInsertionEffect( () => {
        r.current = u
    }
    );
    const c = tt.useRef(null);
    return tt.useCallback(d => {
        d && i.onMount?.(d),
        l && (d ? l.mount(d) : l.unmount());
        const h = r.current;
        if (typeof h == "function")
            if (d) {
                const g = h(d);
                typeof g == "function" && (c.current = g)
            } else
                c.current ? (c.current(),
                c.current = null) : h(d);
        else
            h && (h.current = d)
    }
    , [l])
}
const Fc = i => i.replace(/([a-z])([A-Z])/gu, "$1-$2").toLowerCase()
  , f4 = "framerAppearId"
  , M0 = "data-" + Fc(f4)
  , D0 = tt.createContext({});
function dl(i) {
    return i && typeof i == "object" && Object.prototype.hasOwnProperty.call(i, "current")
}
function h4(i, l, u, r, c, d) {
    const {visualElement: h} = tt.useContext(su)
      , g = tt.useContext(p0)
      , p = tt.useContext(Tc)
      , y = tt.useContext(m0).reducedMotion
      , v = tt.useRef(null);
    r = r || g.renderer,
    !v.current && r && (v.current = r(i, {
        visualState: l,
        parent: h,
        props: u,
        presenceContext: p,
        blockInitialAnimation: p ? p.initial === !1 : !1,
        reducedMotionConfig: y,
        isSVG: d
    }));
    const S = v.current
      , M = tt.useContext(D0);
    S && !S.projection && c && (S.type === "html" || S.type === "svg") && d4(v.current, u, c, M);
    const _ = tt.useRef(!1);
    tt.useInsertionEffect( () => {
        S && _.current && S.update(u, p)
    }
    );
    const L = u[M0]
      , Y = tt.useRef(!!L && !window.MotionHandoffIsComplete?.(L) && window.MotionHasOptimisedAnimation?.(L));
    return qv( () => {
        S && (_.current = !0,
        window.MotionIsMounted = !0,
        S.updateFeatures(),
        S.scheduleRenderMicrotask(),
        Y.current && S.animationState && S.animationState.animateChanges())
    }
    ),
    tt.useEffect( () => {
        S && (!Y.current && S.animationState && S.animationState.animateChanges(),
        Y.current && (queueMicrotask( () => {
            window.MotionHandoffMarkAsComplete?.(L)
        }
        ),
        Y.current = !1),
        S.enteringChildren = void 0)
    }
    ),
    S
}
function d4(i, l, u, r) {
    const {layoutId: c, layout: d, drag: h, dragConstraints: g, layoutScroll: p, layoutRoot: y, layoutCrossfade: v} = l;
    i.projection = new u(i.latestValues,l["data-framer-portal-id"] ? void 0 : z0(i.parent)),
    i.projection.setOptions({
        layoutId: c,
        layout: d,
        alwaysMeasureLayout: !!h || g && dl(g),
        visualElement: i,
        animationType: typeof d == "string" ? d : "both",
        initialPromotionConfig: r,
        crossfade: v,
        layoutScroll: p,
        layoutRoot: y
    })
}
function z0(i) {
    if (i)
        return i.options.allowProjection !== !1 ? i.projection : z0(i.parent)
}
function qr(i, {forwardMotionProps: l=!1, type: u}={}, r, c) {
    r && w3(r);
    const d = u ? u === "svg" : Zc(i)
      , h = d ? o4 : u4;
    function g(y, v) {
        let S;
        const M = {
            ...tt.useContext(m0),
            ...y,
            layoutId: m4(y)
        }
          , {isStatic: _} = M
          , L = Q3(y)
          , Y = h(y, _);
        if (!_ && Sc) {
            p4();
            const X = y4(M);
            S = X.MeasureLayout,
            L.visualElement = h4(i, Y, M, c, X.ProjectionNode, d)
        }
        return A.jsxs(su.Provider, {
            value: L,
            children: [S && L.visualElement ? A.jsx(S, {
                visualElement: L.visualElement,
                ...M
            }) : null, i4(i, y, c4(Y, L.visualElement, v), Y, _, l, d)]
        })
    }
    g.displayName = `motion.${typeof i == "string" ? i : `create(${i.displayName ?? i.name ?? ""})`}`;
    const p = tt.forwardRef(g);
    return p[r4] = i,
    p
}
function m4({layoutId: i}) {
    const l = tt.useContext(x1).id;
    return l && i !== void 0 ? l + "-" + i : i
}
function p4(i, l) {
    tt.useContext(p0).strict
}
function y4(i) {
    const {drag: l, layout: u} = hi;
    if (!l && !u)
        return {};
    const r = {
        ...l,
        ...u
    };
    return {
        MeasureLayout: l?.isEnabled(i) || u?.isEnabled(i) ? r.MeasureLayout : void 0,
        ProjectionNode: r.ProjectionNode
    }
}
function g4(i, l) {
    if (typeof Proxy > "u")
        return qr;
    const u = new Map
      , r = (d, h) => qr(d, h, i, l)
      , c = (d, h) => r(d, h);
    return new Proxy(c,{
        get: (d, h) => h === "create" ? r : (u.has(h) || u.set(h, qr(h, void 0, i, l)),
        u.get(h))
    })
}
function C0({top: i, left: l, right: u, bottom: r}) {
    return {
        x: {
            min: l,
            max: u
        },
        y: {
            min: i,
            max: r
        }
    }
}
function v4({x: i, y: l}) {
    return {
        top: l.min,
        right: i.max,
        bottom: l.max,
        left: i.min
    }
}
function S4(i, l) {
    if (!l)
        return i;
    const u = l({
        x: i.left,
        y: i.top
    })
      , r = l({
        x: i.right,
        y: i.bottom
    });
    return {
        top: u.y,
        left: u.x,
        bottom: r.y,
        right: r.x
    }
}
function Gr(i) {
    return i === void 0 || i === 1
}
function cc({scale: i, scaleX: l, scaleY: u}) {
    return !Gr(i) || !Gr(l) || !Gr(u)
}
function ga(i) {
    return cc(i) || O0(i) || i.z || i.rotate || i.rotateX || i.rotateY || i.skewX || i.skewY
}
function O0(i) {
    return Rp(i.x) || Rp(i.y)
}
function Rp(i) {
    return i && i !== "0%"
}
function nu(i, l, u) {
    const r = i - u
      , c = l * r;
    return u + c
}
function jp(i, l, u, r, c) {
    return c !== void 0 && (i = nu(i, c, r)),
    nu(i, u, r) + l
}
function fc(i, l=0, u=1, r, c) {
    i.min = jp(i.min, l, u, r, c),
    i.max = jp(i.max, l, u, r, c)
}
function N0(i, {x: l, y: u}) {
    fc(i.x, l.translate, l.scale, l.originPoint),
    fc(i.y, u.translate, u.scale, u.originPoint)
}
const Vp = .999999999999
  , _p = 1.0000000000001;
function T4(i, l, u, r=!1) {
    const c = u.length;
    if (!c)
        return;
    l.x = l.y = 1;
    let d, h;
    for (let g = 0; g < c; g++) {
        d = u[g],
        h = d.projectionDelta;
        const {visualElement: p} = d.options;
        p && p.props.style && p.props.style.display === "contents" || (r && d.options.layoutScroll && d.scroll && d !== d.root && oi(i, {
            x: -d.scroll.offset.x,
            y: -d.scroll.offset.y
        }),
        h && (l.x *= h.x.scale,
        l.y *= h.y.scale,
        N0(i, h)),
        r && ga(d.latestValues) && oi(i, d.latestValues))
    }
    l.x < _p && l.x > Vp && (l.x = 1),
    l.y < _p && l.y > Vp && (l.y = 1)
}
function ui(i, l) {
    i.min = i.min + l,
    i.max = i.max + l
}
function Up(i, l, u, r, c=.5) {
    const d = Nt(i.min, i.max, c);
    fc(i, l, u, d, r)
}
function oi(i, l) {
    Up(i.x, l.x, l.scaleX, l.scale, l.originX),
    Up(i.y, l.y, l.scaleY, l.scale, l.originY)
}
function R0(i, l) {
    return C0(S4(i.getBoundingClientRect(), l))
}
function b4(i, l, u) {
    const r = R0(i, u)
      , {scroll: c} = l;
    return c && (ui(r.x, c.offset.x),
    ui(r.y, c.offset.y)),
    r
}
const Bp = () => ({
    translate: 0,
    scale: 1,
    origin: 0,
    originPoint: 0
})
  , ri = () => ({
    x: Bp(),
    y: Bp()
})
  , Lp = () => ({
    min: 0,
    max: 0
})
  , Qt = () => ({
    x: Lp(),
    y: Lp()
})
  , hc = {
    current: null
}
  , j0 = {
    current: !1
};
function x4() {
    if (j0.current = !0,
    !!Sc)
        if (window.matchMedia) {
            const i = window.matchMedia("(prefers-reduced-motion)")
              , l = () => hc.current = i.matches;
            i.addEventListener("change", l),
            l()
        } else
            hc.current = !1
}
const A4 = new WeakMap;
function E4(i, l, u) {
    for (const r in l) {
        const c = l[r]
          , d = u[r];
        if (ne(c))
            i.addValue(r, c);
        else if (ne(d))
            i.addValue(r, fi(c, {
                owner: i
            }));
        else if (d !== c)
            if (i.hasValue(r)) {
                const h = i.getValue(r);
                h.liveStyle === !0 ? h.jump(c) : h.hasAnimated || h.set(c)
            } else {
                const h = i.getStaticValue(r);
                i.addValue(r, fi(h !== void 0 ? h : c, {
                    owner: i
                }))
            }
    }
    for (const r in u)
        l[r] === void 0 && i.removeValue(r);
    return l
}
const Hp = ["AnimationStart", "AnimationComplete", "Update", "BeforeLayoutMeasure", "LayoutMeasure", "LayoutAnimationStart", "LayoutAnimationComplete"];
class M4 {
    scrapeMotionValuesFromProps(l, u, r) {
        return {}
    }
    constructor({parent: l, props: u, presenceContext: r, reducedMotionConfig: c, blockInitialAnimation: d, visualState: h}, g={}) {
        this.current = null,
        this.children = new Set,
        this.isVariantNode = !1,
        this.isControllingVariants = !1,
        this.shouldReduceMotion = null,
        this.values = new Map,
        this.KeyframeResolver = Bc,
        this.features = {},
        this.valueSubscriptions = new Map,
        this.prevMotionValues = {},
        this.events = {},
        this.propEventSubscriptions = {},
        this.notifyUpdate = () => this.notify("Update", this.latestValues),
        this.render = () => {
            this.current && (this.triggerBuild(),
            this.renderInstance(this.current, this.renderState, this.props.style, this.projection))
        }
        ,
        this.renderScheduledAt = 0,
        this.scheduleRender = () => {
            const M = le.now();
            this.renderScheduledAt < M && (this.renderScheduledAt = M,
            Ct.render(this.render, !1, !0))
        }
        ;
        const {latestValues: p, renderState: y} = h;
        this.latestValues = p,
        this.baseTarget = {
            ...p
        },
        this.initialValues = u.initial ? {
            ...p
        } : {},
        this.renderState = y,
        this.parent = l,
        this.props = u,
        this.presenceContext = r,
        this.depth = l ? l.depth + 1 : 0,
        this.reducedMotionConfig = c,
        this.options = g,
        this.blockInitialAnimation = !!d,
        this.isControllingVariants = ou(u),
        this.isVariantNode = g0(u),
        this.isVariantNode && (this.variantChildren = new Set),
        this.manuallyAnimateOnMount = !!(l && l.current);
        const {willChange: v, ...S} = this.scrapeMotionValuesFromProps(u, {}, this);
        for (const M in S) {
            const _ = S[M];
            p[M] !== void 0 && ne(_) && _.set(p[M])
        }
    }
    mount(l) {
        this.current = l,
        A4.set(l, this),
        this.projection && !this.projection.instance && this.projection.mount(l),
        this.parent && this.isVariantNode && !this.isControllingVariants && (this.removeFromVariantTree = this.parent.addVariantChild(this)),
        this.values.forEach( (u, r) => this.bindToMotionValue(r, u)),
        this.reducedMotionConfig === "never" ? this.shouldReduceMotion = !1 : this.reducedMotionConfig === "always" ? this.shouldReduceMotion = !0 : (j0.current || x4(),
        this.shouldReduceMotion = hc.current),
        this.parent?.addChild(this),
        this.update(this.props, this.presenceContext)
    }
    unmount() {
        this.projection && this.projection.unmount(),
        Jn(this.notifyUpdate),
        Jn(this.render),
        this.valueSubscriptions.forEach(l => l()),
        this.valueSubscriptions.clear(),
        this.removeFromVariantTree && this.removeFromVariantTree(),
        this.parent?.removeChild(this);
        for (const l in this.events)
            this.events[l].clear();
        for (const l in this.features) {
            const u = this.features[l];
            u && (u.unmount(),
            u.isMounted = !1)
        }
        this.current = null
    }
    addChild(l) {
        this.children.add(l),
        this.enteringChildren ?? (this.enteringChildren = new Set),
        this.enteringChildren.add(l)
    }
    removeChild(l) {
        this.children.delete(l),
        this.enteringChildren && this.enteringChildren.delete(l)
    }
    bindToMotionValue(l, u) {
        this.valueSubscriptions.has(l) && this.valueSubscriptions.get(l)();
        const r = pi.has(l);
        r && this.onBindTransform && this.onBindTransform();
        const c = u.on("change", h => {
            this.latestValues[l] = h,
            this.props.onUpdate && Ct.preRender(this.notifyUpdate),
            r && this.projection && (this.projection.isTransformDirty = !0),
            this.scheduleRender()
        }
        );
        let d;
        window.MotionCheckAppearSync && (d = window.MotionCheckAppearSync(this, l, u)),
        this.valueSubscriptions.set(l, () => {
            c(),
            d && d(),
            u.owner && u.stop()
        }
        )
    }
    sortNodePosition(l) {
        return !this.current || !this.sortInstanceNodePosition || this.type !== l.type ? 0 : this.sortInstanceNodePosition(this.current, l.current)
    }
    updateFeatures() {
        let l = "animation";
        for (l in hi) {
            const u = hi[l];
            if (!u)
                continue;
            const {isEnabled: r, Feature: c} = u;
            if (!this.features[l] && c && r(this.props) && (this.features[l] = new c(this)),
            this.features[l]) {
                const d = this.features[l];
                d.isMounted ? d.update() : (d.mount(),
                d.isMounted = !0)
            }
        }
    }
    triggerBuild() {
        this.build(this.renderState, this.latestValues, this.props)
    }
    measureViewportBox() {
        return this.current ? this.measureInstanceViewportBox(this.current, this.props) : Qt()
    }
    getStaticValue(l) {
        return this.latestValues[l]
    }
    setStaticValue(l, u) {
        this.latestValues[l] = u
    }
    update(l, u) {
        (l.transformTemplate || this.props.transformTemplate) && this.scheduleRender(),
        this.prevProps = this.props,
        this.props = l,
        this.prevPresenceContext = this.presenceContext,
        this.presenceContext = u;
        for (let r = 0; r < Hp.length; r++) {
            const c = Hp[r];
            this.propEventSubscriptions[c] && (this.propEventSubscriptions[c](),
            delete this.propEventSubscriptions[c]);
            const d = "on" + c
              , h = l[d];
            h && (this.propEventSubscriptions[c] = this.on(c, h))
        }
        this.prevMotionValues = E4(this, this.scrapeMotionValuesFromProps(l, this.prevProps, this), this.prevMotionValues),
        this.handleChildMotionValue && this.handleChildMotionValue()
    }
    getProps() {
        return this.props
    }
    getVariant(l) {
        return this.props.variants ? this.props.variants[l] : void 0
    }
    getDefaultTransition() {
        return this.props.transition
    }
    getTransformPagePoint() {
        return this.props.transformPagePoint
    }
    getClosestVariantNode() {
        return this.isVariantNode ? this : this.parent ? this.parent.getClosestVariantNode() : void 0
    }
    addVariantChild(l) {
        const u = this.getClosestVariantNode();
        if (u)
            return u.variantChildren && u.variantChildren.add(l),
            () => u.variantChildren.delete(l)
    }
    addValue(l, u) {
        const r = this.values.get(l);
        u !== r && (r && this.removeValue(l),
        this.bindToMotionValue(l, u),
        this.values.set(l, u),
        this.latestValues[l] = u.get())
    }
    removeValue(l) {
        this.values.delete(l);
        const u = this.valueSubscriptions.get(l);
        u && (u(),
        this.valueSubscriptions.delete(l)),
        delete this.latestValues[l],
        this.removeValueFromRenderState(l, this.renderState)
    }
    hasValue(l) {
        return this.values.has(l)
    }
    getValue(l, u) {
        if (this.props.values && this.props.values[l])
            return this.props.values[l];
        let r = this.values.get(l);
        return r === void 0 && u !== void 0 && (r = fi(u === null ? void 0 : u, {
            owner: this
        }),
        this.addValue(l, r)),
        r
    }
    readValue(l, u) {
        let r = this.latestValues[l] !== void 0 || !this.current ? this.latestValues[l] : this.getBaseTargetFromProps(this.props, l) ?? this.readValueFromInstance(this.current, l, this.options);
        return r != null && (typeof r == "string" && (A1(r) || M1(r)) ? r = parseFloat(r) : !L3(r) && Fn.test(u) && (r = u0(l, u)),
        this.setBaseTarget(l, ne(r) ? r.get() : r)),
        ne(r) ? r.get() : r
    }
    setBaseTarget(l, u) {
        this.baseTarget[l] = u
    }
    getBaseTarget(l) {
        const {initial: u} = this.props;
        let r;
        if (typeof u == "string" || typeof u == "object") {
            const d = Kc(this.props, u, this.presenceContext?.custom);
            d && (r = d[l])
        }
        if (u && r !== void 0)
            return r;
        const c = this.getBaseTargetFromProps(this.props, l);
        return c !== void 0 && !ne(c) ? c : this.initialValues[l] !== void 0 && r === void 0 ? void 0 : this.baseTarget[l]
    }
    on(l, u) {
        return this.events[l] || (this.events[l] = new Mc),
        this.events[l].add(u)
    }
    notify(l, ...u) {
        this.events[l] && this.events[l].notify(...u)
    }
    scheduleRenderMicrotask() {
        wc.render(this.render)
    }
}
class V0 extends M4 {
    constructor() {
        super(...arguments),
        this.KeyframeResolver = M3
    }
    sortInstanceNodePosition(l, u) {
        return l.compareDocumentPosition(u) & 2 ? 1 : -1
    }
    getBaseTargetFromProps(l, u) {
        return l.style ? l.style[u] : void 0
    }
    removeValueFromRenderState(l, {vars: u, style: r}) {
        delete u[l],
        delete r[l]
    }
    handleChildMotionValue() {
        this.childSubscription && (this.childSubscription(),
        delete this.childSubscription);
        const {children: l} = this.props;
        ne(l) && (this.childSubscription = l.on("change", u => {
            this.current && (this.current.textContent = `${u}`)
        }
        ))
    }
}
function _0(i, {style: l, vars: u}, r, c) {
    const d = i.style;
    let h;
    for (h in l)
        d[h] = l[h];
    c?.applyProjectionStyles(d, r);
    for (h in u)
        d.setProperty(h, u[h])
}
function D4(i) {
    return window.getComputedStyle(i)
}
class z4 extends V0 {
    constructor() {
        super(...arguments),
        this.type = "html",
        this.renderInstance = _0
    }
    readValueFromInstance(l, u) {
        if (pi.has(u))
            return this.projection?.isProjecting ? nc(u) : Q2(l, u);
        {
            const r = D4(l)
              , c = (w1(u) ? r.getPropertyValue(u) : r[u]) || 0;
            return typeof c == "string" ? c.trim() : c
        }
    }
    measureInstanceViewportBox(l, {transformPagePoint: u}) {
        return R0(l, u)
    }
    build(l, u, r) {
        Xc(l, u, r.transformTemplate)
    }
    scrapeMotionValuesFromProps(l, u, r) {
        return Jc(l, u, r)
    }
}
const U0 = new Set(["baseFrequency", "diffuseConstant", "kernelMatrix", "kernelUnitLength", "keySplines", "keyTimes", "limitingConeAngle", "markerHeight", "markerWidth", "numOctaves", "targetX", "targetY", "surfaceScale", "specularConstant", "specularExponent", "stdDeviation", "tableValues", "viewBox", "gradientTransform", "pathLength", "startOffset", "textLength", "lengthAdjust"]);
function C4(i, l, u, r) {
    _0(i, l, void 0, r);
    for (const c in l.attrs)
        i.setAttribute(U0.has(c) ? c : Fc(c), l.attrs[c])
}
class O4 extends V0 {
    constructor() {
        super(...arguments),
        this.type = "svg",
        this.isSVGTag = !1,
        this.measureInstanceViewportBox = Qt
    }
    getBaseTargetFromProps(l, u) {
        return l[u]
    }
    readValueFromInstance(l, u) {
        if (pi.has(u)) {
            const r = s0(u);
            return r && r.default || 0
        }
        return u = U0.has(u) ? u : Fc(u),
        l.getAttribute(u)
    }
    scrapeMotionValuesFromProps(l, u, r) {
        return E0(l, u, r)
    }
    build(l, u, r) {
        T0(l, u, this.isSVGTag, r.transformTemplate, r.style)
    }
    renderInstance(l, u, r, c) {
        C4(l, u, r, c)
    }
    mount(l) {
        this.isSVGTag = x0(l.tagName),
        super.mount(l)
    }
}
const N4 = (i, l) => l.isSVG ?? Zc(i) ? new O4(l) : new z4(l,{
    allowProjection: i !== tt.Fragment
});
function ci(i, l, u) {
    const r = i.getProps();
    return Kc(r, l, u !== void 0 ? u : r.custom, i)
}
const dc = i => Array.isArray(i);
function R4(i, l, u) {
    i.hasValue(l) ? i.getValue(l).set(u) : i.addValue(l, fi(u))
}
function j4(i) {
    return dc(i) ? i[i.length - 1] || 0 : i
}
function V4(i, l) {
    const u = ci(i, l);
    let {transitionEnd: r={}, transition: c={}, ...d} = u || {};
    d = {
        ...d,
        ...r
    };
    for (const h in d) {
        const g = j4(d[h]);
        R4(i, h, g)
    }
}
function _4(i) {
    return !!(ne(i) && i.add)
}
function mc(i, l) {
    const u = i.getValue("willChange");
    if (_4(u))
        return u.add(l);
    if (!u && Sn.WillChange) {
        const r = new Sn.WillChange("auto");
        i.addValue("willChange", r),
        r.add(l)
    }
}
function B0(i) {
    return i.props[M0]
}
const U4 = i => i !== null;
function B4(i, {repeat: l, repeatType: u="loop"}, r) {
    const c = i.filter(U4)
      , d = l && u !== "loop" && l % 2 === 1 ? 0 : c.length - 1;
    return c[d]
}
const L4 = {
    type: "spring",
    stiffness: 500,
    damping: 25,
    restSpeed: 10
}
  , H4 = i => ({
    type: "spring",
    stiffness: 550,
    damping: i === 0 ? 2 * Math.sqrt(550) : 30,
    restSpeed: 10
})
  , w4 = {
    type: "keyframes",
    duration: .8
}
  , Y4 = {
    type: "keyframes",
    ease: [.25, .1, .35, 1],
    duration: .3
}
  , q4 = (i, {keyframes: l}) => l.length > 2 ? w4 : pi.has(i) ? i.startsWith("scale") ? H4(l[1]) : L4 : Y4;
function G4({when: i, delay: l, delayChildren: u, staggerChildren: r, staggerDirection: c, repeat: d, repeatType: h, repeatDelay: g, from: p, elapsed: y, ...v}) {
    return !!Object.keys(v).length
}
const kc = (i, l, u, r={}, c, d) => h => {
    const g = Lc(r, i) || {}
      , p = g.delay || r.delay || 0;
    let {elapsed: y=0} = r;
    y = y - vn(p);
    const v = {
        keyframes: Array.isArray(u) ? u : [null, u],
        ease: "easeOut",
        velocity: l.getVelocity(),
        ...g,
        delay: -y,
        onUpdate: M => {
            l.set(M),
            g.onUpdate && g.onUpdate(M)
        }
        ,
        onComplete: () => {
            h(),
            g.onComplete && g.onComplete()
        }
        ,
        name: i,
        motionValue: l,
        element: d ? void 0 : c
    };
    G4(g) || Object.assign(v, q4(i, v)),
    v.duration && (v.duration = vn(v.duration)),
    v.repeatDelay && (v.repeatDelay = vn(v.repeatDelay)),
    v.from !== void 0 && (v.keyframes[0] = v.from);
    let S = !1;
    if ((v.type === !1 || v.duration === 0 && !v.repeatDelay) && (uc(v),
    v.delay === 0 && (S = !0)),
    (Sn.instantAnimations || Sn.skipAnimations) && (S = !0,
    uc(v),
    v.delay = 0),
    v.allowFlatten = !g.type && !g.ease,
    S && !d && l.get() !== void 0) {
        const M = B4(v.keyframes, g);
        if (M !== void 0) {
            Ct.update( () => {
                v.onUpdate(M),
                v.onComplete()
            }
            );
            return
        }
    }
    return g.isSync ? new Uc(v) : new d3(v)
}
;
function X4({protectedKeys: i, needsAnimating: l}, u) {
    const r = i.hasOwnProperty(u) && l[u] !== !0;
    return l[u] = !1,
    r
}
function L0(i, l, {delay: u=0, transitionOverride: r, type: c}={}) {
    let {transition: d=i.getDefaultTransition(), transitionEnd: h, ...g} = l;
    r && (d = r);
    const p = []
      , y = c && i.animationState && i.animationState.getState()[c];
    for (const v in g) {
        const S = i.getValue(v, i.latestValues[v] ?? null)
          , M = g[v];
        if (M === void 0 || y && X4(y, v))
            continue;
        const _ = {
            delay: u,
            ...Lc(d || {}, v)
        }
          , L = S.get();
        if (L !== void 0 && !S.isAnimating && !Array.isArray(M) && M === L && !_.velocity)
            continue;
        let Y = !1;
        if (window.MotionHandoffAnimation) {
            const w = B0(i);
            if (w) {
                const Z = window.MotionHandoffAnimation(w, v, Ct);
                Z !== null && (_.startTime = Z,
                Y = !0)
            }
        }
        mc(i, v),
        S.start(kc(v, S, M, i.shouldReduceMotion && a0.has(v) ? {
            type: !1
        } : _, i, Y));
        const X = S.animation;
        X && p.push(X)
    }
    return h && Promise.all(p).then( () => {
        Ct.update( () => {
            h && V4(i, h)
        }
        )
    }
    ),
    p
}
function H0(i, l, u, r=0, c=1) {
    const d = Array.from(i).sort( (y, v) => y.sortNodePosition(v)).indexOf(l)
      , h = i.size
      , g = (h - 1) * r;
    return typeof u == "function" ? u(d, h) : c === 1 ? d * r : g - d * r
}
function pc(i, l, u={}) {
    const r = ci(i, l, u.type === "exit" ? i.presenceContext?.custom : void 0);
    let {transition: c=i.getDefaultTransition() || {}} = r || {};
    u.transitionOverride && (c = u.transitionOverride);
    const d = r ? () => Promise.all(L0(i, r, u)) : () => Promise.resolve()
      , h = i.variantChildren && i.variantChildren.size ? (p=0) => {
        const {delayChildren: y=0, staggerChildren: v, staggerDirection: S} = c;
        return Q4(i, l, p, y, v, S, u)
    }
    : () => Promise.resolve()
      , {when: g} = c;
    if (g) {
        const [p,y] = g === "beforeChildren" ? [d, h] : [h, d];
        return p().then( () => y())
    } else
        return Promise.all([d(), h(u.delay)])
}
function Q4(i, l, u=0, r=0, c=0, d=1, h) {
    const g = [];
    for (const p of i.variantChildren)
        p.notify("AnimationStart", l),
        g.push(pc(p, l, {
            ...h,
            delay: u + (typeof r == "function" ? 0 : r) + H0(i.variantChildren, p, r, c, d)
        }).then( () => p.notify("AnimationComplete", l)));
    return Promise.all(g)
}
function Z4(i, l, u={}) {
    i.notify("AnimationStart", l);
    let r;
    if (Array.isArray(l)) {
        const c = l.map(d => pc(i, d, u));
        r = Promise.all(c)
    } else if (typeof l == "string")
        r = pc(i, l, u);
    else {
        const c = typeof l == "function" ? ci(i, l, u.custom) : l;
        r = Promise.all(L0(i, c, u))
    }
    return r.then( () => {
        i.notify("AnimationComplete", l)
    }
    )
}
function w0(i, l) {
    if (!Array.isArray(l))
        return !1;
    const u = l.length;
    if (u !== i.length)
        return !1;
    for (let r = 0; r < u; r++)
        if (l[r] !== i[r])
            return !1;
    return !0
}
const K4 = Gc.length;
function Y0(i) {
    if (!i)
        return;
    if (!i.isControllingVariants) {
        const u = i.parent ? Y0(i.parent) || {} : {};
        return i.props.initial !== void 0 && (u.initial = i.props.initial),
        u
    }
    const l = {};
    for (let u = 0; u < K4; u++) {
        const r = Gc[u]
          , c = i.props[r];
        (bl(c) || c === !1) && (l[r] = c)
    }
    return l
}
const J4 = [...qc].reverse()
  , F4 = qc.length;
function k4(i) {
    return l => Promise.all(l.map( ({animation: u, options: r}) => Z4(i, u, r)))
}
function P4(i) {
    let l = k4(i)
      , u = wp()
      , r = !0;
    const c = p => (y, v) => {
        const S = ci(i, v, p === "exit" ? i.presenceContext?.custom : void 0);
        if (S) {
            const {transition: M, transitionEnd: _, ...L} = S;
            y = {
                ...y,
                ...L,
                ..._
            }
        }
        return y
    }
    ;
    function d(p) {
        l = p(i)
    }
    function h(p) {
        const {props: y} = i
          , v = Y0(i.parent) || {}
          , S = []
          , M = new Set;
        let _ = {}
          , L = 1 / 0;
        for (let X = 0; X < F4; X++) {
            const w = J4[X]
              , Z = u[w]
              , H = y[w] !== void 0 ? y[w] : v[w]
              , et = bl(H)
              , k = w === p ? Z.isActive : null;
            k === !1 && (L = X);
            let lt = H === v[w] && H !== y[w] && et;
            if (lt && r && i.manuallyAnimateOnMount && (lt = !1),
            Z.protectedKeys = {
                ..._
            },
            !Z.isActive && k === null || !H && !Z.prevProp || uu(H) || typeof H == "boolean")
                continue;
            const P = W4(Z.prevProp, H);
            let $ = P || w === p && Z.isActive && !lt && et || X > L && et
              , Mt = !1;
            const Gt = Array.isArray(H) ? H : [H];
            let Jt = Gt.reduce(c(w), {});
            k === !1 && (Jt = {});
            const {prevResolvedValues: Ft={}} = Z
              , $e = {
                ...Ft,
                ...Jt
            }
              , De = B => {
                $ = !0,
                M.has(B) && (Mt = !0,
                M.delete(B)),
                Z.needsAnimating[B] = !0;
                const J = i.getValue(B);
                J && (J.liveStyle = !1)
            }
            ;
            for (const B in $e) {
                const J = Jt[B]
                  , ct = Ft[B];
                if (_.hasOwnProperty(B))
                    continue;
                let mt = !1;
                dc(J) && dc(ct) ? mt = !w0(J, ct) : mt = J !== ct,
                mt ? J != null ? De(B) : M.add(B) : J !== void 0 && M.has(B) ? De(B) : Z.protectedKeys[B] = !0
            }
            Z.prevProp = H,
            Z.prevResolvedValues = Jt,
            Z.isActive && (_ = {
                ..._,
                ...Jt
            }),
            r && i.blockInitialAnimation && ($ = !1);
            const oe = lt && P;
            $ && (!oe || Mt) && S.push(...Gt.map(B => {
                const J = {
                    type: w
                };
                if (typeof B == "string" && r && !oe && i.manuallyAnimateOnMount && i.parent) {
                    const {parent: ct} = i
                      , mt = ci(ct, B);
                    if (ct.enteringChildren && mt) {
                        const {delayChildren: x} = mt.transition || {};
                        J.delay = H0(ct.enteringChildren, i, x)
                    }
                }
                return {
                    animation: B,
                    options: J
                }
            }
            ))
        }
        if (M.size) {
            const X = {};
            if (typeof y.initial != "boolean") {
                const w = ci(i, Array.isArray(y.initial) ? y.initial[0] : y.initial);
                w && w.transition && (X.transition = w.transition)
            }
            M.forEach(w => {
                const Z = i.getBaseTarget(w)
                  , H = i.getValue(w);
                H && (H.liveStyle = !0),
                X[w] = Z ?? null
            }
            ),
            S.push({
                animation: X
            })
        }
        let Y = !!S.length;
        return r && (y.initial === !1 || y.initial === y.animate) && !i.manuallyAnimateOnMount && (Y = !1),
        r = !1,
        Y ? l(S) : Promise.resolve()
    }
    function g(p, y) {
        if (u[p].isActive === y)
            return Promise.resolve();
        i.variantChildren?.forEach(S => S.animationState?.setActive(p, y)),
        u[p].isActive = y;
        const v = h(p);
        for (const S in u)
            u[S].protectedKeys = {};
        return v
    }
    return {
        animateChanges: h,
        setActive: g,
        setAnimateFunction: d,
        getState: () => u,
        reset: () => {
            u = wp()
        }
    }
}
function W4(i, l) {
    return typeof l == "string" ? l !== i : Array.isArray(l) ? !w0(l, i) : !1
}
function ya(i=!1) {
    return {
        isActive: i,
        protectedKeys: {},
        needsAnimating: {},
        prevResolvedValues: {}
    }
}
function wp() {
    return {
        animate: ya(!0),
        whileInView: ya(),
        whileHover: ya(),
        whileTap: ya(),
        whileDrag: ya(),
        whileFocus: ya(),
        exit: ya()
    }
}
class Pn {
    constructor(l) {
        this.isMounted = !1,
        this.node = l
    }
    update() {}
}
class $4 extends Pn {
    constructor(l) {
        super(l),
        l.animationState || (l.animationState = P4(l))
    }
    updateAnimationControlsSubscription() {
        const {animate: l} = this.node.getProps();
        uu(l) && (this.unmountControls = l.subscribe(this.node))
    }
    mount() {
        this.updateAnimationControlsSubscription()
    }
    update() {
        const {animate: l} = this.node.getProps()
          , {animate: u} = this.node.prevProps || {};
        l !== u && this.updateAnimationControlsSubscription()
    }
    unmount() {
        this.node.animationState.reset(),
        this.unmountControls?.()
    }
}
let I4 = 0;
class tS extends Pn {
    constructor() {
        super(...arguments),
        this.id = I4++
    }
    update() {
        if (!this.node.presenceContext)
            return;
        const {isPresent: l, onExitComplete: u} = this.node.presenceContext
          , {isPresent: r} = this.node.prevPresenceContext || {};
        if (!this.node.animationState || l === r)
            return;
        const c = this.node.animationState.setActive("exit", !l);
        u && !l && c.then( () => {
            u(this.id)
        }
        )
    }
    mount() {
        const {register: l, onExitComplete: u} = this.node.presenceContext || {};
        u && u(this.id),
        l && (this.unmount = l(this.id))
    }
    unmount() {}
}
const eS = {
    animation: {
        Feature: $4
    },
    exit: {
        Feature: tS
    }
};
function xl(i, l, u, r={
    passive: !0
}) {
    return i.addEventListener(l, u, r),
    () => i.removeEventListener(l, u)
}
function Dl(i) {
    return {
        point: {
            x: i.pageX,
            y: i.pageY
        }
    }
}
const nS = i => l => Yc(l) && i(l, Dl(l));
function yl(i, l, u, r) {
    return xl(i, l, nS(u), r)
}
const q0 = 1e-4
  , aS = 1 - q0
  , iS = 1 + q0
  , G0 = .01
  , lS = 0 - G0
  , sS = 0 + G0;
function se(i) {
    return i.max - i.min
}
function uS(i, l, u) {
    return Math.abs(i - l) <= u
}
function Yp(i, l, u, r=.5) {
    i.origin = r,
    i.originPoint = Nt(l.min, l.max, i.origin),
    i.scale = se(u) / se(l),
    i.translate = Nt(u.min, u.max, i.origin) - i.originPoint,
    (i.scale >= aS && i.scale <= iS || isNaN(i.scale)) && (i.scale = 1),
    (i.translate >= lS && i.translate <= sS || isNaN(i.translate)) && (i.translate = 0)
}
function gl(i, l, u, r) {
    Yp(i.x, l.x, u.x, r ? r.originX : void 0),
    Yp(i.y, l.y, u.y, r ? r.originY : void 0)
}
function qp(i, l, u) {
    i.min = u.min + l.min,
    i.max = i.min + se(l)
}
function oS(i, l, u) {
    qp(i.x, l.x, u.x),
    qp(i.y, l.y, u.y)
}
function Gp(i, l, u) {
    i.min = l.min - u.min,
    i.max = i.min + se(l)
}
function au(i, l, u) {
    Gp(i.x, l.x, u.x),
    Gp(i.y, l.y, u.y)
}
function Le(i) {
    return [i("x"), i("y")]
}
const X0 = ({current: i}) => i ? i.ownerDocument.defaultView : null
  , Xp = (i, l) => Math.abs(i - l);
function rS(i, l) {
    const u = Xp(i.x, l.x)
      , r = Xp(i.y, l.y);
    return Math.sqrt(u ** 2 + r ** 2)
}
const Qp = new Set(["auto", "scroll"]);
class Q0 {
    constructor(l, u, {transformPagePoint: r, contextWindow: c=window, dragSnapToOrigin: d=!1, distanceThreshold: h=3, element: g}={}) {
        if (this.startEvent = null,
        this.lastMoveEvent = null,
        this.lastMoveEventInfo = null,
        this.handlers = {},
        this.contextWindow = window,
        this.scrollPositions = new Map,
        this.removeScrollListeners = null,
        this.onElementScroll = _ => {
            this.handleScroll(_.target)
        }
        ,
        this.onWindowScroll = () => {
            this.handleScroll(window)
        }
        ,
        this.updatePoint = () => {
            if (!(this.lastMoveEvent && this.lastMoveEventInfo))
                return;
            const _ = Qr(this.lastMoveEventInfo, this.history)
              , L = this.startEvent !== null
              , Y = rS(_.offset, {
                x: 0,
                y: 0
            }) >= this.distanceThreshold;
            if (!L && !Y)
                return;
            const {point: X} = _
              , {timestamp: w} = te;
            this.history.push({
                ...X,
                timestamp: w
            });
            const {onStart: Z, onMove: H} = this.handlers;
            L || (Z && Z(this.lastMoveEvent, _),
            this.startEvent = this.lastMoveEvent),
            H && H(this.lastMoveEvent, _)
        }
        ,
        this.handlePointerMove = (_, L) => {
            this.lastMoveEvent = _,
            this.lastMoveEventInfo = Xr(L, this.transformPagePoint),
            Ct.update(this.updatePoint, !0)
        }
        ,
        this.handlePointerUp = (_, L) => {
            this.end();
            const {onEnd: Y, onSessionEnd: X, resumeAnimation: w} = this.handlers;
            if ((this.dragSnapToOrigin || !this.startEvent) && w && w(),
            !(this.lastMoveEvent && this.lastMoveEventInfo))
                return;
            const Z = Qr(_.type === "pointercancel" ? this.lastMoveEventInfo : Xr(L, this.transformPagePoint), this.history);
            this.startEvent && Y && Y(_, Z),
            X && X(_, Z)
        }
        ,
        !Yc(l))
            return;
        this.dragSnapToOrigin = d,
        this.handlers = u,
        this.transformPagePoint = r,
        this.distanceThreshold = h,
        this.contextWindow = c || window;
        const p = Dl(l)
          , y = Xr(p, this.transformPagePoint)
          , {point: v} = y
          , {timestamp: S} = te;
        this.history = [{
            ...v,
            timestamp: S
        }];
        const {onSessionStart: M} = u;
        M && M(l, Qr(y, this.history)),
        this.removeListeners = Al(yl(this.contextWindow, "pointermove", this.handlePointerMove), yl(this.contextWindow, "pointerup", this.handlePointerUp), yl(this.contextWindow, "pointercancel", this.handlePointerUp)),
        g && this.startScrollTracking(g)
    }
    startScrollTracking(l) {
        let u = l.parentElement;
        for (; u; ) {
            const r = getComputedStyle(u);
            (Qp.has(r.overflowX) || Qp.has(r.overflowY)) && this.scrollPositions.set(u, {
                x: u.scrollLeft,
                y: u.scrollTop
            }),
            u = u.parentElement
        }
        this.scrollPositions.set(window, {
            x: window.scrollX,
            y: window.scrollY
        }),
        window.addEventListener("scroll", this.onElementScroll, {
            capture: !0,
            passive: !0
        }),
        window.addEventListener("scroll", this.onWindowScroll, {
            passive: !0
        }),
        this.removeScrollListeners = () => {
            window.removeEventListener("scroll", this.onElementScroll, {
                capture: !0
            }),
            window.removeEventListener("scroll", this.onWindowScroll)
        }
    }
    handleScroll(l) {
        const u = this.scrollPositions.get(l);
        if (!u)
            return;
        const r = l === window
          , c = r ? {
            x: window.scrollX,
            y: window.scrollY
        } : {
            x: l.scrollLeft,
            y: l.scrollTop
        }
          , d = {
            x: c.x - u.x,
            y: c.y - u.y
        };
        d.x === 0 && d.y === 0 || (r ? this.lastMoveEventInfo && (this.lastMoveEventInfo.point.x += d.x,
        this.lastMoveEventInfo.point.y += d.y) : this.history.length > 0 && (this.history[0].x -= d.x,
        this.history[0].y -= d.y),
        this.scrollPositions.set(l, c),
        Ct.update(this.updatePoint, !0))
    }
    updateHandlers(l) {
        this.handlers = l
    }
    end() {
        this.removeListeners && this.removeListeners(),
        this.removeScrollListeners && this.removeScrollListeners(),
        this.scrollPositions.clear(),
        Jn(this.updatePoint)
    }
}
function Xr(i, l) {
    return l ? {
        point: l(i.point)
    } : i
}
function Zp(i, l) {
    return {
        x: i.x - l.x,
        y: i.y - l.y
    }
}
function Qr({point: i}, l) {
    return {
        point: i,
        delta: Zp(i, Z0(l)),
        offset: Zp(i, cS(l)),
        velocity: fS(l, .1)
    }
}
function cS(i) {
    return i[0]
}
function Z0(i) {
    return i[i.length - 1]
}
function fS(i, l) {
    if (i.length < 2)
        return {
            x: 0,
            y: 0
        };
    let u = i.length - 1
      , r = null;
    const c = Z0(i);
    for (; u >= 0 && (r = i[u],
    !(c.timestamp - r.timestamp > vn(l))); )
        u--;
    if (!r)
        return {
            x: 0,
            y: 0
        };
    const d = He(c.timestamp - r.timestamp);
    if (d === 0)
        return {
            x: 0,
            y: 0
        };
    const h = {
        x: (c.x - r.x) / d,
        y: (c.y - r.y) / d
    };
    return h.x === 1 / 0 && (h.x = 0),
    h.y === 1 / 0 && (h.y = 0),
    h
}
function hS(i, {min: l, max: u}, r) {
    return l !== void 0 && i < l ? i = r ? Nt(l, i, r.min) : Math.max(i, l) : u !== void 0 && i > u && (i = r ? Nt(u, i, r.max) : Math.min(i, u)),
    i
}
function Kp(i, l, u) {
    return {
        min: l !== void 0 ? i.min + l : void 0,
        max: u !== void 0 ? i.max + u - (i.max - i.min) : void 0
    }
}
function dS(i, {top: l, left: u, bottom: r, right: c}) {
    return {
        x: Kp(i.x, u, c),
        y: Kp(i.y, l, r)
    }
}
function Jp(i, l) {
    let u = l.min - i.min
      , r = l.max - i.max;
    return l.max - l.min < i.max - i.min && ([u,r] = [r, u]),
    {
        min: u,
        max: r
    }
}
function mS(i, l) {
    return {
        x: Jp(i.x, l.x),
        y: Jp(i.y, l.y)
    }
}
function pS(i, l) {
    let u = .5;
    const r = se(i)
      , c = se(l);
    return c > r ? u = vl(l.min, l.max - r, i.min) : r > c && (u = vl(i.min, i.max - c, l.min)),
    We(0, 1, u)
}
function yS(i, l) {
    const u = {};
    return l.min !== void 0 && (u.min = l.min - i.min),
    l.max !== void 0 && (u.max = l.max - i.min),
    u
}
const yc = .35;
function gS(i=yc) {
    return i === !1 ? i = 0 : i === !0 && (i = yc),
    {
        x: Fp(i, "left", "right"),
        y: Fp(i, "top", "bottom")
    }
}
function Fp(i, l, u) {
    return {
        min: kp(i, l),
        max: kp(i, u)
    }
}
function kp(i, l) {
    return typeof i == "number" ? i : i[l] || 0
}
const vS = new WeakMap;
class SS {
    constructor(l) {
        this.openDragLock = null,
        this.isDragging = !1,
        this.currentDirection = null,
        this.originPoint = {
            x: 0,
            y: 0
        },
        this.constraints = !1,
        this.hasMutatedConstraints = !1,
        this.elastic = Qt(),
        this.latestPointerEvent = null,
        this.latestPanInfo = null,
        this.visualElement = l
    }
    start(l, {snapToCursor: u=!1, distanceThreshold: r}={}) {
        const {presenceContext: c} = this.visualElement;
        if (c && c.isPresent === !1)
            return;
        const d = S => {
            u ? (this.stopAnimation(),
            this.snapToCursor(Dl(S).point)) : this.pauseAnimation()
        }
          , h = (S, M) => {
            this.stopAnimation();
            const {drag: _, dragPropagation: L, onDragStart: Y} = this.getProps();
            if (_ && !L && (this.openDragLock && this.openDragLock(),
            this.openDragLock = N3(_),
            !this.openDragLock))
                return;
            this.latestPointerEvent = S,
            this.latestPanInfo = M,
            this.isDragging = !0,
            this.currentDirection = null,
            this.resolveConstraints(),
            this.visualElement.projection && (this.visualElement.projection.isAnimationBlocked = !0,
            this.visualElement.projection.target = void 0),
            Le(w => {
                let Z = this.getAxisMotionValue(w).get() || 0;
                if (Pe.test(Z)) {
                    const {projection: H} = this.visualElement;
                    if (H && H.layout) {
                        const et = H.layout.layoutBox[w];
                        et && (Z = se(et) * (parseFloat(Z) / 100))
                    }
                }
                this.originPoint[w] = Z
            }
            ),
            Y && Ct.postRender( () => Y(S, M)),
            mc(this.visualElement, "transform");
            const {animationState: X} = this.visualElement;
            X && X.setActive("whileDrag", !0)
        }
          , g = (S, M) => {
            this.latestPointerEvent = S,
            this.latestPanInfo = M;
            const {dragPropagation: _, dragDirectionLock: L, onDirectionLock: Y, onDrag: X} = this.getProps();
            if (!_ && !this.openDragLock)
                return;
            const {offset: w} = M;
            if (L && this.currentDirection === null) {
                this.currentDirection = TS(w),
                this.currentDirection !== null && Y && Y(this.currentDirection);
                return
            }
            this.updateAxis("x", M.point, w),
            this.updateAxis("y", M.point, w),
            this.visualElement.render(),
            X && X(S, M)
        }
          , p = (S, M) => {
            this.latestPointerEvent = S,
            this.latestPanInfo = M,
            this.stop(S, M),
            this.latestPointerEvent = null,
            this.latestPanInfo = null
        }
          , y = () => Le(S => this.getAnimationState(S) === "paused" && this.getAxisMotionValue(S).animation?.play())
          , {dragSnapToOrigin: v} = this.getProps();
        this.panSession = new Q0(l,{
            onSessionStart: d,
            onStart: h,
            onMove: g,
            onSessionEnd: p,
            resumeAnimation: y
        },{
            transformPagePoint: this.visualElement.getTransformPagePoint(),
            dragSnapToOrigin: v,
            distanceThreshold: r,
            contextWindow: X0(this.visualElement),
            element: this.visualElement.current
        })
    }
    stop(l, u) {
        const r = l || this.latestPointerEvent
          , c = u || this.latestPanInfo
          , d = this.isDragging;
        if (this.cancel(),
        !d || !c || !r)
            return;
        const {velocity: h} = c;
        this.startAnimation(h);
        const {onDragEnd: g} = this.getProps();
        g && Ct.postRender( () => g(r, c))
    }
    cancel() {
        this.isDragging = !1;
        const {projection: l, animationState: u} = this.visualElement;
        l && (l.isAnimationBlocked = !1),
        this.panSession && this.panSession.end(),
        this.panSession = void 0;
        const {dragPropagation: r} = this.getProps();
        !r && this.openDragLock && (this.openDragLock(),
        this.openDragLock = null),
        u && u.setActive("whileDrag", !1)
    }
    updateAxis(l, u, r) {
        const {drag: c} = this.getProps();
        if (!r || !Js(l, c, this.currentDirection))
            return;
        const d = this.getAxisMotionValue(l);
        let h = this.originPoint[l] + r[l];
        this.constraints && this.constraints[l] && (h = hS(h, this.constraints[l], this.elastic[l])),
        d.set(h)
    }
    resolveConstraints() {
        const {dragConstraints: l, dragElastic: u} = this.getProps()
          , r = this.visualElement.projection && !this.visualElement.projection.layout ? this.visualElement.projection.measure(!1) : this.visualElement.projection?.layout
          , c = this.constraints;
        l && dl(l) ? this.constraints || (this.constraints = this.resolveRefConstraints()) : l && r ? this.constraints = dS(r.layoutBox, l) : this.constraints = !1,
        this.elastic = gS(u),
        c !== this.constraints && r && this.constraints && !this.hasMutatedConstraints && Le(d => {
            this.constraints !== !1 && this.getAxisMotionValue(d) && (this.constraints[d] = yS(r.layoutBox[d], this.constraints[d]))
        }
        )
    }
    resolveRefConstraints() {
        const {dragConstraints: l, onMeasureDragConstraints: u} = this.getProps();
        if (!l || !dl(l))
            return !1;
        const r = l.current
          , {projection: c} = this.visualElement;
        if (!c || !c.layout)
            return !1;
        const d = b4(r, c.root, this.visualElement.getTransformPagePoint());
        let h = mS(c.layout.layoutBox, d);
        if (u) {
            const g = u(v4(h));
            this.hasMutatedConstraints = !!g,
            g && (h = C0(g))
        }
        return h
    }
    startAnimation(l) {
        const {drag: u, dragMomentum: r, dragElastic: c, dragTransition: d, dragSnapToOrigin: h, onDragTransitionEnd: g} = this.getProps()
          , p = this.constraints || {}
          , y = Le(v => {
            if (!Js(v, u, this.currentDirection))
                return;
            let S = p && p[v] || {};
            h && (S = {
                min: 0,
                max: 0
            });
            const M = c ? 200 : 1e6
              , _ = c ? 40 : 1e7
              , L = {
                type: "inertia",
                velocity: r ? l[v] : 0,
                bounceStiffness: M,
                bounceDamping: _,
                timeConstant: 750,
                restDelta: 1,
                restSpeed: 10,
                ...d,
                ...S
            };
            return this.startAxisValueAnimation(v, L)
        }
        );
        return Promise.all(y).then(g)
    }
    startAxisValueAnimation(l, u) {
        const r = this.getAxisMotionValue(l);
        return mc(this.visualElement, l),
        r.start(kc(l, r, 0, u, this.visualElement, !1))
    }
    stopAnimation() {
        Le(l => this.getAxisMotionValue(l).stop())
    }
    pauseAnimation() {
        Le(l => this.getAxisMotionValue(l).animation?.pause())
    }
    getAnimationState(l) {
        return this.getAxisMotionValue(l).animation?.state
    }
    getAxisMotionValue(l) {
        const u = `_drag${l.toUpperCase()}`
          , r = this.visualElement.getProps()
          , c = r[u];
        return c || this.visualElement.getValue(l, (r.initial ? r.initial[l] : void 0) || 0)
    }
    snapToCursor(l) {
        Le(u => {
            const {drag: r} = this.getProps();
            if (!Js(u, r, this.currentDirection))
                return;
            const {projection: c} = this.visualElement
              , d = this.getAxisMotionValue(u);
            if (c && c.layout) {
                const {min: h, max: g} = c.layout.layoutBox[u]
                  , p = d.get() || 0;
                d.set(l[u] - Nt(h, g, .5) + p)
            }
        }
        )
    }
    scalePositionWithinConstraints() {
        if (!this.visualElement.current)
            return;
        const {drag: l, dragConstraints: u} = this.getProps()
          , {projection: r} = this.visualElement;
        if (!dl(u) || !r || !this.constraints)
            return;
        this.stopAnimation();
        const c = {
            x: 0,
            y: 0
        };
        Le(h => {
            const g = this.getAxisMotionValue(h);
            if (g && this.constraints !== !1) {
                const p = g.get();
                c[h] = pS({
                    min: p,
                    max: p
                }, this.constraints[h])
            }
        }
        );
        const {transformTemplate: d} = this.visualElement.getProps();
        this.visualElement.current.style.transform = d ? d({}, "") : "none",
        r.root && r.root.updateScroll(),
        r.updateLayout(),
        this.resolveConstraints(),
        Le(h => {
            if (!Js(h, l, null))
                return;
            const g = this.getAxisMotionValue(h)
              , {min: p, max: y} = this.constraints[h];
            g.set(Nt(p, y, c[h]))
        }
        )
    }
    addListeners() {
        if (!this.visualElement.current)
            return;
        vS.set(this.visualElement, this);
        const l = this.visualElement.current
          , u = yl(l, "pointerdown", p => {
            const {drag: y, dragListener: v=!0} = this.getProps();
            y && v && !h0(p.target) && this.start(p)
        }
        )
          , r = () => {
            const {dragConstraints: p} = this.getProps();
            dl(p) && p.current && (this.constraints = this.resolveRefConstraints())
        }
          , {projection: c} = this.visualElement
          , d = c.addEventListener("measure", r);
        c && !c.layout && (c.root && c.root.updateScroll(),
        c.updateLayout()),
        Ct.read(r);
        const h = xl(window, "resize", () => this.scalePositionWithinConstraints())
          , g = c.addEventListener("didUpdate", ( ({delta: p, hasLayoutChanged: y}) => {
            this.isDragging && y && (Le(v => {
                const S = this.getAxisMotionValue(v);
                S && (this.originPoint[v] += p[v].translate,
                S.set(S.get() + p[v].translate))
            }
            ),
            this.visualElement.render())
        }
        ));
        return () => {
            h(),
            u(),
            d(),
            g && g()
        }
    }
    getProps() {
        const l = this.visualElement.getProps()
          , {drag: u=!1, dragDirectionLock: r=!1, dragPropagation: c=!1, dragConstraints: d=!1, dragElastic: h=yc, dragMomentum: g=!0} = l;
        return {
            ...l,
            drag: u,
            dragDirectionLock: r,
            dragPropagation: c,
            dragConstraints: d,
            dragElastic: h,
            dragMomentum: g
        }
    }
}
function Js(i, l, u) {
    return (l === !0 || l === i) && (u === null || u === i)
}
function TS(i, l=10) {
    let u = null;
    return Math.abs(i.y) > l ? u = "y" : Math.abs(i.x) > l && (u = "x"),
    u
}
class bS extends Pn {
    constructor(l) {
        super(l),
        this.removeGroupControls = we,
        this.removeListeners = we,
        this.controls = new SS(l)
    }
    mount() {
        const {dragControls: l} = this.node.getProps();
        l && (this.removeGroupControls = l.subscribe(this.controls)),
        this.removeListeners = this.controls.addListeners() || we
    }
    update() {
        const {dragControls: l} = this.node.getProps()
          , {dragControls: u} = this.node.prevProps || {};
        l !== u && (this.removeGroupControls(),
        l && (this.removeGroupControls = l.subscribe(this.controls)))
    }
    unmount() {
        this.removeGroupControls(),
        this.removeListeners()
    }
}
const Pp = i => (l, u) => {
    i && Ct.postRender( () => i(l, u))
}
;
class xS extends Pn {
    constructor() {
        super(...arguments),
        this.removePointerDownListener = we
    }
    onPointerDown(l) {
        this.session = new Q0(l,this.createPanHandlers(),{
            transformPagePoint: this.node.getTransformPagePoint(),
            contextWindow: X0(this.node)
        })
    }
    createPanHandlers() {
        const {onPanSessionStart: l, onPanStart: u, onPan: r, onPanEnd: c} = this.node.getProps();
        return {
            onSessionStart: Pp(l),
            onStart: Pp(u),
            onMove: r,
            onEnd: (d, h) => {
                delete this.session,
                c && Ct.postRender( () => c(d, h))
            }
        }
    }
    mount() {
        this.removePointerDownListener = yl(this.node.current, "pointerdown", l => this.onPointerDown(l))
    }
    update() {
        this.session && this.session.updateHandlers(this.createPanHandlers())
    }
    unmount() {
        this.removePointerDownListener(),
        this.session && this.session.end()
    }
}
const Ws = {
    hasAnimatedSinceResize: !0,
    hasEverUpdated: !1
};
let Zr = !1;
class AS extends tt.Component {
    componentDidMount() {
        const {visualElement: l, layoutGroup: u, switchLayoutGroup: r, layoutId: c} = this.props
          , {projection: d} = l;
        d && (u.group && u.group.add(d),
        r && r.register && c && r.register(d),
        Zr && d.root.didUpdate(),
        d.addEventListener("animationComplete", () => {
            this.safeToRemove()
        }
        ),
        d.setOptions({
            ...d.options,
            onExitComplete: () => this.safeToRemove()
        })),
        Ws.hasEverUpdated = !0
    }
    getSnapshotBeforeUpdate(l) {
        const {layoutDependency: u, visualElement: r, drag: c, isPresent: d} = this.props
          , {projection: h} = r;
        return h && (h.isPresent = d,
        Zr = !0,
        c || l.layoutDependency !== u || u === void 0 || l.isPresent !== d ? h.willUpdate() : this.safeToRemove(),
        l.isPresent !== d && (d ? h.promote() : h.relegate() || Ct.postRender( () => {
            const g = h.getStack();
            (!g || !g.members.length) && this.safeToRemove()
        }
        ))),
        null
    }
    componentDidUpdate() {
        const {projection: l} = this.props.visualElement;
        l && (l.root.didUpdate(),
        wc.postRender( () => {
            !l.currentAnimation && l.isLead() && this.safeToRemove()
        }
        ))
    }
    componentWillUnmount() {
        const {visualElement: l, layoutGroup: u, switchLayoutGroup: r} = this.props
          , {projection: c} = l;
        Zr = !0,
        c && (c.scheduleCheckAfterUnmount(),
        u && u.group && u.group.remove(c),
        r && r.deregister && r.deregister(c))
    }
    safeToRemove() {
        const {safeToRemove: l} = this.props;
        l && l()
    }
    render() {
        return null
    }
}
function K0(i) {
    const [l,u] = H3()
      , r = tt.useContext(x1);
    return A.jsx(AS, {
        ...i,
        layoutGroup: r,
        switchLayoutGroup: tt.useContext(D0),
        isPresent: l,
        safeToRemove: u
    })
}
function ES(i, l, u) {
    const r = ne(i) ? i : fi(i);
    return r.start(kc("", r, l, u)),
    r.animation
}
const MS = (i, l) => i.depth - l.depth;
class DS {
    constructor() {
        this.children = [],
        this.isDirty = !1
    }
    add(l) {
        bc(this.children, l),
        this.isDirty = !0
    }
    remove(l) {
        xc(this.children, l),
        this.isDirty = !0
    }
    forEach(l) {
        this.isDirty && this.children.sort(MS),
        this.isDirty = !1,
        this.children.forEach(l)
    }
}
function zS(i, l) {
    const u = le.now()
      , r = ({timestamp: c}) => {
        const d = c - u;
        d >= l && (Jn(r),
        i(d - l))
    }
    ;
    return Ct.setup(r, !0),
    () => Jn(r)
}
const J0 = ["TopLeft", "TopRight", "BottomLeft", "BottomRight"]
  , CS = J0.length
  , Wp = i => typeof i == "string" ? parseFloat(i) : i
  , $p = i => typeof i == "number" || G.test(i);
function OS(i, l, u, r, c, d) {
    c ? (i.opacity = Nt(0, u.opacity ?? 1, NS(r)),
    i.opacityExit = Nt(l.opacity ?? 1, 0, RS(r))) : d && (i.opacity = Nt(l.opacity ?? 1, u.opacity ?? 1, r));
    for (let h = 0; h < CS; h++) {
        const g = `border${J0[h]}Radius`;
        let p = Ip(l, g)
          , y = Ip(u, g);
        if (p === void 0 && y === void 0)
            continue;
        p || (p = 0),
        y || (y = 0),
        p === 0 || y === 0 || $p(p) === $p(y) ? (i[g] = Math.max(Nt(Wp(p), Wp(y), r), 0),
        (Pe.test(y) || Pe.test(p)) && (i[g] += "%")) : i[g] = y
    }
    (l.rotate || u.rotate) && (i.rotate = Nt(l.rotate || 0, u.rotate || 0, r))
}
function Ip(i, l) {
    return i[l] !== void 0 ? i[l] : i.borderRadius
}
const NS = F0(0, .5, V1)
  , RS = F0(.5, .95, we);
function F0(i, l, u) {
    return r => r < i ? 0 : r > l ? 1 : u(vl(i, l, r))
}
function t1(i, l) {
    i.min = l.min,
    i.max = l.max
}
function Xe(i, l) {
    t1(i.x, l.x),
    t1(i.y, l.y)
}
function e1(i, l) {
    i.translate = l.translate,
    i.scale = l.scale,
    i.originPoint = l.originPoint,
    i.origin = l.origin
}
function n1(i, l, u, r, c) {
    return i -= l,
    i = nu(i, 1 / u, r),
    c !== void 0 && (i = nu(i, 1 / c, r)),
    i
}
function jS(i, l=0, u=1, r=.5, c, d=i, h=i) {
    if (Pe.test(l) && (l = parseFloat(l),
    l = Nt(h.min, h.max, l / 100) - h.min),
    typeof l != "number")
        return;
    let g = Nt(d.min, d.max, r);
    i === d && (g -= l),
    i.min = n1(i.min, l, u, g, c),
    i.max = n1(i.max, l, u, g, c)
}
function a1(i, l, [u,r,c], d, h) {
    jS(i, l[u], l[r], l[c], l.scale, d, h)
}
const VS = ["x", "scaleX", "originX"]
  , _S = ["y", "scaleY", "originY"];
function i1(i, l, u, r) {
    a1(i.x, l, VS, u ? u.x : void 0, r ? r.x : void 0),
    a1(i.y, l, _S, u ? u.y : void 0, r ? r.y : void 0)
}
function l1(i) {
    return i.translate === 0 && i.scale === 1
}
function k0(i) {
    return l1(i.x) && l1(i.y)
}
function s1(i, l) {
    return i.min === l.min && i.max === l.max
}
function US(i, l) {
    return s1(i.x, l.x) && s1(i.y, l.y)
}
function u1(i, l) {
    return Math.round(i.min) === Math.round(l.min) && Math.round(i.max) === Math.round(l.max)
}
function P0(i, l) {
    return u1(i.x, l.x) && u1(i.y, l.y)
}
function o1(i) {
    return se(i.x) / se(i.y)
}
function r1(i, l) {
    return i.translate === l.translate && i.scale === l.scale && i.originPoint === l.originPoint
}
class BS {
    constructor() {
        this.members = []
    }
    add(l) {
        bc(this.members, l),
        l.scheduleRender()
    }
    remove(l) {
        if (xc(this.members, l),
        l === this.prevLead && (this.prevLead = void 0),
        l === this.lead) {
            const u = this.members[this.members.length - 1];
            u && this.promote(u)
        }
    }
    relegate(l) {
        const u = this.members.findIndex(c => l === c);
        if (u === 0)
            return !1;
        let r;
        for (let c = u; c >= 0; c--) {
            const d = this.members[c];
            if (d.isPresent !== !1) {
                r = d;
                break
            }
        }
        return r ? (this.promote(r),
        !0) : !1
    }
    promote(l, u) {
        const r = this.lead;
        if (l !== r && (this.prevLead = r,
        this.lead = l,
        l.show(),
        r)) {
            r.instance && r.scheduleRender(),
            l.scheduleRender(),
            l.resumeFrom = r,
            u && (l.resumeFrom.preserveOpacity = !0),
            r.snapshot && (l.snapshot = r.snapshot,
            l.snapshot.latestValues = r.animationValues || r.latestValues),
            l.root && l.root.isUpdating && (l.isLayoutDirty = !0);
            const {crossfade: c} = l.options;
            c === !1 && r.hide()
        }
    }
    exitAnimationComplete() {
        this.members.forEach(l => {
            const {options: u, resumingFrom: r} = l;
            u.onExitComplete && u.onExitComplete(),
            r && r.options.onExitComplete && r.options.onExitComplete()
        }
        )
    }
    scheduleRender() {
        this.members.forEach(l => {
            l.instance && l.scheduleRender(!1)
        }
        )
    }
    removeLeadSnapshot() {
        this.lead && this.lead.snapshot && (this.lead.snapshot = void 0)
    }
}
function LS(i, l, u) {
    let r = "";
    const c = i.x.translate / l.x
      , d = i.y.translate / l.y
      , h = u?.z || 0;
    if ((c || d || h) && (r = `translate3d(${c}px, ${d}px, ${h}px) `),
    (l.x !== 1 || l.y !== 1) && (r += `scale(${1 / l.x}, ${1 / l.y}) `),
    u) {
        const {transformPerspective: y, rotate: v, rotateX: S, rotateY: M, skewX: _, skewY: L} = u;
        y && (r = `perspective(${y}px) ${r}`),
        v && (r += `rotate(${v}deg) `),
        S && (r += `rotateX(${S}deg) `),
        M && (r += `rotateY(${M}deg) `),
        _ && (r += `skewX(${_}deg) `),
        L && (r += `skewY(${L}deg) `)
    }
    const g = i.x.scale * l.x
      , p = i.y.scale * l.y;
    return (g !== 1 || p !== 1) && (r += `scale(${g}, ${p})`),
    r || "none"
}
const Kr = ["", "X", "Y", "Z"]
  , HS = 1e3;
let wS = 0;
function Jr(i, l, u, r) {
    const {latestValues: c} = l;
    c[i] && (u[i] = c[i],
    l.setStaticValue(i, 0),
    r && (r[i] = 0))
}
function W0(i) {
    if (i.hasCheckedOptimisedAppear = !0,
    i.root === i)
        return;
    const {visualElement: l} = i.options;
    if (!l)
        return;
    const u = B0(l);
    if (window.MotionHasOptimisedAnimation(u, "transform")) {
        const {layout: c, layoutId: d} = i.options;
        window.MotionCancelOptimisedAnimation(u, "transform", Ct, !(c || d))
    }
    const {parent: r} = i;
    r && !r.hasCheckedOptimisedAppear && W0(r)
}
function $0({attachResizeListener: i, defaultParent: l, measureScroll: u, checkIsScrollRoot: r, resetTransform: c}) {
    return class {
        constructor(h={}, g=l?.()) {
            this.id = wS++,
            this.animationId = 0,
            this.animationCommitId = 0,
            this.children = new Set,
            this.options = {},
            this.isTreeAnimating = !1,
            this.isAnimationBlocked = !1,
            this.isLayoutDirty = !1,
            this.isProjectionDirty = !1,
            this.isSharedProjectionDirty = !1,
            this.isTransformDirty = !1,
            this.updateManuallyBlocked = !1,
            this.updateBlockedByResize = !1,
            this.isUpdating = !1,
            this.isSVG = !1,
            this.needsReset = !1,
            this.shouldResetTransform = !1,
            this.hasCheckedOptimisedAppear = !1,
            this.treeScale = {
                x: 1,
                y: 1
            },
            this.eventHandlers = new Map,
            this.hasTreeAnimated = !1,
            this.layoutVersion = 0,
            this.updateScheduled = !1,
            this.scheduleUpdate = () => this.update(),
            this.projectionUpdateScheduled = !1,
            this.checkUpdateFailed = () => {
                this.isUpdating && (this.isUpdating = !1,
                this.clearAllSnapshots())
            }
            ,
            this.updateProjection = () => {
                this.projectionUpdateScheduled = !1,
                this.nodes.forEach(GS),
                this.nodes.forEach(KS),
                this.nodes.forEach(JS),
                this.nodes.forEach(XS)
            }
            ,
            this.resolvedRelativeTargetAt = 0,
            this.linkedParentVersion = 0,
            this.hasProjected = !1,
            this.isVisible = !0,
            this.animationProgress = 0,
            this.sharedNodes = new Map,
            this.latestValues = h,
            this.root = g ? g.root || g : this,
            this.path = g ? [...g.path, g] : [],
            this.parent = g,
            this.depth = g ? g.depth + 1 : 0;
            for (let p = 0; p < this.path.length; p++)
                this.path[p].shouldResetTransform = !0;
            this.root === this && (this.nodes = new DS)
        }
        addEventListener(h, g) {
            return this.eventHandlers.has(h) || this.eventHandlers.set(h, new Mc),
            this.eventHandlers.get(h).add(g)
        }
        notifyListeners(h, ...g) {
            const p = this.eventHandlers.get(h);
            p && p.notify(...g)
        }
        hasListeners(h) {
            return this.eventHandlers.has(h)
        }
        mount(h) {
            if (this.instance)
                return;
            this.isSVG = d0(h) && !U3(h),
            this.instance = h;
            const {layoutId: g, layout: p, visualElement: y} = this.options;
            if (y && !y.current && y.mount(h),
            this.root.nodes.add(this),
            this.parent && this.parent.children.add(this),
            this.root.hasTreeAnimated && (p || g) && (this.isLayoutDirty = !0),
            i) {
                let v, S = 0;
                const M = () => this.root.updateBlockedByResize = !1;
                Ct.read( () => {
                    S = window.innerWidth
                }
                ),
                i(h, () => {
                    const _ = window.innerWidth;
                    _ !== S && (S = _,
                    this.root.updateBlockedByResize = !0,
                    v && v(),
                    v = zS(M, 250),
                    Ws.hasAnimatedSinceResize && (Ws.hasAnimatedSinceResize = !1,
                    this.nodes.forEach(h1)))
                }
                )
            }
            g && this.root.registerSharedNode(g, this),
            this.options.animate !== !1 && y && (g || p) && this.addEventListener("didUpdate", ({delta: v, hasLayoutChanged: S, hasRelativeLayoutChanged: M, layout: _}) => {
                if (this.isTreeAnimationBlocked()) {
                    this.target = void 0,
                    this.relativeTarget = void 0;
                    return
                }
                const L = this.options.transition || y.getDefaultTransition() || $S
                  , {onLayoutAnimationStart: Y, onLayoutAnimationComplete: X} = y.getProps()
                  , w = !this.targetLayout || !P0(this.targetLayout, _)
                  , Z = !S && M;
                if (this.options.layoutRoot || this.resumeFrom || Z || S && (w || !this.currentAnimation)) {
                    this.resumeFrom && (this.resumingFrom = this.resumeFrom,
                    this.resumingFrom.resumingFrom = void 0);
                    const H = {
                        ...Lc(L, "layout"),
                        onPlay: Y,
                        onComplete: X
                    };
                    (y.shouldReduceMotion || this.options.layoutRoot) && (H.delay = 0,
                    H.type = !1),
                    this.startAnimation(H),
                    this.setAnimationOrigin(v, Z)
                } else
                    S || h1(this),
                    this.isLead() && this.options.onExitComplete && this.options.onExitComplete();
                this.targetLayout = _
            }
            )
        }
        unmount() {
            this.options.layoutId && this.willUpdate(),
            this.root.nodes.remove(this);
            const h = this.getStack();
            h && h.remove(this),
            this.parent && this.parent.children.delete(this),
            this.instance = void 0,
            this.eventHandlers.clear(),
            Jn(this.updateProjection)
        }
        blockUpdate() {
            this.updateManuallyBlocked = !0
        }
        unblockUpdate() {
            this.updateManuallyBlocked = !1
        }
        isUpdateBlocked() {
            return this.updateManuallyBlocked || this.updateBlockedByResize
        }
        isTreeAnimationBlocked() {
            return this.isAnimationBlocked || this.parent && this.parent.isTreeAnimationBlocked() || !1
        }
        startUpdate() {
            this.isUpdateBlocked() || (this.isUpdating = !0,
            this.nodes && this.nodes.forEach(FS),
            this.animationId++)
        }
        getTransformTemplate() {
            const {visualElement: h} = this.options;
            return h && h.getProps().transformTemplate
        }
        willUpdate(h=!0) {
            if (this.root.hasTreeAnimated = !0,
            this.root.isUpdateBlocked()) {
                this.options.onExitComplete && this.options.onExitComplete();
                return
            }
            if (window.MotionCancelOptimisedAnimation && !this.hasCheckedOptimisedAppear && W0(this),
            !this.root.isUpdating && this.root.startUpdate(),
            this.isLayoutDirty)
                return;
            this.isLayoutDirty = !0;
            for (let v = 0; v < this.path.length; v++) {
                const S = this.path[v];
                S.shouldResetTransform = !0,
                S.updateScroll("snapshot"),
                S.options.layoutRoot && S.willUpdate(!1)
            }
            const {layoutId: g, layout: p} = this.options;
            if (g === void 0 && !p)
                return;
            const y = this.getTransformTemplate();
            this.prevTransformTemplateValue = y ? y(this.latestValues, "") : void 0,
            this.updateSnapshot(),
            h && this.notifyListeners("willUpdate")
        }
        update() {
            if (this.updateScheduled = !1,
            this.isUpdateBlocked()) {
                this.unblockUpdate(),
                this.clearAllSnapshots(),
                this.nodes.forEach(c1);
                return
            }
            if (this.animationId <= this.animationCommitId) {
                this.nodes.forEach(f1);
                return
            }
            this.animationCommitId = this.animationId,
            this.isUpdating ? (this.isUpdating = !1,
            this.nodes.forEach(ZS),
            this.nodes.forEach(YS),
            this.nodes.forEach(qS)) : this.nodes.forEach(f1),
            this.clearAllSnapshots();
            const g = le.now();
            te.delta = We(0, 1e3 / 60, g - te.timestamp),
            te.timestamp = g,
            te.isProcessing = !0,
            _r.update.process(te),
            _r.preRender.process(te),
            _r.render.process(te),
            te.isProcessing = !1
        }
        didUpdate() {
            this.updateScheduled || (this.updateScheduled = !0,
            wc.read(this.scheduleUpdate))
        }
        clearAllSnapshots() {
            this.nodes.forEach(QS),
            this.sharedNodes.forEach(kS)
        }
        scheduleUpdateProjection() {
            this.projectionUpdateScheduled || (this.projectionUpdateScheduled = !0,
            Ct.preRender(this.updateProjection, !1, !0))
        }
        scheduleCheckAfterUnmount() {
            Ct.postRender( () => {
                this.isLayoutDirty ? this.root.didUpdate() : this.root.checkUpdateFailed()
            }
            )
        }
        updateSnapshot() {
            this.snapshot || !this.instance || (this.snapshot = this.measure(),
            this.snapshot && !se(this.snapshot.measuredBox.x) && !se(this.snapshot.measuredBox.y) && (this.snapshot = void 0))
        }
        updateLayout() {
            if (!this.instance || (this.updateScroll(),
            !(this.options.alwaysMeasureLayout && this.isLead()) && !this.isLayoutDirty))
                return;
            if (this.resumeFrom && !this.resumeFrom.instance)
                for (let p = 0; p < this.path.length; p++)
                    this.path[p].updateScroll();
            const h = this.layout;
            this.layout = this.measure(!1),
            this.layoutVersion++,
            this.layoutCorrected = Qt(),
            this.isLayoutDirty = !1,
            this.projectionDelta = void 0,
            this.notifyListeners("measure", this.layout.layoutBox);
            const {visualElement: g} = this.options;
            g && g.notify("LayoutMeasure", this.layout.layoutBox, h ? h.layoutBox : void 0)
        }
        updateScroll(h="measure") {
            let g = !!(this.options.layoutScroll && this.instance);
            if (this.scroll && this.scroll.animationId === this.root.animationId && this.scroll.phase === h && (g = !1),
            g && this.instance) {
                const p = r(this.instance);
                this.scroll = {
                    animationId: this.root.animationId,
                    phase: h,
                    isRoot: p,
                    offset: u(this.instance),
                    wasRoot: this.scroll ? this.scroll.isRoot : p
                }
            }
        }
        resetTransform() {
            if (!c)
                return;
            const h = this.isLayoutDirty || this.shouldResetTransform || this.options.alwaysMeasureLayout
              , g = this.projectionDelta && !k0(this.projectionDelta)
              , p = this.getTransformTemplate()
              , y = p ? p(this.latestValues, "") : void 0
              , v = y !== this.prevTransformTemplateValue;
            h && this.instance && (g || ga(this.latestValues) || v) && (c(this.instance, y),
            this.shouldResetTransform = !1,
            this.scheduleRender())
        }
        measure(h=!0) {
            const g = this.measurePageBox();
            let p = this.removeElementScroll(g);
            return h && (p = this.removeTransform(p)),
            IS(p),
            {
                animationId: this.root.animationId,
                measuredBox: g,
                layoutBox: p,
                latestValues: {},
                source: this.id
            }
        }
        measurePageBox() {
            const {visualElement: h} = this.options;
            if (!h)
                return Qt();
            const g = h.measureViewportBox();
            if (!(this.scroll?.wasRoot || this.path.some(t6))) {
                const {scroll: y} = this.root;
                y && (ui(g.x, y.offset.x),
                ui(g.y, y.offset.y))
            }
            return g
        }
        removeElementScroll(h) {
            const g = Qt();
            if (Xe(g, h),
            this.scroll?.wasRoot)
                return g;
            for (let p = 0; p < this.path.length; p++) {
                const y = this.path[p]
                  , {scroll: v, options: S} = y;
                y !== this.root && v && S.layoutScroll && (v.wasRoot && Xe(g, h),
                ui(g.x, v.offset.x),
                ui(g.y, v.offset.y))
            }
            return g
        }
        applyTransform(h, g=!1) {
            const p = Qt();
            Xe(p, h);
            for (let y = 0; y < this.path.length; y++) {
                const v = this.path[y];
                !g && v.options.layoutScroll && v.scroll && v !== v.root && oi(p, {
                    x: -v.scroll.offset.x,
                    y: -v.scroll.offset.y
                }),
                ga(v.latestValues) && oi(p, v.latestValues)
            }
            return ga(this.latestValues) && oi(p, this.latestValues),
            p
        }
        removeTransform(h) {
            const g = Qt();
            Xe(g, h);
            for (let p = 0; p < this.path.length; p++) {
                const y = this.path[p];
                if (!y.instance || !ga(y.latestValues))
                    continue;
                cc(y.latestValues) && y.updateSnapshot();
                const v = Qt()
                  , S = y.measurePageBox();
                Xe(v, S),
                i1(g, y.latestValues, y.snapshot ? y.snapshot.layoutBox : void 0, v)
            }
            return ga(this.latestValues) && i1(g, this.latestValues),
            g
        }
        setTargetDelta(h) {
            this.targetDelta = h,
            this.root.scheduleUpdateProjection(),
            this.isProjectionDirty = !0
        }
        setOptions(h) {
            this.options = {
                ...this.options,
                ...h,
                crossfade: h.crossfade !== void 0 ? h.crossfade : !0
            }
        }
        clearMeasurements() {
            this.scroll = void 0,
            this.layout = void 0,
            this.snapshot = void 0,
            this.prevTransformTemplateValue = void 0,
            this.targetDelta = void 0,
            this.target = void 0,
            this.isLayoutDirty = !1
        }
        forceRelativeParentToResolveTarget() {
            this.relativeParent && this.relativeParent.resolvedRelativeTargetAt !== te.timestamp && this.relativeParent.resolveTargetDelta(!0)
        }
        resolveTargetDelta(h=!1) {
            const g = this.getLead();
            this.isProjectionDirty || (this.isProjectionDirty = g.isProjectionDirty),
            this.isTransformDirty || (this.isTransformDirty = g.isTransformDirty),
            this.isSharedProjectionDirty || (this.isSharedProjectionDirty = g.isSharedProjectionDirty);
            const p = !!this.resumingFrom || this !== g;
            if (!(h || p && this.isSharedProjectionDirty || this.isProjectionDirty || this.parent?.isProjectionDirty || this.attemptToResolveRelativeTarget || this.root.updateBlockedByResize))
                return;
            const {layout: v, layoutId: S} = this.options;
            if (!this.layout || !(v || S))
                return;
            this.resolvedRelativeTargetAt = te.timestamp;
            const M = this.getClosestProjectingParent();
            M && this.linkedParentVersion !== M.layoutVersion && !M.options.layoutRoot && this.removeRelativeTarget(),
            !this.targetDelta && !this.relativeTarget && (M && M.layout ? this.createRelativeTarget(M, this.layout.layoutBox, M.layout.layoutBox) : this.removeRelativeTarget()),
            !(!this.relativeTarget && !this.targetDelta) && (this.target || (this.target = Qt(),
            this.targetWithTransforms = Qt()),
            this.relativeTarget && this.relativeTargetOrigin && this.relativeParent && this.relativeParent.target ? (this.forceRelativeParentToResolveTarget(),
            oS(this.target, this.relativeTarget, this.relativeParent.target)) : this.targetDelta ? (this.resumingFrom ? this.target = this.applyTransform(this.layout.layoutBox) : Xe(this.target, this.layout.layoutBox),
            N0(this.target, this.targetDelta)) : Xe(this.target, this.layout.layoutBox),
            this.attemptToResolveRelativeTarget && (this.attemptToResolveRelativeTarget = !1,
            M && !!M.resumingFrom == !!this.resumingFrom && !M.options.layoutScroll && M.target && this.animationProgress !== 1 ? this.createRelativeTarget(M, this.target, M.target) : this.relativeParent = this.relativeTarget = void 0))
        }
        getClosestProjectingParent() {
            if (!(!this.parent || cc(this.parent.latestValues) || O0(this.parent.latestValues)))
                return this.parent.isProjecting() ? this.parent : this.parent.getClosestProjectingParent()
        }
        isProjecting() {
            return !!((this.relativeTarget || this.targetDelta || this.options.layoutRoot) && this.layout)
        }
        createRelativeTarget(h, g, p) {
            this.relativeParent = h,
            this.linkedParentVersion = h.layoutVersion,
            this.forceRelativeParentToResolveTarget(),
            this.relativeTarget = Qt(),
            this.relativeTargetOrigin = Qt(),
            au(this.relativeTargetOrigin, g, p),
            Xe(this.relativeTarget, this.relativeTargetOrigin)
        }
        removeRelativeTarget() {
            this.relativeParent = this.relativeTarget = void 0
        }
        calcProjection() {
            const h = this.getLead()
              , g = !!this.resumingFrom || this !== h;
            let p = !0;
            if ((this.isProjectionDirty || this.parent?.isProjectionDirty) && (p = !1),
            g && (this.isSharedProjectionDirty || this.isTransformDirty) && (p = !1),
            this.resolvedRelativeTargetAt === te.timestamp && (p = !1),
            p)
                return;
            const {layout: y, layoutId: v} = this.options;
            if (this.isTreeAnimating = !!(this.parent && this.parent.isTreeAnimating || this.currentAnimation || this.pendingAnimation),
            this.isTreeAnimating || (this.targetDelta = this.relativeTarget = void 0),
            !this.layout || !(y || v))
                return;
            Xe(this.layoutCorrected, this.layout.layoutBox);
            const S = this.treeScale.x
              , M = this.treeScale.y;
            T4(this.layoutCorrected, this.treeScale, this.path, g),
            h.layout && !h.target && (this.treeScale.x !== 1 || this.treeScale.y !== 1) && (h.target = h.layout.layoutBox,
            h.targetWithTransforms = Qt());
            const {target: _} = h;
            if (!_) {
                this.prevProjectionDelta && (this.createProjectionDeltas(),
                this.scheduleRender());
                return
            }
            !this.projectionDelta || !this.prevProjectionDelta ? this.createProjectionDeltas() : (e1(this.prevProjectionDelta.x, this.projectionDelta.x),
            e1(this.prevProjectionDelta.y, this.projectionDelta.y)),
            gl(this.projectionDelta, this.layoutCorrected, _, this.latestValues),
            (this.treeScale.x !== S || this.treeScale.y !== M || !r1(this.projectionDelta.x, this.prevProjectionDelta.x) || !r1(this.projectionDelta.y, this.prevProjectionDelta.y)) && (this.hasProjected = !0,
            this.scheduleRender(),
            this.notifyListeners("projectionUpdate", _))
        }
        hide() {
            this.isVisible = !1
        }
        show() {
            this.isVisible = !0
        }
        scheduleRender(h=!0) {
            if (this.options.visualElement?.scheduleRender(),
            h) {
                const g = this.getStack();
                g && g.scheduleRender()
            }
            this.resumingFrom && !this.resumingFrom.instance && (this.resumingFrom = void 0)
        }
        createProjectionDeltas() {
            this.prevProjectionDelta = ri(),
            this.projectionDelta = ri(),
            this.projectionDeltaWithTransform = ri()
        }
        setAnimationOrigin(h, g=!1) {
            const p = this.snapshot
              , y = p ? p.latestValues : {}
              , v = {
                ...this.latestValues
            }
              , S = ri();
            (!this.relativeParent || !this.relativeParent.options.layoutRoot) && (this.relativeTarget = this.relativeTargetOrigin = void 0),
            this.attemptToResolveRelativeTarget = !g;
            const M = Qt()
              , _ = p ? p.source : void 0
              , L = this.layout ? this.layout.source : void 0
              , Y = _ !== L
              , X = this.getStack()
              , w = !X || X.members.length <= 1
              , Z = !!(Y && !w && this.options.crossfade === !0 && !this.path.some(WS));
            this.animationProgress = 0;
            let H;
            this.mixTargetDelta = et => {
                const k = et / 1e3;
                d1(S.x, h.x, k),
                d1(S.y, h.y, k),
                this.setTargetDelta(S),
                this.relativeTarget && this.relativeTargetOrigin && this.layout && this.relativeParent && this.relativeParent.layout && (au(M, this.layout.layoutBox, this.relativeParent.layout.layoutBox),
                PS(this.relativeTarget, this.relativeTargetOrigin, M, k),
                H && US(this.relativeTarget, H) && (this.isProjectionDirty = !1),
                H || (H = Qt()),
                Xe(H, this.relativeTarget)),
                Y && (this.animationValues = v,
                OS(v, y, this.latestValues, k, Z, w)),
                this.root.scheduleUpdateProjection(),
                this.scheduleRender(),
                this.animationProgress = k
            }
            ,
            this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0)
        }
        startAnimation(h) {
            this.notifyListeners("animationStart"),
            this.currentAnimation?.stop(),
            this.resumingFrom?.currentAnimation?.stop(),
            this.pendingAnimation && (Jn(this.pendingAnimation),
            this.pendingAnimation = void 0),
            this.pendingAnimation = Ct.update( () => {
                Ws.hasAnimatedSinceResize = !0,
                this.motionValue || (this.motionValue = fi(0)),
                this.currentAnimation = ES(this.motionValue, [0, 1e3], {
                    ...h,
                    velocity: 0,
                    isSync: !0,
                    onUpdate: g => {
                        this.mixTargetDelta(g),
                        h.onUpdate && h.onUpdate(g)
                    }
                    ,
                    onStop: () => {}
                    ,
                    onComplete: () => {
                        h.onComplete && h.onComplete(),
                        this.completeAnimation()
                    }
                }),
                this.resumingFrom && (this.resumingFrom.currentAnimation = this.currentAnimation),
                this.pendingAnimation = void 0
            }
            )
        }
        completeAnimation() {
            this.resumingFrom && (this.resumingFrom.currentAnimation = void 0,
            this.resumingFrom.preserveOpacity = void 0);
            const h = this.getStack();
            h && h.exitAnimationComplete(),
            this.resumingFrom = this.currentAnimation = this.animationValues = void 0,
            this.notifyListeners("animationComplete")
        }
        finishAnimation() {
            this.currentAnimation && (this.mixTargetDelta && this.mixTargetDelta(HS),
            this.currentAnimation.stop()),
            this.completeAnimation()
        }
        applyTransformsToTarget() {
            const h = this.getLead();
            let {targetWithTransforms: g, target: p, layout: y, latestValues: v} = h;
            if (!(!g || !p || !y)) {
                if (this !== h && this.layout && y && I0(this.options.animationType, this.layout.layoutBox, y.layoutBox)) {
                    p = this.target || Qt();
                    const S = se(this.layout.layoutBox.x);
                    p.x.min = h.target.x.min,
                    p.x.max = p.x.min + S;
                    const M = se(this.layout.layoutBox.y);
                    p.y.min = h.target.y.min,
                    p.y.max = p.y.min + M
                }
                Xe(g, p),
                oi(g, v),
                gl(this.projectionDeltaWithTransform, this.layoutCorrected, g, v)
            }
        }
        registerSharedNode(h, g) {
            this.sharedNodes.has(h) || this.sharedNodes.set(h, new BS),
            this.sharedNodes.get(h).add(g);
            const y = g.options.initialPromotionConfig;
            g.promote({
                transition: y ? y.transition : void 0,
                preserveFollowOpacity: y && y.shouldPreserveFollowOpacity ? y.shouldPreserveFollowOpacity(g) : void 0
            })
        }
        isLead() {
            const h = this.getStack();
            return h ? h.lead === this : !0
        }
        getLead() {
            const {layoutId: h} = this.options;
            return h ? this.getStack()?.lead || this : this
        }
        getPrevLead() {
            const {layoutId: h} = this.options;
            return h ? this.getStack()?.prevLead : void 0
        }
        getStack() {
            const {layoutId: h} = this.options;
            if (h)
                return this.root.sharedNodes.get(h)
        }
        promote({needsReset: h, transition: g, preserveFollowOpacity: p}={}) {
            const y = this.getStack();
            y && y.promote(this, p),
            h && (this.projectionDelta = void 0,
            this.needsReset = !0),
            g && this.setOptions({
                transition: g
            })
        }
        relegate() {
            const h = this.getStack();
            return h ? h.relegate(this) : !1
        }
        resetSkewAndRotation() {
            const {visualElement: h} = this.options;
            if (!h)
                return;
            let g = !1;
            const {latestValues: p} = h;
            if ((p.z || p.rotate || p.rotateX || p.rotateY || p.rotateZ || p.skewX || p.skewY) && (g = !0),
            !g)
                return;
            const y = {};
            p.z && Jr("z", h, y, this.animationValues);
            for (let v = 0; v < Kr.length; v++)
                Jr(`rotate${Kr[v]}`, h, y, this.animationValues),
                Jr(`skew${Kr[v]}`, h, y, this.animationValues);
            h.render();
            for (const v in y)
                h.setStaticValue(v, y[v]),
                this.animationValues && (this.animationValues[v] = y[v]);
            h.scheduleRender()
        }
        applyProjectionStyles(h, g) {
            if (!this.instance || this.isSVG)
                return;
            if (!this.isVisible) {
                h.visibility = "hidden";
                return
            }
            const p = this.getTransformTemplate();
            if (this.needsReset) {
                this.needsReset = !1,
                h.visibility = "",
                h.opacity = "",
                h.pointerEvents = Ps(g?.pointerEvents) || "",
                h.transform = p ? p(this.latestValues, "") : "none";
                return
            }
            const y = this.getLead();
            if (!this.projectionDelta || !this.layout || !y.target) {
                this.options.layoutId && (h.opacity = this.latestValues.opacity !== void 0 ? this.latestValues.opacity : 1,
                h.pointerEvents = Ps(g?.pointerEvents) || ""),
                this.hasProjected && !ga(this.latestValues) && (h.transform = p ? p({}, "") : "none",
                this.hasProjected = !1);
                return
            }
            h.visibility = "";
            const v = y.animationValues || y.latestValues;
            this.applyTransformsToTarget();
            let S = LS(this.projectionDeltaWithTransform, this.treeScale, v);
            p && (S = p(v, S)),
            h.transform = S;
            const {x: M, y: _} = this.projectionDelta;
            h.transformOrigin = `${M.origin * 100}% ${_.origin * 100}% 0`,
            y.animationValues ? h.opacity = y === this ? v.opacity ?? this.latestValues.opacity ?? 1 : this.preserveOpacity ? this.latestValues.opacity : v.opacityExit : h.opacity = y === this ? v.opacity !== void 0 ? v.opacity : "" : v.opacityExit !== void 0 ? v.opacityExit : 0;
            for (const L in rc) {
                if (v[L] === void 0)
                    continue;
                const {correct: Y, applyTo: X, isCSSVariable: w} = rc[L]
                  , Z = S === "none" ? v[L] : Y(v[L], y);
                if (X) {
                    const H = X.length;
                    for (let et = 0; et < H; et++)
                        h[X[et]] = Z
                } else
                    w ? this.options.visualElement.renderState.vars[L] = Z : h[L] = Z
            }
            this.options.layoutId && (h.pointerEvents = y === this ? Ps(g?.pointerEvents) || "" : "none")
        }
        clearSnapshot() {
            this.resumeFrom = this.snapshot = void 0
        }
        resetTree() {
            this.root.nodes.forEach(h => h.currentAnimation?.stop()),
            this.root.nodes.forEach(c1),
            this.root.sharedNodes.clear()
        }
    }
}
function YS(i) {
    i.updateLayout()
}
function qS(i) {
    const l = i.resumeFrom?.snapshot || i.snapshot;
    if (i.isLead() && i.layout && l && i.hasListeners("didUpdate")) {
        const {layoutBox: u, measuredBox: r} = i.layout
          , {animationType: c} = i.options
          , d = l.source !== i.layout.source;
        c === "size" ? Le(v => {
            const S = d ? l.measuredBox[v] : l.layoutBox[v]
              , M = se(S);
            S.min = u[v].min,
            S.max = S.min + M
        }
        ) : I0(c, l.layoutBox, u) && Le(v => {
            const S = d ? l.measuredBox[v] : l.layoutBox[v]
              , M = se(u[v]);
            S.max = S.min + M,
            i.relativeTarget && !i.currentAnimation && (i.isProjectionDirty = !0,
            i.relativeTarget[v].max = i.relativeTarget[v].min + M)
        }
        );
        const h = ri();
        gl(h, u, l.layoutBox);
        const g = ri();
        d ? gl(g, i.applyTransform(r, !0), l.measuredBox) : gl(g, u, l.layoutBox);
        const p = !k0(h);
        let y = !1;
        if (!i.resumeFrom) {
            const v = i.getClosestProjectingParent();
            if (v && !v.resumeFrom) {
                const {snapshot: S, layout: M} = v;
                if (S && M) {
                    const _ = Qt();
                    au(_, l.layoutBox, S.layoutBox);
                    const L = Qt();
                    au(L, u, M.layoutBox),
                    P0(_, L) || (y = !0),
                    v.options.layoutRoot && (i.relativeTarget = L,
                    i.relativeTargetOrigin = _,
                    i.relativeParent = v)
                }
            }
        }
        i.notifyListeners("didUpdate", {
            layout: u,
            snapshot: l,
            delta: g,
            layoutDelta: h,
            hasLayoutChanged: p,
            hasRelativeLayoutChanged: y
        })
    } else if (i.isLead()) {
        const {onExitComplete: u} = i.options;
        u && u()
    }
    i.options.transition = void 0
}
function GS(i) {
    i.parent && (i.isProjecting() || (i.isProjectionDirty = i.parent.isProjectionDirty),
    i.isSharedProjectionDirty || (i.isSharedProjectionDirty = !!(i.isProjectionDirty || i.parent.isProjectionDirty || i.parent.isSharedProjectionDirty)),
    i.isTransformDirty || (i.isTransformDirty = i.parent.isTransformDirty))
}
function XS(i) {
    i.isProjectionDirty = i.isSharedProjectionDirty = i.isTransformDirty = !1
}
function QS(i) {
    i.clearSnapshot()
}
function c1(i) {
    i.clearMeasurements()
}
function f1(i) {
    i.isLayoutDirty = !1
}
function ZS(i) {
    const {visualElement: l} = i.options;
    l && l.getProps().onBeforeLayoutMeasure && l.notify("BeforeLayoutMeasure"),
    i.resetTransform()
}
function h1(i) {
    i.finishAnimation(),
    i.targetDelta = i.relativeTarget = i.target = void 0,
    i.isProjectionDirty = !0
}
function KS(i) {
    i.resolveTargetDelta()
}
function JS(i) {
    i.calcProjection()
}
function FS(i) {
    i.resetSkewAndRotation()
}
function kS(i) {
    i.removeLeadSnapshot()
}
function d1(i, l, u) {
    i.translate = Nt(l.translate, 0, u),
    i.scale = Nt(l.scale, 1, u),
    i.origin = l.origin,
    i.originPoint = l.originPoint
}
function m1(i, l, u, r) {
    i.min = Nt(l.min, u.min, r),
    i.max = Nt(l.max, u.max, r)
}
function PS(i, l, u, r) {
    m1(i.x, l.x, u.x, r),
    m1(i.y, l.y, u.y, r)
}
function WS(i) {
    return i.animationValues && i.animationValues.opacityExit !== void 0
}
const $S = {
    duration: .45,
    ease: [.4, 0, .1, 1]
}
  , p1 = i => typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().includes(i)
  , y1 = p1("applewebkit/") && !p1("chrome/") ? Math.round : we;
function g1(i) {
    i.min = y1(i.min),
    i.max = y1(i.max)
}
function IS(i) {
    g1(i.x),
    g1(i.y)
}
function I0(i, l, u) {
    return i === "position" || i === "preserve-aspect" && !uS(o1(l), o1(u), .2)
}
function t6(i) {
    return i !== i.root && i.scroll?.wasRoot
}
const e6 = $0({
    attachResizeListener: (i, l) => xl(i, "resize", l),
    measureScroll: () => ({
        x: document.documentElement.scrollLeft || document.body.scrollLeft,
        y: document.documentElement.scrollTop || document.body.scrollTop
    }),
    checkIsScrollRoot: () => !0
})
  , Fr = {
    current: void 0
}
  , ty = $0({
    measureScroll: i => ({
        x: i.scrollLeft,
        y: i.scrollTop
    }),
    defaultParent: () => {
        if (!Fr.current) {
            const i = new e6({});
            i.mount(window),
            i.setOptions({
                layoutScroll: !0
            }),
            Fr.current = i
        }
        return Fr.current
    }
    ,
    resetTransform: (i, l) => {
        i.style.transform = l !== void 0 ? l : "none"
    }
    ,
    checkIsScrollRoot: i => window.getComputedStyle(i).position === "fixed"
})
  , n6 = {
    pan: {
        Feature: xS
    },
    drag: {
        Feature: bS,
        ProjectionNode: ty,
        MeasureLayout: K0
    }
};
function v1(i, l, u) {
    const {props: r} = i;
    i.animationState && r.whileHover && i.animationState.setActive("whileHover", u === "Start");
    const c = "onHover" + u
      , d = r[c];
    d && Ct.postRender( () => d(l, Dl(l)))
}
class a6 extends Pn {
    mount() {
        const {current: l} = this.node;
        l && (this.unmount = R3(l, (u, r) => (v1(this.node, r, "Start"),
        c => v1(this.node, c, "End"))))
    }
    unmount() {}
}
class i6 extends Pn {
    constructor() {
        super(...arguments),
        this.isActive = !1
    }
    onFocus() {
        let l = !1;
        try {
            l = this.node.current.matches(":focus-visible")
        } catch {
            l = !0
        }
        !l || !this.node.animationState || (this.node.animationState.setActive("whileFocus", !0),
        this.isActive = !0)
    }
    onBlur() {
        !this.isActive || !this.node.animationState || (this.node.animationState.setActive("whileFocus", !1),
        this.isActive = !1)
    }
    mount() {
        this.unmount = Al(xl(this.node.current, "focus", () => this.onFocus()), xl(this.node.current, "blur", () => this.onBlur()))
    }
    unmount() {}
}
function S1(i, l, u) {
    const {props: r} = i;
    if (i.current instanceof HTMLButtonElement && i.current.disabled)
        return;
    i.animationState && r.whileTap && i.animationState.setActive("whileTap", u === "Start");
    const c = "onTap" + (u === "End" ? "" : u)
      , d = r[c];
    d && Ct.postRender( () => d(l, Dl(l)))
}
class l6 extends Pn {
    mount() {
        const {current: l} = this.node;
        l && (this.unmount = _3(l, (u, r) => (S1(this.node, r, "Start"),
        (c, {success: d}) => S1(this.node, c, d ? "End" : "Cancel")), {
            useGlobalTarget: this.node.props.globalTapTarget
        }))
    }
    unmount() {}
}
const gc = new WeakMap
  , kr = new WeakMap
  , s6 = i => {
    const l = gc.get(i.target);
    l && l(i)
}
  , u6 = i => {
    i.forEach(s6)
}
;
function o6({root: i, ...l}) {
    const u = i || document;
    kr.has(u) || kr.set(u, {});
    const r = kr.get(u)
      , c = JSON.stringify(l);
    return r[c] || (r[c] = new IntersectionObserver(u6,{
        root: i,
        ...l
    })),
    r[c]
}
function r6(i, l, u) {
    const r = o6(l);
    return gc.set(i, u),
    r.observe(i),
    () => {
        gc.delete(i),
        r.unobserve(i)
    }
}
const c6 = {
    some: 0,
    all: 1
};
class f6 extends Pn {
    constructor() {
        super(...arguments),
        this.hasEnteredView = !1,
        this.isInView = !1
    }
    startObserver() {
        this.unmount();
        const {viewport: l={}} = this.node.getProps()
          , {root: u, margin: r, amount: c="some", once: d} = l
          , h = {
            root: u ? u.current : void 0,
            rootMargin: r,
            threshold: typeof c == "number" ? c : c6[c]
        }
          , g = p => {
            const {isIntersecting: y} = p;
            if (this.isInView === y || (this.isInView = y,
            d && !y && this.hasEnteredView))
                return;
            y && (this.hasEnteredView = !0),
            this.node.animationState && this.node.animationState.setActive("whileInView", y);
            const {onViewportEnter: v, onViewportLeave: S} = this.node.getProps()
              , M = y ? v : S;
            M && M(p)
        }
        ;
        return r6(this.node.current, h, g)
    }
    mount() {
        this.startObserver()
    }
    update() {
        if (typeof IntersectionObserver > "u")
            return;
        const {props: l, prevProps: u} = this.node;
        ["amount", "margin", "root"].some(h6(l, u)) && this.startObserver()
    }
    unmount() {}
}
function h6({viewport: i={}}, {viewport: l={}}={}) {
    return u => i[u] !== l[u]
}
const d6 = {
    inView: {
        Feature: f6
    },
    tap: {
        Feature: l6
    },
    focus: {
        Feature: i6
    },
    hover: {
        Feature: a6
    }
}
  , m6 = {
    layout: {
        ProjectionNode: ty,
        MeasureLayout: K0
    }
}
  , p6 = {
    ...eS,
    ...d6,
    ...n6,
    ...m6
}
  , kn = g4(p6, N4);
var ey = {
    color: void 0,
    size: void 0,
    className: void 0,
    style: void 0,
    attr: void 0
}
  , T1 = Ta.createContext && Ta.createContext(ey)
  , y6 = ["attr", "size", "title"];
function g6(i, l) {
    if (i == null)
        return {};
    var u = v6(i, l), r, c;
    if (Object.getOwnPropertySymbols) {
        var d = Object.getOwnPropertySymbols(i);
        for (c = 0; c < d.length; c++)
            r = d[c],
            !(l.indexOf(r) >= 0) && Object.prototype.propertyIsEnumerable.call(i, r) && (u[r] = i[r])
    }
    return u
}
function v6(i, l) {
    if (i == null)
        return {};
    var u = {};
    for (var r in i)
        if (Object.prototype.hasOwnProperty.call(i, r)) {
            if (l.indexOf(r) >= 0)
                continue;
            u[r] = i[r]
        }
    return u
}
function iu() {
    return iu = Object.assign ? Object.assign.bind() : function(i) {
        for (var l = 1; l < arguments.length; l++) {
            var u = arguments[l];
            for (var r in u)
                Object.prototype.hasOwnProperty.call(u, r) && (i[r] = u[r])
        }
        return i
    }
    ,
    iu.apply(this, arguments)
}
function b1(i, l) {
    var u = Object.keys(i);
    if (Object.getOwnPropertySymbols) {
        var r = Object.getOwnPropertySymbols(i);
        l && (r = r.filter(function(c) {
            return Object.getOwnPropertyDescriptor(i, c).enumerable
        })),
        u.push.apply(u, r)
    }
    return u
}
function lu(i) {
    for (var l = 1; l < arguments.length; l++) {
        var u = arguments[l] != null ? arguments[l] : {};
        l % 2 ? b1(Object(u), !0).forEach(function(r) {
            S6(i, r, u[r])
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(i, Object.getOwnPropertyDescriptors(u)) : b1(Object(u)).forEach(function(r) {
            Object.defineProperty(i, r, Object.getOwnPropertyDescriptor(u, r))
        })
    }
    return i
}
function S6(i, l, u) {
    return l = T6(l),
    l in i ? Object.defineProperty(i, l, {
        value: u,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : i[l] = u,
    i
}
function T6(i) {
    var l = b6(i, "string");
    return typeof l == "symbol" ? l : l + ""
}
function b6(i, l) {
    if (typeof i != "object" || !i)
        return i;
    var u = i[Symbol.toPrimitive];
    if (u !== void 0) {
        var r = u.call(i, l);
        if (typeof r != "object")
            return r;
        throw new TypeError("@@toPrimitive must return a primitive value.")
    }
    return (l === "string" ? String : Number)(i)
}
function ny(i) {
    return i && i.map( (l, u) => Ta.createElement(l.tag, lu({
        key: u
    }, l.attr), ny(l.child)))
}
function ue(i) {
    return l => Ta.createElement(x6, iu({
        attr: lu({}, i.attr)
    }, l), ny(i.child))
}
function x6(i) {
    var l = u => {
        var {attr: r, size: c, title: d} = i, h = g6(i, y6), g = c || u.size || "1em", p;
        return u.className && (p = u.className),
        i.className && (p = (p ? p + " " : "") + i.className),
        Ta.createElement("svg", iu({
            stroke: "currentColor",
            fill: "currentColor",
            strokeWidth: "0"
        }, u.attr, r, h, {
            className: p,
            style: lu(lu({
                color: i.color || u.color
            }, u.style), i.style),
            height: g,
            width: g,
            xmlns: "http://www.w3.org/2000/svg"
        }), d && Ta.createElement("title", null, d), i.children)
    }
    ;
    return T1 !== void 0 ? Ta.createElement(T1.Consumer, null, u => l(u)) : l(ey)
}
function ay(i) {
    return ue({
        attr: {
            viewBox: "0 0 496 512"
        },
        child: [{
            tag: "path",
            attr: {
                d: "M165.9 397.4c0 2-2.3 3.6-5.2 3.6-3.3.3-5.6-1.3-5.6-3.6 0-2 2.3-3.6 5.2-3.6 3-.3 5.6 1.3 5.6 3.6zm-31.1-4.5c-.7 2 1.3 4.3 4.3 4.9 2.6 1 5.6 0 6.2-2s-1.3-4.3-4.3-5.2c-2.6-.7-5.5.3-6.2 2.3zm44.2-1.7c-2.9.7-4.9 2.6-4.6 4.9.3 2 2.9 3.3 5.9 2.6 2.9-.7 4.9-2.6 4.6-4.6-.3-1.9-3-3.2-5.9-2.9zM244.8 8C106.1 8 0 113.3 0 252c0 110.9 69.8 205.8 169.5 239.2 12.8 2.3 17.3-5.6 17.3-12.1 0-6.2-.3-40.4-.3-61.4 0 0-70 15-84.7-29.8 0 0-11.4-29.1-27.8-36.6 0 0-22.9-15.7 1.6-15.4 0 0 24.9 2 38.6 25.8 21.9 38.6 58.6 27.5 72.9 20.9 2.3-16 8.8-27.1 16-33.7-55.9-6.2-112.3-14.3-112.3-110.5 0-27.5 7.6-41.3 23.6-58.9-2.6-6.5-11.1-33.3 2.6-67.9 20.9-6.5 69 27 69 27 20-5.6 41.5-8.5 62.8-8.5s42.8 2.9 62.8 8.5c0 0 48.1-33.6 69-27 13.7 34.7 5.2 61.4 2.6 67.9 16 17.7 25.8 31.5 25.8 58.9 0 96.5-58.9 104.2-114.8 110.5 9.2 7.9 17 22.9 17 46.4 0 33.7-.3 75.4-.3 83.6 0 6.5 4.6 14.4 17.3 12.1C428.2 457.8 496 362.9 496 252 496 113.3 383.5 8 244.8 8zM97.2 352.9c-1.3 1-1 3.3.7 5.2 1.6 1.6 3.9 2.3 5.2 1 1.3-1 1-3.3-.7-5.2-1.6-1.6-3.9-2.3-5.2-1zm-10.8-8.1c-.7 1.3.3 2.9 2.3 3.9 1.6 1 3.6.7 4.3-.7.7-1.3-.3-2.9-2.3-3.9-2-.6-3.6-.3-4.3.7zm32.4 35.6c-1.6 1.3-1 4.3 1.3 6.2 2.3 2.3 5.2 2.6 6.5 1 1.3-1.3.7-4.3-1.3-6.2-2.2-2.3-5.2-2.6-6.5-1zm-11.4-14.7c-1.6 1-1.6 3.6 0 5.9 1.6 2.3 4.3 3.3 5.6 2.3 1.6-1.3 1.6-3.9 0-6.2-1.4-2.3-4-3.3-5.6-2z"
            },
            child: []
        }]
    })(i)
}
function iy(i) {
    return ue({
        attr: {
            viewBox: "0 0 448 512"
        },
        child: [{
            tag: "path",
            attr: {
                d: "M416 32H31.9C14.3 32 0 46.5 0 64.3v383.4C0 465.5 14.3 480 31.9 480H416c17.6 0 32-14.5 32-32.3V64.3c0-17.8-14.4-32.3-32-32.3zM135.4 416H69V202.2h66.5V416zm-33.2-243c-21.3 0-38.5-17.3-38.5-38.5S80.9 96 102.2 96c21.2 0 38.5 17.3 38.5 38.5 0 21.3-17.2 38.5-38.5 38.5zm282.1 243h-66.4V312c0-24.8-.5-56.7-34.5-56.7-34.6 0-39.9 27-39.9 54.9V416h-66.4V202.2h63.7v29.2h.9c8.9-16.8 30.6-34.5 62.9-34.5 67.2 0 79.7 44.3 79.7 101.9V416z"
            },
            child: []
        }]
    })(i)
}
function A6(i) {
    return ue({
        attr: {
            viewBox: "0 0 512 512"
        },
        child: [{
            tag: "path",
            attr: {
                d: "M418.2 177.2c-5.4-1.8-10.8-3.5-16.2-5.1.9-3.7 1.7-7.4 2.5-11.1 12.3-59.6 4.2-107.5-23.1-123.3-26.3-15.1-69.2.6-112.6 38.4-4.3 3.7-8.5 7.6-12.5 11.5-2.7-2.6-5.5-5.2-8.3-7.7-45.5-40.4-91.1-57.4-118.4-41.5-26.2 15.2-34 60.3-23 116.7 1.1 5.6 2.3 11.1 3.7 16.7-6.4 1.8-12.7 3.8-18.6 5.9C38.3 196.2 0 225.4 0 255.6c0 31.2 40.8 62.5 96.3 81.5 4.5 1.5 9 3 13.6 4.3-1.5 6-2.8 11.9-4 18-10.5 55.5-2.3 99.5 23.9 114.6 27 15.6 72.4-.4 116.6-39.1 3.5-3.1 7-6.3 10.5-9.7 4.4 4.3 9 8.4 13.6 12.4 42.8 36.8 85.1 51.7 111.2 36.6 27-15.6 35.8-62.9 24.4-120.5-.9-4.4-1.9-8.9-3-13.5 3.2-.9 6.3-1.9 9.4-2.9 57.7-19.1 99.5-50 99.5-81.7 0-30.3-39.4-59.7-93.8-78.4zM282.9 92.3c37.2-32.4 71.9-45.1 87.7-36 16.9 9.7 23.4 48.9 12.8 100.4-.7 3.4-1.4 6.7-2.3 10-22.2-5-44.7-8.6-67.3-10.6-13-18.6-27.2-36.4-42.6-53.1 3.9-3.7 7.7-7.2 11.7-10.7zM167.2 307.5c5.1 8.7 10.3 17.4 15.8 25.9-15.6-1.7-31.1-4.2-46.4-7.5 4.4-14.4 9.9-29.3 16.3-44.5 4.6 8.8 9.3 17.5 14.3 26.1zm-30.3-120.3c14.4-3.2 29.7-5.8 45.6-7.8-5.3 8.3-10.5 16.8-15.4 25.4-4.9 8.5-9.7 17.2-14.2 26-6.3-14.9-11.6-29.5-16-43.6zm27.4 68.9c6.6-13.8 13.8-27.3 21.4-40.6s15.8-26.2 24.4-38.9c15-1.1 30.3-1.7 45.9-1.7s31 .6 45.9 1.7c8.5 12.6 16.6 25.5 24.3 38.7s14.9 26.7 21.7 40.4c-6.7 13.8-13.9 27.4-21.6 40.8-7.6 13.3-15.7 26.2-24.2 39-14.9 1.1-30.4 1.6-46.1 1.6s-30.9-.5-45.6-1.4c-8.7-12.7-16.9-25.7-24.6-39s-14.8-26.8-21.5-40.6zm180.6 51.2c5.1-8.8 9.9-17.7 14.6-26.7 6.4 14.5 12 29.2 16.9 44.3-15.5 3.5-31.2 6.2-47 8 5.4-8.4 10.5-17 15.5-25.6zm14.4-76.5c-4.7-8.8-9.5-17.6-14.5-26.2-4.9-8.5-10-16.9-15.3-25.2 16.1 2 31.5 4.7 45.9 8-4.6 14.8-10 29.2-16.1 43.4zM256.2 118.3c10.5 11.4 20.4 23.4 29.6 35.8-19.8-.9-39.7-.9-59.5 0 9.8-12.9 19.9-24.9 29.9-35.8zM140.2 57c16.8-9.8 54.1 4.2 93.4 39 2.5 2.2 5 4.6 7.6 7-15.5 16.7-29.8 34.5-42.9 53.1-22.6 2-45 5.5-67.2 10.4-1.3-5.1-2.4-10.3-3.5-15.5-9.4-48.4-3.2-84.9 12.6-94zm-24.5 263.6c-4.2-1.2-8.3-2.5-12.4-3.9-21.3-6.7-45.5-17.3-63-31.2-10.1-7-16.9-17.8-18.8-29.9 0-18.3 31.6-41.7 77.2-57.6 5.7-2 11.5-3.8 17.3-5.5 6.8 21.7 15 43 24.5 63.6-9.6 20.9-17.9 42.5-24.8 64.5zm116.6 98c-16.5 15.1-35.6 27.1-56.4 35.3-11.1 5.3-23.9 5.8-35.3 1.3-15.9-9.2-22.5-44.5-13.5-92 1.1-5.6 2.3-11.2 3.7-16.7 22.4 4.8 45 8.1 67.9 9.8 13.2 18.7 27.7 36.6 43.2 53.4-3.2 3.1-6.4 6.1-9.6 8.9zm24.5-24.3c-10.2-11-20.4-23.2-30.3-36.3 9.6.4 19.5.6 29.5.6 10.3 0 20.4-.2 30.4-.7-9.2 12.7-19.1 24.8-29.6 36.4zm130.7 30c-.9 12.2-6.9 23.6-16.5 31.3-15.9 9.2-49.8-2.8-86.4-34.2-4.2-3.6-8.4-7.5-12.7-11.5 15.3-16.9 29.4-34.8 42.2-53.6 22.9-1.9 45.7-5.4 68.2-10.5 1 4.1 1.9 8.2 2.7 12.2 4.9 21.6 5.7 44.1 2.5 66.3zm18.2-107.5c-2.8.9-5.6 1.8-8.5 2.6-7-21.8-15.6-43.1-25.5-63.8 9.6-20.4 17.7-41.4 24.5-62.9 5.2 1.5 10.2 3.1 15 4.7 46.6 16 79.3 39.8 79.3 58 0 19.6-34.9 44.9-84.8 61.4zm-149.7-15c25.3 0 45.8-20.5 45.8-45.8s-20.5-45.8-45.8-45.8c-25.3 0-45.8 20.5-45.8 45.8s20.5 45.8 45.8 45.8z"
            },
            child: []
        }]
    })(i)
}
function E6(i) {
    return ue({
        attr: {
            viewBox: "0 0 448 512"
        },
        child: [{
            tag: "path",
            attr: {
                d: "M16 132h416c8.837 0 16-7.163 16-16V76c0-8.837-7.163-16-16-16H16C7.163 60 0 67.163 0 76v40c0 8.837 7.163 16 16 16zm0 160h416c8.837 0 16-7.163 16-16v-40c0-8.837-7.163-16-16-16H16c-8.837 0-16 7.163-16 16v40c0 8.837 7.163 16 16 16zm0 160h416c8.837 0 16-7.163 16-16v-40c0-8.837-7.163-16-16-16H16c-8.837 0-16 7.163-16 16v40c0 8.837 7.163 16 16 16z"
            },
            child: []
        }]
    })(i)
}
function M6(i) {
    return ue({
        attr: {
            viewBox: "0 0 512 512"
        },
        child: [{
            tag: "path",
            attr: {
                d: "M320 336c0 8.84-7.16 16-16 16h-96c-8.84 0-16-7.16-16-16v-48H0v144c0 25.6 22.4 48 48 48h416c25.6 0 48-22.4 48-48V288H320v48zm144-208h-80V80c0-25.6-22.4-48-48-48H176c-25.6 0-48 22.4-48 48v48H48c-25.6 0-48 22.4-48 48v80h512v-80c0-25.6-22.4-48-48-48zm-144 0H192V96h128v32z"
            },
            child: []
        }]
    })(i)
}
function D6(i) {
    return ue({
        attr: {
            viewBox: "0 0 448 512"
        },
        child: [{
            tag: "path",
            attr: {
                d: "M0 464c0 26.5 21.5 48 48 48h352c26.5 0 48-21.5 48-48V192H0v272zm320-196c0-6.6 5.4-12 12-12h40c6.6 0 12 5.4 12 12v40c0 6.6-5.4 12-12 12h-40c-6.6 0-12-5.4-12-12v-40zm0 128c0-6.6 5.4-12 12-12h40c6.6 0 12 5.4 12 12v40c0 6.6-5.4 12-12 12h-40c-6.6 0-12-5.4-12-12v-40zM192 268c0-6.6 5.4-12 12-12h40c6.6 0 12 5.4 12 12v40c0 6.6-5.4 12-12 12h-40c-6.6 0-12-5.4-12-12v-40zm0 128c0-6.6 5.4-12 12-12h40c6.6 0 12 5.4 12 12v40c0 6.6-5.4 12-12 12h-40c-6.6 0-12-5.4-12-12v-40zM64 268c0-6.6 5.4-12 12-12h40c6.6 0 12 5.4 12 12v40c0 6.6-5.4 12-12 12H76c-6.6 0-12-5.4-12-12v-40zm0 128c0-6.6 5.4-12 12-12h40c6.6 0 12 5.4 12 12v40c0 6.6-5.4 12-12 12H76c-6.6 0-12-5.4-12-12v-40zM400 64h-48V16c0-8.8-7.2-16-16-16h-32c-8.8 0-16 7.2-16 16v48H160V16c0-8.8-7.2-16-16-16h-32c-8.8 0-16 7.2-16 16v48H48C21.5 64 0 85.5 0 112v48h448v-48c0-26.5-21.5-48-48-48z"
            },
            child: []
        }]
    })(i)
}
function z6(i) {
    return ue({
        attr: {
            viewBox: "0 0 640 512"
        },
        child: [{
            tag: "path",
            attr: {
                d: "M278.9 511.5l-61-17.7c-6.4-1.8-10-8.5-8.2-14.9L346.2 8.7c1.8-6.4 8.5-10 14.9-8.2l61 17.7c6.4 1.8 10 8.5 8.2 14.9L293.8 503.3c-1.9 6.4-8.5 10.1-14.9 8.2zm-114-112.2l43.5-46.4c4.6-4.9 4.3-12.7-.8-17.2L117 256l90.6-79.7c5.1-4.5 5.5-12.3.8-17.2l-43.5-46.4c-4.5-4.8-12.1-5.1-17-.5L3.8 247.2c-5.1 4.7-5.1 12.8 0 17.5l144.1 135.1c4.9 4.6 12.5 4.4 17-.5zm327.2.6l144.1-135.1c5.1-4.7 5.1-12.8 0-17.5L492.1 112.1c-4.8-4.5-12.4-4.3-17 .5L431.6 159c-4.6 4.9-4.3 12.7.8 17.2L523 256l-90.6 79.7c-5.1 4.5-5.5 12.3-.8 17.2l43.5 46.4c4.5 4.9 12.1 5.1 17 .6z"
            },
            child: []
        }]
    })(i)
}
function C6(i) {
    return ue({
        attr: {
            viewBox: "0 0 512 512"
        },
        child: [{
            tag: "path",
            attr: {
                d: "M502.3 190.8c3.9-3.1 9.7-.2 9.7 4.7V400c0 26.5-21.5 48-48 48H48c-26.5 0-48-21.5-48-48V195.6c0-5 5.7-7.8 9.7-4.7 22.4 17.4 52.1 39.5 154.1 113.6 21.1 15.4 56.7 47.8 92.2 47.6 35.7.3 72-32.8 92.3-47.6 102-74.1 131.6-96.3 154-113.7zM256 320c23.2.4 56.6-29.2 73.4-41.4 132.7-96.3 142.8-104.7 173.4-128.7 5.8-4.5 9.2-11.5 9.2-18.9v-19c0-26.5-21.5-48-48-48H48C21.5 64 0 85.5 0 112v19c0 7.4 3.4 14.3 9.2 18.9 30.6 23.9 40.7 32.4 173.4 128.7 16.8 12.2 50.2 41.8 73.4 41.4z"
            },
            child: []
        }]
    })(i)
}
function O6(i) {
    return ue({
        attr: {
            viewBox: "0 0 640 512"
        },
        child: [{
            tag: "path",
            attr: {
                d: "M255.03 261.65c6.25 6.25 16.38 6.25 22.63 0l11.31-11.31c6.25-6.25 6.25-16.38 0-22.63L253.25 192l35.71-35.72c6.25-6.25 6.25-16.38 0-22.63l-11.31-11.31c-6.25-6.25-16.38-6.25-22.63 0l-58.34 58.34c-6.25 6.25-6.25 16.38 0 22.63l58.35 58.34zm96.01-11.3l11.31 11.31c6.25 6.25 16.38 6.25 22.63 0l58.34-58.34c6.25-6.25 6.25-16.38 0-22.63l-58.34-58.34c-6.25-6.25-16.38-6.25-22.63 0l-11.31 11.31c-6.25 6.25-6.25 16.38 0 22.63L386.75 192l-35.71 35.72c-6.25 6.25-6.25 16.38 0 22.63zM624 416H381.54c-.74 19.81-14.71 32-32.74 32H288c-18.69 0-33.02-17.47-32.77-32H16c-8.8 0-16 7.2-16 16v16c0 35.2 28.8 64 64 64h512c35.2 0 64-28.8 64-64v-16c0-8.8-7.2-16-16-16zM576 48c0-26.4-21.6-48-48-48H112C85.6 0 64 21.6 64 48v336h512V48zm-64 272H128V64h384v256z"
            },
            child: []
        }]
    })(i)
}
function N6(i) {
    return ue({
        attr: {
            viewBox: "0 0 512 512"
        },
        child: [{
            tag: "path",
            attr: {
                d: "M12.41 148.02l232.94 105.67c6.8 3.09 14.49 3.09 21.29 0l232.94-105.67c16.55-7.51 16.55-32.52 0-40.03L266.65 2.31a25.607 25.607 0 0 0-21.29 0L12.41 107.98c-16.55 7.51-16.55 32.53 0 40.04zm487.18 88.28l-58.09-26.33-161.64 73.27c-7.56 3.43-15.59 5.17-23.86 5.17s-16.29-1.74-23.86-5.17L70.51 209.97l-58.1 26.33c-16.55 7.5-16.55 32.5 0 40l232.94 105.59c6.8 3.08 14.49 3.08 21.29 0L499.59 276.3c16.55-7.5 16.55-32.5 0-40zm0 127.8l-57.87-26.23-161.86 73.37c-7.56 3.43-15.59 5.17-23.86 5.17s-16.29-1.74-23.86-5.17L70.29 337.87 12.41 364.1c-16.55 7.5-16.55 32.5 0 40l232.94 105.59c6.8 3.08 14.49 3.08 21.29 0L499.59 404.1c16.55-7.5 16.55-32.5 0-40z"
            },
            child: []
        }]
    })(i)
}
function R6(i) {
    return ue({
        attr: {
            viewBox: "0 0 320 512"
        },
        child: [{
            tag: "path",
            attr: {
                d: "M272 0H48C21.5 0 0 21.5 0 48v416c0 26.5 21.5 48 48 48h224c26.5 0 48-21.5 48-48V48c0-26.5-21.5-48-48-48zM160 480c-17.7 0-32-14.3-32-32s14.3-32 32-32 32 14.3 32 32-14.3 32-32 32zm112-108c0 6.6-5.4 12-12 12H60c-6.6 0-12-5.4-12-12V60c0-6.6 5.4-12 12-12h200c6.6 0 12 5.4 12 12v312z"
            },
            child: []
        }]
    })(i)
}
function ly(i) {
    return ue({
        attr: {
            viewBox: "0 0 512 512"
        },
        child: [{
            tag: "path",
            attr: {
                d: "M204.3 5C104.9 24.4 24.8 104.3 5.2 203.4c-37 187 131.7 326.4 258.8 306.7 41.2-6.4 61.4-54.6 42.5-91.7-23.1-45.4 9.9-98.4 60.9-98.4h79.7c35.8 0 64.8-29.6 64.9-65.3C511.5 97.1 368.1-26.9 204.3 5zM96 320c-17.7 0-32-14.3-32-32s14.3-32 32-32 32 14.3 32 32-14.3 32-32 32zm32-128c-17.7 0-32-14.3-32-32s14.3-32 32-32 32 14.3 32 32-14.3 32-32 32zm128-64c-17.7 0-32-14.3-32-32s14.3-32 32-32 32 14.3 32 32-14.3 32-32 32zm128 64c-17.7 0-32-14.3-32-32s14.3-32 32-32 32 14.3 32 32-14.3 32-32 32z"
            },
            child: []
        }]
    })(i)
}
function j6(i) {
    return ue({
        attr: {
            viewBox: "0 0 512 512"
        },
        child: [{
            tag: "path",
            attr: {
                d: "M493.4 24.6l-104-24c-11.3-2.6-22.9 3.3-27.5 13.9l-48 112c-4.2 9.8-1.4 21.3 6.9 28l60.6 49.6c-36 76.7-98.9 140.5-177.2 177.2l-49.6-60.6c-6.8-8.3-18.2-11.1-28-6.9l-112 48C3.9 366.5-2 378.1.6 389.4l24 104C27.1 504.2 36.7 512 48 512c256.1 0 464-207.5 464-464 0-11.2-7.7-20.9-18.6-23.4z"
            },
            child: []
        }]
    })(i)
}
function V6(i) {
    return ue({
        attr: {
            viewBox: "0 0 352 512"
        },
        child: [{
            tag: "path",
            attr: {
                d: "M242.72 256l100.07-100.07c12.28-12.28 12.28-32.19 0-44.48l-22.24-22.24c-12.28-12.28-32.19-12.28-44.48 0L176 189.28 75.93 89.21c-12.28-12.28-32.19-12.28-44.48 0L9.21 111.45c-12.28 12.28-12.28 32.19 0 44.48L109.28 256 9.21 356.07c-12.28 12.28-12.28 32.19 0 44.48l22.24 22.24c12.28 12.28 32.2 12.28 44.48 0L176 322.72l100.07 100.07c12.28 12.28 32.2 12.28 44.48 0l22.24-22.24c12.28-12.28 12.28-32.19 0-44.48L242.72 256z"
            },
            child: []
        }]
    })(i)
}
function _6(i) {
    return ue({
        attr: {
            role: "img",
            viewBox: "0 0 24 24"
        },
        child: [{
            tag: "path",
            attr: {
                d: "M24 22.525H0l12-21.05 12 21.05z"
            },
            child: []
        }]
    })(i)
}
const ke = {
    name: "Rana Muhammad Abdur Rehman",
    email: "contact.rehman8972@gmail.com",
    phone: "07487687757",
    linkedin: "https://www.linkedin.com/in/rana-abdur-rehman-54255a378",
    github: "https://github.com/rehman1248"
}
  , U6 = [{
    company: "DevDen",
    role: "Frontend Developer",
    duration: "Jan 2024 - Present",
    description: ["Leading frontend initiatives and collaborating with cross-functional teams to deliver scalable React applications.", "Optimizing web performance, achieving a 30% reduction in load times through code splitting and asset optimization.", "Designing and implementing RESTful API integrations and managing complex global state with Redux Toolkit."]
}, {
    company: "Techloset",
    role: "Frontend Developer",
    duration: "Jan 2022 - Dec 2023",
    description: ["Developed responsive UI components and pages using React, HTML5, and Tailwind CSS.", "Translated complex Figma designs into pixel-perfect, interactive frontend code.", "Collaborated on debugging and fixing UI/UX issues, ensuring cross-browser compatibility and smooth user experiences."]
}]
  , B6 = [{
    title: "Modern E-Commerce Dashboard",
    tech: ["React", "Redux", "Tailwind CSS", "Chart.js"],
    icon: A.jsx(O6, {}),
    points: ["Developed a comprehensive admin dashboard for managing products, orders, and users.", "Implemented real-time data visualization using Chart.js to track sales trends and user analytics.", "Utilized Redux Toolkit for efficient global state management and API caching."]
}, {
    title: "Social Media App",
    tech: ["React", "Firebase", "Context API", "SASS"],
    icon: A.jsx(R6, {}),
    points: ["Built a full-featured social media platform with real-time posting, liking, and commenting capabilities.", "Integrated Firebase Authentication and Firestore for secure user management and data storage.", "Implemented dark mode and responsive layouts for a native-app-like experience on mobile devices."]
}, {
    title: "Task Management System",
    tech: ["React", "TypeScript", "DnD", "Material UI"],
    icon: A.jsx(z6, {}),
    points: ["Created a Kanban-style task board with drag-and-drop functionality using React Beautiful DnD.", "Leveraged TypeScript for type safety and improved developer experience.", "Designed a clean, intuitive interface using Material UI components."]
}, {
    title: "Creative Portfolio Template",
    tech: ["React", "Framer Motion", "Three.js"],
    icon: A.jsx(ly, {}),
    points: ["Designed and developed a highly interactive portfolio template with complex 3D animations.", "Used Framer Motion for page transitions and scroll-triggered effects.", "Optimized 3D assets to ensure high performance across varied hardware."]
}]
  , L6 = "/assets/profile-C7sOt-f_.png"
  , H6 = () => A.jsx("section", {
    className: "hero-section",
    id: "home",
    children: A.jsxs("div", {
        className: "hero-container",
        children: [A.jsx("div", {
            className: "hero-content",
            children: A.jsxs(kn.div, {
                initial: {
                    opacity: 0,
                    y: 30
                },
                animate: {
                    opacity: 1,
                    y: 0
                },
                transition: {
                    duration: .8
                },
                children: [A.jsxs("h2", {
                    className: "hero-subtitle",
                    children: [A.jsx("span", {
                        className: "line"
                    }), " SYSTEM ONLINE"]
                }), A.jsxs("h1", {
                    className: "hero-title",
                    children: ["FRONTEND ", A.jsx("br", {}), A.jsx("span", {
                        className: "text-gradient",
                        children: "DEVELOPER"
                    })]
                }), A.jsxs("p", {
                    className: "hero-bio",
                    children: ["Crafting immersive web experiences and scalable user interfaces. Specialized in ", A.jsx("span", {
                        className: "highlight",
                        children: "React"
                    }), ", ", A.jsx("span", {
                        className: "highlight",
                        children: "Modern UI/UX"
                    }), ", and ", A.jsx("span", {
                        className: "highlight",
                        children: "Frontend Architecture"
                    }), "."]
                }), A.jsxs("div", {
                    className: "hero-cta",
                    children: [A.jsx("a", {
                        href: "#projects",
                        className: "btn btn-filled",
                        children: "View Projects"
                    }), A.jsx("a", {
                        href: "#contact",
                        className: "btn btn-outlined",
                        children: "Contact Me"
                    })]
                })]
            })
        }), A.jsx(kn.div, {
            className: "hero-visual",
            initial: {
                opacity: 0,
                x: 30
            },
            animate: {
                opacity: 1,
                x: 0
            },
            transition: {
                duration: .8,
                delay: .2
            },
            children: A.jsxs("div", {
                className: "stats-card",
                children: [A.jsxs("div", {
                    className: "card-top",
                    children: [A.jsx("img", {
                        src: L6,
                        alt: "Operator",
                        className: "operator-avatar"
                    }), A.jsxs("div", {
                        className: "operator-status",
                        children: [A.jsx("h3", {
                            children: ke.name
                        }), A.jsxs("div", {
                            className: "status-indicator",
                            children: [A.jsx("span", {
                                className: "blink"
                            }), " AVAILABLE FOR HIRE"]
                        })]
                    })]
                }), A.jsxs("div", {
                    className: "card-stats",
                    children: [A.jsxs("div", {
                        className: "stat-row",
                        children: [A.jsx("span", {
                            children: "EXP_LEVEL"
                        }), A.jsx("span", {
                            className: "stat-val",
                            children: "SENIOR"
                        })]
                    }), A.jsxs("div", {
                        className: "stat-row",
                        children: [A.jsx("span", {
                            children: "STACK"
                        }), A.jsx("span", {
                            className: "stat-val",
                            children: "REACT.JS"
                        })]
                    }), A.jsxs("div", {
                        className: "stat-row",
                        children: [A.jsx("span", {
                            children: "SPECIALTY"
                        }), A.jsx("span", {
                            className: "stat-val",
                            children: "UI/UX"
                        })]
                    })]
                }), A.jsx("div", {
                    className: "card-footer",
                    children: A.jsxs("div", {
                        className: "hero-socials",
                        children: [A.jsx("a", {
                            href: ke.linkedin,
                            target: "_blank",
                            rel: "noopener noreferrer",
                            className: "social-icon",
                            children: A.jsx(iy, {})
                        }), A.jsx("a", {
                            href: ke.github,
                            target: "_blank",
                            rel: "noopener noreferrer",
                            className: "social-icon",
                            children: A.jsx(ay, {})
                        })]
                    })
                })]
            })
        })]
    })
})
  , w6 = () => A.jsx("section", {
    id: "experience",
    className: "experience-section",
    children: A.jsxs("div", {
        className: "container",
        children: [A.jsxs("div", {
            className: "section-header-wrapper",
            children: [A.jsx("h2", {
                className: "section-title",
                children: "Professional Journey"
            }), A.jsxs("div", {
                className: "service-status-bar",
                children: [A.jsxs("div", {
                    className: "status-indicator",
                    children: [A.jsx("span", {
                        className: "blink-dot"
                    }), A.jsx("span", {
                        className: "status-text",
                        children: "OPERATIONAL SINCE 2022"
                    })]
                }), A.jsx("div", {
                    className: "service-marquee-container",
                    children: A.jsxs("div", {
                        className: "service-marquee-content",
                        children: [A.jsx("span", {
                            children: "FRONTEND ARCHITECTURE"
                        }), A.jsx("span", {
                            className: "separator",
                            children: "///"
                        }), A.jsx("span", {
                            children: "UI/UX DESIGN"
                        }), A.jsx("span", {
                            className: "separator",
                            children: "///"
                        }), A.jsx("span", {
                            children: "REACT DEVELOPMENT"
                        }), A.jsx("span", {
                            className: "separator",
                            children: "///"
                        }), A.jsx("span", {
                            children: "WEB PERFORMANCE"
                        }), A.jsx("span", {
                            className: "separator",
                            children: "///"
                        }), A.jsx("span", {
                            children: "ACCESSIBILITY"
                        }), A.jsx("span", {
                            className: "separator",
                            children: "///"
                        }), A.jsx("span", {
                            children: "RESPONSIVE DESIGN"
                        }), A.jsx("span", {
                            className: "separator",
                            children: "///"
                        }), A.jsx("span", {
                            children: "FRONTEND ARCHITECTURE"
                        }), A.jsx("span", {
                            className: "separator",
                            children: "///"
                        }), A.jsx("span", {
                            children: "UI/UX DESIGN"
                        }), A.jsx("span", {
                            className: "separator",
                            children: "///"
                        }), A.jsx("span", {
                            children: "REACT DEVELOPMENT"
                        }), A.jsx("span", {
                            className: "separator",
                            children: "///"
                        }), A.jsx("span", {
                            children: "WEB PERFORMANCE"
                        }), A.jsx("span", {
                            className: "separator",
                            children: "///"
                        }), A.jsx("span", {
                            children: "ACCESSIBILITY"
                        }), A.jsx("span", {
                            className: "separator",
                            children: "///"
                        }), A.jsx("span", {
                            children: "RESPONSIVE DESIGN"
                        }), A.jsx("span", {
                            className: "separator",
                            children: "///"
                        })]
                    })
                })]
            })]
        }), A.jsxs("div", {
            className: "timeline-container",
            children: [A.jsx("div", {
                className: "timeline-spine"
            }), U6.map( (i, l) => A.jsxs(kn.div, {
                className: `timeline-node ${l % 2 === 0 ? "left" : "right"}`,
                initial: {
                    opacity: 0,
                    y: 50
                },
                whileInView: {
                    opacity: 1,
                    y: 0
                },
                viewport: {
                    once: !0,
                    margin: "-100px"
                },
                transition: {
                    duration: .6,
                    delay: l * .1
                },
                children: [A.jsx("div", {
                    className: "timeline-marker",
                    children: A.jsx("div", {
                        className: "hex-inner"
                    })
                }), A.jsxs(kn.div, {
                    className: "company-card",
                    whileHover: {
                        scale: 1.02
                    },
                    transition: {
                        type: "spring",
                        stiffness: 300
                    },
                    children: [A.jsx("div", {
                        className: "card-glare"
                    }), A.jsxs("div", {
                        className: "card-header",
                        children: [A.jsxs("div", {
                            className: "header-content",
                            children: [A.jsx("h3", {
                                className: "role-title",
                                children: i.role
                            }), A.jsxs("span", {
                                className: "company-badge",
                                children: [A.jsx(M6, {
                                    className: "icon-sm"
                                }), " ", i.company]
                            })]
                        }), A.jsxs("div", {
                            className: "timestamp-badge",
                            children: [A.jsx(D6, {
                                className: "icon-xs"
                            }), A.jsx("span", {
                                children: i.duration
                            })]
                        })]
                    }), A.jsx("div", {
                        className: "card-body",
                        children: A.jsx("ul", {
                            className: "sys-logs",
                            children: i.description.map( (u, r) => A.jsxs("li", {
                                children: [A.jsx("span", {
                                    className: "log-bullet",
                                    children: ">"
                                }), u]
                            }, r))
                        })
                    }), A.jsx("div", {
                        className: "hud-corner top-left"
                    }), A.jsx("div", {
                        className: "hud-corner bottom-right"
                    }), A.jsx("div", {
                        className: "scan-line"
                    })]
                })]
            }, l))]
        })]
    })
})
  , Y6 = () => {
    const [i,l] = tt.useState(null);
    return A.jsx("section", {
        id: "projects",
        className: "projects-section",
        children: A.jsxs("div", {
            className: "section-container",
            children: [A.jsx("h2", {
                className: "section-title",
                children: "DEPLOYED PROTOCOLS"
            }), A.jsx("div", {
                className: "projects-grid",
                children: B6.map( (u, r) => A.jsxs(kn.div, {
                    className: "project-card",
                    initial: {
                        opacity: 0,
                        y: 30
                    },
                    whileInView: {
                        opacity: 1,
                        y: 0
                    },
                    transition: {
                        duration: .5,
                        delay: r * .1
                    },
                    viewport: {
                        once: !0
                    },
                    children: [A.jsx("div", {
                        className: "card-glass"
                    }), A.jsxs("div", {
                        className: "project-header",
                        children: [A.jsx("span", {
                            className: "project-icon-wrapper",
                            children: u.icon
                        }), A.jsx("h3", {
                            className: "project-title",
                            children: u.title
                        })]
                    }), A.jsx("ul", {
                        className: "project-summary",
                        children: u.points && u.points.slice(0, 2).map( (c, d) => A.jsx("li", {
                            children: c
                        }, d))
                    }), A.jsx("div", {
                        className: "project-tech-grid",
                        children: u.tech.map( (c, d) => A.jsx("span", {
                            className: "tech-chip",
                            children: c
                        }, d))
                    }), A.jsx("div", {
                        className: "card-glow"
                    })]
                }, r))
            })]
        })
    })
}
  , q6 = [{
    category: "Core Stack",
    icon: A.jsx(A6, {}),
    skills: [{
        name: "React 19",
        level: 98
    }, {
        name: "Next.js 15",
        level: 95
    }, {
        name: "TypeScript",
        level: 90
    }]
}, {
    category: "Styling & UI",
    icon: A.jsx(ly, {}),
    skills: [{
        name: "Tailwind CSS",
        level: 98
    }, {
        name: "Framer Motion",
        level: 92
    }, {
        name: "CSS Modules",
        level: 95
    }]
}, {
    category: "State Management",
    icon: A.jsx(N6, {}),
    skills: [{
        name: "Redux Toolkit",
        level: 88
    }, {
        name: "Zustand",
        level: 90
    }, {
        name: "Context API",
        level: 96
    }]
}, {
    category: "Tools & Deploy",
    icon: A.jsx(_6, {}),
    skills: [{
        name: "Git / GitHub",
        level: 95
    }, {
        name: "Vercel CI/CD",
        level: 92
    }, {
        name: "Figma",
        level: 85
    }]
}]
  , G6 = () => A.jsx("section", {
    className: "education-section",
    children: A.jsxs("div", {
        className: "section-container",
        children: [A.jsx("h2", {
            className: "section-title",
            children: "TECHNICAL ARENA"
        }), A.jsx("div", {
            className: "arsenal-grid",
            children: q6.map( (i, l) => A.jsxs(kn.div, {
                className: "arsenal-card",
                initial: {
                    opacity: 0,
                    y: 20
                },
                whileInView: {
                    opacity: 1,
                    y: 0
                },
                transition: {
                    delay: l * .1
                },
                viewport: {
                    once: !0
                },
                children: [A.jsxs("div", {
                    className: "arsenal-header",
                    children: [A.jsx("span", {
                        className: "arsenal-icon",
                        children: i.icon
                    }), A.jsx("h3", {
                        children: i.category
                    })]
                }), A.jsx("div", {
                    className: "arsenal-list",
                    children: i.skills.map( (u, r) => A.jsxs("div", {
                        className: "skill-unit",
                        children: [A.jsxs("div", {
                            className: "skill-meta",
                            children: [A.jsx("span", {
                                className: "skill-name",
                                children: u.name
                            }), A.jsxs("span", {
                                className: "skill-lvl",
                                children: [u.level, "%"]
                            })]
                        }), A.jsx("div", {
                            className: "skill-track",
                            children: A.jsx(kn.div, {
                                className: "skill-bar-fill",
                                initial: {
                                    width: 0
                                },
                                whileInView: {
                                    width: `${u.level}%`
                                },
                                transition: {
                                    duration: 1,
                                    delay: .2
                                }
                            })
                        })]
                    }, r))
                })]
            }, l))
        })]
    })
})
  , X6 = () => A.jsx("section", {
    id: "contact",
    className: "contact-section",
    children: A.jsxs("div", {
        className: "container contact-container",
        children: [A.jsxs("div", {
            className: "comm-header",
            children: [A.jsxs("div", {
                className: "comm-status",
                children: [A.jsx("span", {
                    className: "blink-green",
                    children: "●"
                }), " SYSTEM ONLINE"]
            }), A.jsx("div", {
                className: "encryption",
                children: "ENCRYPTION: AES-256"
            })]
        }), A.jsx("h2", {
            className: "section-title glitch-text",
            "data-text": "Get In Touch",
            children: "Get In Touch"
        }), A.jsxs("p", {
            className: "contact-text",
            children: [A.jsx("span", {
                className: "prefix",
                children: ">>"
            }), " Initializing connection protocol... ", A.jsx("br", {}), "I am currently open for new opportunities and collaborations. Whether you have a question or just want to establish a link, my inbox is open."]
        }), A.jsxs("div", {
            className: "signal-bars",
            children: [A.jsx("div", {
                className: "bar b1"
            }), A.jsx("div", {
                className: "bar b2"
            }), A.jsx("div", {
                className: "bar b3"
            }), A.jsx("div", {
                className: "bar b4"
            }), A.jsx("div", {
                className: "bar b5"
            })]
        }), A.jsxs("div", {
            className: "contact-actions",
            children: [A.jsxs("div", {
                className: "contact-links",
                children: [A.jsx("a", {
                    href: `mailto:${ke.email}`,
                    className: "contact-item hex-btn",
                    children: A.jsxs("span", {
                        className: "btn-content",
                        children: [A.jsx(C6, {}), " ", ke.email]
                    })
                }), A.jsx("span", {
                    className: "contact-item hex-btn",
                    children: A.jsxs("span", {
                        className: "btn-content",
                        children: [A.jsx(j6, {}), " ", ke.phone]
                    })
                })]
            }), A.jsxs("a", {
                href: `mailto:${ke.email}`,
                className: "big-btn initiate-btn",
                children: [A.jsx("span", {
                    className: "btn-text",
                    children: "INITIATE TRANSMISSION"
                }), A.jsx("div", {
                    className: "btn-glare"
                })]
            })]
        }), A.jsxs("footer", {
            className: "footer",
            children: [A.jsxs("div", {
                className: "social-links",
                children: [A.jsx("a", {
                    href: ke.github,
                    target: "_blank",
                    rel: "noopener noreferrer",
                    className: "social-hex",
                    children: A.jsx(ay, {})
                }), A.jsx("a", {
                    href: ke.linkedin,
                    target: "_blank",
                    rel: "noopener noreferrer",
                    className: "social-hex",
                    children: A.jsx(iy, {})
                })]
            }), A.jsxs("div", {
                className: "system-signature",
                children: [A.jsx("p", {
                    children: "DESIGNED & BUILT BY"
                }), A.jsx("p", {
                    className: "scanner-text",
                    children: ke.name
                })]
            })]
        })]
    })
})
  , Q6 = () => {
    const [i,l] = tt.useState(!1)
      , [u,r] = tt.useState(!1);
    tt.useEffect( () => {
        const d = () => {
            r(window.scrollY > 50)
        }
        ;
        return window.addEventListener("scroll", d),
        () => window.removeEventListener("scroll", d)
    }
    , []);
    const c = [{
        name: "About",
        href: "#about"
    }, {
        name: "Experience",
        href: "#experience"
    }, {
        name: "Projects",
        href: "#projects"
    }, {
        name: "Contact",
        href: "#contact"
    }];
    return A.jsx(kn.nav, {
        className: `navbar ${u ? "scrolled" : ""}`,
        initial: {
            y: -100
        },
        animate: {
            y: 0
        },
        transition: {
            duration: .5
        },
        children: A.jsxs("div", {
            className: "container nav-container",
            children: [A.jsxs("a", {
                href: "#",
                className: "logo",
                children: ["RR", A.jsx("span", {
                    className: "dot",
                    children: "."
                })]
            }), A.jsx("div", {
                className: "desktop-menu",
                children: c.map(d => A.jsx("a", {
                    href: d.href,
                    className: "nav-link",
                    children: d.name
                }, d.name))
            }), A.jsx("div", {
                className: "mobile-toggle",
                onClick: () => l(!i),
                children: i ? A.jsx(V6, {}) : A.jsx(E6, {})
            }), i && A.jsx("div", {
                className: "mobile-menu",
                children: c.map(d => A.jsx("a", {
                    href: d.href,
                    className: "mobile-link",
                    onClick: () => l(!1),
                    children: d.name
                }, d.name))
            })]
        })
    })
}
;
function Z6() {
    return A.jsxs("div", {
        className: "app-container",
        children: [A.jsx(Q6, {}), A.jsx(H6, {}), A.jsx(G6, {}), A.jsx(w6, {}), A.jsx(Y6, {}), A.jsx(X6, {})]
    })
}
wv.createRoot(document.getElementById("root")).render(A.jsx(tt.StrictMode, {
    children: A.jsx(Z6, {})
}));
