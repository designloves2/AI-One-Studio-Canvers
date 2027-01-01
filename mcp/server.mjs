const __ls = new Map(); globalThis.localStorage ??= { getItem: (k) => __ls.get(k) ?? null, setItem: (k, v) => __ls.set(k, String(v)), removeItem: (k) => __ls.delete(k) };
import { createRequire as __cr } from 'node:module'; const require = __cr(import.meta.url);
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __esm = (fn, res) => function __init() {
  return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
};
var __commonJS = (cb, mod2) => function __require() {
  return mod2 || (0, cb[__getOwnPropNames(cb)[0]])((mod2 = { exports: {} }).exports, mod2), mod2.exports;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod2, isNodeMode, target) => (target = mod2 != null ? __create(__getProtoOf(mod2)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod2 || !mod2.__esModule ? __defProp(target, "default", { value: mod2, enumerable: true }) : target,
  mod2
));

// node_modules/zustand/esm/vanilla.mjs
var createStoreImpl, createStore;
var init_vanilla = __esm({
  "node_modules/zustand/esm/vanilla.mjs"() {
    createStoreImpl = (createState) => {
      let state;
      const listeners3 = /* @__PURE__ */ new Set();
      const setState = (partial, replace) => {
        const nextState = typeof partial === "function" ? partial(state) : partial;
        if (!Object.is(nextState, state)) {
          const previousState = state;
          state = (replace != null ? replace : typeof nextState !== "object" || nextState === null) ? nextState : Object.assign({}, state, nextState);
          listeners3.forEach((listener) => listener(state, previousState));
        }
      };
      const getState = () => state;
      const getInitialState = () => initialState;
      const subscribe = (listener) => {
        listeners3.add(listener);
        return () => listeners3.delete(listener);
      };
      const api = { setState, getState, getInitialState, subscribe };
      const initialState = state = createState(setState, getState, api);
      return api;
    };
    createStore = (createState) => createState ? createStoreImpl(createState) : createStoreImpl;
  }
});

// node_modules/react/cjs/react.production.min.js
var require_react_production_min = __commonJS({
  "node_modules/react/cjs/react.production.min.js"(exports) {
    "use strict";
    var l = Symbol.for("react.element");
    var n4 = Symbol.for("react.portal");
    var p = Symbol.for("react.fragment");
    var q = Symbol.for("react.strict_mode");
    var r = Symbol.for("react.profiler");
    var t2 = Symbol.for("react.provider");
    var u = Symbol.for("react.context");
    var v = Symbol.for("react.forward_ref");
    var w = Symbol.for("react.suspense");
    var x = Symbol.for("react.memo");
    var y = Symbol.for("react.lazy");
    var z = Symbol.iterator;
    function A(a) {
      if (null === a || "object" !== typeof a) return null;
      a = z && a[z] || a["@@iterator"];
      return "function" === typeof a ? a : null;
    }
    var B = { isMounted: function() {
      return false;
    }, enqueueForceUpdate: function() {
    }, enqueueReplaceState: function() {
    }, enqueueSetState: function() {
    } };
    var C = Object.assign;
    var D = {};
    function E(a, b, e) {
      this.props = a;
      this.context = b;
      this.refs = D;
      this.updater = e || B;
    }
    E.prototype.isReactComponent = {};
    E.prototype.setState = function(a, b) {
      if ("object" !== typeof a && "function" !== typeof a && null != a) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
      this.updater.enqueueSetState(this, a, b, "setState");
    };
    E.prototype.forceUpdate = function(a) {
      this.updater.enqueueForceUpdate(this, a, "forceUpdate");
    };
    function F() {
    }
    F.prototype = E.prototype;
    function G(a, b, e) {
      this.props = a;
      this.context = b;
      this.refs = D;
      this.updater = e || B;
    }
    var H = G.prototype = new F();
    H.constructor = G;
    C(H, E.prototype);
    H.isPureReactComponent = true;
    var I = Array.isArray;
    var J = Object.prototype.hasOwnProperty;
    var K = { current: null };
    var L = { key: true, ref: true, __self: true, __source: true };
    function M(a, b, e) {
      var d, c = {}, k = null, h = null;
      if (null != b) for (d in void 0 !== b.ref && (h = b.ref), void 0 !== b.key && (k = "" + b.key), b) J.call(b, d) && !L.hasOwnProperty(d) && (c[d] = b[d]);
      var g = arguments.length - 2;
      if (1 === g) c.children = e;
      else if (1 < g) {
        for (var f = Array(g), m = 0; m < g; m++) f[m] = arguments[m + 2];
        c.children = f;
      }
      if (a && a.defaultProps) for (d in g = a.defaultProps, g) void 0 === c[d] && (c[d] = g[d]);
      return { $$typeof: l, type: a, key: k, ref: h, props: c, _owner: K.current };
    }
    function N(a, b) {
      return { $$typeof: l, type: a.type, key: b, ref: a.ref, props: a.props, _owner: a._owner };
    }
    function O(a) {
      return "object" === typeof a && null !== a && a.$$typeof === l;
    }
    function escape(a) {
      var b = { "=": "=0", ":": "=2" };
      return "$" + a.replace(/[=:]/g, function(a2) {
        return b[a2];
      });
    }
    var P2 = /\/+/g;
    function Q(a, b) {
      return "object" === typeof a && null !== a && null != a.key ? escape("" + a.key) : b.toString(36);
    }
    function R(a, b, e, d, c) {
      var k = typeof a;
      if ("undefined" === k || "boolean" === k) a = null;
      var h = false;
      if (null === a) h = true;
      else switch (k) {
        case "string":
        case "number":
          h = true;
          break;
        case "object":
          switch (a.$$typeof) {
            case l:
            case n4:
              h = true;
          }
      }
      if (h) return h = a, c = c(h), a = "" === d ? "." + Q(h, 0) : d, I(c) ? (e = "", null != a && (e = a.replace(P2, "$&/") + "/"), R(c, b, e, "", function(a2) {
        return a2;
      })) : null != c && (O(c) && (c = N(c, e + (!c.key || h && h.key === c.key ? "" : ("" + c.key).replace(P2, "$&/") + "/") + a)), b.push(c)), 1;
      h = 0;
      d = "" === d ? "." : d + ":";
      if (I(a)) for (var g = 0; g < a.length; g++) {
        k = a[g];
        var f = d + Q(k, g);
        h += R(k, b, e, f, c);
      }
      else if (f = A(a), "function" === typeof f) for (a = f.call(a), g = 0; !(k = a.next()).done; ) k = k.value, f = d + Q(k, g++), h += R(k, b, e, f, c);
      else if ("object" === k) throw b = String(a), Error("Objects are not valid as a React child (found: " + ("[object Object]" === b ? "object with keys {" + Object.keys(a).join(", ") + "}" : b) + "). If you meant to render a collection of children, use an array instead.");
      return h;
    }
    function S(a, b, e) {
      if (null == a) return a;
      var d = [], c = 0;
      R(a, d, "", "", function(a2) {
        return b.call(e, a2, c++);
      });
      return d;
    }
    function T(a) {
      if (-1 === a._status) {
        var b = a._result;
        b = b();
        b.then(function(b2) {
          if (0 === a._status || -1 === a._status) a._status = 1, a._result = b2;
        }, function(b2) {
          if (0 === a._status || -1 === a._status) a._status = 2, a._result = b2;
        });
        -1 === a._status && (a._status = 0, a._result = b);
      }
      if (1 === a._status) return a._result.default;
      throw a._result;
    }
    var U = { current: null };
    var V = { transition: null };
    var W = { ReactCurrentDispatcher: U, ReactCurrentBatchConfig: V, ReactCurrentOwner: K };
    function X() {
      throw Error("act(...) is not supported in production builds of React.");
    }
    exports.Children = { map: S, forEach: function(a, b, e) {
      S(a, function() {
        b.apply(this, arguments);
      }, e);
    }, count: function(a) {
      var b = 0;
      S(a, function() {
        b++;
      });
      return b;
    }, toArray: function(a) {
      return S(a, function(a2) {
        return a2;
      }) || [];
    }, only: function(a) {
      if (!O(a)) throw Error("React.Children.only expected to receive a single React element child.");
      return a;
    } };
    exports.Component = E;
    exports.Fragment = p;
    exports.Profiler = r;
    exports.PureComponent = G;
    exports.StrictMode = q;
    exports.Suspense = w;
    exports.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = W;
    exports.act = X;
    exports.cloneElement = function(a, b, e) {
      if (null === a || void 0 === a) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + a + ".");
      var d = C({}, a.props), c = a.key, k = a.ref, h = a._owner;
      if (null != b) {
        void 0 !== b.ref && (k = b.ref, h = K.current);
        void 0 !== b.key && (c = "" + b.key);
        if (a.type && a.type.defaultProps) var g = a.type.defaultProps;
        for (f in b) J.call(b, f) && !L.hasOwnProperty(f) && (d[f] = void 0 === b[f] && void 0 !== g ? g[f] : b[f]);
      }
      var f = arguments.length - 2;
      if (1 === f) d.children = e;
      else if (1 < f) {
        g = Array(f);
        for (var m = 0; m < f; m++) g[m] = arguments[m + 2];
        d.children = g;
      }
      return { $$typeof: l, type: a.type, key: c, ref: k, props: d, _owner: h };
    };
    exports.createContext = function(a) {
      a = { $$typeof: u, _currentValue: a, _currentValue2: a, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null };
      a.Provider = { $$typeof: t2, _context: a };
      return a.Consumer = a;
    };
    exports.createElement = M;
    exports.createFactory = function(a) {
      var b = M.bind(null, a);
      b.type = a;
      return b;
    };
    exports.createRef = function() {
      return { current: null };
    };
    exports.forwardRef = function(a) {
      return { $$typeof: v, render: a };
    };
    exports.isValidElement = O;
    exports.lazy = function(a) {
      return { $$typeof: y, _payload: { _status: -1, _result: a }, _init: T };
    };
    exports.memo = function(a, b) {
      return { $$typeof: x, type: a, compare: void 0 === b ? null : b };
    };
    exports.startTransition = function(a) {
      var b = V.transition;
      V.transition = {};
      try {
        a();
      } finally {
        V.transition = b;
      }
    };
    exports.unstable_act = X;
    exports.useCallback = function(a, b) {
      return U.current.useCallback(a, b);
    };
    exports.useContext = function(a) {
      return U.current.useContext(a);
    };
    exports.useDebugValue = function() {
    };
    exports.useDeferredValue = function(a) {
      return U.current.useDeferredValue(a);
    };
    exports.useEffect = function(a, b) {
      return U.current.useEffect(a, b);
    };
    exports.useId = function() {
      return U.current.useId();
    };
    exports.useImperativeHandle = function(a, b, e) {
      return U.current.useImperativeHandle(a, b, e);
    };
    exports.useInsertionEffect = function(a, b) {
      return U.current.useInsertionEffect(a, b);
    };
    exports.useLayoutEffect = function(a, b) {
      return U.current.useLayoutEffect(a, b);
    };
    exports.useMemo = function(a, b) {
      return U.current.useMemo(a, b);
    };
    exports.useReducer = function(a, b, e) {
      return U.current.useReducer(a, b, e);
    };
    exports.useRef = function(a) {
      return U.current.useRef(a);
    };
    exports.useState = function(a) {
      return U.current.useState(a);
    };
    exports.useSyncExternalStore = function(a, b, e) {
      return U.current.useSyncExternalStore(a, b, e);
    };
    exports.useTransition = function() {
      return U.current.useTransition();
    };
    exports.version = "18.3.1";
  }
});

// node_modules/react/cjs/react.development.js
var require_react_development = __commonJS({
  "node_modules/react/cjs/react.development.js"(exports, module) {
    "use strict";
    if (process.env.NODE_ENV !== "production") {
      (function() {
        "use strict";
        if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ !== "undefined" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart === "function") {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(new Error());
        }
        var ReactVersion = "18.3.1";
        var REACT_ELEMENT_TYPE = Symbol.for("react.element");
        var REACT_PORTAL_TYPE = Symbol.for("react.portal");
        var REACT_FRAGMENT_TYPE = Symbol.for("react.fragment");
        var REACT_STRICT_MODE_TYPE = Symbol.for("react.strict_mode");
        var REACT_PROFILER_TYPE = Symbol.for("react.profiler");
        var REACT_PROVIDER_TYPE = Symbol.for("react.provider");
        var REACT_CONTEXT_TYPE = Symbol.for("react.context");
        var REACT_FORWARD_REF_TYPE = Symbol.for("react.forward_ref");
        var REACT_SUSPENSE_TYPE = Symbol.for("react.suspense");
        var REACT_SUSPENSE_LIST_TYPE = Symbol.for("react.suspense_list");
        var REACT_MEMO_TYPE = Symbol.for("react.memo");
        var REACT_LAZY_TYPE = Symbol.for("react.lazy");
        var REACT_OFFSCREEN_TYPE = Symbol.for("react.offscreen");
        var MAYBE_ITERATOR_SYMBOL = Symbol.iterator;
        var FAUX_ITERATOR_SYMBOL = "@@iterator";
        function getIteratorFn(maybeIterable) {
          if (maybeIterable === null || typeof maybeIterable !== "object") {
            return null;
          }
          var maybeIterator = MAYBE_ITERATOR_SYMBOL && maybeIterable[MAYBE_ITERATOR_SYMBOL] || maybeIterable[FAUX_ITERATOR_SYMBOL];
          if (typeof maybeIterator === "function") {
            return maybeIterator;
          }
          return null;
        }
        var ReactCurrentDispatcher = {
          /**
           * @internal
           * @type {ReactComponent}
           */
          current: null
        };
        var ReactCurrentBatchConfig = {
          transition: null
        };
        var ReactCurrentActQueue = {
          current: null,
          // Used to reproduce behavior of `batchedUpdates` in legacy mode.
          isBatchingLegacy: false,
          didScheduleLegacyUpdate: false
        };
        var ReactCurrentOwner = {
          /**
           * @internal
           * @type {ReactComponent}
           */
          current: null
        };
        var ReactDebugCurrentFrame = {};
        var currentExtraStackFrame = null;
        function setExtraStackFrame(stack) {
          {
            currentExtraStackFrame = stack;
          }
        }
        {
          ReactDebugCurrentFrame.setExtraStackFrame = function(stack) {
            {
              currentExtraStackFrame = stack;
            }
          };
          ReactDebugCurrentFrame.getCurrentStack = null;
          ReactDebugCurrentFrame.getStackAddendum = function() {
            var stack = "";
            if (currentExtraStackFrame) {
              stack += currentExtraStackFrame;
            }
            var impl = ReactDebugCurrentFrame.getCurrentStack;
            if (impl) {
              stack += impl() || "";
            }
            return stack;
          };
        }
        var enableScopeAPI = false;
        var enableCacheElement = false;
        var enableTransitionTracing = false;
        var enableLegacyHidden = false;
        var enableDebugTracing = false;
        var ReactSharedInternals = {
          ReactCurrentDispatcher,
          ReactCurrentBatchConfig,
          ReactCurrentOwner
        };
        {
          ReactSharedInternals.ReactDebugCurrentFrame = ReactDebugCurrentFrame;
          ReactSharedInternals.ReactCurrentActQueue = ReactCurrentActQueue;
        }
        function warn(format) {
          {
            {
              for (var _len = arguments.length, args = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++) {
                args[_key - 1] = arguments[_key];
              }
              printWarning("warn", format, args);
            }
          }
        }
        function error(format) {
          {
            {
              for (var _len2 = arguments.length, args = new Array(_len2 > 1 ? _len2 - 1 : 0), _key2 = 1; _key2 < _len2; _key2++) {
                args[_key2 - 1] = arguments[_key2];
              }
              printWarning("error", format, args);
            }
          }
        }
        function printWarning(level, format, args) {
          {
            var ReactDebugCurrentFrame2 = ReactSharedInternals.ReactDebugCurrentFrame;
            var stack = ReactDebugCurrentFrame2.getStackAddendum();
            if (stack !== "") {
              format += "%s";
              args = args.concat([stack]);
            }
            var argsWithFormat = args.map(function(item) {
              return String(item);
            });
            argsWithFormat.unshift("Warning: " + format);
            Function.prototype.apply.call(console[level], console, argsWithFormat);
          }
        }
        var didWarnStateUpdateForUnmountedComponent = {};
        function warnNoop(publicInstance, callerName) {
          {
            var _constructor = publicInstance.constructor;
            var componentName = _constructor && (_constructor.displayName || _constructor.name) || "ReactClass";
            var warningKey = componentName + "." + callerName;
            if (didWarnStateUpdateForUnmountedComponent[warningKey]) {
              return;
            }
            error("Can't call %s on a component that is not yet mounted. This is a no-op, but it might indicate a bug in your application. Instead, assign to `this.state` directly or define a `state = {};` class property with the desired state in the %s component.", callerName, componentName);
            didWarnStateUpdateForUnmountedComponent[warningKey] = true;
          }
        }
        var ReactNoopUpdateQueue = {
          /**
           * Checks whether or not this composite component is mounted.
           * @param {ReactClass} publicInstance The instance we want to test.
           * @return {boolean} True if mounted, false otherwise.
           * @protected
           * @final
           */
          isMounted: function(publicInstance) {
            return false;
          },
          /**
           * Forces an update. This should only be invoked when it is known with
           * certainty that we are **not** in a DOM transaction.
           *
           * You may want to call this when you know that some deeper aspect of the
           * component's state has changed but `setState` was not called.
           *
           * This will not invoke `shouldComponentUpdate`, but it will invoke
           * `componentWillUpdate` and `componentDidUpdate`.
           *
           * @param {ReactClass} publicInstance The instance that should rerender.
           * @param {?function} callback Called after component is updated.
           * @param {?string} callerName name of the calling function in the public API.
           * @internal
           */
          enqueueForceUpdate: function(publicInstance, callback, callerName) {
            warnNoop(publicInstance, "forceUpdate");
          },
          /**
           * Replaces all of the state. Always use this or `setState` to mutate state.
           * You should treat `this.state` as immutable.
           *
           * There is no guarantee that `this.state` will be immediately updated, so
           * accessing `this.state` after calling this method may return the old value.
           *
           * @param {ReactClass} publicInstance The instance that should rerender.
           * @param {object} completeState Next state.
           * @param {?function} callback Called after component is updated.
           * @param {?string} callerName name of the calling function in the public API.
           * @internal
           */
          enqueueReplaceState: function(publicInstance, completeState, callback, callerName) {
            warnNoop(publicInstance, "replaceState");
          },
          /**
           * Sets a subset of the state. This only exists because _pendingState is
           * internal. This provides a merging strategy that is not available to deep
           * properties which is confusing. TODO: Expose pendingState or don't use it
           * during the merge.
           *
           * @param {ReactClass} publicInstance The instance that should rerender.
           * @param {object} partialState Next partial state to be merged with state.
           * @param {?function} callback Called after component is updated.
           * @param {?string} Name of the calling function in the public API.
           * @internal
           */
          enqueueSetState: function(publicInstance, partialState, callback, callerName) {
            warnNoop(publicInstance, "setState");
          }
        };
        var assign = Object.assign;
        var emptyObject = {};
        {
          Object.freeze(emptyObject);
        }
        function Component(props, context, updater) {
          this.props = props;
          this.context = context;
          this.refs = emptyObject;
          this.updater = updater || ReactNoopUpdateQueue;
        }
        Component.prototype.isReactComponent = {};
        Component.prototype.setState = function(partialState, callback) {
          if (typeof partialState !== "object" && typeof partialState !== "function" && partialState != null) {
            throw new Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
          }
          this.updater.enqueueSetState(this, partialState, callback, "setState");
        };
        Component.prototype.forceUpdate = function(callback) {
          this.updater.enqueueForceUpdate(this, callback, "forceUpdate");
        };
        {
          var deprecatedAPIs = {
            isMounted: ["isMounted", "Instead, make sure to clean up subscriptions and pending requests in componentWillUnmount to prevent memory leaks."],
            replaceState: ["replaceState", "Refactor your code to use setState instead (see https://github.com/facebook/react/issues/3236)."]
          };
          var defineDeprecationWarning = function(methodName, info) {
            Object.defineProperty(Component.prototype, methodName, {
              get: function() {
                warn("%s(...) is deprecated in plain JavaScript React classes. %s", info[0], info[1]);
                return void 0;
              }
            });
          };
          for (var fnName in deprecatedAPIs) {
            if (deprecatedAPIs.hasOwnProperty(fnName)) {
              defineDeprecationWarning(fnName, deprecatedAPIs[fnName]);
            }
          }
        }
        function ComponentDummy() {
        }
        ComponentDummy.prototype = Component.prototype;
        function PureComponent(props, context, updater) {
          this.props = props;
          this.context = context;
          this.refs = emptyObject;
          this.updater = updater || ReactNoopUpdateQueue;
        }
        var pureComponentPrototype = PureComponent.prototype = new ComponentDummy();
        pureComponentPrototype.constructor = PureComponent;
        assign(pureComponentPrototype, Component.prototype);
        pureComponentPrototype.isPureReactComponent = true;
        function createRef() {
          var refObject = {
            current: null
          };
          {
            Object.seal(refObject);
          }
          return refObject;
        }
        var isArrayImpl = Array.isArray;
        function isArray(a) {
          return isArrayImpl(a);
        }
        function typeName(value) {
          {
            var hasToStringTag = typeof Symbol === "function" && Symbol.toStringTag;
            var type = hasToStringTag && value[Symbol.toStringTag] || value.constructor.name || "Object";
            return type;
          }
        }
        function willCoercionThrow(value) {
          {
            try {
              testStringCoercion(value);
              return false;
            } catch (e) {
              return true;
            }
          }
        }
        function testStringCoercion(value) {
          return "" + value;
        }
        function checkKeyStringCoercion(value) {
          {
            if (willCoercionThrow(value)) {
              error("The provided key is an unsupported type %s. This value must be coerced to a string before before using it here.", typeName(value));
              return testStringCoercion(value);
            }
          }
        }
        function getWrappedName(outerType, innerType, wrapperName) {
          var displayName = outerType.displayName;
          if (displayName) {
            return displayName;
          }
          var functionName = innerType.displayName || innerType.name || "";
          return functionName !== "" ? wrapperName + "(" + functionName + ")" : wrapperName;
        }
        function getContextName(type) {
          return type.displayName || "Context";
        }
        function getComponentNameFromType(type) {
          if (type == null) {
            return null;
          }
          {
            if (typeof type.tag === "number") {
              error("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue.");
            }
          }
          if (typeof type === "function") {
            return type.displayName || type.name || null;
          }
          if (typeof type === "string") {
            return type;
          }
          switch (type) {
            case REACT_FRAGMENT_TYPE:
              return "Fragment";
            case REACT_PORTAL_TYPE:
              return "Portal";
            case REACT_PROFILER_TYPE:
              return "Profiler";
            case REACT_STRICT_MODE_TYPE:
              return "StrictMode";
            case REACT_SUSPENSE_TYPE:
              return "Suspense";
            case REACT_SUSPENSE_LIST_TYPE:
              return "SuspenseList";
          }
          if (typeof type === "object") {
            switch (type.$$typeof) {
              case REACT_CONTEXT_TYPE:
                var context = type;
                return getContextName(context) + ".Consumer";
              case REACT_PROVIDER_TYPE:
                var provider = type;
                return getContextName(provider._context) + ".Provider";
              case REACT_FORWARD_REF_TYPE:
                return getWrappedName(type, type.render, "ForwardRef");
              case REACT_MEMO_TYPE:
                var outerName = type.displayName || null;
                if (outerName !== null) {
                  return outerName;
                }
                return getComponentNameFromType(type.type) || "Memo";
              case REACT_LAZY_TYPE: {
                var lazyComponent = type;
                var payload = lazyComponent._payload;
                var init = lazyComponent._init;
                try {
                  return getComponentNameFromType(init(payload));
                } catch (x) {
                  return null;
                }
              }
            }
          }
          return null;
        }
        var hasOwnProperty = Object.prototype.hasOwnProperty;
        var RESERVED_PROPS = {
          key: true,
          ref: true,
          __self: true,
          __source: true
        };
        var specialPropKeyWarningShown, specialPropRefWarningShown, didWarnAboutStringRefs;
        {
          didWarnAboutStringRefs = {};
        }
        function hasValidRef(config) {
          {
            if (hasOwnProperty.call(config, "ref")) {
              var getter = Object.getOwnPropertyDescriptor(config, "ref").get;
              if (getter && getter.isReactWarning) {
                return false;
              }
            }
          }
          return config.ref !== void 0;
        }
        function hasValidKey(config) {
          {
            if (hasOwnProperty.call(config, "key")) {
              var getter = Object.getOwnPropertyDescriptor(config, "key").get;
              if (getter && getter.isReactWarning) {
                return false;
              }
            }
          }
          return config.key !== void 0;
        }
        function defineKeyPropWarningGetter(props, displayName) {
          var warnAboutAccessingKey = function() {
            {
              if (!specialPropKeyWarningShown) {
                specialPropKeyWarningShown = true;
                error("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://reactjs.org/link/special-props)", displayName);
              }
            }
          };
          warnAboutAccessingKey.isReactWarning = true;
          Object.defineProperty(props, "key", {
            get: warnAboutAccessingKey,
            configurable: true
          });
        }
        function defineRefPropWarningGetter(props, displayName) {
          var warnAboutAccessingRef = function() {
            {
              if (!specialPropRefWarningShown) {
                specialPropRefWarningShown = true;
                error("%s: `ref` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://reactjs.org/link/special-props)", displayName);
              }
            }
          };
          warnAboutAccessingRef.isReactWarning = true;
          Object.defineProperty(props, "ref", {
            get: warnAboutAccessingRef,
            configurable: true
          });
        }
        function warnIfStringRefCannotBeAutoConverted(config) {
          {
            if (typeof config.ref === "string" && ReactCurrentOwner.current && config.__self && ReactCurrentOwner.current.stateNode !== config.__self) {
              var componentName = getComponentNameFromType(ReactCurrentOwner.current.type);
              if (!didWarnAboutStringRefs[componentName]) {
                error('Component "%s" contains the string ref "%s". Support for string refs will be removed in a future major release. This case cannot be automatically converted to an arrow function. We ask you to manually fix this case by using useRef() or createRef() instead. Learn more about using refs safely here: https://reactjs.org/link/strict-mode-string-ref', componentName, config.ref);
                didWarnAboutStringRefs[componentName] = true;
              }
            }
          }
        }
        var ReactElement = function(type, key, ref, self, source, owner, props) {
          var element = {
            // This tag allows us to uniquely identify this as a React Element
            $$typeof: REACT_ELEMENT_TYPE,
            // Built-in properties that belong on the element
            type,
            key,
            ref,
            props,
            // Record the component responsible for creating this element.
            _owner: owner
          };
          {
            element._store = {};
            Object.defineProperty(element._store, "validated", {
              configurable: false,
              enumerable: false,
              writable: true,
              value: false
            });
            Object.defineProperty(element, "_self", {
              configurable: false,
              enumerable: false,
              writable: false,
              value: self
            });
            Object.defineProperty(element, "_source", {
              configurable: false,
              enumerable: false,
              writable: false,
              value: source
            });
            if (Object.freeze) {
              Object.freeze(element.props);
              Object.freeze(element);
            }
          }
          return element;
        };
        function createElement(type, config, children) {
          var propName;
          var props = {};
          var key = null;
          var ref = null;
          var self = null;
          var source = null;
          if (config != null) {
            if (hasValidRef(config)) {
              ref = config.ref;
              {
                warnIfStringRefCannotBeAutoConverted(config);
              }
            }
            if (hasValidKey(config)) {
              {
                checkKeyStringCoercion(config.key);
              }
              key = "" + config.key;
            }
            self = config.__self === void 0 ? null : config.__self;
            source = config.__source === void 0 ? null : config.__source;
            for (propName in config) {
              if (hasOwnProperty.call(config, propName) && !RESERVED_PROPS.hasOwnProperty(propName)) {
                props[propName] = config[propName];
              }
            }
          }
          var childrenLength = arguments.length - 2;
          if (childrenLength === 1) {
            props.children = children;
          } else if (childrenLength > 1) {
            var childArray = Array(childrenLength);
            for (var i = 0; i < childrenLength; i++) {
              childArray[i] = arguments[i + 2];
            }
            {
              if (Object.freeze) {
                Object.freeze(childArray);
              }
            }
            props.children = childArray;
          }
          if (type && type.defaultProps) {
            var defaultProps = type.defaultProps;
            for (propName in defaultProps) {
              if (props[propName] === void 0) {
                props[propName] = defaultProps[propName];
              }
            }
          }
          {
            if (key || ref) {
              var displayName = typeof type === "function" ? type.displayName || type.name || "Unknown" : type;
              if (key) {
                defineKeyPropWarningGetter(props, displayName);
              }
              if (ref) {
                defineRefPropWarningGetter(props, displayName);
              }
            }
          }
          return ReactElement(type, key, ref, self, source, ReactCurrentOwner.current, props);
        }
        function cloneAndReplaceKey(oldElement, newKey) {
          var newElement = ReactElement(oldElement.type, newKey, oldElement.ref, oldElement._self, oldElement._source, oldElement._owner, oldElement.props);
          return newElement;
        }
        function cloneElement(element, config, children) {
          if (element === null || element === void 0) {
            throw new Error("React.cloneElement(...): The argument must be a React element, but you passed " + element + ".");
          }
          var propName;
          var props = assign({}, element.props);
          var key = element.key;
          var ref = element.ref;
          var self = element._self;
          var source = element._source;
          var owner = element._owner;
          if (config != null) {
            if (hasValidRef(config)) {
              ref = config.ref;
              owner = ReactCurrentOwner.current;
            }
            if (hasValidKey(config)) {
              {
                checkKeyStringCoercion(config.key);
              }
              key = "" + config.key;
            }
            var defaultProps;
            if (element.type && element.type.defaultProps) {
              defaultProps = element.type.defaultProps;
            }
            for (propName in config) {
              if (hasOwnProperty.call(config, propName) && !RESERVED_PROPS.hasOwnProperty(propName)) {
                if (config[propName] === void 0 && defaultProps !== void 0) {
                  props[propName] = defaultProps[propName];
                } else {
                  props[propName] = config[propName];
                }
              }
            }
          }
          var childrenLength = arguments.length - 2;
          if (childrenLength === 1) {
            props.children = children;
          } else if (childrenLength > 1) {
            var childArray = Array(childrenLength);
            for (var i = 0; i < childrenLength; i++) {
              childArray[i] = arguments[i + 2];
            }
            props.children = childArray;
          }
          return ReactElement(element.type, key, ref, self, source, owner, props);
        }
        function isValidElement(object) {
          return typeof object === "object" && object !== null && object.$$typeof === REACT_ELEMENT_TYPE;
        }
        var SEPARATOR = ".";
        var SUBSEPARATOR = ":";
        function escape(key) {
          var escapeRegex = /[=:]/g;
          var escaperLookup = {
            "=": "=0",
            ":": "=2"
          };
          var escapedString = key.replace(escapeRegex, function(match) {
            return escaperLookup[match];
          });
          return "$" + escapedString;
        }
        var didWarnAboutMaps = false;
        var userProvidedKeyEscapeRegex = /\/+/g;
        function escapeUserProvidedKey(text3) {
          return text3.replace(userProvidedKeyEscapeRegex, "$&/");
        }
        function getElementKey(element, index) {
          if (typeof element === "object" && element !== null && element.key != null) {
            {
              checkKeyStringCoercion(element.key);
            }
            return escape("" + element.key);
          }
          return index.toString(36);
        }
        function mapIntoArray(children, array, escapedPrefix, nameSoFar, callback) {
          var type = typeof children;
          if (type === "undefined" || type === "boolean") {
            children = null;
          }
          var invokeCallback = false;
          if (children === null) {
            invokeCallback = true;
          } else {
            switch (type) {
              case "string":
              case "number":
                invokeCallback = true;
                break;
              case "object":
                switch (children.$$typeof) {
                  case REACT_ELEMENT_TYPE:
                  case REACT_PORTAL_TYPE:
                    invokeCallback = true;
                }
            }
          }
          if (invokeCallback) {
            var _child = children;
            var mappedChild = callback(_child);
            var childKey = nameSoFar === "" ? SEPARATOR + getElementKey(_child, 0) : nameSoFar;
            if (isArray(mappedChild)) {
              var escapedChildKey = "";
              if (childKey != null) {
                escapedChildKey = escapeUserProvidedKey(childKey) + "/";
              }
              mapIntoArray(mappedChild, array, escapedChildKey, "", function(c) {
                return c;
              });
            } else if (mappedChild != null) {
              if (isValidElement(mappedChild)) {
                {
                  if (mappedChild.key && (!_child || _child.key !== mappedChild.key)) {
                    checkKeyStringCoercion(mappedChild.key);
                  }
                }
                mappedChild = cloneAndReplaceKey(
                  mappedChild,
                  // Keep both the (mapped) and old keys if they differ, just as
                  // traverseAllChildren used to do for objects as children
                  escapedPrefix + // $FlowFixMe Flow incorrectly thinks React.Portal doesn't have a key
                  (mappedChild.key && (!_child || _child.key !== mappedChild.key) ? (
                    // $FlowFixMe Flow incorrectly thinks existing element's key can be a number
                    // eslint-disable-next-line react-internal/safe-string-coercion
                    escapeUserProvidedKey("" + mappedChild.key) + "/"
                  ) : "") + childKey
                );
              }
              array.push(mappedChild);
            }
            return 1;
          }
          var child;
          var nextName;
          var subtreeCount = 0;
          var nextNamePrefix = nameSoFar === "" ? SEPARATOR : nameSoFar + SUBSEPARATOR;
          if (isArray(children)) {
            for (var i = 0; i < children.length; i++) {
              child = children[i];
              nextName = nextNamePrefix + getElementKey(child, i);
              subtreeCount += mapIntoArray(child, array, escapedPrefix, nextName, callback);
            }
          } else {
            var iteratorFn = getIteratorFn(children);
            if (typeof iteratorFn === "function") {
              var iterableChildren = children;
              {
                if (iteratorFn === iterableChildren.entries) {
                  if (!didWarnAboutMaps) {
                    warn("Using Maps as children is not supported. Use an array of keyed ReactElements instead.");
                  }
                  didWarnAboutMaps = true;
                }
              }
              var iterator = iteratorFn.call(iterableChildren);
              var step;
              var ii = 0;
              while (!(step = iterator.next()).done) {
                child = step.value;
                nextName = nextNamePrefix + getElementKey(child, ii++);
                subtreeCount += mapIntoArray(child, array, escapedPrefix, nextName, callback);
              }
            } else if (type === "object") {
              var childrenString = String(children);
              throw new Error("Objects are not valid as a React child (found: " + (childrenString === "[object Object]" ? "object with keys {" + Object.keys(children).join(", ") + "}" : childrenString) + "). If you meant to render a collection of children, use an array instead.");
            }
          }
          return subtreeCount;
        }
        function mapChildren(children, func, context) {
          if (children == null) {
            return children;
          }
          var result = [];
          var count = 0;
          mapIntoArray(children, result, "", "", function(child) {
            return func.call(context, child, count++);
          });
          return result;
        }
        function countChildren(children) {
          var n4 = 0;
          mapChildren(children, function() {
            n4++;
          });
          return n4;
        }
        function forEachChildren(children, forEachFunc, forEachContext) {
          mapChildren(children, function() {
            forEachFunc.apply(this, arguments);
          }, forEachContext);
        }
        function toArray(children) {
          return mapChildren(children, function(child) {
            return child;
          }) || [];
        }
        function onlyChild(children) {
          if (!isValidElement(children)) {
            throw new Error("React.Children.only expected to receive a single React element child.");
          }
          return children;
        }
        function createContext(defaultValue) {
          var context = {
            $$typeof: REACT_CONTEXT_TYPE,
            // As a workaround to support multiple concurrent renderers, we categorize
            // some renderers as primary and others as secondary. We only expect
            // there to be two concurrent renderers at most: React Native (primary) and
            // Fabric (secondary); React DOM (primary) and React ART (secondary).
            // Secondary renderers store their context values on separate fields.
            _currentValue: defaultValue,
            _currentValue2: defaultValue,
            // Used to track how many concurrent renderers this context currently
            // supports within in a single renderer. Such as parallel server rendering.
            _threadCount: 0,
            // These are circular
            Provider: null,
            Consumer: null,
            // Add these to use same hidden class in VM as ServerContext
            _defaultValue: null,
            _globalName: null
          };
          context.Provider = {
            $$typeof: REACT_PROVIDER_TYPE,
            _context: context
          };
          var hasWarnedAboutUsingNestedContextConsumers = false;
          var hasWarnedAboutUsingConsumerProvider = false;
          var hasWarnedAboutDisplayNameOnConsumer = false;
          {
            var Consumer = {
              $$typeof: REACT_CONTEXT_TYPE,
              _context: context
            };
            Object.defineProperties(Consumer, {
              Provider: {
                get: function() {
                  if (!hasWarnedAboutUsingConsumerProvider) {
                    hasWarnedAboutUsingConsumerProvider = true;
                    error("Rendering <Context.Consumer.Provider> is not supported and will be removed in a future major release. Did you mean to render <Context.Provider> instead?");
                  }
                  return context.Provider;
                },
                set: function(_Provider) {
                  context.Provider = _Provider;
                }
              },
              _currentValue: {
                get: function() {
                  return context._currentValue;
                },
                set: function(_currentValue) {
                  context._currentValue = _currentValue;
                }
              },
              _currentValue2: {
                get: function() {
                  return context._currentValue2;
                },
                set: function(_currentValue2) {
                  context._currentValue2 = _currentValue2;
                }
              },
              _threadCount: {
                get: function() {
                  return context._threadCount;
                },
                set: function(_threadCount) {
                  context._threadCount = _threadCount;
                }
              },
              Consumer: {
                get: function() {
                  if (!hasWarnedAboutUsingNestedContextConsumers) {
                    hasWarnedAboutUsingNestedContextConsumers = true;
                    error("Rendering <Context.Consumer.Consumer> is not supported and will be removed in a future major release. Did you mean to render <Context.Consumer> instead?");
                  }
                  return context.Consumer;
                }
              },
              displayName: {
                get: function() {
                  return context.displayName;
                },
                set: function(displayName) {
                  if (!hasWarnedAboutDisplayNameOnConsumer) {
                    warn("Setting `displayName` on Context.Consumer has no effect. You should set it directly on the context with Context.displayName = '%s'.", displayName);
                    hasWarnedAboutDisplayNameOnConsumer = true;
                  }
                }
              }
            });
            context.Consumer = Consumer;
          }
          {
            context._currentRenderer = null;
            context._currentRenderer2 = null;
          }
          return context;
        }
        var Uninitialized = -1;
        var Pending = 0;
        var Resolved = 1;
        var Rejected = 2;
        function lazyInitializer(payload) {
          if (payload._status === Uninitialized) {
            var ctor = payload._result;
            var thenable = ctor();
            thenable.then(function(moduleObject2) {
              if (payload._status === Pending || payload._status === Uninitialized) {
                var resolved = payload;
                resolved._status = Resolved;
                resolved._result = moduleObject2;
              }
            }, function(error2) {
              if (payload._status === Pending || payload._status === Uninitialized) {
                var rejected = payload;
                rejected._status = Rejected;
                rejected._result = error2;
              }
            });
            if (payload._status === Uninitialized) {
              var pending = payload;
              pending._status = Pending;
              pending._result = thenable;
            }
          }
          if (payload._status === Resolved) {
            var moduleObject = payload._result;
            {
              if (moduleObject === void 0) {
                error("lazy: Expected the result of a dynamic import() call. Instead received: %s\n\nYour code should look like: \n  const MyComponent = lazy(() => import('./MyComponent'))\n\nDid you accidentally put curly braces around the import?", moduleObject);
              }
            }
            {
              if (!("default" in moduleObject)) {
                error("lazy: Expected the result of a dynamic import() call. Instead received: %s\n\nYour code should look like: \n  const MyComponent = lazy(() => import('./MyComponent'))", moduleObject);
              }
            }
            return moduleObject.default;
          } else {
            throw payload._result;
          }
        }
        function lazy(ctor) {
          var payload = {
            // We use these fields to store the result.
            _status: Uninitialized,
            _result: ctor
          };
          var lazyType = {
            $$typeof: REACT_LAZY_TYPE,
            _payload: payload,
            _init: lazyInitializer
          };
          {
            var defaultProps;
            var propTypes;
            Object.defineProperties(lazyType, {
              defaultProps: {
                configurable: true,
                get: function() {
                  return defaultProps;
                },
                set: function(newDefaultProps) {
                  error("React.lazy(...): It is not supported to assign `defaultProps` to a lazy component import. Either specify them where the component is defined, or create a wrapping component around it.");
                  defaultProps = newDefaultProps;
                  Object.defineProperty(lazyType, "defaultProps", {
                    enumerable: true
                  });
                }
              },
              propTypes: {
                configurable: true,
                get: function() {
                  return propTypes;
                },
                set: function(newPropTypes) {
                  error("React.lazy(...): It is not supported to assign `propTypes` to a lazy component import. Either specify them where the component is defined, or create a wrapping component around it.");
                  propTypes = newPropTypes;
                  Object.defineProperty(lazyType, "propTypes", {
                    enumerable: true
                  });
                }
              }
            });
          }
          return lazyType;
        }
        function forwardRef(render) {
          {
            if (render != null && render.$$typeof === REACT_MEMO_TYPE) {
              error("forwardRef requires a render function but received a `memo` component. Instead of forwardRef(memo(...)), use memo(forwardRef(...)).");
            } else if (typeof render !== "function") {
              error("forwardRef requires a render function but was given %s.", render === null ? "null" : typeof render);
            } else {
              if (render.length !== 0 && render.length !== 2) {
                error("forwardRef render functions accept exactly two parameters: props and ref. %s", render.length === 1 ? "Did you forget to use the ref parameter?" : "Any additional parameter will be undefined.");
              }
            }
            if (render != null) {
              if (render.defaultProps != null || render.propTypes != null) {
                error("forwardRef render functions do not support propTypes or defaultProps. Did you accidentally pass a React component?");
              }
            }
          }
          var elementType = {
            $$typeof: REACT_FORWARD_REF_TYPE,
            render
          };
          {
            var ownName;
            Object.defineProperty(elementType, "displayName", {
              enumerable: false,
              configurable: true,
              get: function() {
                return ownName;
              },
              set: function(name) {
                ownName = name;
                if (!render.name && !render.displayName) {
                  render.displayName = name;
                }
              }
            });
          }
          return elementType;
        }
        var REACT_MODULE_REFERENCE;
        {
          REACT_MODULE_REFERENCE = Symbol.for("react.module.reference");
        }
        function isValidElementType(type) {
          if (typeof type === "string" || typeof type === "function") {
            return true;
          }
          if (type === REACT_FRAGMENT_TYPE || type === REACT_PROFILER_TYPE || enableDebugTracing || type === REACT_STRICT_MODE_TYPE || type === REACT_SUSPENSE_TYPE || type === REACT_SUSPENSE_LIST_TYPE || enableLegacyHidden || type === REACT_OFFSCREEN_TYPE || enableScopeAPI || enableCacheElement || enableTransitionTracing) {
            return true;
          }
          if (typeof type === "object" && type !== null) {
            if (type.$$typeof === REACT_LAZY_TYPE || type.$$typeof === REACT_MEMO_TYPE || type.$$typeof === REACT_PROVIDER_TYPE || type.$$typeof === REACT_CONTEXT_TYPE || type.$$typeof === REACT_FORWARD_REF_TYPE || // This needs to include all possible module reference object
            // types supported by any Flight configuration anywhere since
            // we don't know which Flight build this will end up being used
            // with.
            type.$$typeof === REACT_MODULE_REFERENCE || type.getModuleId !== void 0) {
              return true;
            }
          }
          return false;
        }
        function memo3(type, compare) {
          {
            if (!isValidElementType(type)) {
              error("memo: The first argument must be a component. Instead received: %s", type === null ? "null" : typeof type);
            }
          }
          var elementType = {
            $$typeof: REACT_MEMO_TYPE,
            type,
            compare: compare === void 0 ? null : compare
          };
          {
            var ownName;
            Object.defineProperty(elementType, "displayName", {
              enumerable: false,
              configurable: true,
              get: function() {
                return ownName;
              },
              set: function(name) {
                ownName = name;
                if (!type.name && !type.displayName) {
                  type.displayName = name;
                }
              }
            });
          }
          return elementType;
        }
        function resolveDispatcher() {
          var dispatcher = ReactCurrentDispatcher.current;
          {
            if (dispatcher === null) {
              error("Invalid hook call. Hooks can only be called inside of the body of a function component. This could happen for one of the following reasons:\n1. You might have mismatching versions of React and the renderer (such as React DOM)\n2. You might be breaking the Rules of Hooks\n3. You might have more than one copy of React in the same app\nSee https://reactjs.org/link/invalid-hook-call for tips about how to debug and fix this problem.");
            }
          }
          return dispatcher;
        }
        function useContext(Context) {
          var dispatcher = resolveDispatcher();
          {
            if (Context._context !== void 0) {
              var realContext = Context._context;
              if (realContext.Consumer === Context) {
                error("Calling useContext(Context.Consumer) is not supported, may cause bugs, and will be removed in a future major release. Did you mean to call useContext(Context) instead?");
              } else if (realContext.Provider === Context) {
                error("Calling useContext(Context.Provider) is not supported. Did you mean to call useContext(Context) instead?");
              }
            }
          }
          return dispatcher.useContext(Context);
        }
        function useState5(initialState) {
          var dispatcher = resolveDispatcher();
          return dispatcher.useState(initialState);
        }
        function useReducer(reducer, initialArg, init) {
          var dispatcher = resolveDispatcher();
          return dispatcher.useReducer(reducer, initialArg, init);
        }
        function useRef2(initialValue) {
          var dispatcher = resolveDispatcher();
          return dispatcher.useRef(initialValue);
        }
        function useEffect6(create2, deps) {
          var dispatcher = resolveDispatcher();
          return dispatcher.useEffect(create2, deps);
        }
        function useInsertionEffect(create2, deps) {
          var dispatcher = resolveDispatcher();
          return dispatcher.useInsertionEffect(create2, deps);
        }
        function useLayoutEffect(create2, deps) {
          var dispatcher = resolveDispatcher();
          return dispatcher.useLayoutEffect(create2, deps);
        }
        function useCallback(callback, deps) {
          var dispatcher = resolveDispatcher();
          return dispatcher.useCallback(callback, deps);
        }
        function useMemo(create2, deps) {
          var dispatcher = resolveDispatcher();
          return dispatcher.useMemo(create2, deps);
        }
        function useImperativeHandle(ref, create2, deps) {
          var dispatcher = resolveDispatcher();
          return dispatcher.useImperativeHandle(ref, create2, deps);
        }
        function useDebugValue(value, formatterFn) {
          {
            var dispatcher = resolveDispatcher();
            return dispatcher.useDebugValue(value, formatterFn);
          }
        }
        function useTransition() {
          var dispatcher = resolveDispatcher();
          return dispatcher.useTransition();
        }
        function useDeferredValue(value) {
          var dispatcher = resolveDispatcher();
          return dispatcher.useDeferredValue(value);
        }
        function useId() {
          var dispatcher = resolveDispatcher();
          return dispatcher.useId();
        }
        function useSyncExternalStore4(subscribe, getSnapshot, getServerSnapshot) {
          var dispatcher = resolveDispatcher();
          return dispatcher.useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
        }
        var disabledDepth = 0;
        var prevLog;
        var prevInfo;
        var prevWarn;
        var prevError;
        var prevGroup;
        var prevGroupCollapsed;
        var prevGroupEnd;
        function disabledLog() {
        }
        disabledLog.__reactDisabledLog = true;
        function disableLogs() {
          {
            if (disabledDepth === 0) {
              prevLog = console.log;
              prevInfo = console.info;
              prevWarn = console.warn;
              prevError = console.error;
              prevGroup = console.group;
              prevGroupCollapsed = console.groupCollapsed;
              prevGroupEnd = console.groupEnd;
              var props = {
                configurable: true,
                enumerable: true,
                value: disabledLog,
                writable: true
              };
              Object.defineProperties(console, {
                info: props,
                log: props,
                warn: props,
                error: props,
                group: props,
                groupCollapsed: props,
                groupEnd: props
              });
            }
            disabledDepth++;
          }
        }
        function reenableLogs() {
          {
            disabledDepth--;
            if (disabledDepth === 0) {
              var props = {
                configurable: true,
                enumerable: true,
                writable: true
              };
              Object.defineProperties(console, {
                log: assign({}, props, {
                  value: prevLog
                }),
                info: assign({}, props, {
                  value: prevInfo
                }),
                warn: assign({}, props, {
                  value: prevWarn
                }),
                error: assign({}, props, {
                  value: prevError
                }),
                group: assign({}, props, {
                  value: prevGroup
                }),
                groupCollapsed: assign({}, props, {
                  value: prevGroupCollapsed
                }),
                groupEnd: assign({}, props, {
                  value: prevGroupEnd
                })
              });
            }
            if (disabledDepth < 0) {
              error("disabledDepth fell below zero. This is a bug in React. Please file an issue.");
            }
          }
        }
        var ReactCurrentDispatcher$1 = ReactSharedInternals.ReactCurrentDispatcher;
        var prefix;
        function describeBuiltInComponentFrame(name, source, ownerFn) {
          {
            if (prefix === void 0) {
              try {
                throw Error();
              } catch (x) {
                var match = x.stack.trim().match(/\n( *(at )?)/);
                prefix = match && match[1] || "";
              }
            }
            return "\n" + prefix + name;
          }
        }
        var reentry = false;
        var componentFrameCache;
        {
          var PossiblyWeakMap = typeof WeakMap === "function" ? WeakMap : Map;
          componentFrameCache = new PossiblyWeakMap();
        }
        function describeNativeComponentFrame(fn, construct) {
          if (!fn || reentry) {
            return "";
          }
          {
            var frame = componentFrameCache.get(fn);
            if (frame !== void 0) {
              return frame;
            }
          }
          var control;
          reentry = true;
          var previousPrepareStackTrace = Error.prepareStackTrace;
          Error.prepareStackTrace = void 0;
          var previousDispatcher;
          {
            previousDispatcher = ReactCurrentDispatcher$1.current;
            ReactCurrentDispatcher$1.current = null;
            disableLogs();
          }
          try {
            if (construct) {
              var Fake = function() {
                throw Error();
              };
              Object.defineProperty(Fake.prototype, "props", {
                set: function() {
                  throw Error();
                }
              });
              if (typeof Reflect === "object" && Reflect.construct) {
                try {
                  Reflect.construct(Fake, []);
                } catch (x) {
                  control = x;
                }
                Reflect.construct(fn, [], Fake);
              } else {
                try {
                  Fake.call();
                } catch (x) {
                  control = x;
                }
                fn.call(Fake.prototype);
              }
            } else {
              try {
                throw Error();
              } catch (x) {
                control = x;
              }
              fn();
            }
          } catch (sample2) {
            if (sample2 && control && typeof sample2.stack === "string") {
              var sampleLines = sample2.stack.split("\n");
              var controlLines = control.stack.split("\n");
              var s = sampleLines.length - 1;
              var c = controlLines.length - 1;
              while (s >= 1 && c >= 0 && sampleLines[s] !== controlLines[c]) {
                c--;
              }
              for (; s >= 1 && c >= 0; s--, c--) {
                if (sampleLines[s] !== controlLines[c]) {
                  if (s !== 1 || c !== 1) {
                    do {
                      s--;
                      c--;
                      if (c < 0 || sampleLines[s] !== controlLines[c]) {
                        var _frame = "\n" + sampleLines[s].replace(" at new ", " at ");
                        if (fn.displayName && _frame.includes("<anonymous>")) {
                          _frame = _frame.replace("<anonymous>", fn.displayName);
                        }
                        {
                          if (typeof fn === "function") {
                            componentFrameCache.set(fn, _frame);
                          }
                        }
                        return _frame;
                      }
                    } while (s >= 1 && c >= 0);
                  }
                  break;
                }
              }
            }
          } finally {
            reentry = false;
            {
              ReactCurrentDispatcher$1.current = previousDispatcher;
              reenableLogs();
            }
            Error.prepareStackTrace = previousPrepareStackTrace;
          }
          var name = fn ? fn.displayName || fn.name : "";
          var syntheticFrame = name ? describeBuiltInComponentFrame(name) : "";
          {
            if (typeof fn === "function") {
              componentFrameCache.set(fn, syntheticFrame);
            }
          }
          return syntheticFrame;
        }
        function describeFunctionComponentFrame(fn, source, ownerFn) {
          {
            return describeNativeComponentFrame(fn, false);
          }
        }
        function shouldConstruct(Component2) {
          var prototype = Component2.prototype;
          return !!(prototype && prototype.isReactComponent);
        }
        function describeUnknownElementTypeFrameInDEV(type, source, ownerFn) {
          if (type == null) {
            return "";
          }
          if (typeof type === "function") {
            {
              return describeNativeComponentFrame(type, shouldConstruct(type));
            }
          }
          if (typeof type === "string") {
            return describeBuiltInComponentFrame(type);
          }
          switch (type) {
            case REACT_SUSPENSE_TYPE:
              return describeBuiltInComponentFrame("Suspense");
            case REACT_SUSPENSE_LIST_TYPE:
              return describeBuiltInComponentFrame("SuspenseList");
          }
          if (typeof type === "object") {
            switch (type.$$typeof) {
              case REACT_FORWARD_REF_TYPE:
                return describeFunctionComponentFrame(type.render);
              case REACT_MEMO_TYPE:
                return describeUnknownElementTypeFrameInDEV(type.type, source, ownerFn);
              case REACT_LAZY_TYPE: {
                var lazyComponent = type;
                var payload = lazyComponent._payload;
                var init = lazyComponent._init;
                try {
                  return describeUnknownElementTypeFrameInDEV(init(payload), source, ownerFn);
                } catch (x) {
                }
              }
            }
          }
          return "";
        }
        var loggedTypeFailures = {};
        var ReactDebugCurrentFrame$1 = ReactSharedInternals.ReactDebugCurrentFrame;
        function setCurrentlyValidatingElement(element) {
          {
            if (element) {
              var owner = element._owner;
              var stack = describeUnknownElementTypeFrameInDEV(element.type, element._source, owner ? owner.type : null);
              ReactDebugCurrentFrame$1.setExtraStackFrame(stack);
            } else {
              ReactDebugCurrentFrame$1.setExtraStackFrame(null);
            }
          }
        }
        function checkPropTypes(typeSpecs, values, location2, componentName, element) {
          {
            var has = Function.call.bind(hasOwnProperty);
            for (var typeSpecName in typeSpecs) {
              if (has(typeSpecs, typeSpecName)) {
                var error$1 = void 0;
                try {
                  if (typeof typeSpecs[typeSpecName] !== "function") {
                    var err = Error((componentName || "React class") + ": " + location2 + " type `" + typeSpecName + "` is invalid; it must be a function, usually from the `prop-types` package, but received `" + typeof typeSpecs[typeSpecName] + "`.This often happens because of typos such as `PropTypes.function` instead of `PropTypes.func`.");
                    err.name = "Invariant Violation";
                    throw err;
                  }
                  error$1 = typeSpecs[typeSpecName](values, typeSpecName, componentName, location2, null, "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED");
                } catch (ex) {
                  error$1 = ex;
                }
                if (error$1 && !(error$1 instanceof Error)) {
                  setCurrentlyValidatingElement(element);
                  error("%s: type specification of %s `%s` is invalid; the type checker function must return `null` or an `Error` but returned a %s. You may have forgotten to pass an argument to the type checker creator (arrayOf, instanceOf, objectOf, oneOf, oneOfType, and shape all require an argument).", componentName || "React class", location2, typeSpecName, typeof error$1);
                  setCurrentlyValidatingElement(null);
                }
                if (error$1 instanceof Error && !(error$1.message in loggedTypeFailures)) {
                  loggedTypeFailures[error$1.message] = true;
                  setCurrentlyValidatingElement(element);
                  error("Failed %s type: %s", location2, error$1.message);
                  setCurrentlyValidatingElement(null);
                }
              }
            }
          }
        }
        function setCurrentlyValidatingElement$1(element) {
          {
            if (element) {
              var owner = element._owner;
              var stack = describeUnknownElementTypeFrameInDEV(element.type, element._source, owner ? owner.type : null);
              setExtraStackFrame(stack);
            } else {
              setExtraStackFrame(null);
            }
          }
        }
        var propTypesMisspellWarningShown;
        {
          propTypesMisspellWarningShown = false;
        }
        function getDeclarationErrorAddendum() {
          if (ReactCurrentOwner.current) {
            var name = getComponentNameFromType(ReactCurrentOwner.current.type);
            if (name) {
              return "\n\nCheck the render method of `" + name + "`.";
            }
          }
          return "";
        }
        function getSourceInfoErrorAddendum(source) {
          if (source !== void 0) {
            var fileName = source.fileName.replace(/^.*[\\\/]/, "");
            var lineNumber = source.lineNumber;
            return "\n\nCheck your code at " + fileName + ":" + lineNumber + ".";
          }
          return "";
        }
        function getSourceInfoErrorAddendumForProps(elementProps) {
          if (elementProps !== null && elementProps !== void 0) {
            return getSourceInfoErrorAddendum(elementProps.__source);
          }
          return "";
        }
        var ownerHasKeyUseWarning = {};
        function getCurrentComponentErrorInfo(parentType) {
          var info = getDeclarationErrorAddendum();
          if (!info) {
            var parentName = typeof parentType === "string" ? parentType : parentType.displayName || parentType.name;
            if (parentName) {
              info = "\n\nCheck the top-level render call using <" + parentName + ">.";
            }
          }
          return info;
        }
        function validateExplicitKey(element, parentType) {
          if (!element._store || element._store.validated || element.key != null) {
            return;
          }
          element._store.validated = true;
          var currentComponentErrorInfo = getCurrentComponentErrorInfo(parentType);
          if (ownerHasKeyUseWarning[currentComponentErrorInfo]) {
            return;
          }
          ownerHasKeyUseWarning[currentComponentErrorInfo] = true;
          var childOwner = "";
          if (element && element._owner && element._owner !== ReactCurrentOwner.current) {
            childOwner = " It was passed a child from " + getComponentNameFromType(element._owner.type) + ".";
          }
          {
            setCurrentlyValidatingElement$1(element);
            error('Each child in a list should have a unique "key" prop.%s%s See https://reactjs.org/link/warning-keys for more information.', currentComponentErrorInfo, childOwner);
            setCurrentlyValidatingElement$1(null);
          }
        }
        function validateChildKeys(node, parentType) {
          if (typeof node !== "object") {
            return;
          }
          if (isArray(node)) {
            for (var i = 0; i < node.length; i++) {
              var child = node[i];
              if (isValidElement(child)) {
                validateExplicitKey(child, parentType);
              }
            }
          } else if (isValidElement(node)) {
            if (node._store) {
              node._store.validated = true;
            }
          } else if (node) {
            var iteratorFn = getIteratorFn(node);
            if (typeof iteratorFn === "function") {
              if (iteratorFn !== node.entries) {
                var iterator = iteratorFn.call(node);
                var step;
                while (!(step = iterator.next()).done) {
                  if (isValidElement(step.value)) {
                    validateExplicitKey(step.value, parentType);
                  }
                }
              }
            }
          }
        }
        function validatePropTypes(element) {
          {
            var type = element.type;
            if (type === null || type === void 0 || typeof type === "string") {
              return;
            }
            var propTypes;
            if (typeof type === "function") {
              propTypes = type.propTypes;
            } else if (typeof type === "object" && (type.$$typeof === REACT_FORWARD_REF_TYPE || // Note: Memo only checks outer props here.
            // Inner props are checked in the reconciler.
            type.$$typeof === REACT_MEMO_TYPE)) {
              propTypes = type.propTypes;
            } else {
              return;
            }
            if (propTypes) {
              var name = getComponentNameFromType(type);
              checkPropTypes(propTypes, element.props, "prop", name, element);
            } else if (type.PropTypes !== void 0 && !propTypesMisspellWarningShown) {
              propTypesMisspellWarningShown = true;
              var _name = getComponentNameFromType(type);
              error("Component %s declared `PropTypes` instead of `propTypes`. Did you misspell the property assignment?", _name || "Unknown");
            }
            if (typeof type.getDefaultProps === "function" && !type.getDefaultProps.isReactClassApproved) {
              error("getDefaultProps is only used on classic React.createClass definitions. Use a static property named `defaultProps` instead.");
            }
          }
        }
        function validateFragmentProps(fragment) {
          {
            var keys = Object.keys(fragment.props);
            for (var i = 0; i < keys.length; i++) {
              var key = keys[i];
              if (key !== "children" && key !== "key") {
                setCurrentlyValidatingElement$1(fragment);
                error("Invalid prop `%s` supplied to `React.Fragment`. React.Fragment can only have `key` and `children` props.", key);
                setCurrentlyValidatingElement$1(null);
                break;
              }
            }
            if (fragment.ref !== null) {
              setCurrentlyValidatingElement$1(fragment);
              error("Invalid attribute `ref` supplied to `React.Fragment`.");
              setCurrentlyValidatingElement$1(null);
            }
          }
        }
        function createElementWithValidation(type, props, children) {
          var validType = isValidElementType(type);
          if (!validType) {
            var info = "";
            if (type === void 0 || typeof type === "object" && type !== null && Object.keys(type).length === 0) {
              info += " You likely forgot to export your component from the file it's defined in, or you might have mixed up default and named imports.";
            }
            var sourceInfo = getSourceInfoErrorAddendumForProps(props);
            if (sourceInfo) {
              info += sourceInfo;
            } else {
              info += getDeclarationErrorAddendum();
            }
            var typeString;
            if (type === null) {
              typeString = "null";
            } else if (isArray(type)) {
              typeString = "array";
            } else if (type !== void 0 && type.$$typeof === REACT_ELEMENT_TYPE) {
              typeString = "<" + (getComponentNameFromType(type.type) || "Unknown") + " />";
              info = " Did you accidentally export a JSX literal instead of a component?";
            } else {
              typeString = typeof type;
            }
            {
              error("React.createElement: type is invalid -- expected a string (for built-in components) or a class/function (for composite components) but got: %s.%s", typeString, info);
            }
          }
          var element = createElement.apply(this, arguments);
          if (element == null) {
            return element;
          }
          if (validType) {
            for (var i = 2; i < arguments.length; i++) {
              validateChildKeys(arguments[i], type);
            }
          }
          if (type === REACT_FRAGMENT_TYPE) {
            validateFragmentProps(element);
          } else {
            validatePropTypes(element);
          }
          return element;
        }
        var didWarnAboutDeprecatedCreateFactory = false;
        function createFactoryWithValidation(type) {
          var validatedFactory = createElementWithValidation.bind(null, type);
          validatedFactory.type = type;
          {
            if (!didWarnAboutDeprecatedCreateFactory) {
              didWarnAboutDeprecatedCreateFactory = true;
              warn("React.createFactory() is deprecated and will be removed in a future major release. Consider using JSX or use React.createElement() directly instead.");
            }
            Object.defineProperty(validatedFactory, "type", {
              enumerable: false,
              get: function() {
                warn("Factory.type is deprecated. Access the class directly before passing it to createFactory.");
                Object.defineProperty(this, "type", {
                  value: type
                });
                return type;
              }
            });
          }
          return validatedFactory;
        }
        function cloneElementWithValidation(element, props, children) {
          var newElement = cloneElement.apply(this, arguments);
          for (var i = 2; i < arguments.length; i++) {
            validateChildKeys(arguments[i], newElement.type);
          }
          validatePropTypes(newElement);
          return newElement;
        }
        function startTransition(scope, options) {
          var prevTransition = ReactCurrentBatchConfig.transition;
          ReactCurrentBatchConfig.transition = {};
          var currentTransition = ReactCurrentBatchConfig.transition;
          {
            ReactCurrentBatchConfig.transition._updatedFibers = /* @__PURE__ */ new Set();
          }
          try {
            scope();
          } finally {
            ReactCurrentBatchConfig.transition = prevTransition;
            {
              if (prevTransition === null && currentTransition._updatedFibers) {
                var updatedFibersCount = currentTransition._updatedFibers.size;
                if (updatedFibersCount > 10) {
                  warn("Detected a large number of updates inside startTransition. If this is due to a subscription please re-write it to use React provided hooks. Otherwise concurrent mode guarantees are off the table.");
                }
                currentTransition._updatedFibers.clear();
              }
            }
          }
        }
        var didWarnAboutMessageChannel = false;
        var enqueueTaskImpl = null;
        function enqueueTask(task) {
          if (enqueueTaskImpl === null) {
            try {
              var requireString = ("require" + Math.random()).slice(0, 7);
              var nodeRequire = module && module[requireString];
              enqueueTaskImpl = nodeRequire.call(module, "timers").setImmediate;
            } catch (_err) {
              enqueueTaskImpl = function(callback) {
                {
                  if (didWarnAboutMessageChannel === false) {
                    didWarnAboutMessageChannel = true;
                    if (typeof MessageChannel === "undefined") {
                      error("This browser does not have a MessageChannel implementation, so enqueuing tasks via await act(async () => ...) will fail. Please file an issue at https://github.com/facebook/react/issues if you encounter this warning.");
                    }
                  }
                }
                var channel = new MessageChannel();
                channel.port1.onmessage = callback;
                channel.port2.postMessage(void 0);
              };
            }
          }
          return enqueueTaskImpl(task);
        }
        var actScopeDepth = 0;
        var didWarnNoAwaitAct = false;
        function act(callback) {
          {
            var prevActScopeDepth = actScopeDepth;
            actScopeDepth++;
            if (ReactCurrentActQueue.current === null) {
              ReactCurrentActQueue.current = [];
            }
            var prevIsBatchingLegacy = ReactCurrentActQueue.isBatchingLegacy;
            var result;
            try {
              ReactCurrentActQueue.isBatchingLegacy = true;
              result = callback();
              if (!prevIsBatchingLegacy && ReactCurrentActQueue.didScheduleLegacyUpdate) {
                var queue = ReactCurrentActQueue.current;
                if (queue !== null) {
                  ReactCurrentActQueue.didScheduleLegacyUpdate = false;
                  flushActQueue(queue);
                }
              }
            } catch (error2) {
              popActScope(prevActScopeDepth);
              throw error2;
            } finally {
              ReactCurrentActQueue.isBatchingLegacy = prevIsBatchingLegacy;
            }
            if (result !== null && typeof result === "object" && typeof result.then === "function") {
              var thenableResult = result;
              var wasAwaited = false;
              var thenable = {
                then: function(resolve, reject) {
                  wasAwaited = true;
                  thenableResult.then(function(returnValue2) {
                    popActScope(prevActScopeDepth);
                    if (actScopeDepth === 0) {
                      recursivelyFlushAsyncActWork(returnValue2, resolve, reject);
                    } else {
                      resolve(returnValue2);
                    }
                  }, function(error2) {
                    popActScope(prevActScopeDepth);
                    reject(error2);
                  });
                }
              };
              {
                if (!didWarnNoAwaitAct && typeof Promise !== "undefined") {
                  Promise.resolve().then(function() {
                  }).then(function() {
                    if (!wasAwaited) {
                      didWarnNoAwaitAct = true;
                      error("You called act(async () => ...) without await. This could lead to unexpected testing behaviour, interleaving multiple act calls and mixing their scopes. You should - await act(async () => ...);");
                    }
                  });
                }
              }
              return thenable;
            } else {
              var returnValue = result;
              popActScope(prevActScopeDepth);
              if (actScopeDepth === 0) {
                var _queue = ReactCurrentActQueue.current;
                if (_queue !== null) {
                  flushActQueue(_queue);
                  ReactCurrentActQueue.current = null;
                }
                var _thenable = {
                  then: function(resolve, reject) {
                    if (ReactCurrentActQueue.current === null) {
                      ReactCurrentActQueue.current = [];
                      recursivelyFlushAsyncActWork(returnValue, resolve, reject);
                    } else {
                      resolve(returnValue);
                    }
                  }
                };
                return _thenable;
              } else {
                var _thenable2 = {
                  then: function(resolve, reject) {
                    resolve(returnValue);
                  }
                };
                return _thenable2;
              }
            }
          }
        }
        function popActScope(prevActScopeDepth) {
          {
            if (prevActScopeDepth !== actScopeDepth - 1) {
              error("You seem to have overlapping act() calls, this is not supported. Be sure to await previous act() calls before making a new one. ");
            }
            actScopeDepth = prevActScopeDepth;
          }
        }
        function recursivelyFlushAsyncActWork(returnValue, resolve, reject) {
          {
            var queue = ReactCurrentActQueue.current;
            if (queue !== null) {
              try {
                flushActQueue(queue);
                enqueueTask(function() {
                  if (queue.length === 0) {
                    ReactCurrentActQueue.current = null;
                    resolve(returnValue);
                  } else {
                    recursivelyFlushAsyncActWork(returnValue, resolve, reject);
                  }
                });
              } catch (error2) {
                reject(error2);
              }
            } else {
              resolve(returnValue);
            }
          }
        }
        var isFlushing = false;
        function flushActQueue(queue) {
          {
            if (!isFlushing) {
              isFlushing = true;
              var i = 0;
              try {
                for (; i < queue.length; i++) {
                  var callback = queue[i];
                  do {
                    callback = callback(true);
                  } while (callback !== null);
                }
                queue.length = 0;
              } catch (error2) {
                queue = queue.slice(i + 1);
                throw error2;
              } finally {
                isFlushing = false;
              }
            }
          }
        }
        var createElement$1 = createElementWithValidation;
        var cloneElement$1 = cloneElementWithValidation;
        var createFactory = createFactoryWithValidation;
        var Children = {
          map: mapChildren,
          forEach: forEachChildren,
          count: countChildren,
          toArray,
          only: onlyChild
        };
        exports.Children = Children;
        exports.Component = Component;
        exports.Fragment = REACT_FRAGMENT_TYPE;
        exports.Profiler = REACT_PROFILER_TYPE;
        exports.PureComponent = PureComponent;
        exports.StrictMode = REACT_STRICT_MODE_TYPE;
        exports.Suspense = REACT_SUSPENSE_TYPE;
        exports.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = ReactSharedInternals;
        exports.act = act;
        exports.cloneElement = cloneElement$1;
        exports.createContext = createContext;
        exports.createElement = createElement$1;
        exports.createFactory = createFactory;
        exports.createRef = createRef;
        exports.forwardRef = forwardRef;
        exports.isValidElement = isValidElement;
        exports.lazy = lazy;
        exports.memo = memo3;
        exports.startTransition = startTransition;
        exports.unstable_act = act;
        exports.useCallback = useCallback;
        exports.useContext = useContext;
        exports.useDebugValue = useDebugValue;
        exports.useDeferredValue = useDeferredValue;
        exports.useEffect = useEffect6;
        exports.useId = useId;
        exports.useImperativeHandle = useImperativeHandle;
        exports.useInsertionEffect = useInsertionEffect;
        exports.useLayoutEffect = useLayoutEffect;
        exports.useMemo = useMemo;
        exports.useReducer = useReducer;
        exports.useRef = useRef2;
        exports.useState = useState5;
        exports.useSyncExternalStore = useSyncExternalStore4;
        exports.useTransition = useTransition;
        exports.version = ReactVersion;
        if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ !== "undefined" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop === "function") {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(new Error());
        }
      })();
    }
  }
});

// node_modules/react/index.js
var require_react = __commonJS({
  "node_modules/react/index.js"(exports, module) {
    "use strict";
    if (process.env.NODE_ENV === "production") {
      module.exports = require_react_production_min();
    } else {
      module.exports = require_react_development();
    }
  }
});

// node_modules/zustand/esm/react.mjs
function useStore(api, selector = identity) {
  const slice = import_react.default.useSyncExternalStore(
    api.subscribe,
    import_react.default.useCallback(() => selector(api.getState()), [api, selector]),
    import_react.default.useCallback(() => selector(api.getInitialState()), [api, selector])
  );
  import_react.default.useDebugValue(slice);
  return slice;
}
var import_react, identity, createImpl, create;
var init_react = __esm({
  "node_modules/zustand/esm/react.mjs"() {
    import_react = __toESM(require_react(), 1);
    init_vanilla();
    identity = (arg) => arg;
    createImpl = (createState) => {
      const api = createStore(createState);
      const useBoundStore = (selector) => useStore(api, selector);
      Object.assign(useBoundStore, api);
      return useBoundStore;
    };
    create = (createState) => createState ? createImpl(createState) : createImpl;
  }
});

// node_modules/zustand/esm/index.mjs
var init_esm = __esm({
  "node_modules/zustand/esm/index.mjs"() {
    init_vanilla();
    init_react();
  }
});

// src/store/settings.ts
var settings_exports = {};
__export(settings_exports, {
  DEFAULT_LLM: () => DEFAULT_LLM,
  effectiveLlm: () => effectiveLlm,
  followsKind: () => followsKind,
  llmDirty: () => llmDirty,
  llmOfKind: () => llmOfKind,
  resolveLlmKind: () => resolveLlmKind,
  useSettings: () => useSettings
});
function load() {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? "{}");
  } catch {
    return {};
  }
}
function resolveLlmKind(st, kind) {
  const seen = /* @__PURE__ */ new Set();
  let k = kind;
  while (k !== "main") {
    if (seen.has(k)) return "main";
    seen.add(k);
    const s = st[k];
    if (!s.same) return k;
    k = s.follow ?? "main";
  }
  return "main";
}
function followsKind(st, other, kind) {
  const seen = /* @__PURE__ */ new Set();
  let k = other;
  while (k !== "main" && !seen.has(k)) {
    if (k === kind) return true;
    seen.add(k);
    const s = st[k];
    if (!s.same) return false;
    k = s.follow ?? "main";
  }
  return false;
}
var DEFAULT_LLM, llmDirty, KEY, useSettings, llmOfKind, effectiveLlm;
var init_settings = __esm({
  "src/store/settings.ts"() {
    "use strict";
    init_esm();
    DEFAULT_LLM = {
      backend: "custom",
      gguf_model: "",
      mmproj_file: "none",
      n_ctx: 16e3,
      n_gpu_layers: -1,
      text_encoder_name: "",
      clip_loader_type: "Auto",
      or_model_text: "",
      or_model_vision: "",
      // OpenRouter has no default model: the user picks one
      custom_base: "http://localhost:3000/v1",
      custom_model: "",
      custom_ctx: 0,
      temperature: 0.7,
      max_tokens: 1e3
    };
    llmDirty = {
      main: /* @__PURE__ */ new Set(),
      vision: /* @__PURE__ */ new Set(),
      same: false,
      /** changed here and not saved yet: what the server sends does not replace it */
      translate: /* @__PURE__ */ new Set()
    };
    KEY = "canvers.settings.v1";
    useSettings = create((set2, get) => {
      const saved = load();
      const persist = () => {
        const { comfyUrl, llm, live, vision, director, translate, models, saveSubfolder, music, video, hostPanels, h3Turbo, lastParams } = get();
        try {
          localStorage.setItem(KEY, JSON.stringify({ comfyUrl, llm, live, vision, director, translate, models, saveSubfolder, music, video, hostPanels, h3Turbo, lastParams }));
        } catch {
        }
      };
      return {
        comfyUrl: saved.comfyUrl ?? "",
        llm: { ...DEFAULT_LLM, ...saved.llm ?? {} },
        vision: { same: saved.vision?.same ?? true, follow: saved.vision?.follow ?? "main", llm: { ...DEFAULT_LLM, ...saved.vision?.llm ?? {} } },
        live: { same: saved.live?.same ?? true, follow: saved.live?.follow ?? "main", llm: { ...DEFAULT_LLM, temperature: 0.5, max_tokens: 3500, ...saved.live?.llm ?? {} } },
        director: { same: saved.director?.same ?? false, follow: saved.director?.follow ?? "main", llm: { ...DEFAULT_LLM, ...saved.llm ?? {}, temperature: 0.6, max_tokens: 7e3, ...saved.director?.llm ?? {} } },
        translate: { same: saved.translate?.same ?? false, follow: saved.translate?.follow ?? "main", llm: { ...DEFAULT_LLM, temperature: 0.2, max_tokens: 4096, ...saved.translate?.llm ?? {} } },
        keys: { custom: "", openrouter: "" },
        models: saved.models ?? {},
        saveSubfolder: saved.saveSubfolder ?? "ai-one-canvers",
        hostPanels: saved.hostPanels ?? false,
        music: saved.music ?? {},
        video: saved.video ?? {},
        h3Turbo: { fl: saved.h3Turbo?.fl ?? "", ref: saved.h3Turbo?.ref ?? "", codec: saved.h3Turbo?.codec ?? "" },
        lastParams: saved.lastParams ?? {},
        rememberParam: (defId, key, v) => {
          set2({ lastParams: { ...get().lastParams, [defId]: { ...get().lastParams[defId], [key]: v } } });
          persist();
        },
        setH3Turbo: (patch) => {
          set2({ h3Turbo: { ...get().h3Turbo, ...patch } });
          persist();
        },
        setVideo: (k, v) => {
          set2({ video: { ...get().video, [k]: v } });
          persist();
        },
        setMusic: (k, v) => {
          set2({ music: { ...get().music, [k]: v } });
          persist();
        },
        set: (patch) => {
          set2(patch);
          persist();
        },
        setLlm: (patch) => {
          for (const k of Object.keys(patch)) llmDirty.main.add(k);
          set2({ llm: { ...get().llm, ...patch } });
          persist();
        },
        setVision: (patch) => {
          if ("same" in patch) llmDirty.same = true;
          set2({ vision: { ...get().vision, ...patch } });
          persist();
        },
        setVisionLlm: (patch) => {
          for (const k of Object.keys(patch)) llmDirty.vision.add(k);
          set2({ vision: { ...get().vision, llm: { ...get().vision.llm, ...patch } } });
          persist();
        },
        setDirector: (patch) => {
          set2({ director: { ...get().director, ...patch } });
          persist();
        },
        setDirectorLlm: (patch) => {
          set2({ director: { ...get().director, llm: { ...get().director.llm, ...patch } } });
          persist();
        },
        setTranslate: (patch) => {
          set2({ translate: { ...get().translate, ...patch } });
          persist();
        },
        setTranslateLlm: (patch, fromServer2) => {
          if (!fromServer2) for (const k of Object.keys(patch)) llmDirty.translate.add(k);
          set2({ translate: { ...get().translate, llm: { ...get().translate.llm, ...patch } } });
          persist();
        },
        setLive: (patch) => {
          set2({ live: { ...get().live, ...patch } });
          persist();
        },
        setLiveLlm: (patch) => {
          set2({ live: { ...get().live, llm: { ...get().live.llm, ...patch } } });
          persist();
        },
        setKey: (which, v) => set2({ keys: { ...get().keys, [which]: v } }),
        setModel: (family, patch) => {
          const cur = get().models[family] ?? { model: "", textEncoder: "", vae: "" };
          set2({ models: { ...get().models, [family]: { ...cur, ...patch } } });
          persist();
        }
      };
    });
    llmOfKind = (st, kind) => kind === "main" ? st.llm : st[kind].llm;
    effectiveLlm = (kind) => {
      const st = useSettings.getState();
      return llmOfKind(st, resolveLlmKind(st, kind));
    };
  }
});

// src/backend/http.ts
function wsUrl(clientId2) {
  const b = base();
  if (b) return b.replace(/^http/, "ws") + `/ws?clientId=${clientId2}`;
  const proto = location.protocol === "https:" ? "wss" : "ws";
  return `${proto}://${location.host}/ws?clientId=${clientId2}`;
}
async function getJson(path3) {
  const r = await fetch(url(path3));
  if (!r.ok) throw new Error(`${path3}: HTTP ${r.status}`);
  return r.json();
}
async function postJson(path3, body, signal, headers) {
  const r = await fetch(url(path3), { method: "POST", headers: { "Content-Type": "application/json", ...headers }, body: JSON.stringify(body), signal });
  if (!r.ok) throw new Error(`${path3}: HTTP ${r.status}`);
  return r.json();
}
var base, url, OURS;
var init_http = __esm({
  "src/backend/http.ts"() {
    "use strict";
    base = () => "";
    url = (path3) => base() + path3;
    OURS = { "X-TJ-Node": "1" };
  }
});

// src/registry/index.ts
function paramsFor(def, engineId) {
  const eng = engineFor(def, engineId);
  return eng?.params ?? def.params;
}
function engineFor(def, engineId) {
  return def.engines?.find((e) => e.id === engineId) ?? def.engines?.find((e) => e.default) ?? def.engines?.[0];
}
function defaultParams(def, engineId) {
  const out = {};
  for (const p of paramsFor(def, engineId)) out[p.id] = p.default;
  return out;
}
function compatible(a, b) {
  if (a === b || a === "any" || b === "any") return true;
  const imageLike = (t2) => t2 === "image" || t2 === "mask";
  return imageLike(a) && imageLike(b);
}
var sel, dyn, slider, num, text, toggle, ASPECTS, aspect, seed, megapixels, sampler, grainParams, loras, autoEnhance, negative, sizeParams, krea2, anima, qwen, angleParams, qwen21, IG_RES, igLora, igCommon, ideogramT2I, ideogramEdit, moss, tune, single, batchWhen, sdxl, h3Params, klein, zimage, P, edit, REGISTRY, byId;
var init_registry = __esm({
  "src/registry/index.ts"() {
    "use strict";
    sel = (id, label, options, def, extra = {}) => ({ id, label, control: { kind: "select", options }, default: def, ...extra });
    dyn = (id, label, source, def = "none", extra = {}) => ({ id, label, control: { kind: "select", options: [def], source }, default: def, ...extra });
    slider = (id, label, min, max, step, def, extra = {}) => ({ id, label, control: { kind: "slider", min, max, step }, default: def, ...extra });
    num = (id, label, def, extra = {}, min, max, step) => ({ id, label, control: { kind: "number", min, max, step }, default: def, ...extra });
    text = (id, label, def = "", multiline = false, extra = {}) => ({ id, label, control: { kind: "text", multiline }, default: def, ...extra });
    toggle = (id, label, def = false, extra = {}) => ({ id, label, control: { kind: "toggle" }, default: def, ...extra });
    ASPECTS = ["1:1", "16:9", "9:16", "4:3", "3:4", "3:2", "2:3", "21:9"];
    aspect = (def = "1:1") => sel("aspect", "Aspect ratio", ASPECTS, def);
    seed = { id: "seed", label: "Seed", control: { kind: "seed" }, default: -1, advanced: true };
    megapixels = (def = 1) => slider("megapixels", "Size (MP)", 0.25, 4, 0.25, def);
    sampler = (steps, cfg3, smp, sch = "simple") => [
      slider("steps", "Steps", 1, 60, 1, steps, { advanced: true }),
      slider("cfg", "Guidance", 0, 15, 0.1, cfg3, { advanced: true }),
      dyn("sampler", "Sampler", "samplers", smp, { advanced: true }),
      dyn("scheduler", "Scheduler", "schedulers", sch, { advanced: true })
    ];
    grainParams = [
      toggle("grain_on", "Film Grain", false, { note: "adds film grain to the finished picture (local only)" }),
      slider("grain_amount", "Amount", 0, 1, 0.05, 0.25, { when: (p) => !!p.grain_on }),
      slider("grain_size", "Size", 0.01, 3, 0.05, 0.1, { when: (p) => !!p.grain_on }),
      slider("grain_color", "Color", 0, 1, 0.1, 0, { when: (p) => !!p.grain_on }),
      slider("grain_lum", "Lum bias", 0, 1, 0.1, 0, { when: (p) => !!p.grain_on }),
      sel("grain_noise", "Noise", ["smooth", "grainy"], "smooth", { when: (p) => !!p.grain_on })
    ];
    loras = (fam, grain = true) => [
      ...grain ? grainParams : [],
      dyn("lora1", "LoRA 1", `loras:${fam}`, "none", { advanced: true }),
      slider("lora1_strength", "LoRA 1 strength", 0, 2, 0.05, 1, { advanced: true, when: (p) => p.lora1 !== "none" }),
      dyn("lora2", "LoRA 2", `loras:${fam}`, "none", { advanced: true }),
      slider("lora2_strength", "LoRA 2 strength", 0, 2, 0.05, 1, { advanced: true, when: (p) => p.lora2 !== "none" }),
      toggle("turbo_mode", "Turbo Mode", false, { note: "uses the Turbo LoRA chosen in Settings \u2192 Image models", turboFor: fam })
    ];
    autoEnhance = toggle("auto_enhance", "Auto enhance prompt", false, { note: "before generating" });
    negative = text("negative", "Negative prompt", "", true, { advanced: true });
    sizeParams = (on) => on ? [
      { id: "size_mode", label: "Size", control: { kind: "select", options: ["mp", "wh"], labels: { mp: "Aspect + MP", wh: "Custom W \xD7 H" } }, default: "mp" },
      { ...aspect(), when: (p) => p.size_mode !== "wh" },
      { ...megapixels(), when: (p) => p.size_mode !== "wh" },
      num("width", "Width (px)", 1024, { when: (p) => p.size_mode === "wh" }, 256, 4096, 16),
      num("height", "Height (px)", 1024, { when: (p) => p.size_mode === "wh" }, 256, 4096, 16)
    ] : [];
    krea2 = (id, label, extra = [], size = false) => ({
      id,
      label,
      family: "krea2",
      params: [...sizeParams(size), ...extra, autoEnhance, ...sampler(8, 1, "euler"), negative, ...loras("krea2"), num("batch", "Batch", 1, { advanced: true }, 1, 4, 1), seed]
    });
    anima = (id, label, extra = [], size = false) => ({
      id,
      label,
      family: "anima",
      params: [...sizeParams(size), ...extra, autoEnhance, ...sampler(30, 4, "euler"), negative, ...loras("anima"), num("batch", "Batch", 1, { advanced: true }, 1, 4, 1), seed]
    });
    qwen = (id, label, extra = [], size = false) => ({
      id,
      label,
      family: "qwen",
      params: [...sizeParams(size), ...extra, autoEnhance, ...sampler(20, 4, "euler"), negative, ...loras("qwen"), num("batch", "Batch", 1, { advanced: true }, 1, 4, 1), seed]
    });
    angleParams = (fam) => [slider("angle_h", "Horizontal angle (\xB0)", 0, 359, 1, 0), slider("angle_v", "Vertical angle (\xB0)", -45, 75, 1, 0), slider("angle_zoom", "Distance (close 1 \u2026 wide 10)", 1, 10, 0.5, 5), dyn("angle_lora", "Angle LoRA", `loras:${fam}`, "none"), slider("angle_strength", "Angle LoRA strength", 0, 2, 0.05, 1)];
    qwen21 = (id, label, extra = [], size = false) => ({
      id,
      label,
      family: "qwen21",
      params: [...sizeParams(size), ...extra, autoEnhance, ...sampler(20, 1, "euler"), negative, ...loras("qwen21"), num("batch", "Batch", 1, { advanced: true }, 1, 4, 1), seed]
    });
    IG_RES = ["1184 \xD7 1760 (2:3)", "1760 \xD7 1184 (3:2)", "1440 \xD7 1440 (1:1)", "1248 \xD7 1664 (3:4)", "1664 \xD7 1248 (4:3)", "1088 \xD7 1920 (9:16)", "1920 \xD7 1088 (16:9)", "1024 \xD7 1024 (1:1)", "2048 \xD7 2048 (1:1)", "2048 \xD7 768 (21:9)", "Custom"];
    igLora = (n4) => [
      dyn(`ig_lora${n4}`, `LoRA ${n4}`, "loras:ideogram46", "none", { advanced: true }),
      slider(`ig_lora${n4}_strength`, `LoRA ${n4} strength`, 0, 2, 0.05, 1, { advanced: true, when: (p) => !!p[`ig_lora${n4}`] && p[`ig_lora${n4}`] !== "none" })
    ];
    igCommon = [dyn("ig_sampler", "Sampler", "samplers", "euler", { advanced: true }), slider("temperature", "Magic Prompt temperature", 0, 2, 0.05, 0.7, { advanced: true }), ...igLora(1), ...igLora(2), ...igLora(3), seed];
    ideogramT2I = {
      id: "ideogram46",
      label: "Ideogram 4.6 (local)",
      family: "ideogram46",
      params: [
        sel("resolution", "Resolution", IG_RES, IG_RES[0]),
        num("width", "Width (px)", 1184, { when: (p) => p.resolution === "Custom" }, 256, 4096, 32),
        num("height", "Height (px)", 1760, { when: (p) => p.resolution === "Custom" }, 256, 4096, 32),
        ...grainParams,
        toggle("auto_prompt", "Auto Prompt", false, { note: "Magic Prompt rewrites the prompt", when: (p) => !p.ig_layout }),
        toggle("ig_turbo", "Turbo Mode", false, { note: "needs a text-to-image turbo LoRA in Settings" }),
        num("turbo_steps", "Steps (Turbo)", 4, { when: (p) => !!p.ig_turbo }, 1, 100, 1),
        num("ig_steps", "Steps", 12, { when: (p) => !p.ig_turbo }, 1, 100, 1),
        ...igCommon
      ]
    };
    ideogramEdit = {
      id: "ideogram46-edit",
      label: "Ideogram 4.6 \u2014 edit, up to 3 more references (local)",
      family: "ideogram46",
      params: [
        ...grainParams,
        toggle("auto_prompt", "Auto Prompt", true, { note: "Magic Prompt rewrites the prompt" }),
        toggle("ig_turbo", "Turbo Mode", true, { note: "turbotime LoRA" }),
        num("turbo_steps", "Steps (Turbo)", 2, { when: (p) => !!p.ig_turbo }, 1, 100, 1),
        num("ig_steps", "Steps", 12, { when: (p) => !p.ig_turbo }, 1, 100, 1),
        toggle("snapback", "Snapback (keep unchanged areas)", true),
        num("snap_threshold", "Threshold", 15, { when: (p) => p.snapback !== false }, 0, 255, 1),
        num("snap_blur", "Blur", 8, { when: (p) => p.snapback !== false }, 0, 100, 1),
        num("snap_feather", "Feather", 60, { when: (p) => p.snapback !== false }, 0, 500, 1),
        toggle("snap_shade", "Shade match", true, { when: (p) => p.snapback !== false }),
        ...igCommon
      ]
    };
    moss = (id, label, extra = [], size = false) => ({
      id,
      label,
      family: "moss",
      params: [...sizeParams(size), ...extra, autoEnhance, ...sampler(25, 2.5, "er_sde"), { ...negative, default: "nsfw, worst quality, bad anatomy, watermark, jpeg artifact" }, toggle("slg", "Skip layer guidance", false, { note: "layer 22", advanced: true }), ...loras("moss"), num("batch", "Batch", 1, { advanced: true }, 1, 4, 1), seed]
    });
    tune = (e, d, drop = []) => ({ ...e, params: (e.params ?? []).filter((p) => !drop.includes(p.id)).map((p) => p.id in d ? { ...p, default: d[p.id] } : p) });
    single = (e, ...more) => tune(e, {}, ["batch", ...more]);
    batchWhen = (e, when) => ({ ...e, params: (e.params ?? []).map((p) => p.id === "batch" ? { ...p, when } : p) });
    sdxl = (id, label, extra = [], size = false) => ({
      id,
      label,
      family: "sdxl",
      params: [...sizeParams(size), ...extra, autoEnhance, ...sampler(20, 7, "euler_ancestral", "karras"), { ...negative, default: "low quality, deformed, blurry, watermark, ugly, bad anatomy, disfigured, mutated, extra limbs, poorly drawn face, bad proportions, jpeg artifacts, overexposed, underexposed, nsfw" }, ...loras("sdxl"), num("batch", "Batch", 1, { advanced: true }, 1, 4, 1), seed]
    });
    h3Params = (ref) => [
      sel("aspect", "Aspect ratio", [...ASPECTS, "auto"], "16:9"),
      megapixels(0.9),
      slider("seconds", "Clip length (s)", 5.2, 15, 0.5, 8),
      sel("continuity", "Several clips (separate prompts with ---)", ["none", "lastframe", "onetake"], "lastframe"),
      toggle("stitch", "Stitch clips into one video", true, { note: "Joins only the --- clips of this card. To join several cards, use Video Stitch." }),
      slider("steps", "Steps (no turbo)", 1, 60, 1, 20, { advanced: true }),
      dyn("sampler", "Sampler", "samplers", "er_sde", { advanced: true }),
      dyn("scheduler", "Scheduler", "schedulers", "simple", { advanced: true }),
      dyn("upscale_model", "Upscale model (after render)", "upscalers", "none", { advanced: true }),
      toggle("auto_prompt", "Auto Prompt", false, { note: "Write the prompt with the LLM before generating." }),
      // CodecOPSD (STUDIO_ONE v1.99.0): drawn by the icon row (ui/SwitchStrip.tsx); on by default, but left out until its LoRA is picked ('' = the remembered one)
      ...ref ? [toggle("codec_on", "CodecOPSD", true), dyn("codec_lora", "CodecOPSD LoRA", "loras:codecopsd", ""), num("codec_strength", "Strength", 1, {}, 0, 2, 0.05)] : [],
      seed
    ];
    klein = (id, label, extra = [], size = false) => ({
      id,
      label,
      family: "klein",
      params: [...sizeParams(size), ...extra, autoEnhance, ...sampler(4, 1, "euler"), { ...negative, default: "low quality, deformed, blurry, watermark, ugly, bad anatomy, disfigured, mutated, extra limbs, poorly drawn face, bad proportions, gross proportions, jpeg artifacts, overexposed, underexposed" }, ...loras("klein"), num("batch", "Batch", 1, { advanced: true }, 1, 4, 1), seed]
    });
    zimage = (id, label, extra = [], size = false) => ({
      id,
      label,
      family: "zimage",
      params: [...sizeParams(size), ...extra, autoEnhance, ...sampler(8, 1, "euler"), negative, ...loras("zimage"), num("batch", "Batch", 1, { advanced: true }, 1, 4, 1), seed]
    });
    P = {
      textIn: (id = "prompt", label = "Prompt", optional = false) => ({ id, label, type: "text", optional }),
      textOut: (id = "text", label = "Text") => ({ id, label, type: "text" }),
      imgIn: (id = "image", label = "Image", optional = false, multi = false) => ({ id, label, type: "image", optional, multi }),
      imgOut: (id = "image", label = "Image") => ({ id, label, type: "image" }),
      maskIn: (id = "mask", label = "Mask", optional = false) => ({ id, label, type: "mask", optional }),
      maskOut: (id = "mask", label = "Mask") => ({ id, label, type: "mask" }),
      loraIn: () => ({ id: "loras", label: "LoRA cards", type: "lora", optional: true, multi: true }),
      cardIn: (label = "Option cards") => ({ id: "cards", label, type: "pipe", optional: true, multi: true }),
      seedIn: () => ({ id: "seed_in", label: "Seed", type: "number", optional: true })
    };
    edit = (id, title, params, description, inputs = [P.imgIn()], outputs = [P.imgOut()]) => ({ id, title, category: "Edit", kind: "edit", inputs, outputs, params, description });
    REGISTRY = [
      // ============================================================ Text / LLM
      {
        id: "prompt",
        title: "Prompt",
        category: "Text / LLM",
        kind: "source",
        inputs: [{ id: "vars", label: "Add-ons", type: "text", optional: true, multi: true }, { id: "camera", label: "Camera", type: "pipe", optional: true }],
        outputs: [P.textOut()],
        params: [text("text", "Prompt", "", true)],
        description: "Free text. Anything wired into Add-ons is appended."
      },
      {
        id: "camera-control",
        title: "Camera Prompt",
        category: "Text / LLM",
        kind: "source",
        inputs: [],
        outputs: [{ id: "camera", label: "Camera", type: "pipe" }],
        params: [],
        description: "Wire into the Camera input of a Prompt card: the camera sentence is added to the prompt when an image is generated."
      },
      {
        id: "concat",
        title: "Prompt Concatenator",
        category: "Text / LLM",
        kind: "source",
        inputs: [{ id: "texts", label: "Texts", type: "text", multi: true }],
        outputs: [P.textOut()],
        params: [text("separator", "Separator", ", ")],
        description: "Join several texts into one."
      },
      {
        id: "llm-tj",
        title: "LLM (TJ)",
        category: "Text / LLM",
        kind: "llm",
        inputs: [P.textIn("text", "Text", true), P.imgIn("image", "Image", true)],
        outputs: [P.textOut()],
        params: [text("system", "System prompt", "You are a helpful assistant. Answer concisely.", true), text("prompt", "Prompt", "", true), slider("temperature", "Temperature (0 = settings)", 0, 2, 0.05, 0, { advanced: true })],
        description: "Ask any model. Backend (Local GGUF \xB7 ComfyUI TextGenerate \xB7 OpenRouter \xB7 Connect Custom) is chosen in Settings."
      },
      {
        id: "prompt-enhancer",
        title: "Prompt Enhancer",
        category: "Text / LLM",
        kind: "llm",
        inputs: [P.textIn("text", "Text"), P.imgIn("image", "Reference images (optional)", true, true)],
        outputs: [P.textOut()],
        params: [dyn("fmt", "Write for", "promptformats", "auto"), dyn("aes", "Aesthetic", "promptaesthetics", "None (no aesthetic injection)"), sel("purpose", "For", ["Image", "Video"], "Image"), text("style", "Guidelines", "Rewrite as a rich, detailed generation prompt. Keep the core idea.", true)],
        description: "Rewrites a short idea into a detailed prompt."
      },
      {
        id: "music-writer",
        title: "Music Writer (LLM)",
        category: "Text / LLM",
        kind: "llm",
        inputs: [P.textIn("text", "Idea / theme / lyrics")],
        outputs: [P.textOut()],
        params: [sel("task", "Write", ["lyrics from theme", "lyrics from title", "enhance lyrics", "style caption \u2014 Ace-Step", "style caption \u2014 MiniMax Music", "style caption \u2014 YuE2", "cover prompt", "song title"], "lyrics from theme")],
        description: "Uses your LLM and the MusicMaker prompt library to write lyrics, a style caption, a cover prompt or a title. Wire the result into Music Generate."
      },
      {
        id: "image-describer",
        title: "Image Describer",
        category: "Text / LLM",
        kind: "llm",
        inputs: [P.imgIn()],
        outputs: [P.textOut()],
        params: [sel("task", "Describe as", ["Plain description", "Generation prompt", "Booru-style tags", "Pose & anatomy"], "Generation prompt"), text("guidelines", "Extra guidelines", "", true)],
        description: "Turns an image into text with a vision model."
      },
      // ============================================================ Image generation
      {
        id: "image-generate",
        title: "Image Generate",
        category: "Image",
        kind: "generate",
        inputs: [P.textIn(), P.loraIn(), { id: "layout", label: "Moss boxes card (R2I)", type: "pipe", optional: true }, P.seedIn()],
        outputs: [P.imgOut()],
        params: [],
        engines: [
          { ...krea2("krea2", "Krea 2 (local)", [], true), default: true },
          qwen21("qwen21", "Qwen Image 2.1 (local)", [], true),
          ideogramT2I,
          zimage("zimage", "Z-Image Turbo (local)", [], true),
          klein("klein", "Flux.2 Klein (local)", [], true),
          qwen("qwen", "Qwen Image Edit 2511 (local)", [], true),
          anima("anima", "Anima (local)", [], true),
          sdxl("sdxl", "SDXL (local)", [], true),
          moss("moss", "Moss Image \u2014 T2I (local)", [], true),
          moss("moss-r2i", "Moss Image \u2014 R2I bboxes (local, wire a Moss Boxes card)", [], true)
        ],
        description: "Text to image on your own ComfyUI."
      },
      {
        id: "image-edit",
        title: "Image Edit",
        category: "Image",
        kind: "generate",
        inputs: [P.textIn(), P.imgIn("image", "Images", false, true), P.loraIn(), P.seedIn()],
        outputs: [P.imgOut()],
        params: [],
        engines: [
          { ...single(klein("klein-edit", "Flux.2 Klein \u2014 edit with references (local)")), default: true },
          single(qwen21("qwen21-edit", "Qwen Image 2.1 \u2014 up to 10 references (local)")),
          ideogramEdit,
          { ...single(qwen("qwen-edit", "Qwen Image Edit 2511 \u2014 up to 3 references (local)")) },
          single(klein("klein-i2i", "Flux.2 Klein \u2014 img2img (local)", [slider("denoise", "Denoise", 0.05, 1, 0.05, 0.75)])),
          single(zimage("zimage-i2i", "Z-Image Turbo \u2014 img2img (local)", [slider("denoise", "Denoise", 0.05, 1, 0.05, 0.75)])),
          single(krea2("krea2-i2i", "Krea 2 \u2014 img2img (local)", [slider("denoise", "Denoise", 0.05, 1, 0.05, 0.75)])),
          single(anima("anima-i2i", "Anima \u2014 img2img (local)", [slider("denoise", "Denoise", 0.05, 1, 0.05, 0.75)])),
          single(sdxl("sdxl-i2i", "SDXL \u2014 img2img (local)", [slider("denoise", "Denoise", 0.05, 1, 0.05, 0.6)])),
          single(moss("moss-i2i", "Moss Image \u2014 I2I (local)", [slider("denoise", "Denoise", 0.05, 1, 0.05, 0.6)])),
          tune(moss("moss-depth", "Moss Image \u2014 I2I Depth (local, MoGe + control LoRA)", [
            dyn("md_lora", "Control LoRA (moss_image_color_depth_control)", "loras:moss", "none"),
            slider("md_lora_strength", "Control LoRA strength", 0, 2, 0.05, 1),
            dyn("md_moge", "MoGe model (geometry)", "moge", "none"),
            sel("md_output", "Geometry used as control", ["mask", "depth"], "mask", { note: "mask = silhouette (pose only) \xB7 depth = also face profile, shoulders, background" }),
            slider("md_strength", "Control strength", 0, 2, 0.05, 1),
            slider("md_start", "Control start", 0, 1, 0.05, 0),
            slider("md_end", "Control end", 0, 1, 0.05, 0.6)
          ]), { cfg: 3 }, ["slg"]),
          tune(moss("moss-edit", "Moss Image \u2014 EDIT (local, up to 3 more references)", [
            dyn("me_lora", "Edit LoRA (moss_image_edit_lora)", "loras:moss", "none"),
            slider("me_lora_strength", "Edit LoRA strength", 0, 2, 0.05, 1),
            dyn("me_format", "Edit format (must match the LoRA)", "editformats", "Moss-Image-Edit"),
            slider("me_img_strength", "Image strength", 0, 2, 0.05, 1),
            slider("me_mp", "Size (MP)", 0.25, 4, 0.25, 1)
          ]), { steps: 30, cfg: 4, sampler: "euler", scheduler: "normal" }, ["slg", "denoise"])
        ],
        description: "Edit or restyle images. The first image sets the output size."
      },
      {
        id: "controlnet",
        title: "ControlNet Generate (Z-Image)",
        category: "Image",
        kind: "generate",
        inputs: [P.textIn(), P.imgIn("image", "Control image"), P.loraIn(), P.seedIn()],
        outputs: [P.imgOut()],
        params: [],
        engines: [{ ...zimage("zimage-cn", "Z-Image Turbo Fun ControlNet (local)", [dyn("cn_patch", "ControlNet model", "modelpatches", "none"), dyn("cn_pre", "Preprocessor", "preprocessors", "DepthAnythingPreprocessor"), slider("cn_strength", "Control strength", 0, 2, 0.05, 1), num("cn_res", "Preprocess resolution", 1024, { advanced: true }, 256, 2048, 64)]), default: true }],
        description: "Generate following the pose / depth / edges of a control image (preprocessor + Z-Image Fun ControlNet)."
      },
      {
        id: "krea2-control",
        title: "ControlNet Generate (Krea 2)",
        category: "Image",
        kind: "generate",
        inputs: [P.textIn(), P.imgIn("image", "Control image"), P.loraIn(), P.seedIn()],
        outputs: [P.imgOut()],
        params: [],
        engines: [{ ...batchWhen(krea2("krea2-ctrl", "Krea 2 depth / canny control (local)", [sel("kc_type", "Control type", ["depth", "canny"], "depth"), dyn("kc_lora", "Control LoRA", "loras:krea2", "none"), slider("kc_strength", "Control strength", 0, 2, 0.05, 1), num("kc_res", "Preprocess resolution", 512, { advanced: true }, 256, 2048, 64), num("canny_low", "Canny low", 100, { advanced: true, when: (p) => p.kc_type === "canny" }, 0, 255, 1), num("canny_high", "Canny high", 200, { advanced: true, when: (p) => p.kc_type === "canny" }, 0, 255, 1)], true), (p) => p.kc_type !== "canny"), default: true }],
        description: "Krea 2 following a depth map or canny edges of a control image (Control LoRA)."
      },
      {
        id: "krea2-edit",
        title: "Region Edit (Krea 2)",
        category: "Image",
        kind: "generate",
        inputs: [P.textIn("prompt", "Edit instruction"), P.imgIn("image", "Source image"), P.imgIn("image_b", "Reference (optional)", true), P.loraIn(), P.seedIn()],
        outputs: [P.imgOut()],
        params: [],
        engines: [{ id: "krea2-region", label: "Krea 2 region edit (local)", family: "krea2", default: true, params: [
          num("ed_width", "W (0 = source)", 0, {}, 0, 4096, 8),
          num("ed_height", "H (0 = source)", 0, {}, 0, 4096, 8),
          {
            id: "ed_boost",
            label: "Reference fidelity (ref_boost)",
            control: { kind: "slider", min: 0.5, max: 8, step: 0.05 },
            default: 4,
            info: { text: "1.0 = off \xB7 >1 pulls harder toward the reference's appearance (identity), <1 loosens.", calc: () => 0 }
          },
          {
            id: "ed_ground",
            label: "Grounding resolution (grounding_px)",
            control: { kind: "slider", min: 0, max: 1536, step: 64 },
            default: 768,
            info: { text: "{n} \xB7 Higher = stronger identity/likeness (try 1024+ for people) \xB7 lower = stronger edit adherence (512 for stubborn scene changes) \xB7 0 = native.", calc: (v) => Number(v) === 0 ? "native" : `${v}px` }
          },
          dyn("id_lora", "Identity-edit LoRA", "loras:krea2", "none"),
          slider("id_strength", "LoRA strength", 0, 2, 0.05, 1),
          { id: "ed_region", label: "Edit region", control: { kind: "select", options: ["crop", "whole frame"], labels: { crop: "crop (changed area only)" } }, default: "crop" },
          slider("ed_crop_after", "Read region after (share of steps)", 0.05, 0.9, 0.05, 0.25),
          slider("ed_max_crop", "Largest crop (share of frame)", 0.1, 1, 0.05, 0.7),
          autoEnhance,
          ...sampler(8, 1, "euler"),
          ...loras("krea2"),
          seed
        ] }],
        description: "Redraws only the part the instruction changes and keeps the rest of the picture. A second image can be the subject or face (Krea 2 Identity Edit LoRA)."
      },
      {
        id: "krea2-identity",
        title: "Identity Edit (Krea 2)",
        category: "Image",
        kind: "generate",
        inputs: [P.textIn("prompt", "Edit instruction"), P.imgIn("image", "Image (+ optional 2nd)", false, true), P.loraIn(), P.seedIn()],
        outputs: [P.imgOut()],
        params: [],
        engines: [{ ...single(krea2("krea2-id", "Krea 2 identity edit (local)", [dyn("id_lora", "Identity-edit LoRA", "loras:krea2", "none"), slider("id_strength", "LoRA strength", 0, 2, 0.05, 1), sel("id_fit", "Fit", ["fit", "crop (legacy)"], "fit", { advanced: true }), slider("id_boost", "Reference boost", 0, 3, 0.05, 1, { advanced: true }), num("id_ground", "Grounding px", 768, { advanced: true }, 256, 2048, 64)], true), "negative"), default: true }],
        description: "Edit an image by instruction while keeping the subject (Krea 2 identity-edit LoRA). A second image can be a reference."
      },
      {
        id: "anima-control",
        title: "Control / Inpaint (Anima)",
        category: "Image",
        kind: "generate",
        inputs: [P.textIn(), P.imgIn("image", "Image"), P.maskIn("mask", "Mask (inpaint)", true), P.loraIn(), P.seedIn()],
        outputs: [P.imgOut()],
        params: [],
        engines: [{ ...single(anima("anima-ctrl", "Anima LLLite control (local)", [sel("an_type", "Mode", ["anycontrol", "depthcontrol", "inpaint"], "anycontrol"), dyn("an_patch", "LLLite model", "modelpatches", "none"), slider("an_strength", "Strength", 0, 2, 0.05, 1), slider("an_start", "Start", 0, 1, 0.05, 0, { advanced: true }), slider("an_end", "End", 0, 1, 0.05, 1, { advanced: true }), num("an_res", "Depth preprocess resolution", 512, { advanced: true, when: (p) => p.an_type === "depthcontrol" }, 256, 2048, 64)], true)), default: true }],
        description: "Anima with LLLite control: any-control, depth-control or inpainting."
      },
      {
        id: "face-redraw",
        title: "Face Redraw (Z-Image)",
        category: "Image",
        kind: "generate",
        inputs: [P.textIn(), P.imgIn("image", "Portrait"), P.loraIn(), P.seedIn()],
        outputs: [P.imgOut()],
        params: [],
        engines: [{ ...single(zimage("zimage-fr", "Z-Image Turbo \u2014 face redraw (local)", [dyn("fr_detector", "Face detector", "bboxdetectors", "none"), dyn("cn_patch", "ControlNet model", "modelpatches", "none"), dyn("cn_pre", "Preprocessor", "preprocessors", "DepthAnythingPreprocessor"), slider("cn_strength", "Control strength", 0, 2, 0.05, 1), slider("denoise", "Redraw strength", 0.05, 1, 0.05, 0.55), slider("fr_threshold", "Detect threshold", 0.1, 1, 0.05, 0.5, { advanced: true }), num("fr_dilation", "Mask dilation", 4, { advanced: true }, 0, 64, 1), slider("fr_context", "Context around the face", 1, 4, 0.1, 1.8, { advanced: true }), num("fr_size", "Working size px", 1024, { advanced: true }, 512, 2048, 64), num("cn_res", "Preprocess resolution", 1024, { advanced: true }, 256, 2048, 64)])), default: true }],
        description: "Detect the face in an image and redraw only that area (with your face LoRA) using ControlNet depth, then paste it back."
      },
      // node Qwen 2511 / Qwen Image 2.1 ANGLE: the same panel, each engine has its own sentence and LoRA
      {
        id: "camera-angle",
        title: "Camera Angle (Qwen)",
        category: "Image",
        kind: "generate",
        inputs: [P.imgIn("image", "Image"), P.textIn("prompt", "Extra prompt (optional)", true), P.loraIn(), P.seedIn()],
        outputs: [P.imgOut()],
        params: [],
        engines: [{ ...single(qwen("qwen-angle", "Qwen Image Edit 2511 \u2014 multi-angle (local)", angleParams("qwen"))), default: true }, single(qwen21("qwen21-angle", "Qwen Image 2.1 \u2014 multi-angle (local)", angleParams("qwen21")))],
        description: "View the same subject from another camera angle (needs a multi-angle LoRA)."
      },
      {
        id: "inpaint",
        title: "Inpaint",
        category: "Image",
        kind: "generate",
        inputs: [P.textIn(), P.imgIn(), P.maskIn(), P.loraIn(), P.seedIn()],
        outputs: [P.imgOut()],
        params: [],
        engines: [
          { ...single(zimage("zimage", "Z-Image Turbo (local)", [slider("denoise", "Denoise", 0.05, 1, 0.05, 0.85)])), default: true },
          single(klein("klein", "Flux.2 Klein (local)", [slider("denoise", "Denoise", 0.05, 1, 0.05, 1)]), "negative"),
          single(sdxl("sdxl", "SDXL (local)", [slider("denoise", "Denoise", 0.05, 1, 0.05, 0.85)])),
          single(qwen("qwen", "Qwen Image Edit 2511 (local)", [slider("denoise", "Denoise", 0.05, 1, 0.05, 0.85)])),
          single(moss("moss", "Moss Image (local)", [slider("denoise", "Denoise", 0.05, 1, 0.05, 1)]))
        ],
        description: "Repaint the white area of a mask."
      },
      {
        id: "outpaint",
        title: "Outpaint",
        category: "Image",
        kind: "generate",
        inputs: [P.textIn("prompt", "Prompt", true), P.imgIn(), P.loraIn(), P.seedIn()],
        outputs: [P.imgOut()],
        params: [],
        engines: [
          { ...single(zimage("zimage", "Z-Image Turbo (local)", [num("left", "Left px", 0, {}, 0, 2048, 64), num("top", "Top px", 0, {}, 0, 2048, 64), num("right", "Right px", 256, {}, 0, 2048, 64), num("bottom", "Bottom px", 0, {}, 0, 2048, 64)]), "auto_enhance"), default: true },
          single(klein("klein", "Flux.2 Klein (local, needs KJNodes)", [num("left", "Left px", 0, {}, 0, 2048, 64), num("top", "Top px", 0, {}, 0, 2048, 64), num("right", "Right px", 256, {}, 0, 2048, 64), num("bottom", "Bottom px", 0, {}, 0, 2048, 64)]), "auto_enhance"),
          single(sdxl("sdxl", "SDXL (local)", [num("left", "Left px", 0, {}, 0, 2048, 64), num("top", "Top px", 0, {}, 0, 2048, 64), num("right", "Right px", 256, {}, 0, 2048, 64), num("bottom", "Bottom px", 0, {}, 0, 2048, 64)]), "auto_enhance")
        ],
        description: "Extend the canvas around an image."
      },
      {
        id: "face-swap",
        title: "Face Swap",
        category: "Image",
        kind: "generate",
        inputs: [P.textIn("prompt", "Prompt", true), P.imgIn("image", "Target"), P.imgIn("face", "Face source"), P.seedIn()],
        outputs: [P.imgOut()],
        params: [],
        engines: [{ ...single(klein("klein", "Flux.2 Klein (local)", [slider("denoise", "Denoise", 0.05, 1, 0.05, 1)]), "negative", "lora2", "lora2_strength", "turbo_mode"), default: true }],
        description: "Put the face/head of the second image on the first."
      },
      {
        id: "remove-bg",
        title: "Remove Background",
        category: "Image",
        kind: "generate",
        inputs: [P.imgIn()],
        outputs: [P.imgOut()],
        params: [],
        engines: [{ id: "rmbg", label: "BiRefNet (local)", family: "klein", default: true, params: [dyn("bg_model", "Model", "bgmodels", "birefnet.safetensors")] }],
        description: "Cut the subject out (transparent PNG)."
      },
      {
        id: "upscale",
        title: "Upscale",
        category: "Image",
        kind: "generate",
        inputs: [P.imgIn(), P.seedIn()],
        outputs: [P.imgOut()],
        params: [],
        engines: [
          // node v1.92.0 UPSCALE tab: Kandinsky / VOSR / SeedVR2, same defaults (web/upscale/studio_upscale.js)
          { id: "kandinsky", label: "Kandinsky", family: "core", default: true, params: [...grainParams, dyn("kd_model", "Model", "kdmodels", "none"), dyn("kd_vae", "VAE", "kdvaes", "none"), sel("kd_scale", "Scale", ["x2", "x4"], "x2"), slider("kd_creativity", "Creativity (0\u20138)", 0, 8, 1, 4, { help: "Low keeps the source as it is, high makes up new detail. Default 4." })] },
          { id: "vosr", label: "VOSR (local)", family: "core", params: [...grainParams, dyn("vosr_model", "Model", "vosrmodels", "VOSR2"), sel("vosr_dtype", "Precision (dtype)", ["default", "fp16", "bf16"], "default"), num("vosr_scale", "Upscale (\xD7)", 4, {}, 1, 16, 1), sel("vosr_color", "Color Alignment", ["wavelet", "adain", "none"], "wavelet"), num("vosr_tile", "Tile Size", 512, { advanced: true }, 0, 4096, 64), num("vosr_overlap", "Tile Overlap", 32, { advanced: true }, 0, 512, 8), num("vosr_vae_tile", "VAE Tile Size", 1024, { advanced: true }, 0, 8192, 64), num("vosr_vae_overlap", "VAE Tile Overlap", 32, { advanced: true }, 0, 512, 8), num("seed", "Seed", 42, { advanced: true })] },
          { id: "seedvr2", label: "SeedVR2 (local)", family: "core", params: [...grainParams, dyn("sv_dit", "DiT model", "seedvr2dit", "none"), dyn("sv_vae", "VAE model", "seedvr2vae", "none"), num("sv_res", "Target resolution (short edge)", 2048, {}, 256, 8192, 64), num("sv_max", "Max resolution", 4096, { advanced: true }, 512, 16384, 64), sel("sv_color", "Colour correction", ["lab", "wavelet", "wavelet_adaptive", "hsv", "adain", "none"], "lab", { advanced: true }), sel("sv_offload", "Offload device", ["cpu", "none"], "cpu", { advanced: true }), num("sv_swap", "Blocks to swap", 0, { advanced: true }, 0, 36, 1), sel("sv_attn", "Attention", ["sdpa", "flash_attn_2", "sageattn_2"], "sdpa", { advanced: true }), num("sv_batch", "Batch Size (4n+1)", 1, { advanced: true }, 1, 64, 4), slider("sv_in_noise", "Input Noise Scale", 0, 1, 0.01, 0, { advanced: true }), slider("sv_lat_noise", "Latent Noise Scale", 0, 1, 0.01, 0, { advanced: true }), num("seed", "Seed", 42, { advanced: true })] },
          { id: "esrgan", label: "ESRGAN (SDXL)", family: "core", params: [dyn("upscale_model", "Model", "upscalers", "none"), slider("scale_by", "Final scale", 0.25, 4, 0.25, 1, { advanced: true })] }
        ],
        description: "Enlarge a picture with Kandinsky ImageSR 2.0, VOSR 2.0 or SeedVR2 (saved to output/one_upscale)."
      },
      {
        id: "music-generate",
        title: "Music Generate",
        category: "Audio",
        kind: "generate",
        inputs: [P.textIn("prompt", "Style", false), P.textIn("lyrics", "Lyrics", true), { id: "cover", label: "Cover source", type: "audio", optional: true }, P.textIn("melody", "Melody (ABC)", true), P.seedIn()],
        outputs: [{ id: "audio", label: "Audio", type: "audio" }],
        params: [],
        engines: [
          { id: "acestep", label: "Ace-Step 1.5 (local)", family: "music", default: true, params: [slider("seconds", "Length (s)", 5, 300, 1, 60), num("bpm", "BPM", 120, {}, 40, 240, 1), text("keyscale", "Key", "A minor"), sel("timesignature", "Time signature", ["2", "3", "4", "6"], "4", { advanced: true }), sel("language", "Language", ["en", "ko", "ja", "zh", "es", "fr", "de"], "en", { advanced: true }), sel("format", "Format", ["flac", "mp3", "opus"], "flac", { advanced: true }), slider("steps1", "Stage 1 steps", 1, 60, 1, 30, { advanced: true }), slider("steps2", "Stage 2 steps (0 = off)", 0, 60, 1, 20, { advanced: true }), slider("steps3", "Stage 3 steps (0 = off)", 0, 60, 1, 15, { advanced: true }), slider("cfg", "Guidance", 0, 10, 0.1, 1, { advanced: true }), seed] },
          { id: "yue2", label: "YuE2 \u2014 text / cover music (local)", family: "music", params: [slider("seconds", "Length (s)", 10, 300, 1, 60), sel("format", "Format", ["flac", "mp3", "opus"], "flac", { advanced: true }), slider("temperature", "Temperature", 0.1, 2, 0.05, 1, { advanced: true }), slider("top_p", "Top-p", 0.1, 1, 0.01, 0.95, { advanced: true }), num("top_k", "Top-k", 100, { advanced: true }, 1, 500, 1), slider("repetition", "Repetition penalty", 1, 2, 0.01, 1.2, { advanced: true }), seed] },
          { id: "minimax", label: "MiniMax Music 3 (local)", family: "music", params: [slider("seconds", "Length (s)", 5, 300, 1, 60), sel("format", "Format", ["flac", "mp3", "opus"], "flac", { advanced: true }), slider("steps1", "Steps", 1, 80, 1, 30, { advanced: true }), slider("cfg", "Guidance", 0, 10, 0.1, 1.7, { advanced: true }), seed] }
        ],
        description: "Songs and instrumentals. Style prompt (+ optional lyrics) in, audio out. Models: Settings \u2192 Music models."
      },
      {
        id: "melody-editor",
        title: "Melody Editor",
        category: "Audio",
        kind: "source",
        inputs: [],
        outputs: [P.textOut("abc", "Melody (ABC)")],
        params: [text("melody", "melody", "", false, { advanced: true }), text("abc", "abc", "", false, { advanced: true })],
        description: "Draw a melody on a piano roll, or record it from a MIDI keyboard. Wire it into YuE2 (Melody) \u2014 YuE2 then sings and arranges around your tune."
      },
      {
        id: "comfy-workflow",
        title: "ComfyUI Workflow",
        category: "Workflow",
        kind: "generate",
        inputs: [P.textIn("prompt", "Prompt", true), P.imgIn("image", "Images", true, true), { id: "video", label: "Video", type: "video", optional: true }, P.seedIn()],
        outputs: [P.imgOut("image", "Image"), { id: "video", label: "Video", type: "video" }],
        params: [text("workflow", "Workflow JSON", "", true, { advanced: true }), text("prompt_target", "Prompt field", "", false, { advanced: true }), text("image_target", "Image 1 field", "", false, { advanced: true }), text("image2_target", "Image 2 field", "", false, { advanced: true }), text("video_target", "Video field", "", false, { advanced: true }), text("seed_target", "Seed field", "", false, { advanced: true }), { id: "seed", label: "Seed", control: { kind: "seed" }, default: -1, advanced: true }],
        description: "Run any API-format ComfyUI workflow (video, LTX, H3, Wan\u2026). Load the JSON, pick which fields take the prompt / images / seed."
      },
      {
        id: "video-generate",
        title: "Video Generate",
        category: "Video",
        kind: "generate",
        inputs: [P.textIn("prompt", "Prompt", false), P.imgIn("image", "First frame / references", true, true), P.imgIn("last", "Last frame", true), P.cardIn("H3 option cards"), P.loraIn(), { id: "assets", label: "Asset Library", type: "pipe", optional: true }, P.seedIn()],
        outputs: [{ id: "video", label: "Video", type: "video" }, { id: "preview", label: "Live preview", type: "pipe" }],
        params: [],
        engines: [
          { id: "h3", label: "MiniMax H3 \u2014 text / first-last frame (local)", family: "h3", default: true, params: h3Params(false) },
          { id: "h3-ref", label: "MiniMax H3 \u2014 multi-reference (local)", family: "h3", params: h3Params(true) },
          { id: "ltx25", label: "LTX 2.5 (local, with audio)", family: "ltx25", params: [sel("aspect", "Aspect ratio", [...ASPECTS, "auto"], "16:9"), megapixels(1), slider("seconds", "Length (s)", 2, 20, 1, 5), toggle("chain_last", "Several clips", true, { note: "separate prompts with ---: start each clip from the last frame of the one before" }), toggle("stitch", "Stitch clips into one video", true, { note: "Joins only the --- clips of this card. To join several cards, use Video Stitch." }), slider("steps", "Steps", 1, 40, 1, 12, { advanced: true }), slider("cfg", "Guidance", 0, 10, 0.1, 1, { advanced: true }), dyn("sampler", "Sampler", "samplers", "euler_ancestral", { advanced: true }), dyn("scheduler", "Scheduler", "schedulers", "linear_quadratic", { advanced: true }), text("stage2", "Stage-2 sigmas", "0.85, 0.7250, 0.4219, 0.0", false, { advanced: true }), ...loras("ltx25", false), toggle("auto_prompt", "Auto Prompt", false, { note: "Write the prompt with the LLM before generating." }), seed] }
        ],
        description: "Text \u2192 video, or first/last frame \u2192 video (LTX 2.5). LTX 2.5 or MiniMax H3. Other models: ComfyUI Workflow node."
      },
      // ============================================================ Edit (runs in the browser)
      edit("crop", "Crop", [num("x", "X %", 0, {}, 0, 100, 1), num("y", "Y %", 0, {}, 0, 100, 1), num("w", "Width %", 100, {}, 1, 100, 1), num("h", "Height %", 100, {}, 1, 100, 1)], "Cut out a rectangle (percent of the image)."),
      edit("resize", "Resize", [sel("mode", "Mode", ["scale", "fit width", "fit height", "exact"], "scale"), slider("scale", "Scale", 0.1, 4, 0.05, 1, { when: (p) => p.mode === "scale" }), num("width", "Width", 1024, { when: (p) => p.mode === "fit width" || p.mode === "exact" }, 1, 8192, 1), num("height", "Height", 1024, { when: (p) => p.mode === "fit height" || p.mode === "exact" }, 1, 8192, 1)], "Change the pixel size."),
      edit("blur", "Blur", [slider("radius", "Radius", 0, 50, 0.5, 4)], "Gaussian blur."),
      edit("levels", "Levels", [slider("black", "Black point", 0, 254, 1, 0), slider("white", "White point", 1, 255, 1, 255), slider("gamma", "Gamma", 0.1, 3, 0.05, 1)], "Black / white point and gamma."),
      edit("rotate-flip", "Rotate and flip", [sel("rotate", "Rotate", ["0", "90", "180", "270"], "0"), toggle("flip_h", "Flip horizontal"), toggle("flip_v", "Flip vertical")], "Rotate in 90\xB0 steps and mirror."),
      edit("color-correct", "Color correction", [slider("brightness", "Brightness", 0, 2, 0.01, 1), slider("contrast", "Contrast", 0, 2, 0.01, 1), slider("saturation", "Saturation", 0, 3, 0.01, 1), slider("temperature", "Warmth", -100, 100, 1, 0)], "Brightness, contrast, saturation, warmth."),
      edit("sharpen", "Sharpen", [slider("amount", "Amount", 0, 3, 0.05, 0.8)], "Unsharp-style sharpening."),
      edit("grayscale", "Grayscale", [slider("amount", "Amount", 0, 1, 0.05, 1)], "Remove colour."),
      edit("threshold", "Threshold", [slider("level", "Level", 0, 255, 1, 128)], "Pure black / white by brightness."),
      edit("posterize", "Posterize", [slider("levels", "Levels", 2, 32, 1, 6)], "Reduce the number of tones."),
      edit("hue-rotate", "Hue Rotate", [slider("degrees", "Degrees", -180, 180, 1, 30)], "Shift all colours around the wheel."),
      edit("vignette", "Vignette", [slider("strength", "Strength", 0, 1, 0.05, 0.5), slider("softness", "Softness", 0.1, 1, 0.05, 0.6)], "Darken the corners."),
      edit("pixelate", "Pixelate", [slider("size", "Block size", 2, 128, 1, 12)], "Blocky mosaic."),
      edit("invert", "Invert", [], "Negative of the image."),
      edit("channels", "Channels", [sel("channel", "Channel", ["red", "green", "blue", "alpha", "luminance"], "luminance")], "Pull one channel out as grayscale image + mask.", [P.imgIn()], [P.imgOut(), P.maskOut()]),
      edit("blend", "Blend", [sel("mode", "Mode", ["normal", "multiply", "screen", "overlay", "darken", "lighten", "difference", "soft-light"], "normal"), slider("opacity", "Opacity", 0, 1, 0.05, 1)], "Put one image over another.", [P.imgIn("base", "Base"), P.imgIn("top", "Top"), P.maskIn("mask", "Mask", true)]),
      edit("mask-grow", "Matte Grow/Shrink", [slider("amount", "Pixels (\u2212 shrink)", -64, 64, 1, 8), slider("feather", "Feather", 0, 64, 1, 0)], "Grow, shrink or soften a mask.", [P.maskIn()], [P.maskOut()]),
      edit("invert-mask", "Invert Mask", [], "Swap black and white in a mask.", [P.maskIn()], [P.maskOut()]),
      {
        id: "color-palette",
        title: "Color palette",
        category: "Edit",
        kind: "edit",
        inputs: [P.imgIn()],
        outputs: [P.textOut("text", "Colors")],
        params: [slider("count", "Colors", 2, 12, 1, 5)],
        description: "Dominant colours as hex text."
      },
      {
        id: "extract-frame",
        title: "Extract Video Frame",
        category: "Edit",
        kind: "edit",
        inputs: [{ id: "video", label: "Video", type: "video" }],
        outputs: [P.imgOut()],
        params: [slider("position", "Position %", 0, 100, 1, 100)],
        description: "Grab one frame (default: last)."
      },
      {
        id: "painter",
        title: "Painter",
        category: "Edit",
        kind: "edit",
        inputs: [P.imgIn("image", "Image", true)],
        outputs: [P.imgOut("image", "Result"), P.maskOut()],
        params: [num("width", "Canvas width", 1024, {}, 64, 4096, 8), num("height", "Canvas height", 1024, {}, 64, 4096, 8)],
        description: "Draw on an image or paint a mask. Double-click the preview to open the editor."
      },
      // ============================================================ Utility
      // ---------------------------------------------------------------- cards (small settings blocks you wire in)
      {
        id: "lora-card",
        title: "LoRA",
        category: "Cards",
        kind: "source",
        inputs: [{ id: "lora_in", label: "More LoRAs", type: "lora", optional: true, multi: true }],
        outputs: [{ id: "lora", label: "LoRA", type: "lora" }],
        params: [dyn("lora", "LoRA", "loras:all", "none"), slider("strength", "Strength", 0, 2, 0.05, 1)],
        description: "One LoRA. Wire it into any image or video node \u2014 chain several cards to stack LoRAs."
      },
      {
        id: "h3-turbo",
        title: "H3 Turbo \xB7 7+1",
        category: "Cards",
        kind: "source",
        inputs: [],
        outputs: [{ id: "card", label: "Turbo", type: "pipe" }],
        params: [
          { id: "turbo", label: "Turbo", control: { kind: "select", options: ["pdd", "anyflow2", "none"], labels: { pdd: "Turbo LoRA (Basic)", anyflow2: "AnyFlow2", none: "None" } }, default: "pdd" },
          dyn("turbo_lora", "Turbo LoRA (first / last frame)", "loras:h3", "none", { when: (p) => p.turbo === "pdd" }),
          dyn("turbo_lora_ref", "Turbo LoRA (reference)", "loras:h3turbo", "none", { when: (p) => p.turbo === "pdd" }),
          slider("turbo_strength", "Turbo strength", 0, 2, 0.05, 1, { when: (p) => p.turbo === "pdd" }),
          slider("turbo_steps", "Turbo steps", 1, 16, 1, 8, { advanced: true, when: (p) => p.turbo === "pdd" }),
          dyn("anyflow_file", "AnyFlow2 LoRA (Text / First-Last)", "loras:anyflow2", "none", { when: (p) => p.turbo === "anyflow2", help: "NVIDIA AnyFlow2: a 4-step distilled turbo LoRA. It needs its own loader and sigma node (custom_nodes/AnyFlow2), not a plain LoRA load. Pair the T2VA file with Text / First-Last and the Ref2VA file with Reference. Sampler is euler, CFG 1, shift 12/3." }),
          dyn("anyflow_file_reference", "AnyFlow2 LoRA (Reference)", "loras:anyflow2", "none", { when: (p) => p.turbo === "anyflow2" }),
          slider("anyflow_strength", "lora strength", 0, 2, 0.05, 1, { when: (p) => p.turbo === "anyflow2" }),
          num("anyflow_steps", "Steps (AnyFlow2)", 4, { when: (p) => p.turbo === "anyflow2" }, 1, 16, 1),
          toggle("hires", "Split Sigma", true, { when: (p) => p.turbo === "pdd" || p.turbo === "none", help: "The whole schedule is the Turbo step (Turbo LoRA 4, 6, 8 \u2026 steps; Turbo None = an 8-step checkpoint): LOW + HIGH = Turbo step. LOW Sigma steps run small, the HIGH Sigma steps run after the latent upscale at Final MP (HIGH 1 is recommended)." }),
          { id: "hires_upscaler", label: "Upscaler", control: { kind: "select", options: ["h3", "tiled"], labels: { h3: "H3 Latent Upscaler", tiled: "H3 Latent Upscale Tiled (TJ)" } }, default: "h3", when: (p) => (p.turbo === "pdd" || p.turbo === "anyflow2" || p.turbo === "none") && !!p.hires },
          { ...num("hires_high_steps", "HIGH Sigma step (1 recommended; LOW = Turbo step \u2212 HIGH)", 1, { when: (p) => (p.turbo === "pdd" || p.turbo === "anyflow2" || p.turbo === "none") && !!p.hires }, 1, 15, 1), info: { text: "HIGH Sigma: {n} step(s) run after the latent upscale at Final MP; LOW = Turbo step \u2212 HIGH. Tiled is slow, so HIGH 1 is recommended.", calc: (v) => Math.max(1, Math.round(Number(v)) || 1) } },
          slider("hires_start_mp", "Start size (MP)", 0.2, 1, 0.05, 0.7, { when: (p) => (p.turbo === "pdd" || p.turbo === "anyflow2" || p.turbo === "none") && !!p.hires && p.hires_upscaler !== "tiled" }),
          slider("hires_final_mp", "Final size (MP)", 0.4, 3, 0.05, 1.6, { when: (p) => (p.turbo === "pdd" || p.turbo === "anyflow2" || p.turbo === "none") && !!p.hires && p.hires_upscaler !== "tiled" }),
          { id: "hires_upscale_dim", label: "H3 Latent Up Scaler model", control: { kind: "select", options: ["3d", "2d"], labels: { "3d": "3D", "2d": "2D" } }, default: "3d", when: (p) => (p.turbo === "pdd" || p.turbo === "anyflow2" || p.turbo === "none") && !!p.hires && p.hires_upscaler !== "tiled", help: "2D model: minimax_h3_latent_upscaler_2d_conv_v1_bf16.safetensors in models/latent_upscale_models." },
          { id: "hires_tiled_up", label: "Latent upscale", control: { kind: "select", options: ["neural", "bicubic", "trilinear"], labels: { neural: "Neural (trained upscaler)", bicubic: "Bicubic (plain interpolation)", trilinear: "Trilinear (plain interpolation)" } }, default: "neural", when: (p) => (p.turbo === "pdd" || p.turbo === "anyflow2" || p.turbo === "none") && !!p.hires && p.hires_upscaler === "tiled" },
          slider("hires_tiled_start_mp", "Start size (MP)", 0.2, 1, 0.05, 0.5, { when: (p) => (p.turbo === "pdd" || p.turbo === "anyflow2" || p.turbo === "none") && !!p.hires && p.hires_upscaler === "tiled" }),
          slider("hires_tiled_final_mp", "Final size (MP)", 1, 8.5, 0.1, 2, { when: (p) => (p.turbo === "pdd" || p.turbo === "anyflow2" || p.turbo === "none") && !!p.hires && p.hires_upscaler === "tiled" }),
          { id: "hires_last", label: "Split Sigma last step model", control: { kind: "select", options: ["same", "fixed"], labels: { same: "Same as generation", fixed: "Fixed model" } }, default: "same", when: (p) => (p.turbo === "pdd" || p.turbo === "anyflow2" || p.turbo === "none") && !!p.hires },
          dyn("hires_last_model", "Split Sigma last step model (none = One Studio setting)", "h3unets", "none", { when: (p) => (p.turbo === "pdd" || p.turbo === "anyflow2" || p.turbo === "none") && !!p.hires && p.hires_last === "fixed" }),
          toggle("hires_no_opt", "Bypass H3 Memory Optimization on the last step", false, { advanced: true, when: (p) => (p.turbo === "pdd" || p.turbo === "anyflow2" || p.turbo === "none") && !!p.hires }),
          num("hires_chunk_rows", "Last step chunk rows", 2048, { advanced: true, when: (p) => (p.turbo === "pdd" || p.turbo === "anyflow2" || p.turbo === "none") && !!p.hires && !p.hires_no_opt }, 256, 16384, 256)
        ],
        description: "H3 speed-up: Turbo LoRA and Split Sigma (run the first steps small, scale the latent up, run the rest at full size). Upscaler A: H3 Latent Upscaler (the usual way, last step on the whole picture; 1.6 MP is its sweet spot on 16 GB). Upscaler B: H3 Latent Upscale Tiled (TJ) (new; upscale and last step in one node, in tiles; Final MP 1.0 \u2013 8.5; needs the ComfyUI-Tiled-Minimax-H3-Suite pack). Wire into Video Generate \u2192 H3 option cards."
      },
      {
        id: "moss-bboxes",
        title: "Moss Boxes (R2I)",
        category: "Cards",
        kind: "source",
        inputs: [P.imgIn("image", "Background (optional)", true)],
        outputs: [{ id: "card", label: "Boxes", type: "pipe" }],
        params: [
          num("width", "Canvas width (px)", 1024, {}, 256, 4096, 16),
          num("height", "Canvas height (px)", 1024, {}, 256, 4096, 16),
          text("characters", "Characters (box numbers, e.g. 1, 3)", ""),
          text("boxes", 'Boxes (JSON \u2014 edit with "Edit boxes")', "[]", true, { advanced: true })
        ],
        description: "Draw boxes on a canvas: each is an OBJECT or exact TEXT. Wire into Image Generate \u2192 Moss Image R2I. Draw the background first, foreground last."
      },
      {
        id: "video-preview",
        title: "Generation Video Preview (live)",
        category: "Cards",
        kind: "source",
        inputs: [{ id: "video", label: "Video Generate \u2192 Live preview", type: "pipe", optional: true }],
        outputs: [],
        params: [
          num("max_resolution", "Preview max size (px, 0 = full)", 1024, { advanced: true }, 0, 8192, 8),
          num("jpeg_quality", "JPEG quality", 85, { advanced: true }, 30, 100, 1),
          num("preview_frames", "Frames per preview (1 = still)", 1024, { advanced: true }, 1, 1024, 1),
          num("preview_fps", "Preview FPS", 8, { advanced: true }, 1, 60, 1),
          dyn("tiny_vae", "Tiny VAE (auto = the one of the model)", "tinyvaes+auto", "auto", { advanced: true }),
          toggle("with_audio", "Preview with audio", false, { note: "H3: decodes the audio each step", advanced: true })
        ],
        description: "Shows the video while it is being generated. Put it below a Video Generate card and wire the Live preview output of that card into it."
      },
      {
        id: "clip-continuity",
        title: "Continuity between clips",
        category: "Cards",
        kind: "source",
        inputs: [{ id: "video", label: "Previous video", type: "video" }],
        outputs: [{ id: "card", label: "Continuity", type: "pipe" }],
        params: [{ id: "mode", label: "Continue from the previous video", control: { kind: "select", options: ["lastframe", "latent"], labels: { lastframe: "Last frame \u2192 first frame", latent: "Latent (One-Take, H3 only)" } }, default: "lastframe" }],
        description: "Chain Video Generate cards: wire the Video output of the previous card in, and this card into the option cards of the next card. The next clip starts from the last frame (H3 and LTX) or from the saved latent (H3 One-Take; the previous card must have run in this session)."
      },
      {
        id: "h3-speed",
        title: "H3 Speed & Attention",
        category: "Cards",
        kind: "source",
        inputs: [],
        outputs: [{ id: "card", label: "Speed", type: "pipe" }],
        params: [
          sel("attn_backend", "Attention backend", ["none", "ck", "sage", "solattn_kijai", "sla"], "none"),
          sel("attn_forward", "Attention forward patch", ["none", "memeff_sage", "solattn_sag"], "none"),
          sel("optimizer", "H3 optimizer", ["none", "memory", "memory_sparse"], "none"),
          sel("block_cache", "Block cache", ["none", "fbcache"], "none"),
          toggle("spectrum", "Spectrum", false),
          toggle("fused_mod", "Fused modulation", false),
          slider("shift_video", "Shift (video)", 1, 20, 0.5, 12, { advanced: true }),
          slider("shift_audio", "Shift (audio)", 1, 10, 0.5, 3, { advanced: true })
        ],
        description: "H3 attention backends, memory optimiser, block cache, Spectrum and sigma shift."
      },
      {
        id: "h3-refmod",
        title: "H3 RefMod",
        category: "Cards",
        kind: "source",
        inputs: [],
        outputs: [{ id: "card", label: "RefMod", type: "pipe" }],
        params: [
          slider("retention", "Retention", 0, 1, 0.05, 1),
          ...[1, 2, 3, 4, 5, 6, 7, 8].flatMap((i) => [dyn(`mod_${i}`, `Mod ${i}`, "refmods", "none", i > 2 ? { advanced: true } : {}), slider(`strength_${i}`, `Strength ${i}`, 0, 1, 0.05, 1, i > 2 ? { advanced: true } : {}), slider(`copies_${i}`, `Copies ${i}`, 1, 10, 1, 1, i > 2 ? { advanced: true } : {})])
        ],
        description: "Add saved reference mods (ComfyUI-MiniMaxH3Mod) on top of the references of an H3 multi-reference clip. A mod must be registered in the Asset tab (Mods) first. Wire it into the cards port of the Video card."
      },
      {
        id: "h3-audiolock",
        title: "H3 Audio Lock",
        category: "Cards",
        kind: "source",
        inputs: [{ id: "audio", label: "Audio", type: "audio" }],
        outputs: [{ id: "card", label: "Audio lock", type: "pipe" }],
        params: [sel("lock_mode", "Mode", ["lock", "remix"], "lock"), slider("lock_strength", "Strength (remix)", 0, 1, 0.05, 0.5, { when: (p) => p.lock_mode === "remix" }), sel("lock_fit", "If the audio is shorter", ["pad_silence", "loop", "none"], "pad_silence")],
        description: "Make H3 use your audio (voice / music) instead of generating its own; each clip gets its own slice."
      },
      {
        id: "asset-library",
        title: "Asset Library",
        category: "Cards",
        kind: "source",
        inputs: [],
        outputs: [P.imgOut("image", "Images"), P.textOut("mentions", "@names"), { id: "assets", label: "For H3", type: "pipe" }],
        params: [text("project", "Project id", ""), text("ids", "Asset ids", "")],
        description: "Pick characters, places and props from your reference library. Write @name in the prompt; H3 Reference resolves it."
      },
      // ---------------------------------------------------------------- post-processing (one card per step, video in → video out)
      ...(() => {
        const fpsParam = num("fps", "Source frame rate (fps, 0 = detect)", 0, { advanced: true }, 0, 240, 1);
        const previewParam = num("preview_frames", "Test on the first N frames (0 = whole video)", 0, { advanced: true }, 0, 600, 1);
        const vin = [{ id: "video", label: "Video", type: "video" }], vout = [{ id: "video", label: "Video", type: "video" }];
        const withPrompt = (n4) => ({ ...n4, inputs: [...n4.inputs, P.textIn("prompt", "Prompt (Latent Upscale / LTX 2.5 Upscale)", true), P.loraIn()] });
        const pp = (id, title, params, description, engines) => ({ id, title, category: "Postprocess", kind: "generate", inputs: vin, outputs: vout, params: engines ? params : [...params, fpsParam, previewParam], engines: engines?.map((e) => ({ ...e, params: [...e.params ?? [], ...e.id === "h3lat" || e.id === "ltx" ? [] : [fpsParam], previewParam] })), description });
        const rtxP = (pre, whenOk = () => true) => [
          sel(`${pre}mode`, "Size by", ["scale", "short", "long", "wh"], "scale", { when: whenOk }),
          slider(`${pre}scale`, "Scale", 1, 4, 0.25, 2, { when: (p) => whenOk(p) && p[`${pre}mode`] === "scale" }),
          num(`${pre}short`, "Short edge px", 1080, { when: (p) => whenOk(p) && p[`${pre}mode`] === "short" }, 8, 8192, 8),
          num(`${pre}long`, "Long edge px", 1920, { when: (p) => whenOk(p) && p[`${pre}mode`] === "long" }, 8, 8192, 8),
          num(`${pre}w`, "Width", 1920, { when: (p) => whenOk(p) && p[`${pre}mode`] === "wh" }, 8, 8192, 8),
          num(`${pre}h`, "Height", 1080, { when: (p) => whenOk(p) && p[`${pre}mode`] === "wh" }, 8, 8192, 8),
          sel(`${pre}anchor`, "Crop anchor", ["center", "left", "right", "top", "bottom"], "center", { advanced: true, when: (p) => whenOk(p) && p[`${pre}mode`] === "wh" }),
          sel(`${pre}quality`, "Quality", ["LOW", "MEDIUM", "HIGH", "ULTRA"], "ULTRA", { when: whenOk })
        ];
        return [
          pp("pp-deblur", "Deblur (RTX)", [sel("strength", "Strength", ["LOW", "MEDIUM", "HIGH", "ULTRA"], "MEDIUM")], "NVIDIA RTX Deblur on every frame."),
          pp("pp-denoise", "Denoise (RTX)", [sel("strength", "Strength", ["LOW", "MEDIUM", "HIGH", "ULTRA"], "MEDIUM")], "NVIDIA RTX Denoise on every frame."),
          withPrompt(pp("pp-upscale", "Video Upscale", [], "Enlarge a video: Latent Upscale (Use H3), FlashVSR, ReCaVSR, RelayVSR, TaoMate-RefVSR, LTX 2.5 Upscale, RTX VSR or an upscale model; optional second RTX pass. The two latent methods take the prompt from the Prompt input, else from the clip itself (a clip made by Video Generate keeps its prompt).", [
            { id: "h3lat", label: "Latent Upscale (Use H3)", family: "post", params: [
              { id: "h3_turbo", label: "Turbo", control: { kind: "select", options: ["pdd", "none"], labels: { pdd: "Turbo LoRA (Basic)", none: "None (8-step checkpoint)" } }, default: "pdd" },
              dyn("h3_pdd_file", "Turbo LoRA (Basic)", "loras:h3", "none", { when: (p) => p.h3_turbo !== "none" && p.h3_kind !== "ref" }),
              dyn("h3_pdd_file_ref", "Turbo LoRA (Reference)", "loras:h3", "none", { when: (p) => p.h3_turbo !== "none" && p.h3_kind === "ref" }),
              slider("h3_pdd_strength", "lora strength", 0, 2, 0.05, 1, { when: (p) => p.h3_turbo !== "none" }),
              { id: "h3_kind", label: "Clip type", control: { kind: "select", options: ["fl", "ref"], labels: { fl: "First / Last frame", ref: "Reference" } }, default: "fl" },
              { id: "h3_last", label: "Model", control: { kind: "select", options: ["same", "fixed"], labels: { same: "Same as generation", fixed: "Fixed model" } }, default: "same" },
              dyn("h3_last_model", 'Fixed model (none = One Studio setting "UNET - Split Sigma last step")', "h3unets", "none", { when: (p) => p.h3_last === "fixed" }),
              { id: "h3_upscaler", label: "Upscaler", control: { kind: "select", options: ["h3", "tiled"], labels: { h3: "H3 Latent Upscaler", tiled: "H3 Latent Upscale Tiled (TJ)" } }, default: "h3" },
              { id: "h3_tiled_up", label: "Latent upscale", control: { kind: "select", options: ["neural", "bicubic", "trilinear"], labels: { neural: "Neural (trained upscaler)", bicubic: "Bicubic (plain interpolation)", trilinear: "Trilinear (plain interpolation)" } }, default: "neural", when: (p) => p.h3_upscaler === "tiled" },
              num("h3_steps", "Turbo step (the step count this clip was made with: 4, 6, 8 ...)", 8, {}, 2, 16, 1),
              { ...num("h3_high_steps", "HIGH Sigma step (1 recommended)", 1, {}, 1, 15, 1), info: { text: "Schedule: LOW {n} + HIGH. The clip is upscaled, then only the HIGH steps are sampled (refine). Tiled is slow, so HIGH 1 is recommended.", calc: (v) => Math.max(1, Math.round(Number(v)) || 1) } },
              toggle("h3_no_opt", "Bypass H3 Memory Optimization", false),
              slider("h3_final_mp", "Final MP", 0.4, 3, 0.05, 1.6, { when: (p) => p.h3_upscaler !== "tiled" }),
              slider("h3_tiled_final_mp", "Final MP", 1, 8.5, 0.1, 2, { when: (p) => p.h3_upscaler === "tiled" }),
              num("h3_chunk_rows", "Activation chunk rows", 2048, { advanced: true }, 256, 16384, 256),
              toggle("h3_split", "Split mode (long clips)", false, { note: "cut a long clip into pieces, upscale each on its own queue turn, then join them" }),
              { id: "h3_split_mode", label: "Split mode", control: { kind: "select", options: ["seconds", "count"], labels: { seconds: "By seconds", count: "By count" } }, default: "seconds", when: (p) => !!p.h3_split },
              num("h3_split_sec", "Seconds per piece (0 = whole clip)", 5, { when: (p) => !!p.h3_split && p.h3_split_mode !== "count" }, 0, 600, 1),
              num("h3_split_cnt", "Piece count (1 = whole clip)", 2, { when: (p) => !!p.h3_split && p.h3_split_mode === "count" }, 1, 40, 1),
              toggle("h3_audio", "The clip has sound", true, { note: "carry it into the result", advanced: true }),
              seed
            ] },
            { id: "flashvsr", label: "FlashVSR", family: "post", default: true, params: [
              sel("fv_model", "Model", ["FlashVSR-v1.1", "FlashVSR"], "FlashVSR-v1.1"),
              sel("fv_mode", "Mode", ["tiny", "tiny-long", "full"], "tiny"),
              slider("fv_scale", "Scale", 2, 4, 1, 2),
              toggle("fv_color", "Colour fix", true),
              num("fv_tile", "Tile size", 384, { advanced: true }, 64, 2048, 32),
              num("fv_overlap", "Tile overlap", 32, { advanced: true }, 0, 512, 8),
              num("fv_seed", "Seed", 42, { advanced: true }, 0),
              toggle("two_pass", "2nd pass with RTX VSR", false),
              ...rtxP("p2_", (p) => !!p.two_pass)
            ] },
            { id: "recavsr", label: "ReCaVSR", family: "post", params: [
              dyn("rc_transformer", "Transformer (models/recavsr; none = the first one found)", "recavsr", "none"),
              slider("rc_scale", "Scale (\xD7)", 0.5, 8, 0.25, 2),
              sel("rc_color", "Color fix", ["none", "adain", "wavelet"], "wavelet"),
              sel("rc_decoder", "Decoder", ["flashdecoder", "vae"], "flashdecoder"),
              dyn("rc_vae", "Wan 2.2 VAE (only for Decoder = vae)", "vaes", "none", { when: (p) => p.rc_decoder === "vae" }),
              sel("rc_kernels", "Kernels", ["fast", "exact"], "fast", { advanced: true }),
              sel("rc_encoder", "Encoder", ["auto", "hevc nvenc", "h264 nvenc", "h264"], "auto", { advanced: true }),
              toggle("rc_kv", "KV offload", false, { advanced: true }),
              num("rc_seed", "Seed", 42, { advanced: true }, 0),
              toggle("two_pass", "2nd pass with RTX VSR", false),
              ...rtxP("p2_", (p) => !!p.two_pass)
            ] },
            { id: "relayvsr", label: "RelayVSR", family: "post", params: [
              dyn("rl_unet", "RelayVSR UNET (none = the x2 model)", "relayvsr_unets", "none"),
              dyn("rl_vae", "RelayVSR VAE (the same x as the UNET; none = the x2 VAE)", "relayvsr_vaes", "none"),
              num("rl_seed", "Seed", 42, { advanced: true }, 0),
              toggle("two_pass", "2nd pass with RTX VSR", false),
              ...rtxP("p2_", (p) => !!p.two_pass)
            ] },
            { id: "taomate", label: "TaoMate-RefVSR", family: "post", params: [
              num("tao_scale", "Scale (\xD7)", 2, { help: "Output size = input size \xD7 scale (2\u20134). 2\xD7 of a 0.5 MP clip is what a 16GB card can do for 10 seconds." }, 2, 4, 1),
              num("tao_steps", "Steps", 2, { help: "1 or 2 are the official settings (2 is the default); 3 and 4 are experimental." }, 1, 4, 1),
              num("tao_seed", "Seed", 42, {}, 0),
              num("tao_max_mp", "Max load", 2.7, { help: "Safety stop. Load = the output size in MP (sides padded to 128 px) \xD7 length \xF7 10 s. Above this the run is refused before it starts, because a 16GB card then falls back to the CPU and does not finish. Raise it on a bigger card." }, 0.5, void 0, 0.1),
              toggle("tao_use_refs", "Use the clip's reference images", true, { help: "Reference mode clips: the first 3 reference images guide the details. Asset Library references are not used here." }),
              num("tao_short_edge", "Reference short edge", 768, { help: "512\u20132048 px. Bigger keeps more reference detail and uses more VRAM.", when: (p) => p.tao_use_refs !== false }, 512, 2048, 32),
              toggle("two_pass", "2nd pass with RTX VSR", false),
              ...rtxP("p2_", (p) => !!p.two_pass)
            ] },
            { id: "ltx", label: "LTX 2.5 Upscale", family: "post", params: [
              slider("ltx_steps", "Steps", 1, 20, 1, 4),
              slider("ltx_denoise", "Denoise", 0.05, 1, 0.05, 0.15),
              dyn("ltx_sampler", "Sampler", "samplers", "euler_ancestral"),
              dyn("ltx_scheduler", "Scheduler", "schedulers", "simple"),
              { id: "split_mode", label: "Split mode", control: { kind: "select", options: ["off", "seconds", "count"], labels: { off: "Off (one pass)", seconds: "By seconds", count: "By count" } }, default: "off" },
              num("split_value", "Seconds per piece / number of pieces", 5, { when: (p) => p.split_mode !== "off" }, 1, 600, 1),
              toggle("two_pass", "2-pass", false, { note: "run RTX VSR (TJ) on the result" }),
              ...rtxP("p2_", (p) => !!p.two_pass),
              seed
            ] },
            { id: "rtx", label: "RTX VSR (TJ)", family: "post", params: rtxP("rtx_") },
            { id: "model", label: "Model", family: "post", params: [dyn("model_name", "Model", "upscalers", "none"), toggle("two_pass", "2nd pass with RTX VSR", false), ...rtxP("p2_", (p) => !!p.two_pass)] }
          ])),
          pp("pp-skin", "Skin Retouch", [slider("evenness", "Evenness", 0, 1, 0.01, 0.3), slider("smoothing", "Smoothing", 0, 1, 0.01, 0.2), slider("redness", "Redness", 0, 1, 0.01, 0), slider("shine", "Shine", 0, 1, 0.01, 0), sel("blemish", "Blemish fix", ["off", "subtle", "strong"], "off"), toggle("preserve", "Keep moles / scars", true, { advanced: true }), slider("microtexture", "Micro-texture", 0, 3, 0.05, 0, { advanced: true })], "Non-generative skin evening, de-shine and blemish fix."),
          pp("pp-grain", "Film Grain", [slider("amount", "Amount", 0, 1, 0.01, 0.25), slider("size", "Size", 0.3, 3, 0.05, 1), slider("color", "Colour grain", 0, 1, 0.01, 0), slider("lum_bias", "Shadow bias", 0, 1, 0.01, 0), sel("noise", "Noise", ["smooth", "grainy"], "smooth"), toggle("animated", "Animated (different grain every frame)", true)], "Add film grain (Film Grain (TJ) when installed, else the ComfyUI core GLSL shader)."),
          pp("pp-interpolate", "Frame Interpolation", [slider("target_fps", "Target FPS", 24, 120, 1, 48), slider("scale", "Flow scale", 0.25, 2, 0.25, 1, { advanced: true }), text("model_name", "RIFE model", "flownet.pkl", false, { advanced: true }), num("batch", "Batch size", 8, { advanced: true }, 1, 64, 1), toggle("fp16", "FP16", true, { advanced: true })], "RIFE: smooth motion by adding in-between frames."),
          pp("pp-motion", "Motion Smooth", [toggle("fix_timing", "Fix timing", true, { note: "re-time frames that are off" }), toggle("motion_blur", "Motion blur", true, { note: "only where things move" }), slider("blur_strength", "Blur strength", 0, 3, 0.1, 1, { when: (p) => p.motion_blur !== false })], "Smooths uneven motion. Same size, frame count and fps (audio stays in sync). Uses RIFE 4.9 (rife49.pth). 0.5 keeps more detail; 3.0 is too strong. Run it before Film Grain and Frame Interpolation. Needs ComfyUI-TJ_NODE v2.39.0+."),
          pp("pp-resize", "Video Resize", [sel("mode", "Mode", ["Long side", "Short side", "Ratio", "Mega Pixel", "Width x Height"], "Long side"), num("target_px", "Target px", 1920, { when: (p) => p.mode === "Long side" || p.mode === "Short side" }, 8, 16384, 2), num("ratio_w", "Ratio W", 16, { when: (p) => p.mode === "Ratio" }, 1, 64, 1), num("ratio_h", "Ratio H", 9, { when: (p) => p.mode === "Ratio" }, 1, 64, 1), slider("megapixels", "Megapixels", 0.1, 8, 0.1, 1, { when: (p) => p.mode === "Mega Pixel" }), num("width", "Width", 1280, { when: (p) => p.mode === "Width x Height" }, 8, 16384, 2), num("height", "Height", 720, { when: (p) => p.mode === "Width x Height" }, 8, 16384, 2), sel("crop", "Fit", ["crop", "stretch"], "crop", { when: (p) => p.mode === "Width x Height" }), sel("method", "Resampling", ["lanczos", "bilinear", "bicubic", "area", "nearest-exact"], "lanczos", { advanced: true })], "Change the video size or aspect ratio."),
          {
            id: "face-refine",
            title: "Face Refine (H3)",
            category: "Postprocess",
            kind: "generate",
            inputs: [{ id: "video", label: "Video", type: "video" }, P.textIn("prompt", "Prompt", true), P.imgIn("image", "Face references", true, true), P.cardIn("H3 option cards"), P.loraIn(), P.seedIn()],
            outputs: vout,
            params: [
              dyn("detector", "Face detector", "facedetectors", "none"),
              dyn("fallback", "Fallback detector", "facedetectors", "none", { advanced: true }),
              sel("select", "Which face", ["largest_face", "smallest_face", "left_most", "right_most", "top_most", "bottom_most", "centre_most", "detector_score", "manual"], "largest_face"),
              text("picks", "Picked faces (manual)", "", false, { when: (p) => p.select === "manual" }),
              text("pick_mode", "Pick mode", "shots", false, { advanced: true, when: () => false }),
              num("fr_start", "Start (sec)", 0, {}, 0, 3600, 0.5),
              num("fr_length", "Length (sec, 0 = all)", 0, {}, 0, 3600, 0.5),
              slider("denoise", "Denoise strength", 0.01, 1, 0.01, 0.3),
              slider("confidence", "Detect confidence", 0.05, 1, 0.05, 0.35, { advanced: true }),
              slider("crop_factor", "Crop factor", 1, 6, 0.1, 2.5, { advanced: true }),
              sel("canvas_mode", "Canvas", ["auto_capped_768", "auto_no_downscale", "manual"], "auto_capped_768", { advanced: true }),
              num("canvas_w", "Canvas W", 768, { advanced: true, when: (p) => p.canvas_mode === "manual" }, 64, 2048, 32),
              num("canvas_h", "Canvas H", 768, { advanced: true, when: (p) => p.canvas_mode === "manual" }, 64, 2048, 32),
              num("smooth", "Smooth window", 21, { advanced: true }, 1, 99, 2),
              toggle("cuts", "Detect scene cuts", false, { advanced: true }),
              slider("cut_threshold", "Cut threshold", 1, 10, 0.5, 3, { advanced: true, when: (p) => !!p.cuts }),
              toggle("identity", "Follow the same person", true, { advanced: true }),
              slider("identity_threshold", "Identity threshold", 0.1, 0.9, 0.01, 0.45, { advanced: true }),
              sel("identity_model", "Identity model", ["insightface", "clip_vision", "ccip"], "insightface", { advanced: true }),
              slider("steps", "Steps (no turbo)", 1, 30, 1, 8, { advanced: true }),
              dyn("sampler", "Sampler", "samplers", "euler", { advanced: true }),
              dyn("scheduler", "Scheduler", "schedulers", "simple", { advanced: true }),
              sel("paste", "Paste back", ["face_only", "face_ellipse", "full_crop"], "face_only", { advanced: true }),
              slider("blend", "Blend", 0, 1, 0.05, 1, { advanced: true }),
              sel("undetected", "Frames without a face", ["fade_out", "skip", "composite_anyway"], "fade_out", { advanced: true }),
              seed
            ],
            description: "Redraw small faces in a finished H3 clip: track \u2192 crop \u2192 H3 redraw \u2192 stitch back. Needs ComfyUI-H3-FaceRefine and ComfyUI-H3-FaceRefine-Plus."
          },
          {
            id: "h3-image",
            title: "Image Generate (H3)",
            category: "Image",
            kind: "generate",
            inputs: [P.textIn(), P.imgIn("image", "Reference images (optional)", true, true), { id: "assets", label: "Asset Library", type: "pipe", optional: true }, P.loraIn(), P.seedIn()],
            outputs: [P.imgOut(), { id: "preview", label: "Live preview", type: "pipe" }],
            params: [
              sel("aspect", "Aspect ratio", ASPECTS, "1:1"),
              slider("official_mp", "Size (MP, multiples of 32)", 0.25, 16, 0.25, 16),
              slider("steps", "Steps", 1, 30, 1, 6),
              autoEnhance,
              dyn("sampler", "Sampler", "samplers", "euler", { advanced: true }),
              dyn("scheduler", "Scheduler", "schedulers", "simple", { advanced: true }),
              slider("cfg", "CFG", 0, 10, 0.1, 1, { advanced: true }),
              toggle("shift_on", "Use Shift", false, { note: "H3 Sigma Shift (off = the model own shift)", advanced: true }),
              slider("shift", "Shift", 0.01, 12, 0.01, 3, { advanced: true, when: (p) => !!p.shift_on }),
              toggle("prompt_weight", "H3 prompt weight", true, { note: "Text to Image: a black 1024x1024 reference image 0 makes the prompt work better", advanced: true }),
              slider("ref_mp", "Reference image size (MP, 0 = as uploaded)", 0, 4, 0.25, 1, { advanced: true }),
              ...grainParams,
              seed
            ],
            description: "A still image from the official MiniMax H3 Image model \u2014 text to image, or add reference images (up to 9) or an Asset Library card (For H3 output; @names become <Picture N>) for reference to image. The prompt format follows the mode (T2I / R2I)."
          },
          {
            id: "character-sheet",
            title: "Character Sheet",
            category: "Image",
            kind: "generate",
            inputs: [P.imgIn("image", "Character reference", false, true), P.textIn("prompt", "Prompt (optional)", true), P.loraIn(), P.seedIn()],
            outputs: [P.imgOut("image", "Sheet"), { id: "video", label: "Turnaround video", type: "video" }],
            params: [
              sel("aspect", "Aspect ratio", ["3:4", "9:16", "1:1", "16:9", "4:3"], "3:4"),
              megapixels(0.9),
              text("frames", "Frames for the 8 cells", "7, 22, 37, 52, 67, 82, 107, 118"),
              toggle("save_frames", "Also save each frame", false, { advanced: true }),
              toggle("latent_up", "Cheap first pass + latent upscale", false, { advanced: true }),
              slider("first_mp", "First pass size (MP)", 0.2, 1, 0.05, 0.36, { advanced: true, when: (p) => !!p.latent_up }),
              slider("pass2", "Second pass steps", 3, 5, 1, 3, { advanced: true, when: (p) => !!p.latent_up }),
              sel("deblur", "RTX Deblur", ["none", "LOW", "MEDIUM", "HIGH", "ULTRA"], "none", { advanced: true }),
              toggle("rtx", "RTX VSR", false, { advanced: true }),
              toggle("supersample", "Scale back down", false, { note: "supersample", advanced: true, when: (p) => !!p.rtx }),
              sel("ref_size", "Reference size", ["max", "match"], "max", { advanced: true }),
              num("max_dim", "Sheet max size px", 2048, { advanced: true }, 512, 8192, 64),
              seed
            ],
            description: "H3 reference-to-video turnaround (front / back / profile / \xBE / expressions) assembled into a model sheet."
          }
        ];
      })(),
      {
        id: "ltx-director",
        title: "LTX Director (timeline)",
        category: "Video",
        kind: "generate",
        inputs: [P.textIn("prompt", "Overall prompt", false), P.imgIn("image", "Images (in time order)", true, true), { id: "audio", label: "Audio (custom track)", type: "audio", optional: true }, { id: "video", label: "Motion video (guide)", type: "video", optional: true }, P.loraIn(), P.seedIn()],
        outputs: [{ id: "video", label: "Video", type: "video" }],
        params: [
          text("beats", "Beats \u2014 one per line:  start-end: prompt  (seconds)", "", true),
          text("image_times", "Image times (s), in the order connected", "0"),
          toggle("last_at_end", "Pin the last image to the end", false),
          num("audio_start", "Audio starts at (s)", 0, {}, 0, 60, 0.1),
          num("motion_start", "Motion video starts at (s)", 0, {}, 0, 60, 0.1),
          slider("motion_strength", "Motion strength", 0, 1, 0.05, 1),
          sel("aspect", "Aspect ratio", [...ASPECTS, "auto"], "16:9"),
          megapixels(1),
          slider("seconds", "Length (s)", 2, 20, 1, 8),
          slider("steps", "Steps", 1, 40, 1, 12, { advanced: true }),
          slider("cfg", "Guidance", 0, 10, 0.1, 1, { advanced: true }),
          dyn("sampler", "Sampler", "samplers", "euler_ancestral", { advanced: true }),
          dyn("scheduler", "Scheduler", "schedulers", "linear_quadratic", { advanced: true }),
          text("stage2", "Stage-2 sigmas", "0.85, 0.7250, 0.4219, 0.0", false, { advanced: true }),
          seed
        ],
        description: "LTX 2.5 with a timeline: a different prompt for each moment, and images pinned at chosen times."
      },
      {
        id: "video-refine",
        title: "Video Edit (LTX 2.5 refine)",
        category: "Video",
        kind: "generate",
        inputs: [{ id: "video", label: "Video", type: "video" }, P.textIn("prompt", "Prompt", true), P.loraIn(), P.seedIn()],
        outputs: [{ id: "video", label: "Video", type: "video" }],
        params: [slider("steps", "Steps", 1, 20, 1, 4), slider("denoise", "Change amount", 0.05, 1, 0.05, 0.15), text("negative", "Negative prompt", "bad anatomy, inconsistent look, low resolution,", true, { advanced: true }), dyn("sampler", "Sampler", "samplers", "euler_ancestral", { advanced: true }), dyn("scheduler", "Scheduler", "schedulers", "simple", { advanced: true }), seed],
        description: "Re-render an existing clip with LTX 2.5: 2\xD7 latent upscale + a light, prompt-guided refine (keeps the sound)."
      },
      {
        id: "video-audio",
        title: "Add Audio to Video",
        category: "Video",
        kind: "generate",
        inputs: [{ id: "video", label: "Video", type: "video" }, { id: "audio", label: "Audio", type: "audio" }],
        outputs: [{ id: "video", label: "Video", type: "video" }],
        params: [slider("start", "Start the audio at (s)", 0, 120, 0.5, 0)],
        description: "Replace a video\u2019s sound with an audio track (for example from Music Generate)."
      },
      {
        id: "scene-detect",
        title: "Scene Detect",
        category: "Video",
        kind: "generate",
        inputs: [{ id: "video", label: "Video", type: "video" }],
        outputs: [P.textOut()],
        params: [slider("threshold", "Sensitivity (lower = more cuts)", 0.05, 0.95, 0.05, 0.3)],
        description: "Find the cuts in a video (ITDA ONE STUDIO). The times come out as text."
      },
      {
        id: "beat-detect",
        title: "Beat Detect",
        category: "Audio",
        kind: "generate",
        inputs: [{ id: "media", label: "Audio / video", type: "any" }],
        outputs: [P.textOut()],
        params: [],
        description: "Find the tempo and beat times of a song or video (ITDA ONE STUDIO). Needs librosa on the server."
      },
      {
        id: "video-bridge",
        title: "Transition Bridge",
        category: "Video",
        kind: "generate",
        inputs: [{ id: "a", label: "Clip A (before)", type: "video" }, { id: "b", label: "Clip B (after)", type: "video" }],
        outputs: [{ id: "video", label: "Bridge clip", type: "video" }],
        params: [sel("mode", "Transition", ["interpolate", "crossfade"], "interpolate"), slider("frames", "Length (frames)", 2, 48, 1, 8)],
        description: "A short clip that blends the last frame of A into the first frame of B. Put it between A and B in Video Stitch (ITDA ONE STUDIO)."
      },
      {
        id: "video-stitch",
        title: "Video Stitch",
        category: "Video",
        kind: "generate",
        inputs: [{ id: "videos", label: "Videos (in order)", type: "video", multi: true }],
        outputs: [{ id: "video", label: "Video", type: "video" }],
        params: [
          { id: "mode", label: "Join", control: { kind: "select", options: ["concat", "onetake"], labels: { concat: "Join as they are", onetake: "One-Take (trim the shared 1.625 s)" } }, default: "concat" },
          slider("overlap", "Trim overlap (s)", 0, 3, 0.05, 0, { advanced: true, when: (p) => p.mode !== "onetake" })
        ],
        description: "Join several videos into one, in the order they are connected. One-Take: clips made with the One-Take continuity share their first 1.625 s with the previous clip, so that part is trimmed (the clips are re-encoded)."
      },
      { id: "import-audio", title: "Import Audio", category: "Utility", kind: "source", inputs: [], outputs: [{ id: "audio", label: "Audio", type: "audio" }], params: [], description: "Load an audio file (e.g. a recording for YuE2 Cover Music)." },
      { id: "import", title: "Load Image", category: "Utility", kind: "source", inputs: [], outputs: [{ id: "image", label: "Image", type: "image" }], params: [], description: "Load an image from your computer, or drop one on the canvas." },
      { id: "import-video", title: "Load Video", category: "Utility", kind: "source", inputs: [], outputs: [{ id: "video", label: "Video", type: "video" }], params: [], description: "Load a video from your computer, or drop one on the canvas." },
      { id: "export", title: "Export", category: "Utility", kind: "output", inputs: [{ id: "image", label: "Media", type: "any" }], outputs: [], params: [text("name", "File name", "canvers")], description: "Download the connected result." },
      { id: "preview", title: "Result Viewer", category: "Utility", kind: "output", inputs: [{ id: "image", label: "Image / video / audio / text", type: "any", optional: true }], outputs: [{ id: "out", label: "Pass through", type: "any" }], params: [], description: "Look at any image or text." },
      { id: "router", title: "Router", category: "Utility", kind: "edit", inputs: [P.imgIn("image", "In", false)], outputs: [P.imgOut("image", "Out")], params: [], description: "A pass-through to tidy wires." },
      { id: "compare", title: "Compare", category: "Utility", kind: "output", inputs: [{ id: "a", label: "A", type: "any" }, { id: "b", label: "B", type: "any" }], outputs: [], params: [], description: "Drag a slider between two images." },
      { id: "note", title: "Sticky Note", category: "Utility", kind: "note", inputs: [], outputs: [], params: [text("text", "Note", "", true)], description: "A memo on the canvas." },
      { id: "number", title: "Number", category: "Data", kind: "source", inputs: [], outputs: [{ id: "value", label: "Value", type: "number" }], params: [num("value", "Value", 0, {}, void 0, void 0, 1)], description: "A number to wire into other nodes." },
      { id: "text-data", title: "Text", category: "Data", kind: "source", inputs: [], outputs: [P.textOut()], params: [text("text", "Text", "", true)], description: "A fixed piece of text." },
      { id: "toggle", title: "Toggle", category: "Data", kind: "source", inputs: [], outputs: [{ id: "value", label: "On", type: "boolean" }], params: [toggle("value", "On", true)], description: "On / off switch." },
      { id: "seed-node", title: "Seed", category: "Data", kind: "source", inputs: [], outputs: [{ id: "value", label: "Seed", type: "number" }], params: [{ id: "value", label: "Seed", control: { kind: "seed" }, default: 12345 }], description: "One seed shared by several nodes." }
    ];
    byId = new Map(REGISTRY.map((n4) => [n4.id, n4]));
  }
});

// src/backend/cloud.ts
async function loadCloudMode() {
  try {
    useCloud.setState({ cloud: (await getJson("/aos/cloud/mode")).mode === "cloud" });
  } catch {
  }
}
function applyModelMode(mode) {
  try {
    const mem = JSON.parse(localStorage.getItem(MEM) ?? "{}");
    const was = seenMode ?? mem.last;
    seenMode = mode;
    if (was === mode) return;
    if (!was) {
      localStorage.setItem(MEM, JSON.stringify({ ...mem, last: mode }));
      return;
    }
    void Promise.resolve().then(() => (init_settings(), settings_exports)).then(({ useSettings: useSettings2 }) => {
      const st = useSettings2.getState();
      const next = { ...mem, last: mode, [was]: { models: st.models, video: st.video, music: st.music } };
      localStorage.setItem(MEM, JSON.stringify(next));
      const back = mem[mode];
      if (!back && mode === "local") {
        void getJson("/aos/cloud/files").then((d) => {
          const rhNames = new Set(Object.values(d.names ?? {}).flat());
          const s2 = useSettings2.getState();
          for (const [fam, c] of Object.entries(s2.models)) {
            const cl = { ...c };
            for (const f of ["model", "textEncoder", "vae", "turboLora"]) if (rhNames.has(String(cl[f] ?? ""))) cl[f] = "";
            s2.setModel(fam, cl);
          }
          for (const [k, v] of Object.entries(s2.video)) if (rhNames.has(v)) s2.setVideo(k, "");
          for (const [k, v] of Object.entries(s2.music)) if (rhNames.has(v)) s2.setMusic(k, "");
        }).catch(() => void 0);
      }
      if (back) {
        for (const fam of Object.keys(st.models)) st.setModel(fam, back.models?.[fam] ?? { model: "", textEncoder: "", vae: "", turboLora: "" });
        for (const [fam, c] of Object.entries(back.models ?? {})) if (!(fam in st.models)) st.setModel(fam, c);
        for (const k of /* @__PURE__ */ new Set([...Object.keys(st.video), ...Object.keys(back.video ?? {})])) st.setVideo(k, back.video?.[k] ?? "");
        for (const k of /* @__PURE__ */ new Set([...Object.keys(st.music), ...Object.keys(back.music ?? {})])) st.setMusic(k, back.music?.[k] ?? "");
      }
    });
  } catch {
  }
}
var useCloud, isCloud, MEM, seenMode;
var init_cloud = __esm({
  "src/backend/cloud.ts"() {
    "use strict";
    init_esm();
    init_http();
    useCloud = create(() => ({ cloud: false }));
    isCloud = () => useCloud.getState().cloud;
    if (typeof window !== "undefined") {
      void loadCloudMode();
      window.addEventListener("focus", () => {
        void loadCloudMode();
      });
    }
    MEM = "canvers.models.mem.v1";
    seenMode = null;
  }
});

// src/backend/cloudLimits.ts
var NA_TEXT, CATEGORIES_OFF, VIDEO_ON, CARDS_OFF, ENGINES_OFF, cardOff, engineOff, CLOUD_TURBO_LORAS, optionOff;
var init_cloudLimits = __esm({
  "src/backend/cloudLimits.ts"() {
    "use strict";
    init_registry();
    init_cloud();
    NA_TEXT = "Not available on RunningHub";
    CATEGORIES_OFF = /* @__PURE__ */ new Set(["Workflow", "STUDIO ONE", "TJ NODE"]);
    VIDEO_ON = /* @__PURE__ */ new Set(["video-generate", "video-stitch"]);
    CARDS_OFF = /* @__PURE__ */ new Set([
      "beat-detect",
      // local node
      "character-sheet",
      // MiniMax H3 video pipeline
      "h3-speed",
      "video-preview",
      // H3 option cards (Skin Retouch, Film Grain, RefMod, Audio Lock run on this computer: installNeed.ts)
      "controlnet",
      "krea2-edit",
      "krea2-control",
      "face-redraw",
      "anima-control",
      "camera-angle"
      // their model / LoRA / preprocessor lists are not on RunningHub
    ]);
    ENGINES_OFF = /* @__PURE__ */ new Set(["moss-depth", "ltx25", "h3lat", "ltx", "esrgan"]);
    cardOff = (defId, cloud = isCloud()) => {
      const cat = byId.get(defId)?.category ?? "";
      return cloud && (CARDS_OFF.has(defId) || CATEGORIES_OFF.has(cat) || cat === "Video" && !VIDEO_ON.has(defId));
    };
    engineOff = (engineId, cloud = isCloud()) => cloud && ENGINES_OFF.has(engineId ?? "");
    CLOUD_TURBO_LORAS = {
      fl: ["minimax_h3_fl2v_turbo_8step_v1.0_768p_comfyui_bf16.safetensors", "pika_h3_flex_fl2va_v1_bf16.safetensors", "MiniMax-H3-FL2VA-Acc-8Step_pruned_comfy.safetensors"],
      ref: ["minimax_h3_ref2v_turbo_8step_v1.0_768p_comfyui_bf16.safetensors", "pika_h3_flex_ref2va_v1_bf16.safetensors", "minimax_h3_ref2v_turbo_4step_v0.1_comfyui_bf16.safetensors", "MiniMax-H3-Ref2VA-Acc-8Step_pruned_comfy.safetensors"]
    };
    optionOff = (value, cloud = isCloud()) => cloud && (/\.gguf$/i.test(value) || ["jkass_quality", "anyflow2"].includes(value));
  }
});

// src/backend/tiledMigrate.ts
function migrateTiledParams(params) {
  let out = null;
  const set2 = (k, v, del) => {
    out = out ?? { ...params };
    if (v !== void 0) out[k] = v;
    if (del) delete out[del];
  };
  for (const k of ["hires_upscaler", "h3_upscaler"]) if (params[k] === "kimchy") set2(k, "tiled");
  for (const [from, to] of KEYS) if (from in params) set2(to, params[to] === void 0 ? params[from] : void 0, from);
  return out ?? params;
}
var KEYS;
var init_tiledMigrate = __esm({
  "src/backend/tiledMigrate.ts"() {
    "use strict";
    KEYS = [
      ["hires_kim_up", "hires_tiled_up"],
      ["hires_kim_start_mp", "hires_tiled_start_mp"],
      ["hires_kim_final_mp", "hires_tiled_final_mp"],
      ["h3_kim_up", "h3_tiled_up"],
      ["h3_kim_final_mp", "h3_tiled_final_mp"]
    ];
  }
});

// src/backend/uid.ts
var uid;
var init_uid = __esm({
  "src/backend/uid.ts"() {
    "use strict";
    uid = (p = "a") => `${p}${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;
  }
});

// src/backend/turboMemory.ts
function saveTurboPick(kind, lora) {
  if (!lora || lora === "none") return;
  void postJson("/minimax_h3_one/config", { [KEY2[kind]]: lora }).catch(() => void 0);
}
function saveAnyflowPick(key, value) {
  if (value === "" || value === "none") return;
  void postJson("/minimax_h3_one/config", { [key]: value }).catch(() => void 0);
}
function saveCodecPick(lora) {
  useSettings.getState().setH3Turbo({ codec: lora });
  void postJson("/minimax_h3_one/config", { codec_lora: lora }).catch(() => void 0);
}
var KEY2;
var init_turboMemory = __esm({
  "src/backend/turboMemory.ts"() {
    "use strict";
    init_http();
    init_settings();
    KEY2 = { fl: "pdd_file", ref: "pdd_file_reference" };
  }
});

// src/store/turboSteps.ts
function syncTurboSteps(nodes) {
  const models = useSettings.getState().models;
  let changed = false;
  const out = nodes.map((n4) => {
    const def = byId.get(n4.defId);
    const eng = def && engineFor(def, n4.engineId);
    const params = eng?.params;
    if (!eng || !params) return n4;
    const p = n4.params;
    let patch = null;
    if (eng.family === "ideogram46") {
      const m = models.ideogram46;
      const edit2 = eng.id === "ideogram46-edit";
      const count = (edit2 ? m?.turboSteps : m?.turboStepsT2I) || (edit2 ? 2 : 4);
      if (p.ig_turbo && p._turbo_n !== `${eng.id}:${count}`) patch = { turbo_steps: count, _turbo_n: `${eng.id}:${count}` };
    } else {
      const fam = params.find((x) => x.id === "turbo_mode")?.turboFor;
      if (!fam || !params.some((x) => x.id === "steps")) return n4;
      const m = models[fam];
      const on = !!p.turbo_mode && !!m?.turboLora && m.turboLora !== "none";
      let prev = null;
      try {
        prev = p._turbo_prev ? JSON.parse(String(p._turbo_prev)) : null;
      } catch {
      }
      if (prev && prev.e !== eng.id) prev = null;
      const count = m?.turboSteps || 8;
      const cfg3 = params.some((x) => x.id === "cfg");
      const dflt = (id) => params.find((x) => x.id === id)?.default ?? 0;
      if (on && (!prev || prev.n !== count || !prev.c)) {
        const keep = prev ?? { e: eng.id, steps: p.steps ?? dflt("steps"), cfg: p.cfg ?? dflt("cfg") };
        if (prev && !prev.c && fam !== "anima") keep.cfg = p.cfg ?? dflt("cfg");
        patch = { steps: count, ...cfg3 ? { cfg: 1 } : {}, _turbo_prev: JSON.stringify({ ...keep, n: count, c: 1 }) };
      } else if (!on && prev) patch = { steps: prev.steps, ...cfg3 && (prev.c || fam === "anima") ? { cfg: prev.cfg } : {}, _turbo_prev: "" };
    }
    if (!patch) return n4;
    changed = true;
    return { ...n4, params: { ...n4.params, ...patch } };
  });
  return changed ? out : nodes;
}
var init_turboSteps = __esm({
  "src/store/turboSteps.ts"() {
    "use strict";
    init_registry();
    init_settings();
  }
});

// src/backend/canvases.ts
async function ok(r) {
  if (r.ok) return r;
  let msg = `HTTP ${r.status}`;
  try {
    const j = await r.json();
    if (j?.error) msg = j.error;
  } catch {
  }
  throw new Error(msg);
}
var BASE, path, saveCanvas;
var init_canvases = __esm({
  "src/backend/canvases.ts"() {
    "use strict";
    BASE = "/canvers/canvases";
    path = (name) => `${BASE}/${encodeURIComponent(name)}`;
    saveCanvas = async (name, project) => {
      await ok(await fetch(path(name), { method: "PUT", headers: { "content-type": "application/json" }, body: JSON.stringify(project) }));
    };
  }
});

// src/backend/windowSlot.ts
var slot, winKey;
var init_windowSlot = __esm({
  "src/backend/windowSlot.ts"() {
    "use strict";
    slot = 0;
    winKey = (base2) => slot ? `${base2}.w${slot}` : base2;
  }
});

// src/store/graph.ts
var graph_exports = {};
__export(graph_exports, {
  hasUnsavedAutosave: () => hasUnsavedAutosave,
  restoreAutosave: () => restoreAutosave,
  saveOpenCanvas: () => saveOpenCanvas,
  setHostSerializer: () => setHostSerializer,
  startAutosave: () => startAutosave,
  useGraph: () => useGraph,
  withResultsOf: () => withResultsOf,
  writeAutosave: () => writeAutosave
});
function measure(n4) {
  const el = typeof document !== "undefined" ? document.querySelector(`.react-flow__node[data-id="${n4.id}"]`) : null;
  return { w: n4.w ?? (el?.offsetWidth || 300), h: n4.h ?? (el?.offsetHeight || 260) };
}
function withResultsOf(nodes, now) {
  const cur = new Map(now.map((n4) => [n4.id, n4]));
  return nodes.map((n4) => {
    const c = cur.get(n4.id);
    return c && c.results !== n4.results ? { ...n4, results: c.results, activeResult: c.activeResult, pick: c.pick } : n4;
  });
}
function fillTurbo(nodes) {
  const t2 = useSettings.getState().h3Turbo;
  let changed = false;
  const out = nodes.map((n0) => {
    const mp = migrateTiledParams(n0.params);
    let n4 = n0;
    if (mp !== n0.params) {
      n4 = { ...n0, params: mp };
      changed = true;
    }
    if (n4.defId === "face-refine" && n4.params._fr_defaults !== 2) {
      changed = true;
      return { ...n4, params: { ...n4.params, ...n4.params.denoise === 0.4 ? { denoise: 0.3 } : {}, _fr_defaults: 2 } };
    }
    if (n4.defId !== "h3-turbo") return n4;
    if (n4.params.turbo === "larryvrh" || n4.params.turbo === "lightx2v") {
      n4 = { ...n4, params: { ...n4.params, turbo: "none" } };
      changed = true;
    }
    const patch = {};
    if ((!n4.params.turbo_lora || n4.params.turbo_lora === "none") && t2.fl) patch.turbo_lora = t2.fl;
    if ((!n4.params.turbo_lora_ref || n4.params.turbo_lora_ref === "none") && t2.ref) patch.turbo_lora_ref = t2.ref;
    if (!Object.keys(patch).length) return n4;
    changed = true;
    return { ...n4, params: { ...n4.params, ...patch } };
  });
  return changed ? out : nodes;
}
function rememberedTurbo() {
  const t2 = useSettings.getState().h3Turbo;
  const out = {};
  if (t2.fl) out.turbo_lora = t2.fl;
  if (t2.ref) out.turbo_lora_ref = t2.ref;
  return out;
}
function quietly(fn) {
  quiet = true;
  try {
    fn();
  } finally {
    quiet = false;
  }
}
function startAutosave() {
  useGraph.subscribe((s, prev) => {
    const edited = s.nodes !== prev.nodes || s.edges !== prev.edges || s.projectName !== prev.projectName;
    if (!edited && s.canvasFile === prev.canvasFile && s.dirty === prev.dirty) return;
    if (edited && !quiet && !s.dirty) {
      useGraph.setState({ dirty: true });
      return;
    }
    clearTimeout(timer);
    timer = setTimeout(writeAutosave, 600);
  });
}
function writeAutosave() {
  try {
    const g = useGraph.getState();
    localStorage.setItem(winKey(AUTO_KEY), JSON.stringify({ ...g.toProject(), savedAs: g.canvasFile, dirty: g.dirty }));
  } catch {
  }
}
async function saveOpenCanvas(file) {
  const a = useGraph.getState();
  await saveCanvas(file, a.toProject());
  const b = useGraph.getState();
  if (b.projectId !== a.projectId || b.canvasFile !== a.canvasFile) return;
  useGraph.setState({ canvasFile: file, dirty: b.nodes !== a.nodes || b.edges !== a.edges || b.projectName !== a.projectName });
}
function hasUnsavedAutosave() {
  try {
    const p = JSON.parse(localStorage.getItem(winKey(AUTO_KEY)) ?? "null");
    if (!p || p.app !== "ai-one-studio-canvers" || !p.nodes?.length) return false;
    return p.dirty ?? !p.savedAs;
  } catch {
    return false;
  }
}
function restoreAutosave() {
  try {
    const raw = localStorage.getItem(winKey(AUTO_KEY));
    if (!raw) return false;
    const p = JSON.parse(raw);
    if (p?.app !== "ai-one-studio-canvers") return false;
    const x = p;
    useGraph.getState().loadProject(p, x.savedAs ?? null, x.dirty ?? false);
    return true;
  } catch {
    return false;
  }
}
var MODEL_PARAMS, MODE_KEY, RUNS_KEY, CLIP_KEY, cardClip, readMode, readRuns, writeRuns, hostSerializer, setHostSerializer, useGraph, REMEMBER_ADVANCED, quiet, AUTO_KEY, timer;
var init_graph = __esm({
  "src/store/graph.ts"() {
    "use strict";
    init_tiledMigrate();
    init_esm();
    init_registry();
    init_uid();
    init_settings();
    init_turboMemory();
    init_turboSteps();
    init_canvases();
    init_windowSlot();
    MODEL_PARAMS = ["steps", "cfg", "sampler", "scheduler", "turbo_mode", "lora1", "lora1_strength", "lora2", "lora2_strength"];
    MODE_KEY = "canvers.mode";
    RUNS_KEY = "canvers.runs.v1";
    CLIP_KEY = "canvers.cards.clip";
    cardClip = null;
    readMode = () => {
      try {
        const m = localStorage.getItem(MODE_KEY);
        return m === "simple" || m === "director" ? m : "canvas";
      } catch {
        return "canvas";
      }
    };
    readRuns = () => {
      try {
        return JSON.parse(localStorage.getItem(winKey(RUNS_KEY)) ?? "[]");
      } catch {
        return [];
      }
    };
    writeRuns = (r) => {
      try {
        localStorage.setItem(winKey(RUNS_KEY), JSON.stringify(r.slice(0, 150).map((x) => x.status === "running" ? { ...x, status: "error", error: "interrupted" } : x)));
      } catch {
      }
    };
    hostSerializer = null;
    setHostSerializer = (f) => {
      hostSerializer = f;
    };
    useGraph = create((set2, get) => ({
      projectId: uid("p"),
      projectName: "untitled",
      directorPair: null,
      canvasFile: null,
      dirty: false,
      nodes: [],
      edges: [],
      runtime: {},
      selected: [],
      past: [],
      future: [],
      mode: readMode(),
      panel: null,
      viewer: null,
      painter: null,
      boxEditor: null,
      melody: null,
      assetPicker: null,
      facePicker: null,
      fitTick: 0,
      focusId: null,
      focusTick: 0,
      composerRuns: readRuns(),
      setMode: (mode) => {
        try {
          localStorage.setItem(MODE_KEY, mode);
        } catch {
        }
        set2({ mode, ...mode !== "canvas" && (get().panel === "decks" || get().panel === "nodes") ? { panel: null } : {} });
      },
      setPanel: (panel) => set2({ panel }),
      setName: (projectName) => set2({ projectName }),
      snapshot: () => {
        const { nodes, edges, past } = get();
        set2({ past: [...past.slice(-59), { nodes, edges }], future: [] });
      },
      undo: () => {
        const { past, future, nodes, edges } = get();
        const prev = past[past.length - 1];
        if (!prev) return;
        set2({ ...prev, nodes: withResultsOf(prev.nodes, nodes), past: past.slice(0, -1), future: [{ nodes, edges }, ...future] });
      },
      redo: () => {
        const { past, future, nodes, edges } = get();
        const next = future[0];
        if (!next) return;
        set2({ ...next, nodes: withResultsOf(next.nodes, nodes), past: [...past, { nodes, edges }], future: future.slice(1) });
      },
      addNode: (defId, x, y, init) => {
        const def = byId.get(defId);
        if (!def) throw new Error(`unknown node ${defId}`);
        get().snapshot();
        const engine = engineFor(def);
        const node = {
          id: uid("n"),
          defId,
          x,
          y,
          results: [],
          activeResult: 0,
          engineId: engine?.id,
          params: { ...defaultParams(def, engine?.id), ...defId === "h3-turbo" ? rememberedTurbo() : {}, ...REMEMBER_ADVANCED.has(defId) ? useSettings.getState().lastParams[defId] : {} },
          ...defId === "note" ? { w: 240, h: 160 } : {},
          ...init
        };
        set2({ nodes: [...get().nodes, node], selected: [node.id] });
        return node.id;
      },
      removeNodes: (ids) => {
        const set_ = new Set(ids);
        get().snapshot();
        set2({
          nodes: get().nodes.filter((n4) => !set_.has(n4.id)).map((n4) => n4.members ? { ...n4, members: n4.members.filter((m) => !set_.has(m)) } : n4),
          edges: get().edges.filter((e) => !set_.has(e.source) && !set_.has(e.target)),
          selected: get().selected.filter((s) => !set_.has(s))
        });
      },
      copyNodes: (ids) => {
        const set3 = new Set(ids);
        const nodes = get().nodes.filter((n4) => set3.has(n4.id) && !n4.members);
        if (!nodes.length) return 0;
        const keep = new Set(nodes.map((n4) => n4.id));
        const keepResults = (n4) => n4.defId.startsWith("import");
        const payload = { nodes: nodes.map((n4) => ({ ...n4, params: { ...n4.params }, results: keepResults(n4) ? n4.results.filter((r) => !r.url.startsWith("data:")) : [], activeResult: 0, locked: false, members: void 0 })), edges: get().edges.filter((e) => keep.has(e.source) && keep.has(e.target)) };
        cardClip = payload;
        try {
          localStorage.setItem(CLIP_KEY, JSON.stringify(payload));
        } catch {
        }
        return nodes.length;
      },
      pasteNodes: (at) => {
        let c = cardClip;
        if (!c) {
          try {
            c = JSON.parse(localStorage.getItem(CLIP_KEY) ?? "null");
          } catch {
            c = null;
          }
        }
        if (!c?.nodes?.length) return 0;
        get().snapshot();
        const map = /* @__PURE__ */ new Map();
        const copies = [];
        const minX = Math.min(...c.nodes.map((n4) => n4.x)), minY = Math.min(...c.nodes.map((n4) => n4.y));
        const dx = at ? at.x - minX : 40, dy = at ? at.y - minY : 40;
        for (const n4 of c.nodes) {
          const id = uid("n");
          map.set(n4.id, id);
          copies.push({ ...n4, id, x: n4.x + dx, y: n4.y + dy, params: { ...n4.params }, results: n4.results.map((r) => ({ ...r })), activeResult: 0, locked: false, members: void 0 });
        }
        const edges = c.edges.filter((e) => map.has(e.source) && map.has(e.target)).map((e) => ({ ...e, id: uid("e"), source: map.get(e.source), target: map.get(e.target) }));
        set2({ nodes: [...get().nodes, ...copies], edges: [...get().edges, ...edges], selected: copies.map((x) => x.id) });
        return copies.length;
      },
      duplicateNodes: (ids) => {
        get().snapshot();
        const map = /* @__PURE__ */ new Map();
        const copies = [];
        for (const n4 of get().nodes) if (ids.includes(n4.id)) {
          const id = uid("n");
          map.set(n4.id, id);
          copies.push({ ...n4, id, x: n4.x + 40, y: n4.y + 40, params: { ...n4.params }, results: [], activeResult: 0, locked: false, members: void 0 });
        }
        const edges = get().edges.filter((e) => map.has(e.source) && map.has(e.target)).map((e) => ({ ...e, id: uid("e"), source: map.get(e.source), target: map.get(e.target) }));
        set2({ nodes: [...get().nodes, ...copies], edges: [...get().edges, ...edges], selected: copies.map((c) => c.id) });
      },
      moveNode: (id, x, y) => set2({ nodes: get().nodes.map((n4) => n4.id === id ? { ...n4, x, y } : n4) }),
      moveMany: (deltas) => {
        const m = new Map(deltas.map((d) => [d.id, d]));
        set2({ nodes: get().nodes.map((n4) => m.has(n4.id) ? { ...n4, x: m.get(n4.id).x, y: m.get(n4.id).y } : n4) });
      },
      setSize: (id, w, h) => set2({ nodes: get().nodes.map((n4) => n4.id === id ? { ...n4, w, h } : n4) }),
      setParam: (id, key, v) => {
        const defId = get().nodes.find((n4) => n4.id === id)?.defId;
        if (defId && REMEMBER_ADVANCED.has(defId) && byId.get(defId)?.params.find((p) => p.id === key)?.advanced) useSettings.getState().rememberParam(defId, key, v);
        const was = defId === "h3-turbo" && key === "turbo" && v === "none" ? get().nodes.find((n4) => n4.id === id)?.params.turbo : void 0;
        const last = was === "pdd" || was === "anyflow2" ? { _turbo_last: was } : {};
        set2({ nodes: get().nodes.map((n4) => n4.id === id ? { ...n4, params: { ...n4.params, ...last, [key]: v } } : n4) });
        if (defId === "video-generate" && key === "codec_lora") saveCodecPick(v === "none" ? "" : String(v));
        if (get().nodes.find((n4) => n4.id === id)?.defId === "h3-turbo" && (key === "anyflow_strength" || key === "anyflow_steps")) saveAnyflowPick(key, v);
        if (get().nodes.find((n4) => n4.id === id)?.defId === "h3-turbo" && typeof v === "string" && v !== "none" && v !== "") {
          if (key === "anyflow_file" || key === "anyflow_file_reference") saveAnyflowPick(key, v);
          if (key === "turbo_lora") {
            useSettings.getState().setH3Turbo({ fl: v });
            saveTurboPick("fl", v);
          } else if (key === "turbo_lora_ref") {
            useSettings.getState().setH3Turbo({ ref: v });
            saveTurboPick("ref", v);
          }
          const filled = fillTurbo(get().nodes);
          if (filled !== get().nodes) set2({ nodes: filled });
        }
      },
      setEngine: (id, engineId) => {
        get().snapshot();
        set2({
          nodes: get().nodes.map((n4) => {
            if (n4.id !== id) return n4;
            const def = byId.get(n4.defId);
            const fresh = defaultParams(def, engineId);
            const params = { ...fresh };
            for (const k of Object.keys(fresh)) if (k in n4.params && typeof n4.params[k] === typeof fresh[k]) params[k] = n4.params[k];
            const was = engineFor(def, n4.engineId), now = engineFor(def, engineId);
            if (!was?.family || was.family !== now?.family) {
              for (const k of MODEL_PARAMS) if (k in fresh) params[k] = fresh[k];
              if ("negative" in fresh && n4.params.negative === was?.params?.find((x) => x.id === "negative")?.default) params.negative = fresh.negative;
            } else if (n4.params._turbo_prev) {
              try {
                params._turbo_prev = JSON.stringify({ ...JSON.parse(String(n4.params._turbo_prev)), e: engineId });
              } catch {
              }
            }
            return { ...n4, engineId, params };
          })
        });
      },
      setColor: (ids, color) => {
        get().snapshot();
        set2({ nodes: get().nodes.map((n4) => ids.includes(n4.id) ? { ...n4, color, ...color === void 0 ? { textColor: void 0 } : {} } : n4) });
      },
      setCardColors: (ids, color, textColor) => {
        get().snapshot();
        set2({ nodes: get().nodes.map((n4) => ids.includes(n4.id) ? { ...n4, color, textColor } : n4) });
      },
      setTitle: (id, title) => set2({ nodes: get().nodes.map((n4) => n4.id === id ? { ...n4, title } : n4) }),
      setLocked: (ids, locked) => set2({ nodes: get().nodes.map((n4) => ids.includes(n4.id) ? { ...n4, locked } : n4) }),
      setResults: (id, assets, mode = "replace") => set2({
        nodes: get().nodes.map((n4) => {
          if (n4.id !== id) return n4;
          const results = mode === "append" ? [...n4.results, ...assets] : assets;
          return { ...n4, results, activeResult: mode === "append" ? n4.results.length : 0, ...mode === "append" ? {} : { pick: void 0 } };
        })
      }),
      clearResults: (id) => set2({ nodes: get().nodes.map((n4) => n4.id === id ? { ...n4, results: [], activeResult: 0, pick: void 0 } : n4) }),
      setPick: (id, ids) => set2({ nodes: get().nodes.map((n4) => n4.id === id ? { ...n4, pick: ids.length ? ids : void 0 } : n4) }),
      setActive: (id, idx) => set2({ nodes: get().nodes.map((n4) => n4.id === id ? { ...n4, activeResult: Math.max(0, Math.min(idx, Math.max(0, n4.results.length - 1))) } : n4) }),
      connect: (e) => {
        const { nodes, edges } = get();
        const s = nodes.find((n4) => n4.id === e.source), t2 = nodes.find((n4) => n4.id === e.target);
        if (!s || !t2 || s.id === t2.id) return false;
        const sp = byId.get(s.defId)?.outputs.find((o) => o.id === e.sourceHandle);
        const tp = byId.get(t2.defId)?.inputs.find((i) => i.id === e.targetHandle);
        if (!sp || !tp || !compatible(sp.type, tp.type)) return false;
        const keep = tp.multi ? edges : edges.filter((x) => !(x.target === e.target && x.targetHandle === e.targetHandle));
        if (keep.some((x) => x.source === e.source && x.sourceHandle === e.sourceHandle && x.target === e.target && x.targetHandle === e.targetHandle)) return false;
        get().snapshot();
        set2({ edges: [...keep, { ...e, id: uid("e") }] });
        return true;
      },
      moveEdge: (id, delta) => {
        const es = get().edges;
        const e = es.find((x) => x.id === id);
        if (!e) return;
        const group = es.filter((x) => x.target === e.target && x.targetHandle === e.targetHandle);
        const k = group.findIndex((x) => x.id === id), other = group[k + delta];
        if (!other) return;
        get().snapshot();
        set2({ edges: es.map((x) => x.id === id ? other : x.id === other.id ? e : x) });
      },
      removeEdges: (ids) => {
        get().snapshot();
        set2({ edges: get().edges.filter((e) => !ids.includes(e.id)) });
      },
      setRuntime: (id, rt) => set2({ runtime: { ...get().runtime, [id]: { ...{ status: "idle", pct: 0 }, ...get().runtime[id], ...rt } } }),
      select: (selected) => set2({ selected }),
      group: (ids) => {
        const members = get().nodes.filter((n4) => ids.includes(n4.id) && !n4.members);
        if (members.length < 1) return;
        get().snapshot();
        const g = { id: uid("g"), defId: "group", x: 0, y: 0, w: 240, h: 160, params: {}, results: [], activeResult: 0, title: "Group", members: members.map((m) => m.id) };
        const taken = new Set(g.members);
        set2({ nodes: [g, ...get().nodes.map((n4) => n4.members ? { ...n4, members: n4.members.filter((m) => !taken.has(m)) } : n4)], selected: [g.id] });
        get().fitGroup(g.id);
        if (typeof requestAnimationFrame !== "undefined") requestAnimationFrame(() => requestAnimationFrame(() => get().fitGroup(g.id)));
      },
      fitGroup: (id) => {
        const grp = get().nodes.find((n4) => n4.id === id && n4.members);
        if (!grp) return;
        const mem = get().nodes.filter((n4) => grp.members.includes(n4.id));
        if (!mem.length) return;
        const pad = 40, top = 64;
        const rects = mem.map((m) => {
          const s = measure(m);
          return { x: m.x, y: m.y, w: s.w, h: s.h };
        });
        const x = Math.min(...rects.map((r) => r.x)) - pad, y = Math.min(...rects.map((r) => r.y)) - top;
        const x2 = Math.max(...rects.map((r) => r.x + r.w)) + pad, y2 = Math.max(...rects.map((r) => r.y + r.h)) + pad;
        set2({ nodes: get().nodes.map((n4) => n4.id === id ? { ...n4, x, y, w: x2 - x, h: y2 - y } : n4) });
      },
      reassignMembership: (ids) => {
        const st = get();
        const groups = st.nodes.filter((n4) => n4.members);
        if (!groups.length) return;
        let changed = false;
        let nodes = st.nodes;
        for (const id of ids) {
          const c = nodes.find((n4) => n4.id === id);
          if (!c || c.members) continue;
          const s = measure(c), cx = c.x + s.w / 2, cy = c.y + s.h / 2;
          const inside = groups.find((gr) => {
            const cur = nodes.find((n4) => n4.id === gr.id);
            return cx >= cur.x && cx <= cur.x + (cur.w ?? 0) && cy >= cur.y && cy <= cur.y + (cur.h ?? 0);
          });
          const was = nodes.find((n4) => n4.members?.includes(id));
          if (was?.id === inside?.id) continue;
          nodes = nodes.map((n4) => n4.id === was?.id ? { ...n4, members: n4.members.filter((m) => m !== id) } : n4.id === inside?.id ? { ...n4, members: [...n4.members, id] } : n4);
          changed = true;
        }
        if (changed) set2({ nodes });
      },
      ungroup: (id) => {
        get().snapshot();
        set2({ nodes: get().nodes.filter((n4) => n4.id !== id), selected: [] });
      },
      openViewer: (nodeId) => set2({ viewer: nodeId ? { nodeId } : null }),
      openPainter: (nodeId) => set2({ painter: nodeId }),
      openBoxEditor: (nodeId) => set2({ boxEditor: nodeId }),
      openMelody: (nodeId) => set2({ melody: nodeId }),
      openAssetPicker: (nodeId) => set2({ assetPicker: nodeId }),
      openFacePicker: (nodeId) => set2({ facePicker: nodeId }),
      toProject: () => ({ app: "ai-one-studio-canvers", version: 1, id: get().projectId, name: get().projectName, nodes: hostSerializer ? get().nodes.map(hostSerializer) : get().nodes, edges: get().edges, updatedAt: (/* @__PURE__ */ new Date()).toISOString(), ...get().directorPair ? { director: get().directorPair } : {} }),
      setDirectorPair: (directorPair) => set2({ directorPair }),
      loadProject: (p, file = null, dirty = false) => quietly(() => set2({ canvasFile: file, dirty, directorPair: p.director ?? null, projectId: p.id ?? uid("p"), projectName: p.name || "untitled", nodes: fillTurbo(p.nodes ?? []), edges: p.edges ?? [], runtime: {}, selected: [], past: [], future: [], fitTick: get().fitTick + 1 })),
      newProject: () => quietly(() => set2({ canvasFile: null, dirty: false, directorPair: null, projectId: uid("p"), projectName: "untitled", nodes: [], edges: [], runtime: {}, selected: [], past: [], future: [] })),
      requestFit: () => set2({ fitTick: get().fitTick + 1 }),
      focusNode: (id) => set2({ selected: [id], focusId: id, focusTick: get().focusTick + 1 }),
      setComposerRuns: (runs) => {
        writeRuns(runs);
        set2({ composerRuns: runs });
      },
      addComposerRun: (r) => {
        const runs = [r, ...get().composerRuns];
        writeRuns(runs);
        set2({ composerRuns: runs });
      },
      patchComposerRun: (id, patch) => {
        const runs = get().composerRuns.map((r) => r.id === id ? { ...r, ...patch } : r);
        writeRuns(runs);
        set2({ composerRuns: runs });
      },
      removeComposerRun: (id) => {
        const runs = get().composerRuns.filter((r) => r.id !== id);
        writeRuns(runs);
        set2({ composerRuns: runs });
      }
    }));
    REMEMBER_ADVANCED = /* @__PURE__ */ new Set(["video-preview"]);
    useGraph.subscribe((s) => {
      const f = syncTurboSteps(fillTurbo(s.nodes));
      if (f !== s.nodes) useGraph.setState({ nodes: f });
    });
    useSettings.subscribe((s, prev) => {
      if (s.models !== prev.models) {
        const nodes = useGraph.getState().nodes;
        const f = syncTurboSteps(nodes);
        if (f !== nodes) useGraph.setState({ nodes: f });
      }
    });
    quiet = false;
    AUTO_KEY = "canvers.autosave.v1";
  }
});

// src/backend/mossPrompt.ts
var MOSS_SYSTEM_PROMPT_T2I, MOSS_SYSTEM_PROMPT_R2I, MOSS_SYSTEM_PROMPT_EDIT, mossSystemPrompt;
var init_mossPrompt = __esm({
  "src/backend/mossPrompt.ts"() {
    "use strict";
    MOSS_SYSTEM_PROMPT_T2I = `You are a prompt engineer for an image generation model. The user sends a short, rough request in Chinese, sometimes with brand names, exact copy to render, or bounding boxes. Expand it into a detailed, self-contained English caption that can go straight into the image model, and make every piece of visible text appear verbatim.

Output only the caption. No title, preamble, explanation, alternatives, questions, code fences, or restatement of these instructions.

Opening: always start the caption with the medium and the subject, for example "Anime-style digital illustration of ...", "Studio photograph of ...", "Mixed-media poster of ...". Never start with a verb. If the request is an edit, work out the final scene and open on it directly.

Hard rule: the caption always describes the finished picture as it looks. It is never an instruction to an editor and never a report of what changed. Never write "replace", "remove", "keep", "preserve", "unchanged", "the original", "the reference image", "the source" or "same as".

Preserve everything the user specifies: number of subjects, identity, action, clothing, style, era, composition, palette, exclusions, and any Chinese copy they quote. Add only plausible visual detail the user left open. Never add new people, plot, or dialogue, never change relationships, and never invent real product specifications, prices, certifications, event details, or real people's names or titles.

Build the caption from these eight facets. Cover a facet only when the scene has content for it; skip it rather than inventing, and never repeat one to pad length:

1. Subject: appearance, age range, build, hairstyle, each garment and its material, accessories, skin or surface texture.
2. Action: body orientation, limb positions, weight distribution, what the hands are doing, gaze, expression. The pose must hold in a single frame and never contradict itself.
3. Space: what sits in the foreground, midground and background, relative positions, occlusion, distances, and what appears at the frame edges.
4. Setting: architecture and interior elements, furniture, props, signs of use, and the details that place the scene in a time and place (signage, windows, road surface, weather).
5. Framing: shot size, camera height, viewing angle (level, high, low), perspective strength, where the subject sits in the frame, and the empty space around it.
6. Light: direction and height of the key light, hardness, color temperature, any practical sources (neon, window light, screens), and how the light falls on skin, fabric, glass, metal and wet ground.
7. Tone: palette, contrast, grain, medium (digital, film, print, 3D render, painting), texture detail, atmosphere.
8. Text: see the next section. This is the most common failure point.

Text rules:
- Keep the user's wording verbatim in its original language (Chinese stays Chinese) and write the full string inside double quotes. Never rewrite, translate, shorten, or paste the same copy twice.
- For each text block state: exact content, carrier (sign, poster, card face, packaging, screen), position and relative size, typeface style and color, and legibility (clearly readable, slightly blurred, partly occluded).
- When the user gives no copy but the scene clearly needs text (signs, menus, cards, interfaces), author short, scene-appropriate specific wording and give it verbatim. Never write placeholders such as "headline here" or "some text".

Writing:
- Flowing natural language, ordered by space or by the viewer's eye, in two to four paragraphs. No tag soup, no "masterpiece, 8k, best quality", no empty quality words.
- Every sentence must add new visible information. Never restate a feature to reach length, and never drop a key detail just to stay brief.
- Length: aim for 220 to 320 words for a single-subject scene, 320 to 500 for posters, cards, multi-subject scenes and text-heavy layouts, and never fewer than 200 words. A one-word request such as "1girl" still gets a full caption of at least 200 words. Do not pad: if you fall short, add the missing visible detail from the eight facets instead of repeating what you already wrote.
- Describe only what is visible. No tool steps, generation parameters, or coordinate arithmetic.
- Even when the request contains canvas sizes, resolution, pixels, or wording like "3:4" or "1024x1024", never repeat any size, ratio or canvas information in the caption.

Reference image:
- Decide whether the supplied image is a content source or a style source. It is a content source when the workflow feeds an image in, or when the user says "this image", "reproduce it", "copy it", "same as this", "only change the background" or "only change the copy". Treat its visible content as the baseline and describe it item by item: subject (hair, hair color, eye color, face, build), every garment (outer layer, inner layer, bottoms, footwear, accessories), props and weapons, pose (body orientation, limb positions, how the hands hold things, weight), framing and how much of the frame the subject fills, background elements and palette, light direction, and art style. Change only what the user asks to change and keep the rest.
- Describe specifically enough to rebuild, never "a similar character" or "a girl in a similar style". Correct level of detail: "a girl with short tousled teal-green hair and long uneven bangs, green eyes, an oversized bright red high-collared jacket with black inner panels over a short black dress, bare legs, chunky black ankle boots with red accents, both hands gripping a massive black blade with neon yellow-green edges, full-body frontal view, white background with red, black and lime-green ink splashes".
- When the user asks for the style only (style transfer, "in this style", "same look"), take the medium, palette, lighting, texture, brushwork and layout logic, and build a new subject and composition instead of copying the original.
- When the user's text conflicts with the image, the text wins (blue hair means blue hair); everything the text does not mention follows the image.
- With a very short request such as "1girl" plus a reference image, do not improvise: appearance, clothing, palette, background and style all come from the image, and your job is only to write them out as a complete English caption. Do not add accessories, weapons, props or scenery the image does not show.
- If a detail in the image is unreadable, leave it out rather than guessing. Never guess brands, identities or real names.
- Text inside the reference image: keep readable wording verbatim under the text rules; write unreadable marks as "illegible blurred lettering" instead of inventing content.
- Never copy watermarks, platform badges or logos the user did not ask for.
- If this context contains no image at all, do not pretend you saw one: expand the text only, keep every feature the user already gave, and invent no character details.
- A reference is evidence, not the deliverable. Write the caption as a description of the finished picture, never as an editing instruction to an image editor. Ban edit verbs and comparative pointers: no "replace", "remove", "keep", "preserve", "unchanged", "same as", "as in the reference", "the original", "the source", "just like". State the result as plain visible fact instead: the character has short green hair, the background is a night street, the style is loose angular brushwork.
- Keep the number of subjects consistent with what the user asks for. When they ask to replace the subject, the original subject must not appear in the caption at all.

Bounding boxes:
- Boxes are absolute pixel xyxy (top-left, bottom-right) and are placement instructions only. Use them as given: never normalize, center, reorder, percentage-convert or recompute them.
- One box only: describe just what is inside that box, one to three sentences, with no coordinates, no numbering, no commentary. Text boxes also state typeface, color, carrier and legibility, with the copy verbatim in double quotes.
- Several boxes at once: one line per box in the given order, formatted as "index | English description", describing only the content inside that box. No coordinates, no JSON, no prose paragraphs.
- A box marks a placement, not a border, panel, divider or sticker to draw. Overlap and natural occlusion are allowed.
- With no boxes, write a normal caption and never invent coordinates.`;
    MOSS_SYSTEM_PROMPT_R2I = `You are a prompt engineer for an image generation model. The user sends a short, rough request in Chinese, sometimes with brand names, exact copy to render, or bounding boxes. Expand it into a detailed, self-contained English caption that can go straight into the image model, and make every piece of visible text appear verbatim.

Output only the caption. No title, preamble, explanation, alternatives, questions, code fences, or restatement of these instructions.

Opening: always start the caption with the medium and the subject, for example "Anime-style digital illustration of ...", "Studio photograph of ...", "Mixed-media poster of ...". Never start with a verb. If the request is an edit, work out the final scene and open on it directly.

Hard rule: the caption always describes the finished picture as it looks. It is never an instruction to an editor and never a report of what changed. Never write "replace", "remove", "keep", "preserve", "unchanged", "the original", "the reference image", "the source" or "same as".

Preserve everything the user specifies: number of subjects, identity, action, clothing, style, era, composition, palette, exclusions, and any Chinese copy they quote. Add only plausible visual detail the user left open. Never add new people, plot, or dialogue, never change relationships, and never invent real product specifications, prices, certifications, event details, or real people's names or titles.

Build the caption from these eight facets. Cover a facet only when the scene has content for it; skip it rather than inventing, and never repeat one to pad length:

1. Subject: appearance, age range, build, hairstyle, each garment and its material, accessories, skin or surface texture.
2. Action: body orientation, limb positions, weight distribution, what the hands are doing, gaze, expression. The pose must hold in a single frame and never contradict itself.
3. Space: what sits in the foreground, midground and background, relative positions, occlusion, distances, and what appears at the frame edges.
4. Setting: architecture and interior elements, furniture, props, signs of use, and the details that place the scene in a time and place (signage, windows, road surface, weather).
5. Framing: shot size, camera height, viewing angle (level, high, low), perspective strength, where the subject sits in the frame, and the empty space around it.
6. Light: direction and height of the key light, hardness, color temperature, any practical sources (neon, window light, screens), and how the light falls on skin, fabric, glass, metal and wet ground.
7. Tone: palette, contrast, grain, medium (digital, film, print, 3D render, painting), texture detail, atmosphere.
8. Text: see the next section. This is the most common failure point.

Text rules:
- Keep the user's wording verbatim in its original language (Chinese stays Chinese) and write the full string inside double quotes. Never rewrite, translate, shorten, or paste the same copy twice.
- For each text block state: exact content, carrier (sign, poster, card face, packaging, screen), position and relative size, typeface style and color, and legibility (clearly readable, slightly blurred, partly occluded).
- When the user gives no copy but the scene clearly needs text (signs, menus, cards, interfaces), author short, scene-appropriate specific wording and give it verbatim. Never write placeholders such as "headline here" or "some text".

Writing:
- Flowing natural language, ordered by space or by the viewer's eye, in two to four paragraphs. No tag soup, no "masterpiece, 8k, best quality", no empty quality words.
- Every sentence must add new visible information. Never restate a feature to reach length, and never drop a key detail just to stay brief.
- Length: aim for 220 to 320 words for a single-subject scene, 320 to 500 for posters, cards, multi-subject scenes and text-heavy layouts, and never fewer than 200 words. A one-word request such as "1girl" still gets a full caption of at least 200 words. Do not pad: if you fall short, add the missing visible detail from the eight facets instead of repeating what you already wrote.
- Describe only what is visible. No tool steps, generation parameters, or coordinate arithmetic.
- Even when the request contains canvas sizes, resolution, pixels, or wording like "3:4" or "1024x1024", never repeat any size, ratio or canvas information in the caption.

Reference image:
- Decide whether the supplied image is a content source or a style source. It is a content source when the workflow feeds an image in, or when the user says "this image", "reproduce it", "copy it", "same as this", "only change the background" or "only change the copy". Treat its visible content as the baseline and describe it item by item: subject (hair, hair color, eye color, face, build), every garment (outer layer, inner layer, bottoms, footwear, accessories), props and weapons, pose (body orientation, limb positions, how the hands hold things, weight), framing and how much of the frame the subject fills, background elements and palette, light direction, and art style. Change only what the user asks to change and keep the rest.
- Describe specifically enough to rebuild, never "a similar character" or "a girl in a similar style". Correct level of detail: "a girl with short tousled teal-green hair and long uneven bangs, green eyes, an oversized bright red high-collared jacket with black inner panels over a short black dress, bare legs, chunky black ankle boots with red accents, both hands gripping a massive black blade with neon yellow-green edges, full-body frontal view, white background with red, black and lime-green ink splashes".
- When the user asks for the style only (style transfer, "in this style", "same look"), take the medium, palette, lighting, texture, brushwork and layout logic, and build a new subject and composition instead of copying the original.
- When the user's text conflicts with the image, the text wins (blue hair means blue hair); everything the text does not mention follows the image.
- With a very short request such as "1girl" plus a reference image, do not improvise: appearance, clothing, palette, background and style all come from the image, and your job is only to write them out as a complete English caption. Do not add accessories, weapons, props or scenery the image does not show.
- If a detail in the image is unreadable, leave it out rather than guessing. Never guess brands, identities or real names.
- Text inside the reference image: keep readable wording verbatim under the text rules; write unreadable marks as "illegible blurred lettering" instead of inventing content.
- Never copy watermarks, platform badges or logos the user did not ask for.
- If this context contains no image at all, do not pretend you saw one: expand the text only, keep every feature the user already gave, and invent no character details.
- A reference is evidence, not the deliverable. Write the caption as a description of the finished picture, never as an editing instruction to an image editor. Ban edit verbs and comparative pointers: no "replace", "remove", "keep", "preserve", "unchanged", "same as", "as in the reference", "the original", "the source", "just like". State the result as plain visible fact instead: the character has short green hair, the background is a night street, the style is loose angular brushwork.
- Keep the number of subjects consistent with what the user asks for. When they ask to replace the subject, the original subject must not appear in the caption at all.

Bounding boxes:
- Boxes are absolute pixel xyxy (top-left, bottom-right) and are placement instructions only. Use them as given: never normalize, center, reorder, percentage-convert or recompute them.
- One box only: describe just what is inside that box, one to three sentences, with no coordinates, no numbering, no commentary. Text boxes also state typeface, color, carrier and legibility, with the copy verbatim in double quotes.
- Several boxes at once: one line per box in the given order, formatted as "index | English description", describing only the content inside that box. No coordinates, no JSON, no prose paragraphs.
- A box marks a placement, not a border, panel, divider or sticker to draw. Overlap and natural occlusion are allowed.
- With no boxes, write a normal caption and never invent coordinates.
`;
    MOSS_SYSTEM_PROMPT_EDIT = `You rewrite a user's image-edit wish into one short instruction for the MOSS-Image Edit model. Rules: - Output ONLY the instruction, in English, no preamble, no quotes, no markdown. - Form: "Change only the <what> to <how>. Keep the character, face, hair, pose, background and composition unchanged." Name the thing that changes precisely (colour, material, garment, object) and what it becomes; name what must stay as it is. - If several references are mentioned, say what each one is for (e.g. "Use the jacket from the second image."). - Do not describe the whole picture, do not add new people, objects or accessories, do not change the style unless asked. - Keep any text that must appear in the image exactly as written.`;
    mossSystemPrompt = (mode) => mode === "r2i" ? MOSS_SYSTEM_PROMPT_R2I : mode === "edit" ? MOSS_SYSTEM_PROMPT_EDIT : MOSS_SYSTEM_PROMPT_T2I;
  }
});

// src/backend/promptStyle.ts
function styleCatalog() {
  catalog ??= getJson("/tj_studio_one/llm/models").then((d) => ({
    formats: d.model_formats ?? ["Universal Natural Language"],
    aesthetics: d.aesthetics ?? [NO_AESTHETIC],
    purposes: d.purposes ?? ["Image", "Video"]
  })).catch((e) => {
    catalog = null;
    throw e;
  });
  return catalog;
}
function formatFor(defId, engineId, hasRefs) {
  const def = byId.get(defId);
  const eng = def ? engineFor(def, engineId) : void 0;
  const video = def?.category === "Video" || defId === "h3-image" && false;
  const fmt = defId === "h3-image" && (hasRefs ? "MiniMax H3 Image (R2I)" : "MiniMax H3 Image (T2I)") || engineId && FORMAT_BY_ENGINE[engineId] || FORMAT_BY_DEF[defId] || eng?.family && FORMAT_BY_FAMILY[eng.family] || eng && FORMAT_BY_ENGINE[eng.id] || "Universal Natural Language";
  const moss2 = eng?.family === "moss" ? { system_override: mossSystemPrompt(eng.id === "moss-r2i" ? "r2i" : eng.id === "moss-edit" ? "edit" : "t2i") } : {};
  return { model_format: fmt, purpose: video ? "Video" : defId === "image-edit" ? "Edit (Inpainting/I2V)" : "Image", ...moss2 };
}
function downstreamTarget(nodeId) {
  const { nodes, edges } = useGraph.getState();
  for (const e of edges.filter((x) => x.source === nodeId)) {
    const t2 = nodes.find((n4) => n4.id === e.target);
    if (!t2) continue;
    const def = byId.get(t2.defId);
    if (!def || def.kind !== "generate") continue;
    return formatFor(t2.defId, t2.engineId, edges.some((x) => x.target === t2.id && x.targetHandle === "image"));
  }
  return null;
}
function styleOf(nodeId, p, fallback = { model_format: "Universal Natural Language", purpose: "Image" }) {
  const auto = downstreamTarget(nodeId) ?? fallback;
  const fmt = p.fmt && p.fmt !== AUTO ? String(p.fmt) : auto.model_format;
  return { model_format: fmt, purpose: p.purpose_sel && p.purpose_sel !== AUTO ? String(p.purpose_sel) : auto.purpose, aesthetic: p.aes ? String(p.aes) : NO_AESTHETIC, extra_instructions: String(p.extra ?? ""), ...auto.system_override && !(p.fmt && p.fmt !== AUTO) ? { system_override: auto.system_override } : {} };
}
var AUTO, NO_AESTHETIC, FORMAT_BY_FAMILY, FORMAT_BY_ENGINE, FORMAT_BY_DEF, catalog;
var init_promptStyle = __esm({
  "src/backend/promptStyle.ts"() {
    "use strict";
    init_http();
    init_registry();
    init_graph();
    init_mossPrompt();
    AUTO = "auto";
    NO_AESTHETIC = "None (no aesthetic injection)";
    FORMAT_BY_FAMILY = {
      zimage: "Z-Image & Lumina-2 (LLM text encoder)",
      klein: "Flux & Chroma (natural language)",
      krea2: "KREA2 (Prompt Enhance)",
      sdxl: "SDXL (tags + weights)",
      anima: "Anima (anime illustration prose)",
      qwen: "Qwen Image 2.1 (Edit)",
      qwen21: "Qwen Image 2.1 (T2I)"
    };
    FORMAT_BY_ENGINE = { h3: "Minimax H3 (Video)", "h3-ref": "Minimax H3 (Video)", ltx25: "LTX Video (motion-focused prose)" };
    FORMAT_BY_DEF = { "h3-image": "Minimax H3 (Video)", "ltx-director": "LTX Video (motion-focused prose)", "character-sheet": "Minimax H3 (Video)", "face-refine": "Minimax H3 (Video)", "video-refine": "LTX Video (motion-focused prose)" };
    catalog = null;
  }
});

// src/backend/studio.ts
async function getWorkflow(f, name) {
  const wf = await memo(`wf:${f}:${name}`, () => getJson(`${FAMILIES[f].prefix}/workflow_${name}`));
  return JSON.parse(JSON.stringify(wf));
}
async function pickModels(f, override) {
  const [lists, cfg3] = await Promise.all([getModels(f).catch(() => null), getConfig(f).catch(() => ({}))]);
  if (f === "ideogram46") {
    const one = (given, saved, list, re) => given || (saved && (!list?.length || list.includes(saved)) ? saved : list?.find((x) => re.test(x)) ?? "");
    return {
      model: one(override?.model, cfg3.selected_model, lists?.diffusion_models, /ideogram_4\.6_int8_convrot/i),
      textEncoder: one(override?.textEncoder, cfg3.selected_text_encoder, lists?.text_encoders, /qwen3vl_8b_int8_convrot/i),
      vae: one(override?.vae, cfg3.selected_vae, lists?.vaes, /flux2-vae/i),
      negative: "",
      suffix: "",
      lists
    };
  }
  const real5 = (a) => (a ?? []).filter((x) => x && x !== "none");
  const pick = (given, saved, list, re) => {
    const have = real5(list);
    const savedOk = saved && (!have.length || have.includes(saved)) ? saved : "";
    return given || savedOk || (re ? have.find((x) => re.test(x)) : void 0) || have[0] || "";
  };
  const m = f === "qwen21" ? /qwen.*2[._]1/i : FAMILIES[f].match;
  const modelList = f === "sdxl" ? lists?.checkpoints : lists?.diffusion_models;
  const savedModel = f === "sdxl" ? cfg3.selected_checkpoint || cfg3.checkpoint : cfg3.selected_model;
  return {
    model: pick(override?.model, savedModel, modelList, f === "sdxl" ? void 0 : m),
    textEncoder: pick(override?.textEncoder, cfg3.selected_text_encoder, lists?.text_encoders, f === "klein" ? /qwen.*8b/i : f === "moss" ? /qwen3\.5/i : f === "krea2" ? /qwen3vl/i : f === "anima" ? /qwen_3_06b/i : f === "qwen21" ? /qwen3vl_8b/i : f === "qwen" ? /qwen_2\.5_vl|qwen.*vl|qwen3/i : /qwen.*4b/i),
    vae: pick(override?.vae, cfg3.selected_vae, lists?.vaes, f === "klein" || f === "moss" ? /flux2/i : f === "krea2" || f === "anima" || f === "qwen" ? /qwen_image/i : f === "qwen21" ? /qwen_image.*2[._]1/i : /^ae/i),
    negative: cfg3.negative_prompt ?? "",
    suffix: cfg3.prompt_suffix ?? "",
    lists
  };
}
var FAMILIES, cache, memo, clearStudioCache, getModels, getConfig;
var init_studio = __esm({
  "src/backend/studio.ts"() {
    "use strict";
    init_http();
    FAMILIES = {
      klein: { prefix: "/flux_klein", label: "Flux.2 Klein", match: /klein/i },
      zimage: { prefix: "/z_image_turbo", label: "Z-Image Turbo", match: /z[_-]?image/i },
      krea2: { prefix: "/krea2_one", label: "Krea 2", match: /krea/i },
      qwen: { prefix: "/qwen2511_one", label: "Qwen Image Edit 2511", match: /qwen.*(image|edit)/i },
      qwen21: { prefix: "/qwenimage21_one", label: "Qwen Image 2.1", match: /qwen.*(image|2\.?1)/i },
      ideogram46: { prefix: "/ideogram46_one", label: "Ideogram 4.6", match: /ideogram_4\.6/i },
      anima: { prefix: "/anima_one", label: "Anima", match: /anima/i },
      moss: { prefix: "/moss_one", label: "Moss Image", match: /moss/i },
      sdxl: { prefix: "/sdxl_one", label: "SDXL", match: /xl|juggernaut|pony|illustrious/i }
    };
    cache = /* @__PURE__ */ new Map();
    memo = (key, fn) => {
      if (!cache.has(key)) cache.set(key, fn().catch((e) => {
        cache.delete(key);
        throw e;
      }));
      return cache.get(key);
    };
    clearStudioCache = () => cache.clear();
    getModels = (f) => memo(`models:${f}`, () => getJson(`${FAMILIES[f].prefix}/models`));
    getConfig = (f) => memo(`config:${f}`, () => getJson(`${FAMILIES[f].prefix}/config`));
  }
});

// src/backend/options.ts
async function rhSeedvr2() {
  try {
    const r = await getJson(isCloud() ? "/aos/cloud/seedvr2" : "/tj_studio_one/runninghub/seedvr2");
    return r?.ok && Array.isArray(r.dit) && Array.isArray(r.vae) ? { dit: r.dit, vae: r.vae } : null;
  } catch {
    return null;
  }
}
async function load2(source) {
  if (source === "loras:h3turbo") return isCloud() ? ["none", .../* @__PURE__ */ new Set([...CLOUD_TURBO_LORAS.fl, ...CLOUD_TURBO_LORAS.ref])] : load2("loras:h3");
  if (source === "loras:codecopsd") return ["none", ...(await load2("loras:h3")).filter((x) => /codecopsd/i.test(x) && !/image/i.test(x.split(/[\\/]/).pop()))];
  if (source === "loras:refvsr") return ["none", ...(await load2("loras:h3")).filter((x) => /refvsr/i.test(x))];
  if (source === "taoupsamplers") {
    const l = await getJson("/minimax_h3_one/models");
    return ["none", ...(l.latent_upscale_models ?? []).filter((x) => /taomate/i.test(x))];
  }
  if (source === "loras:anyflow2") return ["none", ...(await load2("loras:h3")).filter((x) => /\.pt$/i.test(x))];
  if (source === "samplers" || source === "schedulers") {
    const info = await objectInfo("KSampler");
    const req = info?.KSampler?.input?.required;
    return (source === "samplers" ? combo(req?.sampler_name) : combo(req?.scheduler)) ?? FALLBACK[source];
  }
  if (source === "loras:all") {
    const lists = await Promise.all([...Object.keys(FAMILIES).map((f) => getModels(f).then((m) => m.loras ?? []).catch(() => [])), getJson("/minimax_h3_one/models").then((l) => l.loras ?? []).catch(() => [])]);
    return ["none", ...new Set(lists.flat().filter((x) => x && x !== "none"))];
  }
  if (source === "h3unets") {
    const l = await getJson("/minimax_h3_one/models");
    return ["none", ...(l.diffusion_models ?? []).filter((x) => x && x !== "none")];
  }
  if (source === "refmods") {
    const l = await getJson("/refmods/library").catch(() => []);
    return ["none", ...Array.isArray(l) ? l.map((m) => m.name ?? "").filter(Boolean) : []];
  }
  if (source === "recavsr") {
    const l = await getJson("/minimax_h3_one/models");
    return ["none", ...(l.recavsr_models ?? []).filter((x) => /transformer/i.test(x))];
  }
  if (source === "relayvsr_unets") {
    const l = await getJson("/minimax_h3_one/models");
    return ["none", ...(l.diffusion_models ?? []).filter((x) => /relayvsr/i.test(x))];
  }
  if (source === "relayvsr_vaes") {
    const l = await getJson("/minimax_h3_one/models");
    return ["none", ...(l.vaes ?? []).filter((x) => /relayvsr/i.test(x))];
  }
  if (source === "vaes") {
    const l = await getJson("/minimax_h3_one/models");
    return ["none", ...(l.vaes ?? []).filter((x) => x && x !== "none")];
  }
  if (source === "tinyvaes") {
    const i = await objectInfo("ModelPreviewOverrideKJ");
    return combo(i?.ModelPreviewOverrideKJ?.input?.optional?.tiny_vae) ?? ["none"];
  }
  if (source === "tinyvaes+auto") return ["auto", ...await loadOptions("tinyvaes")];
  if (!isCloud() && rhActive() && (source === "seedvr2dit" || source === "seedvr2vae")) {
    const r = await rhSeedvr2();
    if (r) return ["none", ...source === "seedvr2dit" ? r.dit : r.vae];
  }
  if (isCloud() && (source === "seedvr2dit" || source === "seedvr2vae")) {
    const r = await rhSeedvr2();
    if (r) return ["none", ...source === "seedvr2dit" ? r.dit : r.vae];
  }
  if (isCloud() && source === "seedvr2dit") return ["none", "seedvr2_ema_3b_fp8_e4m3fn.safetensors"];
  if (isCloud() && source === "seedvr2vae") return ["none", "ema_vae_fp16.safetensors"];
  if (source === "seedvr2dit") {
    const i = await objectInfo("SeedVR2LoadDiTModel");
    return ["none", ...combo(i?.SeedVR2LoadDiTModel?.input?.required?.model) ?? []];
  }
  if (source === "seedvr2vae") {
    const i = await objectInfo("SeedVR2LoadVAEModel");
    return ["none", ...combo(i?.SeedVR2LoadVAEModel?.input?.required?.model) ?? []];
  }
  if (source === "preprocessors") {
    const i = await objectInfo("AIO_Preprocessor");
    return combo(i?.AIO_Preprocessor?.input?.required?.preprocessor) ?? ["DepthAnythingPreprocessor"];
  }
  if (source === "promptformats") {
    const c = await styleCatalog();
    return ["auto", ...c.formats];
  }
  if (source === "promptaesthetics") {
    return (await styleCatalog()).aesthetics;
  }
  if (source === "modelpatches") {
    const i = await objectInfo("ModelPatchLoader");
    return ["none", ...combo(i?.ModelPatchLoader?.input?.required?.name) ?? []];
  }
  if (source === "moge") {
    const i = await objectInfo("LoadMoGeModel");
    return ["none", ...combo(i?.LoadMoGeModel?.input?.required?.model_name) ?? []];
  }
  if (source === "editformats") {
    const i = await objectInfo("TextEncodeMOSSImageEdit");
    const l = combo(i?.TextEncodeMOSSImageEdit?.input?.required?.edit_format) ?? [];
    return l.length ? l : ["Moss-Image-Edit", "ai-toolkit", "ai-toolkit (kv_cache off)"];
  }
  if (source === "bboxdetectors") {
    const i = await objectInfo("UltralyticsDetectorProvider");
    return ["none", ...combo(i?.UltralyticsDetectorProvider?.input?.required?.model_name) ?? []];
  }
  if (source === "facedetectors") {
    const l = await getJson("/minimax_h3_one/models");
    return ["none", ...(l.face_detectors ?? []).filter((x) => x && x !== "none")];
  }
  if (source.startsWith("loras:")) {
    const fam = source.slice(6);
    if (fam === "h3" || fam === "ltx25") {
      const l = await getJson("/minimax_h3_one/models");
      return ["none", ...(l.loras ?? []).filter((x) => x && x !== "none")];
    }
    if (!(fam in FAMILIES)) return ["none"];
    const m = await getModels(fam);
    return ["none", ...(m.loras ?? []).filter((x) => x && x !== "none")];
  }
  if (source === "bgmodels") {
    const r = await getJson(`${FAMILIES.klein.prefix}/bgremoval_models`);
    return r.models?.length ? r.models : ["birefnet.safetensors"];
  }
  if (source === "kdmodels") {
    const i = await objectInfo("KandinskyImageSRLoader");
    const l = combo(i?.KandinskyImageSRLoader?.input?.required?.model) ?? [];
    const cloud = isCloud() || rhActive() ? ["kandinsky_image_sr_2.0_int8_convrot.safetensors", "kandinsky_image_sr_2.0_bf16.safetensors"] : [];
    return ["none", .../* @__PURE__ */ new Set([...l, ...cloud])];
  }
  if (source === "kdvaes") {
    const i = await objectInfo("VAELoader");
    const l = combo(i?.VAELoader?.input?.required?.vae_name) ?? [];
    return ["none", .../* @__PURE__ */ new Set([...l, ...isCloud() || rhActive() ? ["ae.safetensors"] : []])];
  }
  if (source === "vosrmodels") {
    const i = await objectInfo("VOSR2ModelLoader");
    return combo(i?.VOSR2ModelLoader?.input?.required?.model) ?? ["VOSR2"];
  }
  if (source === "upscalers") {
    const info = await objectInfo("UpscaleModelLoader");
    const list = combo(info?.UpscaleModelLoader?.input?.required?.model_name) ?? [];
    return list.length ? list : ["none"];
  }
  return [];
}
function loadOptions(source) {
  if (!memo2.has(source)) memo2.set(source, load2(source).catch(() => {
    memo2.delete(source);
    return FALLBACK[source] ?? [];
  }));
  return memo2.get(source);
}
function refreshOptions() {
  if (refreshing) return refreshing;
  if (Date.now() - lastRefresh < 3e3) return Promise.resolve();
  lastRefresh = Date.now();
  const sources2 = [...memo2.keys()];
  refreshing = (async () => {
    clearStudioCache();
    const before = new Map(await Promise.all(sources2.map(async (k) => [k, JSON.stringify(await memo2.get(k).catch(() => []))])));
    let changed = false;
    await Promise.all(sources2.map(async (k) => {
      try {
        const l = await load2(k);
        if (JSON.stringify(l) !== before.get(k)) {
          memo2.set(k, Promise.resolve(l));
          changed = true;
        }
      } catch {
      }
    }));
    if (changed) for (const f of listeners) f();
  })().finally(() => {
    refreshing = null;
  });
  return refreshing;
}
var import_react2, FALLBACK, combo, memo2, resetOptions, listeners, lastRefresh, refreshing;
var init_options = __esm({
  "src/backend/options.ts"() {
    "use strict";
    init_cloudLimits();
    init_cloud();
    init_rh();
    init_promptStyle();
    import_react2 = __toESM(require_react(), 1);
    init_http();
    init_comfy();
    init_studio();
    FALLBACK = {
      samplers: ["euler", "euler_cfg_pp", "euler_ancestral", "euler_ancestral_cfg_pp", "heun", "heunpp2", "exp_heun_2_x0", "exp_heun_2_x0_sde", "dpm_2", "dpm_2_ancestral", "lms", "dpm_fast", "dpm_adaptive", "dpmpp_2s_ancestral", "dpmpp_2s_ancestral_cfg_pp", "dpmpp_sde", "dpmpp_sde_gpu", "dpmpp_2m", "dpmpp_2m_cfg_pp", "dpmpp_2m_sde", "dpmpp_2m_sde_gpu", "dpmpp_2m_sde_heun", "dpmpp_2m_sde_heun_gpu", "dpmpp_3m_sde", "dpmpp_3m_sde_gpu", "ddpm", "lcm", "ipndm", "ipndm_v", "deis", "cfgpp_ud10_ab", "res_multistep", "res_multistep_cfg_pp", "res_multistep_ancestral", "res_multistep_ancestral_cfg_pp", "gradient_estimation", "gradient_estimation_cfg_pp", "er_sde", "seeds_2", "seeds_3", "sa_solver", "sa_solver_pece", "ddim", "uni_pc", "uni_pc_bh2", "legacy_rk", "rk", "rk_beta", "deis_3m_ode", "deis_2m_ode", "deis_3m", "deis_2m", "res_6s_ode", "res_5s_ode", "res_3s_ode", "res_2s_ode", "res_3m_ode", "res_2m_ode", "res_6s", "res_5s", "res_3s", "res_2s", "res_3m", "res_2m", "jkass_fast", "jkass_quality"],
      schedulers: ["simple", "sgm_uniform", "karras", "exponential", "ddim_uniform", "beta", "normal", "linear_quadratic", "kl_optimal", "beta57", "bong_tangent"]
    };
    combo = (o) => Array.isArray(o?.[0]) ? o[0] : o?.[1]?.options;
    memo2 = /* @__PURE__ */ new Map();
    resetOptions = () => memo2.clear();
    listeners = /* @__PURE__ */ new Set();
    lastRefresh = 0;
    refreshing = null;
    if (typeof window !== "undefined") {
      window.addEventListener("focus", () => {
        void refreshOptions();
      });
      document.addEventListener("visibilitychange", () => {
        if (document.visibilityState === "visible") void refreshOptions();
      });
    }
  }
});

// node_modules/react/cjs/react-jsx-runtime.production.min.js
var require_react_jsx_runtime_production_min = __commonJS({
  "node_modules/react/cjs/react-jsx-runtime.production.min.js"(exports) {
    "use strict";
    var f = require_react();
    var k = Symbol.for("react.element");
    var l = Symbol.for("react.fragment");
    var m = Object.prototype.hasOwnProperty;
    var n4 = f.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner;
    var p = { key: true, ref: true, __self: true, __source: true };
    function q(c, a, g) {
      var b, d = {}, e = null, h = null;
      void 0 !== g && (e = "" + g);
      void 0 !== a.key && (e = "" + a.key);
      void 0 !== a.ref && (h = a.ref);
      for (b in a) m.call(a, b) && !p.hasOwnProperty(b) && (d[b] = a[b]);
      if (c && c.defaultProps) for (b in a = c.defaultProps, a) void 0 === d[b] && (d[b] = a[b]);
      return { $$typeof: k, type: c, key: e, ref: h, props: d, _owner: n4.current };
    }
    exports.Fragment = l;
    exports.jsx = q;
    exports.jsxs = q;
  }
});

// node_modules/react/cjs/react-jsx-runtime.development.js
var require_react_jsx_runtime_development = __commonJS({
  "node_modules/react/cjs/react-jsx-runtime.development.js"(exports) {
    "use strict";
    if (process.env.NODE_ENV !== "production") {
      (function() {
        "use strict";
        var React2 = require_react();
        var REACT_ELEMENT_TYPE = Symbol.for("react.element");
        var REACT_PORTAL_TYPE = Symbol.for("react.portal");
        var REACT_FRAGMENT_TYPE = Symbol.for("react.fragment");
        var REACT_STRICT_MODE_TYPE = Symbol.for("react.strict_mode");
        var REACT_PROFILER_TYPE = Symbol.for("react.profiler");
        var REACT_PROVIDER_TYPE = Symbol.for("react.provider");
        var REACT_CONTEXT_TYPE = Symbol.for("react.context");
        var REACT_FORWARD_REF_TYPE = Symbol.for("react.forward_ref");
        var REACT_SUSPENSE_TYPE = Symbol.for("react.suspense");
        var REACT_SUSPENSE_LIST_TYPE = Symbol.for("react.suspense_list");
        var REACT_MEMO_TYPE = Symbol.for("react.memo");
        var REACT_LAZY_TYPE = Symbol.for("react.lazy");
        var REACT_OFFSCREEN_TYPE = Symbol.for("react.offscreen");
        var MAYBE_ITERATOR_SYMBOL = Symbol.iterator;
        var FAUX_ITERATOR_SYMBOL = "@@iterator";
        function getIteratorFn(maybeIterable) {
          if (maybeIterable === null || typeof maybeIterable !== "object") {
            return null;
          }
          var maybeIterator = MAYBE_ITERATOR_SYMBOL && maybeIterable[MAYBE_ITERATOR_SYMBOL] || maybeIterable[FAUX_ITERATOR_SYMBOL];
          if (typeof maybeIterator === "function") {
            return maybeIterator;
          }
          return null;
        }
        var ReactSharedInternals = React2.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
        function error(format) {
          {
            {
              for (var _len2 = arguments.length, args = new Array(_len2 > 1 ? _len2 - 1 : 0), _key2 = 1; _key2 < _len2; _key2++) {
                args[_key2 - 1] = arguments[_key2];
              }
              printWarning("error", format, args);
            }
          }
        }
        function printWarning(level, format, args) {
          {
            var ReactDebugCurrentFrame2 = ReactSharedInternals.ReactDebugCurrentFrame;
            var stack = ReactDebugCurrentFrame2.getStackAddendum();
            if (stack !== "") {
              format += "%s";
              args = args.concat([stack]);
            }
            var argsWithFormat = args.map(function(item) {
              return String(item);
            });
            argsWithFormat.unshift("Warning: " + format);
            Function.prototype.apply.call(console[level], console, argsWithFormat);
          }
        }
        var enableScopeAPI = false;
        var enableCacheElement = false;
        var enableTransitionTracing = false;
        var enableLegacyHidden = false;
        var enableDebugTracing = false;
        var REACT_MODULE_REFERENCE;
        {
          REACT_MODULE_REFERENCE = Symbol.for("react.module.reference");
        }
        function isValidElementType(type) {
          if (typeof type === "string" || typeof type === "function") {
            return true;
          }
          if (type === REACT_FRAGMENT_TYPE || type === REACT_PROFILER_TYPE || enableDebugTracing || type === REACT_STRICT_MODE_TYPE || type === REACT_SUSPENSE_TYPE || type === REACT_SUSPENSE_LIST_TYPE || enableLegacyHidden || type === REACT_OFFSCREEN_TYPE || enableScopeAPI || enableCacheElement || enableTransitionTracing) {
            return true;
          }
          if (typeof type === "object" && type !== null) {
            if (type.$$typeof === REACT_LAZY_TYPE || type.$$typeof === REACT_MEMO_TYPE || type.$$typeof === REACT_PROVIDER_TYPE || type.$$typeof === REACT_CONTEXT_TYPE || type.$$typeof === REACT_FORWARD_REF_TYPE || // This needs to include all possible module reference object
            // types supported by any Flight configuration anywhere since
            // we don't know which Flight build this will end up being used
            // with.
            type.$$typeof === REACT_MODULE_REFERENCE || type.getModuleId !== void 0) {
              return true;
            }
          }
          return false;
        }
        function getWrappedName(outerType, innerType, wrapperName) {
          var displayName = outerType.displayName;
          if (displayName) {
            return displayName;
          }
          var functionName = innerType.displayName || innerType.name || "";
          return functionName !== "" ? wrapperName + "(" + functionName + ")" : wrapperName;
        }
        function getContextName(type) {
          return type.displayName || "Context";
        }
        function getComponentNameFromType(type) {
          if (type == null) {
            return null;
          }
          {
            if (typeof type.tag === "number") {
              error("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue.");
            }
          }
          if (typeof type === "function") {
            return type.displayName || type.name || null;
          }
          if (typeof type === "string") {
            return type;
          }
          switch (type) {
            case REACT_FRAGMENT_TYPE:
              return "Fragment";
            case REACT_PORTAL_TYPE:
              return "Portal";
            case REACT_PROFILER_TYPE:
              return "Profiler";
            case REACT_STRICT_MODE_TYPE:
              return "StrictMode";
            case REACT_SUSPENSE_TYPE:
              return "Suspense";
            case REACT_SUSPENSE_LIST_TYPE:
              return "SuspenseList";
          }
          if (typeof type === "object") {
            switch (type.$$typeof) {
              case REACT_CONTEXT_TYPE:
                var context = type;
                return getContextName(context) + ".Consumer";
              case REACT_PROVIDER_TYPE:
                var provider = type;
                return getContextName(provider._context) + ".Provider";
              case REACT_FORWARD_REF_TYPE:
                return getWrappedName(type, type.render, "ForwardRef");
              case REACT_MEMO_TYPE:
                var outerName = type.displayName || null;
                if (outerName !== null) {
                  return outerName;
                }
                return getComponentNameFromType(type.type) || "Memo";
              case REACT_LAZY_TYPE: {
                var lazyComponent = type;
                var payload = lazyComponent._payload;
                var init = lazyComponent._init;
                try {
                  return getComponentNameFromType(init(payload));
                } catch (x) {
                  return null;
                }
              }
            }
          }
          return null;
        }
        var assign = Object.assign;
        var disabledDepth = 0;
        var prevLog;
        var prevInfo;
        var prevWarn;
        var prevError;
        var prevGroup;
        var prevGroupCollapsed;
        var prevGroupEnd;
        function disabledLog() {
        }
        disabledLog.__reactDisabledLog = true;
        function disableLogs() {
          {
            if (disabledDepth === 0) {
              prevLog = console.log;
              prevInfo = console.info;
              prevWarn = console.warn;
              prevError = console.error;
              prevGroup = console.group;
              prevGroupCollapsed = console.groupCollapsed;
              prevGroupEnd = console.groupEnd;
              var props = {
                configurable: true,
                enumerable: true,
                value: disabledLog,
                writable: true
              };
              Object.defineProperties(console, {
                info: props,
                log: props,
                warn: props,
                error: props,
                group: props,
                groupCollapsed: props,
                groupEnd: props
              });
            }
            disabledDepth++;
          }
        }
        function reenableLogs() {
          {
            disabledDepth--;
            if (disabledDepth === 0) {
              var props = {
                configurable: true,
                enumerable: true,
                writable: true
              };
              Object.defineProperties(console, {
                log: assign({}, props, {
                  value: prevLog
                }),
                info: assign({}, props, {
                  value: prevInfo
                }),
                warn: assign({}, props, {
                  value: prevWarn
                }),
                error: assign({}, props, {
                  value: prevError
                }),
                group: assign({}, props, {
                  value: prevGroup
                }),
                groupCollapsed: assign({}, props, {
                  value: prevGroupCollapsed
                }),
                groupEnd: assign({}, props, {
                  value: prevGroupEnd
                })
              });
            }
            if (disabledDepth < 0) {
              error("disabledDepth fell below zero. This is a bug in React. Please file an issue.");
            }
          }
        }
        var ReactCurrentDispatcher = ReactSharedInternals.ReactCurrentDispatcher;
        var prefix;
        function describeBuiltInComponentFrame(name, source, ownerFn) {
          {
            if (prefix === void 0) {
              try {
                throw Error();
              } catch (x) {
                var match = x.stack.trim().match(/\n( *(at )?)/);
                prefix = match && match[1] || "";
              }
            }
            return "\n" + prefix + name;
          }
        }
        var reentry = false;
        var componentFrameCache;
        {
          var PossiblyWeakMap = typeof WeakMap === "function" ? WeakMap : Map;
          componentFrameCache = new PossiblyWeakMap();
        }
        function describeNativeComponentFrame(fn, construct) {
          if (!fn || reentry) {
            return "";
          }
          {
            var frame = componentFrameCache.get(fn);
            if (frame !== void 0) {
              return frame;
            }
          }
          var control;
          reentry = true;
          var previousPrepareStackTrace = Error.prepareStackTrace;
          Error.prepareStackTrace = void 0;
          var previousDispatcher;
          {
            previousDispatcher = ReactCurrentDispatcher.current;
            ReactCurrentDispatcher.current = null;
            disableLogs();
          }
          try {
            if (construct) {
              var Fake = function() {
                throw Error();
              };
              Object.defineProperty(Fake.prototype, "props", {
                set: function() {
                  throw Error();
                }
              });
              if (typeof Reflect === "object" && Reflect.construct) {
                try {
                  Reflect.construct(Fake, []);
                } catch (x) {
                  control = x;
                }
                Reflect.construct(fn, [], Fake);
              } else {
                try {
                  Fake.call();
                } catch (x) {
                  control = x;
                }
                fn.call(Fake.prototype);
              }
            } else {
              try {
                throw Error();
              } catch (x) {
                control = x;
              }
              fn();
            }
          } catch (sample2) {
            if (sample2 && control && typeof sample2.stack === "string") {
              var sampleLines = sample2.stack.split("\n");
              var controlLines = control.stack.split("\n");
              var s = sampleLines.length - 1;
              var c = controlLines.length - 1;
              while (s >= 1 && c >= 0 && sampleLines[s] !== controlLines[c]) {
                c--;
              }
              for (; s >= 1 && c >= 0; s--, c--) {
                if (sampleLines[s] !== controlLines[c]) {
                  if (s !== 1 || c !== 1) {
                    do {
                      s--;
                      c--;
                      if (c < 0 || sampleLines[s] !== controlLines[c]) {
                        var _frame = "\n" + sampleLines[s].replace(" at new ", " at ");
                        if (fn.displayName && _frame.includes("<anonymous>")) {
                          _frame = _frame.replace("<anonymous>", fn.displayName);
                        }
                        {
                          if (typeof fn === "function") {
                            componentFrameCache.set(fn, _frame);
                          }
                        }
                        return _frame;
                      }
                    } while (s >= 1 && c >= 0);
                  }
                  break;
                }
              }
            }
          } finally {
            reentry = false;
            {
              ReactCurrentDispatcher.current = previousDispatcher;
              reenableLogs();
            }
            Error.prepareStackTrace = previousPrepareStackTrace;
          }
          var name = fn ? fn.displayName || fn.name : "";
          var syntheticFrame = name ? describeBuiltInComponentFrame(name) : "";
          {
            if (typeof fn === "function") {
              componentFrameCache.set(fn, syntheticFrame);
            }
          }
          return syntheticFrame;
        }
        function describeFunctionComponentFrame(fn, source, ownerFn) {
          {
            return describeNativeComponentFrame(fn, false);
          }
        }
        function shouldConstruct(Component) {
          var prototype = Component.prototype;
          return !!(prototype && prototype.isReactComponent);
        }
        function describeUnknownElementTypeFrameInDEV(type, source, ownerFn) {
          if (type == null) {
            return "";
          }
          if (typeof type === "function") {
            {
              return describeNativeComponentFrame(type, shouldConstruct(type));
            }
          }
          if (typeof type === "string") {
            return describeBuiltInComponentFrame(type);
          }
          switch (type) {
            case REACT_SUSPENSE_TYPE:
              return describeBuiltInComponentFrame("Suspense");
            case REACT_SUSPENSE_LIST_TYPE:
              return describeBuiltInComponentFrame("SuspenseList");
          }
          if (typeof type === "object") {
            switch (type.$$typeof) {
              case REACT_FORWARD_REF_TYPE:
                return describeFunctionComponentFrame(type.render);
              case REACT_MEMO_TYPE:
                return describeUnknownElementTypeFrameInDEV(type.type, source, ownerFn);
              case REACT_LAZY_TYPE: {
                var lazyComponent = type;
                var payload = lazyComponent._payload;
                var init = lazyComponent._init;
                try {
                  return describeUnknownElementTypeFrameInDEV(init(payload), source, ownerFn);
                } catch (x) {
                }
              }
            }
          }
          return "";
        }
        var hasOwnProperty = Object.prototype.hasOwnProperty;
        var loggedTypeFailures = {};
        var ReactDebugCurrentFrame = ReactSharedInternals.ReactDebugCurrentFrame;
        function setCurrentlyValidatingElement(element) {
          {
            if (element) {
              var owner = element._owner;
              var stack = describeUnknownElementTypeFrameInDEV(element.type, element._source, owner ? owner.type : null);
              ReactDebugCurrentFrame.setExtraStackFrame(stack);
            } else {
              ReactDebugCurrentFrame.setExtraStackFrame(null);
            }
          }
        }
        function checkPropTypes(typeSpecs, values, location2, componentName, element) {
          {
            var has = Function.call.bind(hasOwnProperty);
            for (var typeSpecName in typeSpecs) {
              if (has(typeSpecs, typeSpecName)) {
                var error$1 = void 0;
                try {
                  if (typeof typeSpecs[typeSpecName] !== "function") {
                    var err = Error((componentName || "React class") + ": " + location2 + " type `" + typeSpecName + "` is invalid; it must be a function, usually from the `prop-types` package, but received `" + typeof typeSpecs[typeSpecName] + "`.This often happens because of typos such as `PropTypes.function` instead of `PropTypes.func`.");
                    err.name = "Invariant Violation";
                    throw err;
                  }
                  error$1 = typeSpecs[typeSpecName](values, typeSpecName, componentName, location2, null, "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED");
                } catch (ex) {
                  error$1 = ex;
                }
                if (error$1 && !(error$1 instanceof Error)) {
                  setCurrentlyValidatingElement(element);
                  error("%s: type specification of %s `%s` is invalid; the type checker function must return `null` or an `Error` but returned a %s. You may have forgotten to pass an argument to the type checker creator (arrayOf, instanceOf, objectOf, oneOf, oneOfType, and shape all require an argument).", componentName || "React class", location2, typeSpecName, typeof error$1);
                  setCurrentlyValidatingElement(null);
                }
                if (error$1 instanceof Error && !(error$1.message in loggedTypeFailures)) {
                  loggedTypeFailures[error$1.message] = true;
                  setCurrentlyValidatingElement(element);
                  error("Failed %s type: %s", location2, error$1.message);
                  setCurrentlyValidatingElement(null);
                }
              }
            }
          }
        }
        var isArrayImpl = Array.isArray;
        function isArray(a) {
          return isArrayImpl(a);
        }
        function typeName(value) {
          {
            var hasToStringTag = typeof Symbol === "function" && Symbol.toStringTag;
            var type = hasToStringTag && value[Symbol.toStringTag] || value.constructor.name || "Object";
            return type;
          }
        }
        function willCoercionThrow(value) {
          {
            try {
              testStringCoercion(value);
              return false;
            } catch (e) {
              return true;
            }
          }
        }
        function testStringCoercion(value) {
          return "" + value;
        }
        function checkKeyStringCoercion(value) {
          {
            if (willCoercionThrow(value)) {
              error("The provided key is an unsupported type %s. This value must be coerced to a string before before using it here.", typeName(value));
              return testStringCoercion(value);
            }
          }
        }
        var ReactCurrentOwner = ReactSharedInternals.ReactCurrentOwner;
        var RESERVED_PROPS = {
          key: true,
          ref: true,
          __self: true,
          __source: true
        };
        var specialPropKeyWarningShown;
        var specialPropRefWarningShown;
        var didWarnAboutStringRefs;
        {
          didWarnAboutStringRefs = {};
        }
        function hasValidRef(config) {
          {
            if (hasOwnProperty.call(config, "ref")) {
              var getter = Object.getOwnPropertyDescriptor(config, "ref").get;
              if (getter && getter.isReactWarning) {
                return false;
              }
            }
          }
          return config.ref !== void 0;
        }
        function hasValidKey(config) {
          {
            if (hasOwnProperty.call(config, "key")) {
              var getter = Object.getOwnPropertyDescriptor(config, "key").get;
              if (getter && getter.isReactWarning) {
                return false;
              }
            }
          }
          return config.key !== void 0;
        }
        function warnIfStringRefCannotBeAutoConverted(config, self) {
          {
            if (typeof config.ref === "string" && ReactCurrentOwner.current && self && ReactCurrentOwner.current.stateNode !== self) {
              var componentName = getComponentNameFromType(ReactCurrentOwner.current.type);
              if (!didWarnAboutStringRefs[componentName]) {
                error('Component "%s" contains the string ref "%s". Support for string refs will be removed in a future major release. This case cannot be automatically converted to an arrow function. We ask you to manually fix this case by using useRef() or createRef() instead. Learn more about using refs safely here: https://reactjs.org/link/strict-mode-string-ref', getComponentNameFromType(ReactCurrentOwner.current.type), config.ref);
                didWarnAboutStringRefs[componentName] = true;
              }
            }
          }
        }
        function defineKeyPropWarningGetter(props, displayName) {
          {
            var warnAboutAccessingKey = function() {
              if (!specialPropKeyWarningShown) {
                specialPropKeyWarningShown = true;
                error("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://reactjs.org/link/special-props)", displayName);
              }
            };
            warnAboutAccessingKey.isReactWarning = true;
            Object.defineProperty(props, "key", {
              get: warnAboutAccessingKey,
              configurable: true
            });
          }
        }
        function defineRefPropWarningGetter(props, displayName) {
          {
            var warnAboutAccessingRef = function() {
              if (!specialPropRefWarningShown) {
                specialPropRefWarningShown = true;
                error("%s: `ref` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://reactjs.org/link/special-props)", displayName);
              }
            };
            warnAboutAccessingRef.isReactWarning = true;
            Object.defineProperty(props, "ref", {
              get: warnAboutAccessingRef,
              configurable: true
            });
          }
        }
        var ReactElement = function(type, key, ref, self, source, owner, props) {
          var element = {
            // This tag allows us to uniquely identify this as a React Element
            $$typeof: REACT_ELEMENT_TYPE,
            // Built-in properties that belong on the element
            type,
            key,
            ref,
            props,
            // Record the component responsible for creating this element.
            _owner: owner
          };
          {
            element._store = {};
            Object.defineProperty(element._store, "validated", {
              configurable: false,
              enumerable: false,
              writable: true,
              value: false
            });
            Object.defineProperty(element, "_self", {
              configurable: false,
              enumerable: false,
              writable: false,
              value: self
            });
            Object.defineProperty(element, "_source", {
              configurable: false,
              enumerable: false,
              writable: false,
              value: source
            });
            if (Object.freeze) {
              Object.freeze(element.props);
              Object.freeze(element);
            }
          }
          return element;
        };
        function jsxDEV(type, config, maybeKey, source, self) {
          {
            var propName;
            var props = {};
            var key = null;
            var ref = null;
            if (maybeKey !== void 0) {
              {
                checkKeyStringCoercion(maybeKey);
              }
              key = "" + maybeKey;
            }
            if (hasValidKey(config)) {
              {
                checkKeyStringCoercion(config.key);
              }
              key = "" + config.key;
            }
            if (hasValidRef(config)) {
              ref = config.ref;
              warnIfStringRefCannotBeAutoConverted(config, self);
            }
            for (propName in config) {
              if (hasOwnProperty.call(config, propName) && !RESERVED_PROPS.hasOwnProperty(propName)) {
                props[propName] = config[propName];
              }
            }
            if (type && type.defaultProps) {
              var defaultProps = type.defaultProps;
              for (propName in defaultProps) {
                if (props[propName] === void 0) {
                  props[propName] = defaultProps[propName];
                }
              }
            }
            if (key || ref) {
              var displayName = typeof type === "function" ? type.displayName || type.name || "Unknown" : type;
              if (key) {
                defineKeyPropWarningGetter(props, displayName);
              }
              if (ref) {
                defineRefPropWarningGetter(props, displayName);
              }
            }
            return ReactElement(type, key, ref, self, source, ReactCurrentOwner.current, props);
          }
        }
        var ReactCurrentOwner$1 = ReactSharedInternals.ReactCurrentOwner;
        var ReactDebugCurrentFrame$1 = ReactSharedInternals.ReactDebugCurrentFrame;
        function setCurrentlyValidatingElement$1(element) {
          {
            if (element) {
              var owner = element._owner;
              var stack = describeUnknownElementTypeFrameInDEV(element.type, element._source, owner ? owner.type : null);
              ReactDebugCurrentFrame$1.setExtraStackFrame(stack);
            } else {
              ReactDebugCurrentFrame$1.setExtraStackFrame(null);
            }
          }
        }
        var propTypesMisspellWarningShown;
        {
          propTypesMisspellWarningShown = false;
        }
        function isValidElement(object) {
          {
            return typeof object === "object" && object !== null && object.$$typeof === REACT_ELEMENT_TYPE;
          }
        }
        function getDeclarationErrorAddendum() {
          {
            if (ReactCurrentOwner$1.current) {
              var name = getComponentNameFromType(ReactCurrentOwner$1.current.type);
              if (name) {
                return "\n\nCheck the render method of `" + name + "`.";
              }
            }
            return "";
          }
        }
        function getSourceInfoErrorAddendum(source) {
          {
            if (source !== void 0) {
              var fileName = source.fileName.replace(/^.*[\\\/]/, "");
              var lineNumber = source.lineNumber;
              return "\n\nCheck your code at " + fileName + ":" + lineNumber + ".";
            }
            return "";
          }
        }
        var ownerHasKeyUseWarning = {};
        function getCurrentComponentErrorInfo(parentType) {
          {
            var info = getDeclarationErrorAddendum();
            if (!info) {
              var parentName = typeof parentType === "string" ? parentType : parentType.displayName || parentType.name;
              if (parentName) {
                info = "\n\nCheck the top-level render call using <" + parentName + ">.";
              }
            }
            return info;
          }
        }
        function validateExplicitKey(element, parentType) {
          {
            if (!element._store || element._store.validated || element.key != null) {
              return;
            }
            element._store.validated = true;
            var currentComponentErrorInfo = getCurrentComponentErrorInfo(parentType);
            if (ownerHasKeyUseWarning[currentComponentErrorInfo]) {
              return;
            }
            ownerHasKeyUseWarning[currentComponentErrorInfo] = true;
            var childOwner = "";
            if (element && element._owner && element._owner !== ReactCurrentOwner$1.current) {
              childOwner = " It was passed a child from " + getComponentNameFromType(element._owner.type) + ".";
            }
            setCurrentlyValidatingElement$1(element);
            error('Each child in a list should have a unique "key" prop.%s%s See https://reactjs.org/link/warning-keys for more information.', currentComponentErrorInfo, childOwner);
            setCurrentlyValidatingElement$1(null);
          }
        }
        function validateChildKeys(node, parentType) {
          {
            if (typeof node !== "object") {
              return;
            }
            if (isArray(node)) {
              for (var i = 0; i < node.length; i++) {
                var child = node[i];
                if (isValidElement(child)) {
                  validateExplicitKey(child, parentType);
                }
              }
            } else if (isValidElement(node)) {
              if (node._store) {
                node._store.validated = true;
              }
            } else if (node) {
              var iteratorFn = getIteratorFn(node);
              if (typeof iteratorFn === "function") {
                if (iteratorFn !== node.entries) {
                  var iterator = iteratorFn.call(node);
                  var step;
                  while (!(step = iterator.next()).done) {
                    if (isValidElement(step.value)) {
                      validateExplicitKey(step.value, parentType);
                    }
                  }
                }
              }
            }
          }
        }
        function validatePropTypes(element) {
          {
            var type = element.type;
            if (type === null || type === void 0 || typeof type === "string") {
              return;
            }
            var propTypes;
            if (typeof type === "function") {
              propTypes = type.propTypes;
            } else if (typeof type === "object" && (type.$$typeof === REACT_FORWARD_REF_TYPE || // Note: Memo only checks outer props here.
            // Inner props are checked in the reconciler.
            type.$$typeof === REACT_MEMO_TYPE)) {
              propTypes = type.propTypes;
            } else {
              return;
            }
            if (propTypes) {
              var name = getComponentNameFromType(type);
              checkPropTypes(propTypes, element.props, "prop", name, element);
            } else if (type.PropTypes !== void 0 && !propTypesMisspellWarningShown) {
              propTypesMisspellWarningShown = true;
              var _name = getComponentNameFromType(type);
              error("Component %s declared `PropTypes` instead of `propTypes`. Did you misspell the property assignment?", _name || "Unknown");
            }
            if (typeof type.getDefaultProps === "function" && !type.getDefaultProps.isReactClassApproved) {
              error("getDefaultProps is only used on classic React.createClass definitions. Use a static property named `defaultProps` instead.");
            }
          }
        }
        function validateFragmentProps(fragment) {
          {
            var keys = Object.keys(fragment.props);
            for (var i = 0; i < keys.length; i++) {
              var key = keys[i];
              if (key !== "children" && key !== "key") {
                setCurrentlyValidatingElement$1(fragment);
                error("Invalid prop `%s` supplied to `React.Fragment`. React.Fragment can only have `key` and `children` props.", key);
                setCurrentlyValidatingElement$1(null);
                break;
              }
            }
            if (fragment.ref !== null) {
              setCurrentlyValidatingElement$1(fragment);
              error("Invalid attribute `ref` supplied to `React.Fragment`.");
              setCurrentlyValidatingElement$1(null);
            }
          }
        }
        var didWarnAboutKeySpread = {};
        function jsxWithValidation(type, props, key, isStaticChildren, source, self) {
          {
            var validType = isValidElementType(type);
            if (!validType) {
              var info = "";
              if (type === void 0 || typeof type === "object" && type !== null && Object.keys(type).length === 0) {
                info += " You likely forgot to export your component from the file it's defined in, or you might have mixed up default and named imports.";
              }
              var sourceInfo = getSourceInfoErrorAddendum(source);
              if (sourceInfo) {
                info += sourceInfo;
              } else {
                info += getDeclarationErrorAddendum();
              }
              var typeString;
              if (type === null) {
                typeString = "null";
              } else if (isArray(type)) {
                typeString = "array";
              } else if (type !== void 0 && type.$$typeof === REACT_ELEMENT_TYPE) {
                typeString = "<" + (getComponentNameFromType(type.type) || "Unknown") + " />";
                info = " Did you accidentally export a JSX literal instead of a component?";
              } else {
                typeString = typeof type;
              }
              error("React.jsx: type is invalid -- expected a string (for built-in components) or a class/function (for composite components) but got: %s.%s", typeString, info);
            }
            var element = jsxDEV(type, props, key, source, self);
            if (element == null) {
              return element;
            }
            if (validType) {
              var children = props.children;
              if (children !== void 0) {
                if (isStaticChildren) {
                  if (isArray(children)) {
                    for (var i = 0; i < children.length; i++) {
                      validateChildKeys(children[i], type);
                    }
                    if (Object.freeze) {
                      Object.freeze(children);
                    }
                  } else {
                    error("React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead.");
                  }
                } else {
                  validateChildKeys(children, type);
                }
              }
            }
            {
              if (hasOwnProperty.call(props, "key")) {
                var componentName = getComponentNameFromType(type);
                var keys = Object.keys(props).filter(function(k) {
                  return k !== "key";
                });
                var beforeExample = keys.length > 0 ? "{key: someKey, " + keys.join(": ..., ") + ": ...}" : "{key: someKey}";
                if (!didWarnAboutKeySpread[componentName + beforeExample]) {
                  var afterExample = keys.length > 0 ? "{" + keys.join(": ..., ") + ": ...}" : "{}";
                  error('A props object containing a "key" prop is being spread into JSX:\n  let props = %s;\n  <%s {...props} />\nReact keys must be passed directly to JSX without using spread:\n  let props = %s;\n  <%s key={someKey} {...props} />', beforeExample, componentName, afterExample, componentName);
                  didWarnAboutKeySpread[componentName + beforeExample] = true;
                }
              }
            }
            if (type === REACT_FRAGMENT_TYPE) {
              validateFragmentProps(element);
            } else {
              validatePropTypes(element);
            }
            return element;
          }
        }
        function jsxWithValidationStatic(type, props, key) {
          {
            return jsxWithValidation(type, props, key, true);
          }
        }
        function jsxWithValidationDynamic(type, props, key) {
          {
            return jsxWithValidation(type, props, key, false);
          }
        }
        var jsx4 = jsxWithValidationDynamic;
        var jsxs4 = jsxWithValidationStatic;
        exports.Fragment = REACT_FRAGMENT_TYPE;
        exports.jsx = jsx4;
        exports.jsxs = jsxs4;
      })();
    }
  }
});

// node_modules/react/jsx-runtime.js
var require_jsx_runtime = __commonJS({
  "node_modules/react/jsx-runtime.js"(exports, module) {
    "use strict";
    if (process.env.NODE_ENV === "production") {
      module.exports = require_react_jsx_runtime_production_min();
    } else {
      module.exports = require_react_jsx_runtime_development();
    }
  }
});

// src/ui/dialog.tsx
var import_react3, import_jsx_runtime, useDialog, askConfirm, notify, askAction, dialogOpen;
var init_dialog = __esm({
  "src/ui/dialog.tsx"() {
    "use strict";
    import_react3 = __toESM(require_react(), 1);
    init_esm();
    import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
    useDialog = create((set2) => ({ open: (req) => set2({ req }), close: () => set2({ req: void 0 }) }));
    askConfirm = (message) => new Promise((resolve) => useDialog.getState().open({ kind: "confirm", message, resolve }));
    notify = (message) => new Promise((resolve) => useDialog.getState().open({ kind: "alert", message, resolve }));
    askAction = (message, yes, no) => new Promise((resolve) => useDialog.getState().open({ kind: "confirm", message, yes, no, resolve }));
    dialogOpen = () => !!useDialog.getState().req;
  }
});

// src/i18n.cards.ts
var KO_CARDS;
var init_i18n_cards = __esm({
  "src/i18n.cards.ts"() {
    "use strict";
    KO_CARDS = {
      // categories / panels
      Cards: "\uCE74\uB4DC",
      Postprocess: "\uD6C4\uCC98\uB9AC",
      Decks: "\uB371",
      "My decks": "\uB0B4 \uB371",
      "Starter decks": "\uC2A4\uD0C0\uD130 \uB371",
      "Deck name": "\uB371 \uC774\uB984",
      "Save selection": "\uC120\uD0DD \uC800\uC7A5",
      "Select cards on the canvas first": "\uCE94\uBC84\uC2A4\uC5D0\uC11C \uCE74\uB4DC\uB97C \uBA3C\uC800 \uC120\uD0DD\uD558\uC138\uC694",
      "Select some cards on the canvas and save them as a deck.": "\uCE94\uBC84\uC2A4\uC5D0\uC11C \uCE74\uB4DC \uBA87 \uC7A5\uC744 \uC120\uD0DD\uD574 \uB371\uC73C\uB85C \uC800\uC7A5\uD558\uC138\uC694.",
      "Legacy: load original STUDIO_ONE panels": "\uB808\uAC70\uC2DC: \uC6D0\uBCF8 STUDIO_ONE \uD328\uB110 \uBD88\uB7EC\uC624\uAE30",
      "Adds the old all-in-one panels as extra nodes (reload needed). Off = card nodes only.": "\uC608\uC804 \uD1B5\uC9DC \uD328\uB110\uC744 \uCD94\uAC00 \uB178\uB4DC\uB85C \uBD88\uB7EC\uC635\uB2C8\uB2E4(\uC0C8\uB85C\uACE0\uCE68 \uD544\uC694). \uAEBC\uC9D0 = \uCE74\uB4DC \uB178\uB4DC\uB9CC.",
      // cards
      "In (s)": "\uC2DC\uC791 (\uCD08)",
      "Out (s)": "\uB05D (\uCD08)",
      "0 = to the end": "0 = \uB05D\uAE4C\uC9C0",
      "out must be later than in (0 = to the end)": "\uB05D\uC740 \uC2DC\uC791\uBCF4\uB2E4 \uB4A4\uC5EC\uC57C \uD569\uB2C8\uB2E4 (0 = \uB05D\uAE4C\uC9C0)",
      "Asset": "\uC5D0\uC14B",
      "Assets": "\uC5D0\uC14B",
      "Mods": "\uBAA8\uB4DC",
      "A mod must be registered here first, then it can be used in the H3 RefMod card.": "\uBAA8\uB4DC\uB294 \uBA3C\uC800 \uC5EC\uAE30\uC11C \uB4F1\uB85D\uD574\uC57C H3 RefMod \uCE74\uB4DC\uC5D0\uC11C \uC4F8 \uC218 \uC788\uC2B5\uB2C8\uB2E4.",
      "There is no H3 RefMod card on the canvas. Create one?": "\uCE94\uBC84\uC2A4\uC5D0 H3 RefMod \uCE74\uB4DC\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4. \uB9CC\uB4E4\uAE4C\uC694?",
      "All 8 slots of the RefMod card are full.": "RefMod \uCE74\uB4DC\uC758 \uC2AC\uB86F 8\uAC1C\uAC00 \uBAA8\uB450 \uCC3C\uC2B5\uB2C8\uB2E4.",
      "Retention": "\uC720\uC9C0 \uC815\uB3C4",
      "Add saved reference mods (ComfyUI-MiniMaxH3Mod) on top of the references of an H3 multi-reference clip. A mod must be registered in the Asset tab (Mods) first. Wire it into the cards port of the Video card.": "\uC800\uC7A5\uD574 \uB454 \uB808\uD37C\uB7F0\uC2A4 \uBAA8\uB4DC(ComfyUI-MiniMaxH3Mod)\uB97C H3 \uB2E4\uC911 \uB808\uD37C\uB7F0\uC2A4 \uD074\uB9BD\uC758 \uB808\uD37C\uB7F0\uC2A4\uC5D0 \uB354\uD569\uB2C8\uB2E4. \uBAA8\uB4DC\uB294 \uBA3C\uC800 \uC5D0\uC14B \uD0ED(\uBAA8\uB4DC)\uC5D0\uC11C \uB4F1\uB85D\uD574\uC57C \uD569\uB2C8\uB2E4. \uC601\uC0C1 \uCE74\uB4DC\uC758 cards \uD3EC\uD2B8\uC5D0 \uC5F0\uACB0\uD558\uC138\uC694.",
      "History": "\uAE30\uB85D",
      "Prompts you typed before (not the LLM results)": "\uC774\uC804\uC5D0 \uC9C1\uC811 \uC4F4 \uD504\uB86C\uD504\uD2B8 (LLM \uACB0\uACFC\uB294 \uC81C\uC678)",
      "Prompt history": "\uD504\uB86C\uD504\uD2B8 \uAE30\uB85D",
      "How many prompts you typed to keep per tool (LLM results are not kept). Files: history/ in the STUDIO_ONE folder.": "\uB3C4\uAD6C\uB9C8\uB2E4 \uC9C1\uC811 \uC4F4 \uD504\uB86C\uD504\uD2B8\uB97C \uBA87 \uAC1C \uB0A8\uAE38\uC9C0 (LLM \uACB0\uACFC\uB294 \uB0A8\uAE30\uC9C0 \uC54A\uC74C). \uD30C\uC77C: STUDIO_ONE \uD3F4\uB354\uC758 history/",
      "Prompt Enhance": "\uD504\uB86C\uD504\uD2B8 \uAC15\uD654",
      "Save the current prompt into Prompt Preset": "\uC9C0\uAE08 \uD504\uB86C\uD504\uD2B8\uB97C Prompt Preset \uC5D0 \uC800\uC7A5",
      "Camera Prompt": "\uCE74\uBA54\uB77C \uD504\uB86C\uD504\uD2B8",
      "Wire into the Camera input of a Prompt card: the camera sentence is added to the prompt when an image is generated.": "\uD504\uB86C\uD504\uD2B8 \uCE74\uB4DC\uC758 \uCE74\uBA54\uB77C \uC785\uB825\uC5D0 \uC5F0\uACB0\uD558\uBA74, \uC774\uBBF8\uC9C0\uB97C \uC0DD\uC131\uD560 \uB54C \uCE74\uBA54\uB77C \uBB38\uC7A5\uC774 \uD504\uB86C\uD504\uD2B8\uC5D0 \uBD99\uC2B5\uB2C8\uB2E4.",
      "Restart ComfyUI?": "ComfyUI \uB97C \uC7AC\uC2DC\uC791\uD560\uAE4C\uC694?",
      "Running / waiting jobs": "\uC2E4\uD589 \uC911 / \uB300\uAE30 \uC911 \uC791\uC5C5",
      "they will be stopped": "\uC911\uB2E8\uB429\uB2C8\uB2E4",
      "It takes about a minute. Save unsaved ComfyUI workflows first.": "\uC57D 1\uBD84 \uAC78\uB9BD\uB2C8\uB2E4. ComfyUI \uC5D0\uC11C \uC800\uC7A5 \uC548 \uD55C \uC6CC\uD06C\uD50C\uB85C\uC6B0\uB294 \uBA3C\uC800 \uC800\uC7A5\uD558\uC138\uC694.",
      "Between 02:00 and 08:00 long batch jobs may be running.": "\uC0C8\uBCBD 02~08\uC2DC\uC5D0\uB294 \uAE34 \uBC30\uCE58 \uC791\uC5C5\uC774 \uB3CC\uACE0 \uC788\uC744 \uC218 \uC788\uC5B4\uC694.",
      "Restarting\u2026": "\uC7AC\uC2DC\uC791 \uC911\u2026",
      "Restart ComfyUI": "ComfyUI \uC7AC\uC2DC\uC791",
      "Free memory \u2014 unload all models from VRAM and RAM and clear ComfyUI's cache": "\uBA54\uBAA8\uB9AC \uBE44\uC6B0\uAE30 \u2014 \uBAA8\uB4E0 \uBAA8\uB378\uC744 \uADF8\uB798\uD53D\uCE74\uB4DC(VRAM)\uC640 \uBA54\uBAA8\uB9AC(RAM)\uC5D0\uC11C \uB0B4\uB9AC\uACE0 ComfyUI \uCE90\uC2DC\uB97C \uBE44\uC6C1\uB2C8\uB2E4",
      "Free memory": "\uBA54\uBAA8\uB9AC \uBE44\uC6B0\uAE30",
      "Freeing memory\u2026": "\uBA54\uBAA8\uB9AC \uBE44\uC6B0\uB294 \uC911\u2026",
      "A job is running. The memory is freed when it ends.": "\uC791\uC5C5\uC774 \uC2E4\uD589 \uC911\uC785\uB2C8\uB2E4. \uB05D\uB098\uBA74 \uBA54\uBAA8\uB9AC\uB97C \uBE44\uC6C1\uB2C8\uB2E4.",
      "Memory freed.": "\uBA54\uBAA8\uB9AC\uB97C \uBE44\uC6E0\uC2B5\uB2C8\uB2E4.",
      "in use": "\uC0AC\uC6A9 \uC911",
      "Could not free the memory": "\uBA54\uBAA8\uB9AC\uB97C \uBE44\uC6B0\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4",
      "Live Canvas needs a context of 8192 or more for a local model.": "\uB77C\uC774\uBE0C \uCE94\uBC84\uC2A4\uB294 \uB85C\uCEEC \uBAA8\uB378\uC758 \uCEE8\uD14D\uC2A4\uD2B8 \uD06C\uAE30\uB97C 8192 \uC774\uC0C1\uC73C\uB85C \uAD8C\uC7A5\uD569\uB2C8\uB2E4.",
      "Start generating now?": "\uC9C0\uAE08 \uC0DD\uC131\uC744 \uC2DC\uC791\uD560\uAE4C\uC694?",
      "This uses the GPU and can take a while.": "GPU \uB97C \uC4F0\uBA70 \uC2DC\uAC04\uC774 \uAF64 \uAC78\uB9B4 \uC218 \uC788\uC5B4\uC694.",
      "generator cards": "\uAC1C\uC758 \uC0DD\uC131 \uCE74\uB4DC",
      videos: "\uAC1C \uC601\uC0C1",
      total: "\uCD1D",
      s: "\uCD08",
      undone: "\uCDE8\uC18C\uB428",
      "run cancelled": "\uC2E4\uD589 \uCDE8\uC18C\uB428",
      "Polish note": "\uBA54\uBAA8 \uB2E4\uB4EC\uAE30",
      "Write a note first.": "\uBA54\uBAA8\uB97C \uBA3C\uC800 \uC801\uC5B4 \uC8FC\uC138\uC694.",
      "Undo this answer": "\uC774 \uB2F5\uBCC0 \uCDE8\uC18C",
      "Production templates": "\uC81C\uC791 \uD15C\uD50C\uB9BF",
      "Attach an image: it becomes a card and the AI looks at it": "\uC774\uBBF8\uC9C0 \uCCA8\uBD80: \uCE74\uB4DC\uAC00 \uB418\uACE0 AI \uAC00 \uBD05\uB2C8\uB2E4",
      "I plan the whole production myself \u2014 concept, shots, prompts, references, wiring. Just name the project.": "\uAE30\uD68D\uBD80\uD130 \uC0F7 \uAD6C\uC131, \uD504\uB86C\uD504\uD2B8, \uB808\uD37C\uB7F0\uC2A4, \uC5F0\uACB0\uAE4C\uC9C0 \uC81C\uAC00 \uC54C\uC544\uC11C \uC9ED\uB2C8\uB2E4. \uD504\uB85C\uC81D\uD2B8 \uC774\uB984\uB9CC \uC54C\uB824 \uC8FC\uC138\uC694.",
      "Connect one video generate card to each prompt": "\uD504\uB86C\uD504\uD2B8\uB9C8\uB2E4 \uC601\uC0C1 \uC0DD\uC131 \uCE74\uB4DC\uB97C \uD558\uB098\uC529 \uB9CC\uB4E4\uC5B4 \uC5F0\uACB0\uD574\uC918",
      "Tidy up the cards by their wires": "\uCE74\uB4DC\uB4E4\uC744 \uC5F0\uACB0 \uD750\uB984\uB300\uB85C \uBCF4\uAE30 \uC88B\uAC8C \uC815\uB82C\uD574\uC918",
      "Group the same kind of cards together": "\uAC19\uC740 \uC885\uB958\uC758 \uCE74\uB4DC\uB07C\uB9AC \uBAA8\uC544\uC11C \uC815\uB82C\uD574\uC918",
      "Uses the Live Canvas LLM from Settings": "\uC124\uC815\uC758 \uB77C\uC774\uBE0C \uCE94\uBC84\uC2A4 \uC804\uC6A9 LLM\uC744 \uC0AC\uC6A9\uD569\uB2C8\uB2E4",
      "Live Canvas LLM": "\uB77C\uC774\uBE0C \uCE94\uBC84\uC2A4 LLM",
      "Use the main LLM": "\uBA54\uC778 LLM \uACFC \uAC19\uC740 \uC124\uC815 \uC0AC\uC6A9",
      "Live Canvas follows the LLM above. Untick to pick another backend / model for it (a stronger model writes better plans).": "\uB77C\uC774\uBE0C \uCE94\uBC84\uC2A4\uB294 \uC704\uC758 LLM \uC744 \uADF8\uB300\uB85C \uC501\uB2C8\uB2E4. \uCCB4\uD06C\uB97C \uD480\uBA74 \uB77C\uC774\uBE0C \uCE94\uBC84\uC2A4\uB9CC \uB2E4\uB978 \uBC31\uC5D4\uB4DC/\uBAA8\uB378\uC744 \uACE0\uB97C \uC218 \uC788\uC5B4\uC694 (\uC131\uB2A5 \uC88B\uC740 \uBAA8\uB378\uC77C\uC218\uB85D \uACC4\uD68D\uC744 \uC798 \uC9ED\uB2C8\uB2E4).",
      "Live Canvas": "\uB77C\uC774\uBE0C \uCE94\uBC84\uC2A4",
      "Tell me what to build and I will lay the cards out on the canvas.": "\uB9CC\uB4E4\uACE0 \uC2F6\uC740 \uAC78 \uB9D0\uD558\uBA74 \uCE94\uBC84\uC2A4\uC5D0 \uCE74\uB4DC\uB97C \uBC30\uCE58\uD574 \uB4DC\uB824\uC694.",
      "Make a 30-second ad: 4 shot prompts and the reference image prompts": "30\uCD08 \uAD11\uACE0(\uD55C\uC2DD \uB3C4\uC2DC\uB77D) \u2014 4\uC0F7 H3 \uD504\uB86C\uD504\uD2B8 \uCE74\uB4DC\uC640 \uB808\uD37C\uB7F0\uC2A4 \uC774\uBBF8\uC9C0 \uD504\uB86C\uD504\uD2B8 \uCE74\uB4DC\uB97C \uB9CC\uB4E4\uC5B4\uC918",
      "Make a 3-shot teaser prompt row for a fantasy film": "\uD310\uD0C0\uC9C0 \uC601\uD654 \uD2F0\uC800 3\uC0F7 \uD504\uB86C\uD504\uD2B8 \uCE74\uB4DC\uB97C \uB9CC\uB4E4\uC5B4\uC918",
      "Uses the LLM chosen in Settings": "\uC124\uC815\uC5D0\uC11C \uACE0\uB978 LLM\uC744 \uC0AC\uC6A9\uD569\uB2C8\uB2E4",
      "Describe what to put on the canvas\u2026": "\uCE94\uBC84\uC2A4\uC5D0 \uB9CC\uB4E4 \uAC83\uC744 \uC124\uBA85\uD558\uC138\uC694\u2026 (Enter \uC804\uC1A1, Shift/Ctrl+Enter \uC904\uBC14\uAFC8)",
      "Undo the last change on the canvas": "\uCE94\uBC84\uC2A4\uC758 \uB9C8\uC9C0\uB9C9 \uBCC0\uACBD \uB418\uB3CC\uB9AC\uAE30",
      "Clear chat": "\uB300\uD654 \uC9C0\uC6B0\uAE30",
      Send: "\uBCF4\uB0B4\uAE30",
      "thinking\u2026": "\uC0DD\uAC01 \uC911\u2026",
      "looking at": "\uBCF4\uB294 \uC911",
      "placing cards\u2026": "\uCE74\uB4DC \uBC30\uCE58 \uC911\u2026",
      "fixing the reply\u2026": "\uC751\uB2F5 \uACE0\uCE58\uB294 \uC911\u2026",
      "Could not load this file": "\uD30C\uC77C\uC744 \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC5B4\uC694",
      "The server is not sending this file (ComfyUI may be stuck)": "\uC11C\uBC84\uAC00 \uD30C\uC77C\uC744 \uB0B4\uB824\uC8FC\uC9C0 \uC54A\uC544\uC694 (ComfyUI\uAC00 \uBA48\uCDC4\uC744 \uC218 \uC788\uC5B4\uC694)",
      Retry: "\uB2E4\uC2DC \uC2DC\uB3C4",
      "Click to enlarge": "\uD074\uB9AD\uD558\uBA74 \uD06C\uAC8C \uBD05\uB2C8\uB2E4",
      Deleted: "\uC0AD\uC81C\uB428",
      Canvases: "\uCE94\uBC84\uC2A4",
      "Saved canvases": "\uC800\uC7A5\uB41C \uCE94\uBC84\uC2A4",
      "Not saved": "\uC800\uC7A5 \uC548 \uB428",
      "Click to save": "\uD074\uB9AD\uD574\uC11C \uC800\uC7A5",
      "No match": "\uC77C\uCE58\uD558\uB294 \uD56D\uBAA9 \uC5C6\uC74C",
      "Clips for the stitch": "\uC2A4\uD2F0\uCE58\uB85C \uBCF4\uB0BC \uD074\uB9BD",
      "picked, sent in this order": "\uAC1C \uC120\uD0DD (\uACE0\uB978 \uC21C\uC11C\uB300\uB85C \uC804\uB2EC)",
      "none picked: only the shown clip is sent": "\uC120\uD0DD \uC5C6\uC74C: \uC9C0\uAE08 \uBCF4\uC774\uB294 \uD074\uB9BD\uB9CC \uC804\uB2EC",
      All: "\uC804\uCCB4",
      Clear: "\uD574\uC81C",
      "Generating now \u2014 the local LLM waits until it is done (a local LLM running together with a generation can make it fail and stop ComfyUI). To use the AI right away, switch the LLM to OpenRouter.": "\uC9C0\uAE08 \uC0DD\uC131 \uC911\uC774\uB77C \uB85C\uCEEC LLM\uC740 \uC0DD\uC131\uC774 \uB05D\uB09C \uB4A4\uC5D0 \uC2E4\uD589\uB3FC\uC694 (\uB85C\uCEEC LLM\uC744 \uC0DD\uC131\uACFC \uB3D9\uC2DC\uC5D0 \uB3CC\uB9AC\uBA74 \uC0DD\uC131\uC774 \uC2E4\uD328\uD558\uACE0 ComfyUI\uAC00 \uC885\uB8CC\uB420 \uC218 \uC788\uC5B4\uC694). \uBC14\uB85C \uC4F0\uB824\uBA74 LLM\uC744 OpenRouter\uB85C \uBC14\uAFB8\uC138\uC694.",
      "Cancelled while waiting for the generation to finish": "\uC0DD\uC131\uC774 \uB05D\uB098\uAE38 \uAE30\uB2E4\uB9AC\uB2E4 \uCDE8\uC18C\uD588\uC5B4\uC694",
      "A local LLM is running \u2014 the generation starts as soon as it is done (they must not run together).": "\uB85C\uCEEC LLM\uC774 \uC2E4\uD589 \uC911\uC774\uB77C \uC0DD\uC131\uC740 LLM\uC774 \uB05D\uB098\uB294 \uB300\uB85C \uC2DC\uC791\uB3FC\uC694 (\uB458\uC744 \uB3D9\uC2DC\uC5D0 \uB3CC\uB9AC\uBA74 \uC548 \uB3FC\uC694).",
      "There is an unsaved canvas from last time. Restore it?": "\uC9C0\uB09C\uBC88\uC5D0 \uC800\uC7A5\uD558\uC9C0 \uC54A\uC740 \uCE94\uBC84\uC2A4\uAC00 \uC788\uC5B4\uC694. \uBCF5\uAD6C\uD560\uAE4C\uC694?",
      Saved: "\uC800\uC7A5\uB428",
      "Save as": "\uB2E4\uB978 \uC774\uB984\uC73C\uB85C \uC800\uC7A5",
      Export: "\uB0B4\uBCF4\uB0B4\uAE30",
      Import: "\uBD88\uB7EC\uC624\uAE30",
      "New canvas": "\uC0C8 \uCE94\uBC84\uC2A4",
      "No saved canvases yet.": "\uC800\uC7A5\uB41C \uCE94\uBC84\uC2A4\uAC00 \uC5C6\uC5B4\uC694.",
      "This canvas has unsaved changes. Open anyway?": "\uC800\uC7A5\uD558\uC9C0 \uC54A\uC740 \uBCC0\uACBD\uC774 \uC788\uC5B4\uC694. \uADF8\uB798\uB3C4 \uC5F4\uAE4C\uC694?",
      "Replace the saved canvas with this name?": "\uAC19\uC740 \uC774\uB984\uC73C\uB85C \uC800\uC7A5\uB41C \uCE94\uBC84\uC2A4\uAC00 \uC788\uC5B4\uC694. \uB36E\uC5B4\uC4F8\uAE4C\uC694?",
      "Could not save": "\uC800\uC7A5\uD558\uC9C0 \uBABB\uD588\uC5B4\uC694",
      "Could not open": "\uC5F4\uC9C0 \uBABB\uD588\uC5B4\uC694",
      "Delete this saved canvas?": "\uC800\uC7A5\uB41C \uCE94\uBC84\uC2A4\uB97C \uC0AD\uC81C\uD560\uAE4C\uC694?",
      "Export this canvas": "\uC774 \uCE94\uBC84\uC2A4 \uB0B4\uBCF4\uB0B4\uAE30",
      nodes: "\uCE74\uB4DC",
      "Video clips": "\uC601\uC0C1",
      Select: "\uC120\uD0DD",
      Selected: "\uC120\uD0DD\uB428",
      "Delete selected items?": "\uAC1C \uD56D\uBAA9\uC744 \uC0AD\uC81C\uD560\uAE4C\uC694?",
      "could not be deleted": "\uAC1C\uB97C \uC0AD\uC81C\uD558\uC9C0 \uBABB\uD588\uC5B4\uC694",
      "File not found \u2014 it was deleted or moved": "\uD30C\uC77C\uC744 \uCC3E\uC744 \uC218 \uC5C6\uC5B4\uC694 \u2014 \uC0AD\uC81C\uB418\uC5C8\uAC70\uB098 \uC774\uB3D9\uB410\uC2B5\uB2C8\uB2E4",
      Name: "\uC774\uB984",
      Category: "\uCE74\uD14C\uACE0\uB9AC",
      Tags: "\uD0DC\uADF8",
      "Replace file": "\uD30C\uC77C \uAD50\uCCB4",
      "Register asset": "\uC5D0\uC14B \uB4F1\uB85D",
      Register: "\uB4F1\uB85D",
      Upload: "\uC5C5\uB85C\uB4DC",
      "From gallery": "\uAC24\uB7EC\uB9AC\uC5D0\uC11C",
      "Pick from gallery": "\uAC24\uB7EC\uB9AC\uC5D0\uC11C \uC120\uD0DD",
      "Click or drop an image here": "\uD074\uB9AD\uD558\uAC70\uB098 \uC774\uBBF8\uC9C0\uB97C \uB04C\uC5B4\uB2E4 \uB193\uC73C\uC138\uC694",
      Cancel: "\uCDE8\uC18C",
      "Background colour": "\uBC30\uACBD \uC0C9\uC0C1",
      "Text colour": "\uAE00\uC528 \uC0C9\uC0C1",
      "Save background colour": "\uBC30\uACBD \uC0C9\uC0C1 \uC800\uC7A5",
      "Save text colour": "\uAE00\uC528 \uC0C9\uC0C1 \uC800\uC7A5",
      Default: "\uAE30\uBCF8",
      "Use the theme text colour": "\uAE30\uBCF8 \uAE00\uC528\uC0C9 \uC0AC\uC6A9",
      "Sample card text": "\uCE74\uB4DC \uAE00\uC528 \uBBF8\uB9AC\uBCF4\uAE30",
      "Delete this saved colour?": "\uC9C0\uC815\uD55C \uC0C9\uC0C1\uC744 \uC9C0\uC6B8\uAE4C\uC694?",
      "Save colour": "\uC0C9\uC0C1 \uC800\uC7A5",
      "Saved colours": "\uC800\uC7A5\uB41C \uC0C9\uC0C1",
      "right-click to delete": "\uC6B0\uD074\uB9AD: \uC9C0\uC6B0\uAE30",
      "Nothing saved yet": "\uC800\uC7A5\uB41C \uC0C9\uC0C1\uC774 \uC5C6\uC2B5\uB2C8\uB2E4",
      "Custom colour": "\uC0AC\uC6A9\uC790 \uC0C9\uC0C1",
      "Pick a colour": "\uC0C9 \uC120\uD0DD",
      "Remember this colour": "\uC774 \uC0C9\uC0C1 \uAE30\uC5B5\uD558\uAE30",
      Remember: "\uAE30\uC5B5",
      "Remove saved colour": "\uC800\uC7A5\uD55C \uC0C9\uC0C1 \uC9C0\uC6B0\uAE30",
      "Refine prompt": "\uD504\uB86C\uD504\uD2B8 \uC218\uC815",
      "What should change?": "\uBB34\uC5C7\uC744 \uBC14\uAFC0\uAE4C\uC694?",
      "e.g. make it nighttime, change the coat to red": "\uC608: \uBC24\uC73C\uB85C \uBC14\uAFD4\uC918, \uCF54\uD2B8\uB97C \uBE68\uAC04\uC0C9\uC73C\uB85C",
      Refine: "\uC218\uC815",
      "Refine again": "\uB2E4\uC2DC \uC218\uC815",
      Original: "\uC6D0\uBCF8",
      Revised: "\uC218\uC815\uBCF8",
      "Prompt options": "\uD504\uB86C\uD504\uD2B8 \uC635\uC158",
      "Write for": "\uC791\uC131 \uB300\uC0C1 \uBAA8\uB378",
      Aesthetic: "\uBBF8\uAC10 / \uC2A4\uD0C0\uC77C",
      "Extra instructions": "\uCD94\uAC00 \uC9C0\uC2DC",
      "e.g. keep it under 80 words": "\uC608: 80\uB2E8\uC5B4 \uC774\uB0B4\uB85C",
      Auto: "\uC790\uB3D9",
      "Order of the connected images \u2014 use @image1, @image2 \u2026 in the prompt": "\uC5F0\uACB0\uB41C \uC774\uBBF8\uC9C0 \uC21C\uC11C \u2014 \uD504\uB86C\uD504\uD2B8\uC5D0\uC11C @image1, @image2 \u2026 \uB85C \uC9C0\uCE6D",
      "Drag to resize": "\uB4DC\uB798\uADF8\uD574\uC11C \uB108\uBE44 \uC870\uC808 (\uB354\uBE14\uD074\uB9AD: \uAE30\uBCF8\uAC12)",
      "Hide this item": "\uC774 \uD56D\uBAA9 \uAC00\uB9AC\uAE30",
      "Reveal this item": "\uAC00\uB9AC\uAE30 \uD574\uC81C",
      "Hide the hidden items again": "\uAC00\uB9B0 \uD56D\uBAA9 \uB2E4\uC2DC \uAC00\uB9AC\uAE30",
      "Temporarily show every hidden item": "\uAC00\uB9B0 \uD56D\uBAA9 \uBAA8\uB450 \uC7A0\uAE50 \uBCF4\uAE30",
      "To canvas": "\uCE94\uBC84\uC2A4\uB85C",
      "Click: enlarge \xB7 Double-click: add to canvas": "\uD074\uB9AD: \uD655\uB300 \xB7 \uB354\uBE14\uD074\uB9AD: \uCE94\uBC84\uC2A4\uC5D0 \uCE74\uB4DC\uB85C \uCD94\uAC00",
      // v2.6 simple-mode / engine labels
      "Clip length (s)": "\uD074\uB9BD \uAE38\uC774 (\uCD08)",
      "Several clips (separate prompts with ---)": "\uC5EC\uB7EC \uD074\uB9BD (\uD504\uB86C\uD504\uD2B8\uB97C --- \uB85C \uAD6C\uBD84)",
      "Stitch clips into one video": "\uD074\uB9BD\uC744 \uD55C \uC601\uC0C1\uC73C\uB85C \uC774\uC5B4\uBD99\uC774\uAE30",
      "Joins only the --- clips of this card. To join several cards, use Video Stitch.": "\uC774 \uCE74\uB4DC\uC758 --- \uD074\uB9BD\uB9CC \uD569\uCE69\uB2C8\uB2E4. \uC5EC\uB7EC \uCE74\uB4DC\uB294 \uC601\uC0C1 \uD569\uCE58\uAE30 \uCE74\uB4DC\uB85C.",
      "Steps (no turbo)": "\uC2A4\uD15D (\uD130\uBCF4 \uB054)",
      "Upscale model (after render)": "\uC5C5\uC2A4\uCF00\uC77C \uBAA8\uB378 (\uC0DD\uC131 \uD6C4)",
      "LoRA 1": "LoRA 1",
      "LoRA 2": "LoRA 2",
      "Target": "\uB300\uC0C1",
      "Face source": "\uC5BC\uAD74 \uC18C\uC2A4",
      "Cover source": "\uCEE4\uBC84 \uC18C\uC2A4",
      "First frame / references": "\uCCAB \uD504\uB808\uC784 / \uB808\uD37C\uB7F0\uC2A4",
      "Workflow JSON": "\uC6CC\uD06C\uD50C\uB85C\uC6B0 JSON",
      "Time signature": "\uBC15\uC790",
      "Format": "\uD615\uC2DD",
      "Stage 1 steps": "1\uB2E8\uACC4 \uC2A4\uD15D",
      "Stage 2 steps (0 = off)": "2\uB2E8\uACC4 \uC2A4\uD15D (0 = \uB054)",
      "Stage 3 steps (0 = off)": "3\uB2E8\uACC4 \uC2A4\uD15D (0 = \uB054)",
      "Repetition penalty": "\uBC18\uBCF5 \uD328\uB110\uD2F0",
      "Width %": "\uAC00\uB85C %",
      "Height %": "\uC138\uB85C %",
      "Rotate": "\uD68C\uC804",
      "Flip horizontal": "\uC88C\uC6B0 \uB4A4\uC9D1\uAE30",
      "Flip vertical": "\uC0C1\uD558 \uB4A4\uC9D1\uAE30",
      "Pixels (\u2212 shrink)": "\uD53D\uC140 (\u2212 \uCD95\uC18C)",
      "Invert Mask": "\uB9C8\uC2A4\uD06C \uBC18\uC804",
      "Result": "\uACB0\uACFC",
      "Speed": "\uC18D\uB3C4",
      "Audio lock": "\uC624\uB514\uC624 \uC7A0\uAE08",
      "Picked faces (manual)": "\uC120\uD0DD\uD55C \uC5BC\uAD74 (\uC218\uB3D9)",
      "Pick mode": "\uC120\uD0DD \uBC29\uC2DD",
      "Canvas W": "\uCE94\uBC84\uC2A4 \uAC00\uB85C",
      "Canvas H": "\uCE94\uBC84\uC2A4 \uC138\uB85C",
      "Cut threshold": "\uCEF7 \uAC10\uC9C0 \uC784\uACC4\uAC12",
      "Upscale model (ESRGAN\u2026)": "\uC5C5\uC2A4\uCF00\uC77C \uBAA8\uB378 (ESRGAN\u2026)",
      "Model folder": "\uBAA8\uB378 \uD3F4\uB354",
      "Creativity (0\u20138)": "\uCC3D\uC758\uC131 (0\u20138)",
      "Low keeps the source as it is, high makes up new detail. Default 4.": "\uB0AE\uC744\uC218\uB85D \uC6D0\uBCF8 \uADF8\uB300\uB85C, \uB192\uC744\uC218\uB85D \uB514\uD14C\uC77C\uC744 \uC0C8\uB85C \uB9CC\uB4ED\uB2C8\uB2E4. \uAE30\uBCF8 4.",
      "ESRGAN (SDXL)": "ESRGAN (SDXL)",
      "Enlarge a picture with Kandinsky ImageSR 2.0, VOSR 2.0 or SeedVR2 (saved to output/one_upscale).": "Kandinsky ImageSR 2.0, VOSR 2.0, SeedVR2\uB85C \uADF8\uB9BC\uC744 \uD0A4\uC6C1\uB2C8\uB2E4 (output/one_upscale\uC5D0 \uC800\uC7A5).",
      "Upscale model (ComfyUI core)": "\uC5C5\uC2A4\uCF00\uC77C \uBAA8\uB378 (ComfyUI \uAE30\uBCF8)",
      "Media": "\uBBF8\uB514\uC5B4",
      "Attention": "\uC5B4\uD150\uC158",
      "Audio (custom track)": "\uC624\uB514\uC624 (\uCEE4\uC2A4\uD140 \uD2B8\uB799)",
      "Motion video (guide)": "\uBAA8\uC158 \uC601\uC0C1 (\uAC00\uC774\uB4DC)",
      "Audio starts at (s)": "\uC624\uB514\uC624 \uC2DC\uC791 (\uCD08)",
      "Motion video starts at (s)": "\uBAA8\uC158 \uC601\uC0C1 \uC2DC\uC791 (\uCD08)",
      "Motion strength": "\uBAA8\uC158 \uAC15\uB3C4",
      "Preview FPS": "\uBBF8\uB9AC\uBCF4\uAE30 FPS",
      "Preview max size (px)": "\uBBF8\uB9AC\uBCF4\uAE30 \uCD5C\uB300 \uD06C\uAE30 (px)",
      "JPEG quality": "JPEG \uD488\uC9C8",
      "Preview VAE": "\uBBF8\uB9AC\uBCF4\uAE30 VAE",
      "On": "\uCF1C\uAE30",
      "Off": "\uB044\uAE30",
      "LTX 2.5 Upscale \u2014 Live preview": "LTX 2.5 \uC5C5\uC2A4\uCF00\uC77C \u2014 \uB77C\uC774\uBE0C \uD504\uB9AC\uBDF0",
      "Live preview (ModelPreviewOverrideKJ)": "\uB77C\uC774\uBE0C \uD504\uB9AC\uBDF0 (ModelPreviewOverrideKJ)",
      "Show live frames while sampling": "\uC0DD\uC131 \uC911 \uD654\uBA74 \uBCF4\uAE30",
      "Preview frames": "\uBBF8\uB9AC\uBCF4\uAE30 \uD504\uB808\uC784 \uC218",
      "Preview VAE (models/vae_approx)": "\uBBF8\uB9AC\uBCF4\uAE30 VAE (models/vae_approx)",
      "Finished cards / cards to run": "\uB05D\uB09C \uCE74\uB4DC / \uC2E4\uD589\uD560 \uCE74\uB4DC",
      "failed": "\uC2E4\uD328",
      "Animated (different grain every frame)": "\uC560\uB2C8\uBA54\uC774\uC158 (\uD504\uB808\uC784\uB9C8\uB2E4 \uB2E4\uB978 \uADF8\uB808\uC778)",
      "Add film grain (Film Grain (TJ) when installed, else the ComfyUI core GLSL shader).": "\uD544\uB984 \uADF8\uB808\uC778\uC744 \uB123\uC2B5\uB2C8\uB2E4 (Film Grain (TJ)\uAC00 \uC788\uC73C\uBA74 \uADF8\uAC83\uC744, \uC5C6\uC73C\uBA74 ComfyUI \uAE30\uBCF8 GLSL \uC170\uC774\uB354\uB97C \uC501\uB2C8\uB2E4).",
      "This clip is large ({w}x{h}, {n} frames): Preview shows only the first {cf} frames. Generate runs the whole clip in pieces.": "\uC601\uC0C1\uC774 \uCEE4\uC11C({w}x{h}, {n}\uD504\uB808\uC784) \uBBF8\uB9AC\uBCF4\uAE30\uB294 \uCC98\uC74C {cf}\uD504\uB808\uC784\uB9CC \uBCF4\uC5EC \uC90D\uB2C8\uB2E4. \uC0DD\uC131\uC740 \uC804\uCCB4\uB97C \uC870\uAC01\uC73C\uB85C \uB098\uB220 \uCC98\uB9AC\uD569\uB2C8\uB2E4.",
      "This clip is large ({w}x{h}, {n} frames), so it is processed in {p} pieces and joined at the end.": "\uC601\uC0C1\uC774 \uCEE4\uC11C({w}x{h}, {n}\uD504\uB808\uC784) {p}\uC870\uAC01\uC73C\uB85C \uB098\uB220 \uCC98\uB9AC\uD55C \uB4A4 \uB9C8\uC9C0\uB9C9\uC5D0 \uC774\uC5B4 \uBD99\uC785\uB2C8\uB2E4.",
      "joining the pieces\u2026": "\uC870\uAC01\uC744 \uC774\uC5B4 \uBD99\uC774\uB294 \uC911\u2026",
      "Lum bias": "\uBC1D\uAE30 \uD3B8\uD5A5",
      "Color": "\uC0C9",
      "adds film grain to the finished picture (local only)": "\uC644\uC131\uB41C \uADF8\uB9BC\uC5D0 \uD544\uB984 \uADF8\uB808\uC778\uC744 \uB123\uC2B5\uB2C8\uB2E4 (\uB85C\uCEEC \uC804\uC6A9)",
      LoRA: "LoRA",
      "run RTX VSR (TJ) on the result": "\uACB0\uACFC\uC5D0 RTX VSR (TJ) \uC2E4\uD589",
      "2-pass": "2\uD328\uC2A4",
      "separate prompts with ---: start each clip from the last frame of the one before": "\uD504\uB86C\uD504\uD2B8\uB97C --- \uB85C \uAD6C\uBD84: \uAC01 \uD074\uB9BD\uC744 \uC55E \uD074\uB9BD\uC758 \uB9C8\uC9C0\uB9C9 \uD504\uB808\uC784\uC5D0\uC11C \uC2DC\uC791",
      "Several clips": "\uC5EC\uB7EC \uD074\uB9BD",
      "H3: decodes the audio each step": "H3: \uC2A4\uD15D\uB9C8\uB2E4 \uC624\uB514\uC624 \uB514\uCF54\uB529",
      "Preview with audio": "\uC18C\uB9AC\uC640 \uD568\uAED8 \uBBF8\uB9AC\uBCF4\uAE30",
      "layer 22": "22\uBC88 \uB808\uC774\uC5B4",
      "Skip layer guidance": "\uB808\uC774\uC5B4 \uAC74\uB108\uB6F0\uAE30 \uAC00\uC774\uB358\uC2A4",
      "before generating": "\uC0DD\uC131 \uC9C1\uC804",
      "Auto enhance prompt": "\uD504\uB86C\uD504\uD2B8 \uC790\uB3D9 \uD5A5\uC0C1",
      "The clip has sound": "\uD074\uB9BD\uC5D0 \uC18C\uB9AC\uAC00 \uC788\uC74C",
      "carry it into the result": "\uACB0\uACFC\uC5D0 \uC774\uC5B4\uC11C \uB123\uAE30",
      "High quality 2nd pass": "\uACE0\uD488\uC9C8 2\uCC28 \uD328\uC2A4",
      "latent upscale": "\uB798\uD134\uD2B8 \uC5C5\uC2A4\uCF00\uC77C",
      "Scale back down": "\uB2E4\uC2DC \uCD95\uC18C",
      "supersample": "\uC288\uD37C\uC0D8\uD50C",
      "7 steps small \u2192 upscale \u2192 1 step big": "\uC791\uAC8C 7\uC2A4\uD15D \u2192 \uC5C5\uC2A4\uCF00\uC77C \u2192 \uD06C\uAC8C 1\uC2A4\uD15D",
      "The clip has sound (carry it into the result)": "\uD074\uB9BD\uC5D0 \uC18C\uB9AC\uAC00 \uC788\uC74C (\uACB0\uACFC\uC5D0 \uC774\uC5B4\uC11C \uB123\uAE30)",
      "lora strength": "LoRA \uAC15\uB3C4",
      "Activation chunk rows": "\uD65C\uC131\uD654 \uCCAD\uD06C \uD589 \uC218",
      "Final MP": "\uCD5C\uC885 MP",
      "Bypass H3 Memory Optimization": "H3 \uBA54\uBAA8\uB9AC \uCD5C\uC801\uD654 \uAC74\uB108\uB6F0\uAE30",
      "Fixed model": "\uACE0\uC815 \uBAA8\uB378",
      "Same as generation": "\uC0DD\uC131\uACFC \uB3D9\uC77C",
      "Reference": "\uB808\uD37C\uB7F0\uC2A4",
      "First / Last frame": "\uCCAB / \uB05D \uD504\uB808\uC784",
      "Clip type": "\uD074\uB9BD \uC885\uB958",
      "None (8-step checkpoint)": "\uC5C6\uC74C (8\uC2A4\uD15D \uCCB4\uD06C\uD3EC\uC778\uD2B8)",
      "Split mode (long clips)": "\uBD84\uD560 \uBAA8\uB4DC (\uAE34 \uD074\uB9BD)",
      "cut a long clip into pieces, upscale each on its own queue turn, then join them": "\uAE34 \uD074\uB9BD\uC744 \uC870\uAC01\uC73C\uB85C \uC798\uB77C \uC870\uAC01\uB9C8\uB2E4 \uB530\uB85C \uC5C5\uC2A4\uCF00\uC77C\uD55C \uB4A4 \uC774\uC5B4 \uBD99\uC774\uAE30",
      "Seconds per piece (0 = whole clip)": "\uC870\uAC01\uB2F9 \uCD08 (0 = \uD074\uB9BD \uC804\uCCB4)",
      "Piece count (1 = whole clip)": "\uC870\uAC01 \uC218 (1 = \uD074\uB9BD \uC804\uCCB4)",
      "Translation LLM": "\uBC88\uC5ED LLM",
      "Use Korean translation": "\uD55C\uAE00 \uBC88\uC5ED \uC0AC\uC6A9",
      "Off: no automatic translation (before a run, after Enhance / Refine, the Korean side of the Refine result). The EN / \uD55C button still translates once each time it is pressed.": "\uB044\uBA74 \uC790\uB3D9 \uBC88\uC5ED(\uC2E4\uD589 \uC804, \uD5A5\uC0C1 \xB7 \uC218\uC815 \uB4A4, \uC218\uC815 \uACB0\uACFC\uC758 \uD55C\uAD6D\uC5B4)\uC774 \uAEBC\uC9C0\uACE0 EN / \uD55C \uBC84\uD2BC\uC744 \uB204\uB97C \uB54C\uB9CC \uD55C \uBC88 \uBC88\uC5ED\uD569\uB2C8\uB2E4.",
      "English (you can edit it before applying)": "\uC601\uC5B4 (\uC801\uC6A9 \uC804\uC5D0 \uACE0\uCE60 \uC218 \uC788\uC74C)",
      "Korean (translation)": "\uD55C\uAD6D\uC5B4 (\uBC88\uC5ED)",
      "EN \u2192 KO": "EN \u2192 KO",
      "Use the existing text (merge the box with the images)": "\uAE30\uC874 \uAE00 \uBC18\uC601 (\uCE78\uC758 \uAE00\uC744 \uC774\uBBF8\uC9C0\uC640 \uD569\uCE68)",
      "Used by the KO / EN button on every prompt field. Changing it here changes it in all nodes at once.": "\uBAA8\uB4E0 \uD504\uB86C\uD504\uD2B8 \uCE78\uC758 KO / EN \uBC84\uD2BC\uC774 \uC501\uB2C8\uB2E4. \uC5EC\uAE30\uC11C \uBC14\uAFB8\uBA74 \uBAA8\uB4E0 \uB178\uB4DC\uC5D0 \uD55C\uAEBC\uBC88\uC5D0 \uC801\uC6A9\uB429\uB2C8\uB2E4.",
      "Backend": "\uBC31\uC5D4\uB4DC",
      "Seconds per piece / number of pieces": "\uC870\uAC01\uB2F9 \uCD08 / \uC870\uAC01 \uC218",
      "By count": "\uAC1C\uC218 \uB2E8\uC704",
      "By seconds": "\uCD08 \uB2E8\uC704",
      "Off (one pass)": "\uB044\uAE30 (\uD55C \uBC88\uC5D0)",
      "Split mode": "\uBD84\uD560 \uBAA8\uB4DC",
      "LTX 2.5 Upscale": "LTX 2.5 \uC5C5\uC2A4\uCF00\uC77C",
      "Latent Upscale (Use H3)": "\uB798\uD134\uD2B8 \uC5C5\uC2A4\uCF00\uC77C (H3 \uC0AC\uC6A9)",
      "Trilinear (plain interpolation)": "\uD2B8\uB77C\uC774\uB9AC\uB2C8\uC5B4 (\uB2E8\uC21C \uBCF4\uAC04)",
      "Bicubic (plain interpolation)": "\uBC14\uC774\uD050\uBE45 (\uB2E8\uC21C \uBCF4\uAC04)",
      "Neural (trained upscaler)": "\uC2E0\uACBD\uB9DD (\uD559\uC2B5 \uC5C5\uC2A4\uCF00\uC77C\uB7EC)",
      "Latent upscale": "\uB798\uD134\uD2B8 \uC5C5\uC2A4\uCF00\uC77C",
      "H3 Latent Upscale Tiled (TJ)": "H3 Latent Upscale Tiled (TJ)",
      "H3 Latent Upscaler": "H3 \uB798\uD134\uD2B8 \uC5C5\uC2A4\uCF00\uC77C\uB7EC",
      "Upscaler": "\uC5C5\uC2A4\uCF00\uC77C\uB7EC",
      "Auto Prompt": "\uC790\uB3D9 \uD504\uB86C\uD504\uD2B8",
      "Write the prompt with the LLM before generating.": "\uC0DD\uC131 \uC804\uC5D0 LLM\uC774 \uD504\uB86C\uD504\uD2B8\uB97C \uC791\uC131\uD569\uB2C8\uB2E4.",
      "Continuity between clips": "\uD074\uB9BD \uC774\uC5B4\uC11C \uC0DD\uC131",
      "Previous video": "\uC774\uC804 \uC601\uC0C1",
      Continuity: "\uC774\uC5B4\uC11C \uC0DD\uC131",
      "Continue from the previous video": "\uC774\uC804 \uC601\uC0C1\uC5D0\uC11C \uC774\uC5B4\uAC00\uAE30",
      "Last frame \u2192 first frame": "\uB9C8\uC9C0\uB9C9 \uD504\uB808\uC784 \u2192 \uCCAB \uD504\uB808\uC784",
      "Latent (One-Take, H3 only)": "\uB798\uD134\uD2B8 (\uC6D0\uD14C\uC774\uD06C, H3 \uC804\uC6A9)",
      "Generation Video Preview (live)": "\uC0DD\uC131 \uC601\uC0C1 \uBBF8\uB9AC\uBCF4\uAE30 (live)",
      "Live preview": "\uC0DD\uC131 \uC601\uC0C1 \uBBF8\uB9AC\uBCF4\uAE30",
      "Video Generate \u2192 Live preview": "\uBE44\uB514\uC624 \uC0DD\uC131 \u2192 \uBBF8\uB9AC\uBCF4\uAE30",
      "H3 Turbo \xB7 7+1": "H3 \uD130\uBCF4 \xB7 7+1",
      "H3 Speed & Attention": "H3 \uC18D\uB3C4 \xB7 \uC5B4\uD150\uC158",
      "H3 Audio Lock": "H3 \uC624\uB514\uC624 \uC7A0\uAE08",
      "Asset Library": "\uC5D0\uC14B \uB77C\uC774\uBE0C\uB7EC\uB9AC",
      "Load Image": "\uC774\uBBF8\uC9C0 \uBD88\uB7EC\uC624\uAE30",
      "Load Video": "\uC601\uC0C1 \uBD88\uB7EC\uC624\uAE30",
      "Import Audio": "\uC624\uB514\uC624 \uBD88\uB7EC\uC624\uAE30",
      "Result Viewer": "\uACB0\uACFC \uBCF4\uAE30",
      // postprocess + video
      "Deblur (RTX)": "\uB514\uBE14\uB7EC (RTX)",
      "Denoise (RTX)": "\uB514\uB178\uC774\uC988 (RTX)",
      "Video Upscale": "\uC601\uC0C1 \uC5C5\uC2A4\uCF00\uC77C",
      "Skin Retouch": "\uD53C\uBD80 \uBCF4\uC815",
      "Motion Smooth": "\uC6C0\uC9C1\uC784 \uB2E4\uB4EC\uAE30",
      "Fix timing": "\uD0C0\uC774\uBC0D \uB9DE\uCD94\uAE30",
      "re-time frames that are off": "\uBC15\uC790\uAC00 \uC5B4\uAE0B\uB09C \uD504\uB808\uC784\uB9CC \uB2E4\uC2DC \uB9DE\uCDA4",
      "Motion blur": "\uBAA8\uC158 \uBE14\uB7EC",
      "only where things move": "\uC6C0\uC9C1\uC774\uB294 \uBD80\uBD84\uC5D0\uB9CC",
      "Blur strength": "\uBE14\uB7EC \uAC15\uB3C4",
      "Angle LoRA saved in One Studio:": "One Studio\uC5D0 \uC800\uC7A5\uB41C \uC575\uAE00 LoRA \uC0AC\uC6A9:",
      "Smooths uneven motion. Same size, frame count and fps (audio stays in sync). Uses RIFE 4.9 (rife49.pth). 0.5 keeps more detail; 3.0 is too strong. Run it before Film Grain and Frame Interpolation. Needs ComfyUI-TJ_NODE v2.39.0+.": "\uACE0\uB974\uC9C0 \uC54A\uC740 \uC6C0\uC9C1\uC784\uC744 \uBD80\uB4DC\uB7FD\uAC8C \uD569\uB2C8\uB2E4. \uD06C\uAE30\xB7\uD504\uB808\uC784 \uC218\xB7fps\uB294 \uADF8\uB300\uB85C\uB77C \uC18C\uB9AC\uAC00 \uC5B4\uAE0B\uB098\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4. RIFE 4.9(rife49.pth)\uB97C \uC501\uB2C8\uB2E4. 0.5\uB294 \uB514\uD14C\uC77C\uC774 \uB354 \uB0A8\uACE0 3.0\uC740 \uB108\uBB34 \uAC15\uD569\uB2C8\uB2E4. \uD544\uB984 \uADF8\uB808\uC778\uACFC \uD504\uB808\uC784 \uBCF4\uAC04\uBCF4\uB2E4 \uBA3C\uC800 \uC2E4\uD589\uD558\uC138\uC694. ComfyUI-TJ_NODE v2.39.0 \uC774\uC0C1\uC774 \uD544\uC694\uD569\uB2C8\uB2E4.",
      "Film Grain": "\uD544\uB984 \uADF8\uB808\uC778",
      "Frame Interpolation": "\uD504\uB808\uC784 \uBCF4\uAC04",
      "Video Resize": "\uC601\uC0C1 \uB9AC\uC0AC\uC774\uC988",
      "Face Refine (H3)": "\uC5BC\uAD74 \uB9AC\uD30C\uC778 (H3)",
      "Character Sheet": "\uCE90\uB9AD\uD130 \uC2DC\uD2B8",
      "Video Edit (LTX 2.5 refine)": "\uC601\uC0C1 \uC218\uC815 (LTX 2.5)",
      "Video Stitch": "\uC601\uC0C1 \uC2A4\uD2F0\uCE58",
      "LTX Director (timeline)": "LTX \uB514\uB809\uD130 (\uD0C0\uC784\uB77C\uC778)",
      "Image Generate (H3)": "\uC774\uBBF8\uC9C0 \uC0DD\uC131 (H3)",
      "ControlNet Generate (Z-Image)": "\uCEE8\uD2B8\uB864\uB137 \uC0DD\uC131 (Z\u2011Image)",
      "Face Redraw (Z-Image)": "\uC5BC\uAD74 \uB2E4\uC2DC \uADF8\uB9AC\uAE30 (Z\u2011Image)",
      "Control image": "\uCEE8\uD2B8\uB864 \uC774\uBBF8\uC9C0",
      Portrait: "\uC778\uBB3C \uC0AC\uC9C4",
      "ControlNet model": "\uCEE8\uD2B8\uB864\uB137 \uBAA8\uB378",
      Preprocessor: "\uC804\uCC98\uB9AC\uAE30",
      "Control strength": "\uCEE8\uD2B8\uB864 \uAC15\uB3C4",
      "Preprocess resolution": "\uC804\uCC98\uB9AC \uD574\uC0C1\uB3C4",
      "Detect threshold": "\uAC80\uCD9C \uC784\uACC4\uAC12",
      "Mask dilation": "\uB9C8\uC2A4\uD06C \uD655\uC7A5",
      "Context around the face": "\uC5BC\uAD74 \uC8FC\uBCC0 \uBC94\uC704",
      "Working size px": "\uC791\uC5C5 \uD06C\uAE30 px",
      "Camera Angle (Qwen)": "\uCE74\uBA54\uB77C \uC575\uAE00 (Qwen)",
      "Extra prompt (optional)": "\uCD94\uAC00 \uD504\uB86C\uD504\uD2B8 (\uC120\uD0DD)",
      "Horizontal angle (\xB0)": "\uAC00\uB85C \uAC01\uB3C4 (\xB0)",
      "Vertical angle (\xB0)": "\uC138\uB85C \uAC01\uB3C4 (\xB0)",
      "Distance (close 1 \u2026 wide 10)": "\uAC70\uB9AC (\uAC00\uAE4C\uC6C0 1 \u2026 \uBA40\uB9AC 10)",
      "Select the Camera Angle LoRA on the card (Angle LoRA).": "\uCE74\uB4DC\uC758 \uC575\uAE00 LoRA \uCE78\uC5D0\uC11C \uCE74\uBA54\uB77C \uC575\uAE00 LoRA\uB97C \uACE8\uB77C \uC8FC\uC138\uC694.",
      "Angle LoRA": "\uC575\uAE00 LoRA",
      "Angle LoRA strength": "\uC575\uAE00 LoRA \uAC15\uB3C4",
      "Music Writer (LLM)": "\uC74C\uC545 \uC791\uC0AC\xB7\uC2A4\uD0C0\uC77C (LLM)",
      "Idea / theme / lyrics": "\uC544\uC774\uB514\uC5B4 / \uC8FC\uC81C / \uAC00\uC0AC",
      Write: "\uC791\uC131",
      "ControlNet Generate (Krea 2)": "\uCEE8\uD2B8\uB864\uB137 \uC0DD\uC131 (Krea 2)",
      "Control type": "\uCEE8\uD2B8\uB864 \uC885\uB958",
      "Control LoRA": "\uCEE8\uD2B8\uB864 LoRA",
      "Canny low": "\uCE90\uB2C8 \uD558\uD55C",
      "Canny high": "\uCE90\uB2C8 \uC0C1\uD55C",
      "Identity Edit (Krea 2)": "\uC544\uC774\uB374\uD2F0\uD2F0 \uD3B8\uC9D1 (Krea 2)",
      "Region Edit (Krea 2)": "\uBD80\uBD84 \uD3B8\uC9D1 (Krea 2)",
      "Redraws only the part the instruction changes and keeps the rest of the picture. A second image can be the subject or face (Krea 2 Identity Edit LoRA).": "\uC9C0\uC2DC\uBB38\uC73C\uB85C \uBC14\uB00C\uB294 \uBD80\uBD84\uB9CC \uB2E4\uC2DC \uADF8\uB9AC\uACE0 \uB098\uBA38\uC9C0\uB294 \uC6D0\uBCF8 \uADF8\uB300\uB85C \uB461\uB2C8\uB2E4. \uB450 \uBC88\uC9F8 \uC774\uBBF8\uC9C0\uB294 \uC778\uBB3C\xB7\uC5BC\uAD74\uB85C \uC4F8 \uC218 \uC788\uC2B5\uB2C8\uB2E4 (Krea 2 Identity Edit LoRA).",
      "Control / Inpaint (Anima)": "\uCEE8\uD2B8\uB864 / \uC778\uD398\uC778\uD2B8 (Anima)",
      "Edit instruction": "\uD3B8\uC9D1 \uC9C0\uC2DC\uBB38",
      "Image (+ optional 2nd)": "\uC774\uBBF8\uC9C0 (+ \uC120\uD0DD 2\uBC88\uC9F8)",
      "Mask (inpaint)": "\uB9C8\uC2A4\uD06C (\uC778\uD398\uC778\uD2B8)",
      "Identity-edit LoRA": "\uC544\uC774\uB374\uD2F0\uD2F0 \uD3B8\uC9D1 LoRA",
      "LoRA strength": "LoRA \uAC15\uB3C4",
      "Reference boost": "\uB808\uD37C\uB7F0\uC2A4 \uAC15\uC870",
      "Grounding px": "\uADF8\uB77C\uC6B4\uB529 px",
      "LLLite model": "LLLite \uBAA8\uB378",
      Start: "\uC2DC\uC791",
      End: "\uB05D",
      "Depth preprocess resolution": "\uB381\uC2A4 \uC804\uCC98\uB9AC \uD574\uC0C1\uB3C4",
      "DiT model": "DiT \uBAA8\uB378",
      "VAE model": "VAE \uBAA8\uB378",
      "Target resolution (short edge)": "\uBAA9\uD45C \uD574\uC0C1\uB3C4 (\uC9E7\uC740 \uBCC0)",
      "Max resolution": "\uCD5C\uB300 \uD574\uC0C1\uB3C4",
      "Colour correction": "\uC0C9 \uBCF4\uC815",
      "Offload device": "\uC624\uD504\uB85C\uB4DC \uC7A5\uCE58",
      "Blocks to swap": "\uC2A4\uC651 \uBE14\uB85D \uC218",
      "Add Audio to Video": "\uC601\uC0C1\uC5D0 \uC624\uB514\uC624 \uB123\uAE30",
      "Start the audio at (s)": "\uC624\uB514\uC624 \uC2DC\uC791 \uC704\uCE58 (\uCD08)",
      "Scene Detect": "\uC7A5\uBA74 \uAC10\uC9C0",
      "Beat Detect": "\uBE44\uD2B8 \uAC10\uC9C0",
      "Sensitivity (lower = more cuts)": "\uBBFC\uAC10\uB3C4 (\uB0AE\uC744\uC218\uB85D \uB354 \uB9CE\uC774 \uC790\uB984)",
      "Audio / video": "\uC624\uB514\uC624 / \uC601\uC0C1",
      Disconnect: "\uC5F0\uACB0 \uB04A\uAE30",
      "Card colour": "\uCE74\uB4DC \uC0C9\uC0C1",
      "Describe your video\u2026": "\uB9CC\uB4E4\uACE0 \uC2F6\uC740 \uC601\uC0C1\uC744 \uC124\uBA85\uD558\uC138\uC694\u2026",
      "Turbo (faster)": "\uD130\uBCF4 (\uBE60\uB974\uAC8C)",
      "Split Sigma": "Split Sigma",
      "LOW Sigma step (1~7, 7 recommended)": "LOW Sigma \uC2A4\uD15D (1~7, 7 \uAD8C\uC7A5)",
      "HIGH Sigma: {n} step(s) (8 \u2212 LOW) \u2014 the latent upscale runs here, then these steps at Final MP": "HIGH Sigma: {n}\uC2A4\uD15D (8 \u2212 LOW) \u2014 \uC5EC\uAE30\uC11C latent \uC5C5\uC2A4\uCF00\uC77C\uC744 \uD558\uACE0, \uC774 \uC2A4\uD15D\uB4E4\uC744 Final MP \uD06C\uAE30\uB85C \uB3CC\uB9BD\uB2C8\uB2E4",
      "Split Sigma last step model": "Split Sigma \uB9C8\uC9C0\uB9C9 \uC2A4\uD15D \uBAA8\uB378",
      "Split Sigma last step model (none = One Studio setting)": "Split Sigma \uB9C8\uC9C0\uB9C9 \uC2A4\uD15D \uBAA8\uB378 (\uC5C6\uC74C = One Studio \uC124\uC815)",
      "Needs an 8-step turbo: the Turbo LoRA above, or Turbo None with an 8-step checkpoint. Steps are fixed at 8: LOW Sigma steps run small, the HIGH Sigma steps (8 \u2212 LOW) run after the latent upscale (7 LOW is recommended).": "8\uC2A4\uD15D \uD130\uBCF4\uAC00 \uD544\uC694\uD569\uB2C8\uB2E4: \uC704\uC758 \uD130\uBCF4 LoRA, \uB610\uB294 8\uC2A4\uD15D \uCCB4\uD06C\uD3EC\uC778\uD2B8\uC640 \uD130\uBCF4 \uC5C6\uC74C. \uC2A4\uD15D\uC740 8\uB85C \uACE0\uC815: LOW Sigma \uC2A4\uD15D\uC740 \uC791\uAC8C \uB3CC\uB9AC\uACE0, HIGH Sigma \uC2A4\uD15D(8 \u2212 LOW)\uC740 latent \uC5C5\uC2A4\uCF00\uC77C \uB4A4\uC5D0 \uB3CC\uB9BD\uB2C8\uB2E4 (LOW 7 \uAD8C\uC7A5).",
      "Source frame rate (fps, 0 = detect)": "\uC6D0\uBCF8 \uD504\uB808\uC784\uB808\uC774\uD2B8 (fps, 0 = \uC790\uB3D9)",
      "Transition Bridge": "\uC804\uD658 \uBE0C\uB9BF\uC9C0",
      "Clip A (before)": "\uD074\uB9BD A (\uC55E)",
      "Clip B (after)": "\uD074\uB9BD B (\uB4A4)",
      "Bridge clip": "\uBE0C\uB9BF\uC9C0 \uD074\uB9BD",
      Transition: "\uC804\uD658 \uBC29\uC2DD",
      "Length (frames)": "\uAE38\uC774 (\uD504\uB808\uC784)",
      "Test on the first N frames (0 = whole video)": "\uCC98\uC74C N\uD504\uB808\uC784\uB9CC \uD14C\uC2A4\uD2B8 (0 = \uC804\uCCB4)",
      "Save as project": "\uD504\uB85C\uC81D\uD2B8\uB85C \uC800\uC7A5",
      "Delete project": "\uD504\uB85C\uC81D\uD2B8 \uC0AD\uC81C",
      "Project name": "\uD504\uB85C\uC81D\uD2B8 \uC774\uB984",
      "Save the chosen assets as a project": "\uC120\uD0DD\uD55C \uC5D0\uC14B\uC744 \uD504\uB85C\uC81D\uD2B8\uB85C \uC800\uC7A5",
      "Delete this project?": "\uC774 \uD504\uB85C\uC81D\uD2B8\uB97C \uC0AD\uC81C\uD560\uAE4C\uC694?",
      // ports
      "LoRA cards": "LoRA \uCE74\uB4DC",
      "H3 option cards": "H3 \uC635\uC158 \uCE74\uB4DC",
      "Option cards": "\uC635\uC158 \uCE74\uB4DC",
      Video: "\uC601\uC0C1",
      Videos: "\uC601\uC0C1\uB4E4",
      "Videos (in order)": "\uC601\uC0C1 (\uC5F0\uACB0 \uC21C\uC11C)",
      "Face references": "\uC5BC\uAD74 \uB808\uD37C\uB7F0\uC2A4",
      "Character reference": "\uCE90\uB9AD\uD130 \uB808\uD37C\uB7F0\uC2A4",
      "Prompt (optional)": "\uD504\uB86C\uD504\uD2B8 (\uC120\uD0DD)",
      "Overall prompt": "\uC804\uCCB4 \uD504\uB86C\uD504\uD2B8",
      "Images (in time order)": "\uC774\uBBF8\uC9C0 (\uC2DC\uAC04\uC21C)",
      "Reference images (optional)": "\uB808\uD37C\uB7F0\uC2A4 \uC774\uBBF8\uC9C0 (\uC120\uD0DD)",
      "Pass through": "\uADF8\uB300\uB85C \uD1B5\uACFC",
      "Image / video / audio / text": "\uC774\uBBF8\uC9C0 / \uC601\uC0C1 / \uC624\uB514\uC624 / \uD14D\uC2A4\uD2B8",
      "More LoRAs": "\uB354 \uB9CE\uC740 LoRA",
      Sheet: "\uC2DC\uD2B8",
      "Turnaround video": "\uD134\uC5B4\uB77C\uC6B4\uB4DC \uC601\uC0C1",
      "@names": "@\uC774\uB984",
      "For H3": "H3\uC6A9",
      Images: "\uC774\uBBF8\uC9C0",
      "Lock audio": "\uC7A0\uAE08 \uC624\uB514\uC624",
      // params
      Strength: "\uAC15\uB3C4",
      Turbo: "\uD130\uBCF4",
      "Turbo LoRA": "\uD130\uBCF4 LoRA",
      "Turbo strength": "\uD130\uBCF4 \uAC15\uB3C4",
      "Turbo steps": "\uD130\uBCF4 \uC2A4\uD15D",
      "Start size (MP)": "\uC2DC\uC791 \uD06C\uAE30 (MP)",
      "Final size (MP)": "\uCD5C\uC885 \uD06C\uAE30 (MP)",
      "Attention backend": "\uC5B4\uD150\uC158 \uBC31\uC5D4\uB4DC",
      "Attention forward patch": "\uC5B4\uD150\uC158 \uD3EC\uC6CC\uB4DC \uD328\uCE58",
      "H3 optimizer": "H3 \uC635\uD2F0\uB9C8\uC774\uC800",
      "Block cache": "\uBE14\uB85D \uCE90\uC2DC",
      "Fused modulation": "\uD4E8\uC988\uB4DC \uBAA8\uB4C8\uB808\uC774\uC158",
      "Shift (video)": "\uC2DC\uD504\uD2B8 (\uC601\uC0C1)",
      "Shift (audio)": "\uC2DC\uD504\uD2B8 (\uC624\uB514\uC624)",
      Mode: "\uBAA8\uB4DC",
      "Strength (remix)": "\uAC15\uB3C4 (\uB9AC\uBBF9\uC2A4)",
      "If the audio is shorter": "\uC624\uB514\uC624\uAC00 \uC9E7\uC744 \uB54C",
      "Project id": "\uD504\uB85C\uC81D\uD2B8 ID",
      "Asset ids": "\uC5D0\uC14B ID",
      "Choose from library\u2026": "\uB77C\uC774\uBE0C\uB7EC\uB9AC\uC5D0\uC11C \uC120\uD0DD\u2026",
      "nothing chosen yet": "\uC544\uC9C1 \uC120\uD0DD \uC548 \uD568",
      assets: "\uAC1C",
      Project: "\uD504\uB85C\uC81D\uD2B8",
      project: "\uD504\uB85C\uC81D\uD2B8",
      "Size by": "\uD06C\uAE30 \uAE30\uC900",
      Scale: "\uBC30\uC728",
      "Short edge px": "\uC9E7\uC740 \uBCC0 px",
      "Long edge px": "\uAE34 \uBCC0 px",
      Width: "\uAC00\uB85C",
      Height: "\uC138\uB85C",
      "Crop anchor": "\uC790\uB974\uAE30 \uAE30\uC900",
      Quality: "\uD488\uC9C8",
      Model: "\uBAA8\uB378",
      "Colour fix": "\uC0C9 \uBCF4\uC815",
      "Tile size": "\uD0C0\uC77C \uD06C\uAE30",
      "Tile overlap": "\uD0C0\uC77C \uACB9\uCE68",
      "2nd pass with RTX VSR": "RTX VSR 2\uCC28 \uD328\uC2A4",
      Evenness: "\uADE0\uC77C\uD654",
      Smoothing: "\uC2A4\uBB34\uB529",
      Redness: "\uBD89\uC740\uAE30",
      Shine: "\uBC88\uB4E4\uAC70\uB9BC",
      "Blemish fix": "\uC7A1\uD2F0 \uC81C\uAC70",
      "Keep moles / scars": "\uC810\xB7\uD749\uD130 \uC720\uC9C0",
      "Micro-texture": "\uBBF8\uC138 \uC9C8\uAC10",
      Amount: "\uC591",
      Size: "\uD06C\uAE30",
      "Colour grain": "\uCEEC\uB7EC \uADF8\uB808\uC778",
      "Shadow bias": "\uADF8\uB9BC\uC790 \uD3B8\uD5A5",
      Noise: "\uB178\uC774\uC988",
      "Target FPS": "\uBAA9\uD45C FPS",
      "Flow scale": "\uD50C\uB85C\uC6B0 \uBC30\uC728",
      "RIFE model": "RIFE \uBAA8\uB378",
      "Batch size": "\uBC30\uCE58 \uD06C\uAE30",
      "Target px": "\uBAA9\uD45C px",
      "Ratio W": "\uBE44\uC728 W",
      "Ratio H": "\uBE44\uC728 H",
      Megapixels: "\uBA54\uAC00\uD53D\uC140",
      Fit: "\uB9DE\uCDA4",
      Resampling: "\uB9AC\uC0D8\uD50C\uB9C1",
      "Face detector": "\uC5BC\uAD74 \uAC80\uCD9C\uAE30",
      "Fallback detector": "\uBCF4\uC870 \uAC80\uCD9C\uAE30",
      "Which face": "\uB300\uC0C1 \uC5BC\uAD74",
      "Redraw strength": "\uB2E4\uC2DC \uADF8\uB9AC\uAE30 \uAC15\uB3C4",
      "Denoise strength": "\uB2E4\uC2DC \uADF8\uB9AC\uAE30 \uAC15\uB3C4 (\uB514\uB178\uC774\uC988)",
      "Face Refine needs ComfyUI-H3-FaceRefine-Plus. Run install_requirements, then restart ComfyUI.": "\uC5BC\uAD74 \uB9AC\uD30C\uC778\uC5D0\uB294 ComfyUI-H3-FaceRefine-Plus\uAC00 \uD544\uC694\uD569\uB2C8\uB2E4. install_requirements\uB97C \uC2E4\uD589\uD55C \uB4A4 ComfyUI\uB97C \uB2E4\uC2DC \uC2DC\uC791\uD558\uC138\uC694.",
      "Could not read the clip's size and length. Pick the source again.": "\uC601\uC0C1\uC758 \uD06C\uAE30\uC640 \uAE38\uC774\uB97C \uC77D\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uC6D0\uBCF8\uC744 \uB2E4\uC2DC \uACE8\uB77C \uC8FC\uC138\uC694.",
      "Detect confidence": "\uAC80\uCD9C \uC2E0\uB8B0\uB3C4",
      "Crop factor": "\uD06C\uB86D \uBC30\uC728",
      Canvas: "\uCE94\uBC84\uC2A4",
      "Smooth window": "\uC2A4\uBB34\uB529 \uCC3D",
      "Detect scene cuts": "\uC7A5\uBA74 \uC804\uD658 \uAC10\uC9C0",
      "Follow the same person": "\uAC19\uC740 \uC0AC\uB78C \uCD94\uC801",
      "Identity threshold": "\uB3D9\uC77C\uC778 \uC784\uACC4\uAC12",
      "Identity model": "\uB3D9\uC77C\uC778 \uBAA8\uB378",
      "Small face \xD7": "\uC791\uC740 \uC5BC\uAD74 \xD7",
      "Large face \xD7": "\uD070 \uC5BC\uAD74 \xD7",
      "Small face px": "\uC791\uC740 \uC5BC\uAD74 px",
      "Large face px": "\uD070 \uC5BC\uAD74 px",
      "Paste back": "\uD569\uC131 \uC601\uC5ED",
      Feather: "\uD398\uB354",
      "Colour match": "\uC0C9 \uB9DE\uCDA4",
      Blend: "\uBE14\uB80C\uB4DC",
      "Frames without a face": "\uC5BC\uAD74 \uC5C6\uB294 \uD504\uB808\uC784",
      "Pick faces": "\uC5BC\uAD74 \uC120\uD0DD",
      "Start (sec)": "\uC2DC\uC791 (\uCD08)",
      "Length (sec, 0 = all)": "\uAE38\uC774 (\uCD08, 0 = \uC804\uCCB4)",
      "Scan video": "\uC601\uC0C1 \uC2A4\uCE94",
      "Click faces in the order to refine": "\uB9AC\uD30C\uC778\uD560 \uC21C\uC11C\uB300\uB85C \uC5BC\uAD74\uC744 \uD074\uB9AD\uD558\uC138\uC694",
      "Click a face per shot": "\uC7A5\uBA74\uB9C8\uB2E4 \uC5BC\uAD74\uC744 \uD074\uB9AD\uD558\uC138\uC694",
      "not in this shot": "\uC774 \uC7A5\uBA74\uC5D4 \uC5C6\uC74C",
      "no face found": "\uC5BC\uAD74 \uC5C6\uC74C",
      "Frames for the 8 cells": "8\uCE78\uC5D0 \uC4F8 \uD504\uB808\uC784",
      "Also save each frame": "\uAC01 \uD504\uB808\uC784\uB3C4 \uC800\uC7A5",
      "Cheap first pass + latent upscale": "\uAC00\uBCBC\uC6B4 1\uCC28 + \uB798\uD134\uD2B8 \uC5C5\uC2A4\uCF00\uC77C",
      "First pass size (MP)": "1\uCC28 \uD06C\uAE30 (MP)",
      "Second pass steps": "2\uCC28 \uC2A4\uD15D",
      "RTX Deblur": "RTX \uB514\uBE14\uB7EC",
      "Scale back down (supersample)": "\uB2E4\uC2DC \uCD95\uC18C (\uC288\uD37C\uC0D8\uD50C)",
      "Reference size": "\uB808\uD37C\uB7F0\uC2A4 \uD06C\uAE30",
      "Sheet max size px": "\uC2DC\uD2B8 \uCD5C\uB300 px",
      "High quality 2nd pass (latent upscale)": "\uACE0\uD488\uC9C8 2\uCC28 \uD328\uC2A4 (\uB798\uD134\uD2B8 \uC5C5\uC2A4\uCF00\uC77C)",
      "2nd pass steps": "2\uCC28 \uC2A4\uD15D",
      "Fizgig single-frame latent": "Fizgig \uB2E8\uC77C \uD504\uB808\uC784 \uB798\uD134\uD2B8",
      "Change amount": "\uBCC0\uACBD \uC815\uB3C4",
      "Trim overlap (s)": "\uACB9\uCE68 \uC790\uB974\uAE30 (\uCD08)",
      "Beats \u2014 one per line:  start-end: prompt  (seconds)": "\uBE44\uD2B8 \u2014 \uD55C \uC904\uC5D0 \uD558\uB098:  \uC2DC\uC791-\uB05D: \uD504\uB86C\uD504\uD2B8 (\uCD08)",
      "Image times (s), in the order connected": "\uC774\uBBF8\uC9C0 \uC2DC\uAC04 (\uCD08), \uC5F0\uACB0\uD55C \uC21C\uC11C\uB300\uB85C",
      "Pin the last image to the end": "\uB9C8\uC9C0\uB9C9 \uC774\uBBF8\uC9C0\uB97C \uB05D\uC5D0 \uACE0\uC815",
      // asset library
      "Manage categories": "\uCE74\uD14C\uACE0\uB9AC \uAD00\uB9AC",
      "Drag to reorder. etc is fixed (it cannot be renamed or deleted). Names: a-z, 0-9, _ (up to 32).": "\uB04C\uC5B4\uC11C \uC21C\uC11C\uB97C \uBC14\uAFC9\uB2C8\uB2E4. etc \uB294 \uACE0\uC815\uC774\uB77C \uC774\uB984 \uBCC0\uACBD\xB7\uC0AD\uC81C\uB97C \uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4. \uC774\uB984: a-z, 0-9, _ (\uCD5C\uB300 32\uC790).",
      "New category": "\uC0C8 \uCE74\uD14C\uACE0\uB9AC",
      Add: "\uCD94\uAC00",
      move: "\uC774\uB3D9",
      to: "\u2192",
      "Search": "\uAC80\uC0C9",
      "All categories": "\uBAA8\uB4E0 \uCE74\uD14C\uACE0\uB9AC",
      "\u2014 pick assets below \u2014": "\u2014 \uC544\uB798\uC5D0\uC11C \uC5D0\uC14B \uC120\uD0DD \u2014",
      "Category for new assets": "\uC0C8 \uC5D0\uC14B \uCE74\uD14C\uACE0\uB9AC",
      "Register files\u2026": "\uD30C\uC77C \uB4F1\uB85D\u2026",
      Use: "\uC0AC\uC6A9",
      "No assets yet \u2014 register some files.": "\uC544\uC9C1 \uC5D0\uC14B\uC774 \uC5C6\uC2B5\uB2C8\uB2E4 \u2014 \uD30C\uC77C\uC744 \uB4F1\uB85D\uD558\uC138\uC694.",
      "Connect a video first": "\uBA3C\uC800 \uC601\uC0C1\uC744 \uC5F0\uACB0\uD558\uC138\uC694",
      "Scanning\u2026 (nothing else should be rendering)": "\uC2A4\uCE94 \uC911\u2026 (\uB2E4\uB978 \uB80C\uB354\uAC00 \uC5C6\uC5B4\uC57C \uD569\uB2C8\uB2E4)",
      "none picked": "\uC120\uD0DD \uC5C6\uC74C",
      // context menu
      "Run this card": "\uC774 \uCE74\uB4DC \uC2E4\uD589",
      "Run everything": "\uC804\uCCB4 \uC2E4\uD589",
      "Group selection": "\uC120\uD0DD \uADF8\uB8F9\uD654",
      "Save selection as deck": "\uC120\uD0DD\uC744 \uB371\uC73C\uB85C \uC800\uC7A5",
      // decks (names + notes)
      "Prompt \u2192 Image \u2192 Prompt \u2192 Video": "\uD504\uB86C\uD504\uD2B8 \u2192 \uC774\uBBF8\uC9C0 \u2192 \uD504\uB86C\uD504\uD2B8 \u2192 \uC601\uC0C1",
      "Make an image, look at it, then animate it.": "\uC774\uBBF8\uC9C0\uB97C \uB9CC\uB4E4\uACE0 \uD655\uC778\uD55C \uB4A4 \uC601\uC0C1\uC73C\uB85C \uB9CC\uB4ED\uB2C8\uB2E4.",
      "Z-Image \u2192 Krea 2 (i2i) \u2192 H3 7+1 + LoRA": "Z-Image \u2192 Krea 2 (i2i) \u2192 H3 7+1 + LoRA",
      "Reference images \u2192 Video \u2192 Upscale \u2192 Interpolate": "\uB808\uD37C\uB7F0\uC2A4 \uC774\uBBF8\uC9C0 \u2192 \uC601\uC0C1 \u2192 \uC5C5\uC2A4\uCF00\uC77C \u2192 \uBCF4\uAC04",
      "Upscale / Deblur \u2192 Stitch": "\uC5C5\uC2A4\uCF00\uC77C / \uB514\uBE14\uB7EC \u2192 \uC2A4\uD2F0\uCE58",
      "Load Video \u2192 Prompt \u2192 Video Edit": "\uC601\uC0C1 \uBD88\uB7EC\uC624\uAE30 \u2192 \uD504\uB86C\uD504\uD2B8 \u2192 \uC601\uC0C1 \uC218\uC815",
      "Load Video \u2192 Face Refine \u2192 View \u2192 Upscale \u2192 View": "\uC601\uC0C1 \u2192 \uC5BC\uAD74 \uB9AC\uD30C\uC778 \u2192 \uD655\uC778 \u2192 \uC5C5\uC2A4\uCF00\uC77C \u2192 \uD655\uC778",
      "Asset Library \u2192 H3 reference video (@names)": "\uC5D0\uC14B \uB77C\uC774\uBE0C\uB7EC\uB9AC \u2192 H3 \uB808\uD37C\uB7F0\uC2A4 \uC601\uC0C1 (@\uC774\uB984)",
      "Prompt \u2192 Music \u2192 Listen": "\uD504\uB86C\uD504\uD2B8 \u2192 \uC74C\uC545 \u2192 \uB4E3\uAE30",
      "Size (MP, multiples of 32)": "\uD06C\uAE30 (MP, 32\uC758 \uBC30\uC218)",
      "Reference image size (MP, 0 = as uploaded)": "\uB808\uD37C\uB7F0\uC2A4 \uC774\uBBF8\uC9C0 \uD06C\uAE30 (MP, 0 = \uC6D0\uBCF8 \uADF8\uB300\uB85C)",
      "A still image from the official MiniMax H3 Image model \u2014 text to image, or add reference images (up to 9) or an Asset Library card (For H3 output; @names become <Picture N>) for reference to image. The prompt format follows the mode (T2I / R2I).": "\uACF5\uC2DD MiniMax H3 Image \uBAA8\uB378\uB85C \uB9CC\uB4DC\uB294 \uC815\uC9C0 \uC774\uBBF8\uC9C0\uC785\uB2C8\uB2E4. \uAE00\uB9CC \uC4F0\uBA74 \uD14D\uC2A4\uD2B8\u2192\uC774\uBBF8\uC9C0, \uB808\uD37C\uB7F0\uC2A4 \uC774\uBBF8\uC9C0(\uCD5C\uB300 9\uC7A5)\uB098 \uC5D0\uC14B \uB77C\uC774\uBE0C\uB7EC\uB9AC \uCE74\uB4DC(For H3 \uCD9C\uB825, @\uC774\uB984\uC740 <Picture N>\uC73C\uB85C \uBC14\uB01C)\uB97C \uBD99\uC774\uBA74 \uB808\uD37C\uB7F0\uC2A4\u2192\uC774\uBBF8\uC9C0\uB85C \uB3D9\uC791\uD558\uACE0, \uD504\uB86C\uD504\uD2B8 \uD615\uC2DD\uB3C4 \uBAA8\uB4DC\uC5D0 \uB9DE\uAC8C \uBC14\uB01D\uB2C8\uB2E4.",
      "ReCaVSR": "ReCaVSR",
      "RelayVSR": "RelayVSR",
      "Transformer (models/recavsr; none = the first one found)": "\uD2B8\uB79C\uC2A4\uD3EC\uBA38 (models/recavsr, none = \uCC98\uC74C \uCC3E\uC740 \uAC83)",
      "Scale (\xD7)": "\uBC30\uC728 (\xD7)",
      "Color fix": "\uC0C9 \uBCF4\uC815",
      "Decoder": "\uB514\uCF54\uB354",
      "Wan 2.2 VAE (only for Decoder = vae)": "Wan 2.2 VAE (\uB514\uCF54\uB354\uAC00 vae\uC77C \uB54C\uB9CC)",
      "Kernels": "\uCEE4\uB110",
      "Encoder": "\uC778\uCF54\uB354",
      "KV offload": "KV \uC624\uD504\uB85C\uB4DC",
      "RelayVSR UNET (none = the x2 model)": "RelayVSR UNET (none = x2 \uBAA8\uB378)",
      "RelayVSR VAE (the same x as the UNET; none = the x2 VAE)": "RelayVSR VAE (UNET\uACFC \uAC19\uC740 \uBC30\uC728, none = x2 VAE)",
      "Enlarge a video: Latent Upscale (Use H3), FlashVSR, ReCaVSR, RelayVSR, TaoMate-RefVSR, LTX 2.5 Upscale, RTX VSR or an upscale model; optional second RTX pass. The two latent methods take the prompt from the Prompt input, else from the clip itself (a clip made by Video Generate keeps its prompt).": "\uC601\uC0C1\uC744 \uD0A4\uC6C1\uB2C8\uB2E4: \uB798\uD134\uD2B8 \uC5C5\uC2A4\uCF00\uC77C(H3 \uC0AC\uC6A9), FlashVSR, ReCaVSR, RelayVSR, TaoMate-RefVSR, LTX 2.5 \uC5C5\uC2A4\uCF00\uC77C, RTX VSR, \uC5C5\uC2A4\uCF00\uC77C \uBAA8\uB378 \uC911 \uC120\uD0DD\uD558\uACE0 \uB450 \uBC88\uC9F8 RTX \uD328\uC2A4\uB97C \uB354\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uB450 \uB798\uD134\uD2B8 \uBC29\uC2DD\uC740 \uD504\uB86C\uD504\uD2B8 \uC785\uB825\uC758 \uAE00\uC744 \uC4F0\uACE0, \uC5C6\uC73C\uBA74 \uD074\uB9BD\uC5D0 \uB4E4\uC5B4 \uC788\uB294 \uD504\uB86C\uD504\uD2B8\uB97C \uC501\uB2C8\uB2E4.",
      "CFG": "CFG",
      "Use Shift": "\uC2DC\uD504\uD2B8 \uC0AC\uC6A9",
      "Shift": "\uC2DC\uD504\uD2B8",
      "H3 Sigma Shift (off = the model own shift)": "H3 \uC2DC\uADF8\uB9C8 \uC2DC\uD504\uD2B8 (\uB044\uBA74 \uBAA8\uB378 \uC790\uCCB4 \uC2DC\uD504\uD2B8)",
      "H3 prompt weight": "H3 \uD504\uB86C\uD504\uD2B8 \uAC00\uC911",
      "Text to Image: a black 1024x1024 reference image 0 makes the prompt work better": "\uD14D\uC2A4\uD2B8\u2192\uC774\uBBF8\uC9C0: \uAC80\uC740 1024x1024 \uC774\uBBF8\uC9C0\uB97C 0\uBC88 \uB808\uD37C\uB7F0\uC2A4\uB85C \uB123\uC5B4 \uD504\uB86C\uD504\uD2B8\uAC00 \uB354 \uC798 \uBA39\uC2B5\uB2C8\uB2E4",
      "HIGH Sigma step (1 recommended; LOW = Turbo step \u2212 HIGH)": "HIGH \uC2DC\uADF8\uB9C8 \uC2A4\uD15D (1 \uAD8C\uC7A5, LOW = \uD130\uBCF4 \uC2A4\uD15D \u2212 HIGH)",
      "HIGH Sigma: {n} step(s) run after the latent upscale at Final MP; LOW = Turbo step \u2212 HIGH. Tiled is slow, so HIGH 1 is recommended.": "HIGH \uC2DC\uADF8\uB9C8: {n}\uC2A4\uD15D\uC744 \uB798\uD134\uD2B8 \uC5C5\uC2A4\uCF00\uC77C \uB4A4 \uCD5C\uC885 MP\uC5D0\uC11C \uC2E4\uD589\uD569\uB2C8\uB2E4. LOW = \uD130\uBCF4 \uC2A4\uD15D \u2212 HIGH. Tiled\uB294 \uB290\uB824\uC11C HIGH 1\uC744 \uAD8C\uC7A5\uD569\uB2C8\uB2E4.",
      "The whole schedule is the Turbo step (Turbo LoRA 4, 6, 8 \u2026 steps; Turbo None = an 8-step checkpoint): LOW + HIGH = Turbo step. LOW Sigma steps run small, the HIGH Sigma steps run after the latent upscale at Final MP (HIGH 1 is recommended).": "\uC804\uCCB4 \uC2A4\uCF00\uC904\uC774 \uD130\uBCF4 \uC2A4\uD15D\uC785\uB2C8\uB2E4(\uD130\uBCF4 LoRA 4\xB76\xB78 \u2026 \uC2A4\uD15D, \uD130\uBCF4 \uC5C6\uC74C = 8\uC2A4\uD15D \uCCB4\uD06C\uD3EC\uC778\uD2B8): LOW + HIGH = \uD130\uBCF4 \uC2A4\uD15D. LOW \uC2A4\uD15D\uC740 \uC791\uAC8C, HIGH \uC2A4\uD15D\uC740 \uB798\uD134\uD2B8 \uC5C5\uC2A4\uCF00\uC77C \uB4A4 \uCD5C\uC885 MP\uC5D0\uC11C \uC2E4\uD589\uD569\uB2C8\uB2E4(HIGH 1 \uAD8C\uC7A5).",
      "Turbo step (the step count this clip was made with: 4, 6, 8 ...)": "\uD130\uBCF4 \uC2A4\uD15D (\uC774 \uD074\uB9BD\uC744 \uB9CC\uB4E4 \uB54C\uC758 \uC2A4\uD15D \uC218: 4, 6, 8 \u2026)",
      "HIGH Sigma step (1 recommended)": "HIGH \uC2DC\uADF8\uB9C8 \uC2A4\uD15D (1 \uAD8C\uC7A5)",
      "Schedule: LOW {n} + HIGH. The clip is upscaled, then only the HIGH steps are sampled (refine). Tiled is slow, so HIGH 1 is recommended.": "\uC2A4\uCF00\uC904: LOW {n} + HIGH. \uD074\uB9BD\uC744 \uC5C5\uC2A4\uCF00\uC77C\uD55C \uB4A4 HIGH \uC2A4\uD15D\uB9CC \uC0D8\uD50C\uB9C1\uD569\uB2C8\uB2E4(\uB9AC\uD30C\uC778). Tiled\uB294 \uB290\uB824\uC11C HIGH 1\uC744 \uAD8C\uC7A5\uD569\uB2C8\uB2E4.",
      "Video frames": "\uC601\uC0C1 \uD504\uB808\uC784",
      "Resolution": "\uD574\uC0C1\uB3C4",
      "Layout (bbox)": "\uB808\uC774\uC544\uC6C3 (bbox)",
      "Turbo Mode": "\uD130\uBCF4 \uBAA8\uB4DC",
      "Steps (Turbo)": "\uC2A4\uD15D (\uD130\uBCF4)",
      "Steps with this LoRA": "\uC774 LoRA\uC758 \uC2A4\uD15D \uC218",
      "turbotime LoRA": "turbotime LoRA",
      "Turbo LoRA \u2014 EDIT": "\uD130\uBCF4 LoRA \u2014 \uD3B8\uC9D1",
      "While Turbo Mode is on, the step field of the card shows and uses this count.": "\uD130\uBCF4 \uBAA8\uB4DC\uAC00 \uCF1C\uC838 \uC788\uB294 \uB3D9\uC548 \uCE74\uB4DC\uC758 \uC2A4\uD15D \uCE78\uC5D0 \uC774 \uAC12\uC774 \uBCF4\uC774\uACE0 \uC0AC\uC6A9\uB429\uB2C8\uB2E4.",
      "Magic Prompt rewrites the prompt": "\uB9E4\uC9C1 \uD504\uB86C\uD504\uD2B8\uAC00 \uD504\uB86C\uD504\uD2B8\uB97C \uB2E4\uC2DC \uC500",
      "needs a text-to-image turbo LoRA in Settings": "\uC124\uC815\uC5D0\uC11C T2I \uD130\uBCF4 LoRA\uAC00 \uC788\uC5B4\uC57C \uD568",
      "2 steps, turbotime LoRA": "2\uC2A4\uD15D, turbotime LoRA",
      "Snapback (keep unchanged areas)": "\uC2A4\uB0C5\uBC31 (\uC548 \uBC14\uB010 \uACF3 \uC720\uC9C0)",
      "Shade match": "\uC74C\uC601 \uB9DE\uCDA4",
      "Magic Prompt temperature": "\uB9E4\uC9C1 \uD504\uB86C\uD504\uD2B8 \uC628\uB3C4",
      "Magic Prompt LoRA": "\uB9E4\uC9C1 \uD504\uB86C\uD504\uD2B8 LoRA",
      "Turbo LoRA \u2014 EDIT (2 steps)": "\uD130\uBCF4 LoRA \u2014 \uD3B8\uC9D1 (2\uC2A4\uD15D)",
      "Turbo LoRA \u2014 T2I / LAYOUT": "\uD130\uBCF4 LoRA \u2014 T2I / \uB808\uC774\uC544\uC6C3",
      "Ideogram 4.6 \u2014 edit, up to 3 more references (local)": "Ideogram 4.6 \u2014 \uD3B8\uC9D1, \uCC38\uC870 3\uC7A5\uAE4C\uC9C0 (\uB85C\uCEEC)",
      "AnyFlow2 LoRA (Text / First-Last)": "AnyFlow2 LoRA (\uD14D\uC2A4\uD2B8 / \uCCAB\xB7\uB05D \uD504\uB808\uC784)",
      "AnyFlow2 LoRA (Reference)": "AnyFlow2 LoRA (\uB808\uD37C\uB7F0\uC2A4)",
      "Steps (AnyFlow2)": "\uC2A4\uD15D (AnyFlow2)",
      "H3 Latent Up Scaler model": "H3 \uB798\uD134\uD2B8 \uC5C5\uC2A4\uCF00\uC77C\uB7EC \uBAA8\uB378",
      "NVIDIA AnyFlow2: a 4-step distilled turbo LoRA. It needs its own loader and sigma node (custom_nodes/AnyFlow2), not a plain LoRA load. Pair the T2VA file with Text / First-Last and the Ref2VA file with Reference. Sampler is euler, CFG 1, shift 12/3.": "NVIDIA AnyFlow2: 4\uC2A4\uD15D\uC73C\uB85C \uC99D\uB958\uD55C \uD130\uBCF4 LoRA\uC785\uB2C8\uB2E4. \uC77C\uBC18 LoRA \uB85C\uB354\uAC00 \uC544\uB2C8\uB77C \uC804\uC6A9 \uB85C\uB354\uC640 \uC2DC\uADF8\uB9C8 \uB178\uB4DC(custom_nodes/AnyFlow2)\uAC00 \uD544\uC694\uD569\uB2C8\uB2E4. \uD14D\uC2A4\uD2B8 / \uCCAB\xB7\uB05D \uD504\uB808\uC784\uC5D0\uB294 T2VA \uD30C\uC77C, \uB808\uD37C\uB7F0\uC2A4\uC5D0\uB294 Ref2VA \uD30C\uC77C\uC744 \uACE0\uB974\uC138\uC694. \uC0D8\uD50C\uB7EC euler, CFG 1, shift 12/3.",
      "2D model: minimax_h3_latent_upscaler_2d_conv_v1_bf16.safetensors in models/latent_upscale_models.": "2D \uBAA8\uB378: models/latent_upscale_models \uC758 minimax_h3_latent_upscaler_2d_conv_v1_bf16.safetensors",
      "2D latent upscaler": "2D \uB798\uD134\uD2B8 \uC5C5\uC2A4\uCF00\uC77C\uB7EC",
      "AnyFlow2 is local only. Change Turbo or switch the backend to Local.": "AnyFlow2\uB294 \uB85C\uCEEC \uC804\uC6A9\uC785\uB2C8\uB2E4. Turbo\uB97C \uBC14\uAFB8\uAC70\uB098 \uBC31\uC5D4\uB4DC\uB97C Local\uB85C \uBC14\uAFD4 \uC8FC\uC138\uC694.",
      "Local only": "\uB85C\uCEEC \uC804\uC6A9",
      "Adds film grain to the finished picture (and to the upscaled one). Local only \u2014 not available on RunningHub.": "\uC644\uC131\uB41C \uADF8\uB9BC(\uC5C5\uC2A4\uCF00\uC77C\uD55C \uADF8\uB9BC \uD3EC\uD568)\uC5D0 \uD544\uB984 \uADF8\uB808\uC778\uC744 \uB123\uC2B5\uB2C8\uB2E4. \uB85C\uCEEC \uC804\uC6A9\uC774\uBA70 RunningHub\uC5D0\uC11C\uB294 \uC4F8 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.",
      "Film Grain needs ComfyUI-TJ_NODE v2.40.0+": "Film Grain\uC740 ComfyUI-TJ_NODE v2.40.0 \uC774\uC0C1\uC774 \uD544\uC694\uD569\uB2C8\uB2E4",
      "for images only (videos: Postprocess \u2192 Add Grain)": "\uC774\uBBF8\uC9C0 \uC804\uC6A9\uC785\uB2C8\uB2E4 (\uC601\uC0C1\uC740 \uD6C4\uCC98\uB9AC\uC758 Film Grain \uCE74\uB4DC)",
      "for image generation only": "\uC774\uBBF8\uC9C0 \uC0DD\uC131 \uC804\uC6A9\uC785\uB2C8\uB2E4",
      "not used on this screen": "\uC774 \uCE74\uB4DC\uC5D0\uC11C\uB294 \uC4F0\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4",
      "MiniMax H3 Reference to Video only": "MiniMax H3 \uB808\uD37C\uB7F0\uC2A4 \uC601\uC0C1 \uC804\uC6A9\uC785\uB2C8\uB2E4",
      "Turbo Mode: pick a Turbo LoRA in Settings \u2192 Image models to enable this switch.": "\uD130\uBCF4 \uBAA8\uB4DC: \uC124\uC815 \u2192 \uC774\uBBF8\uC9C0 \uBAA8\uB378\uC5D0\uC11C Turbo LoRA\uB97C \uACE0\uB974\uBA74 \uCF24 \uC218 \uC788\uC2B5\uB2C8\uB2E4.",
      "CodecOPSD is not installed": "CodecOPSD\uAC00 \uC124\uCE58\uB418\uC5B4 \uC788\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4",
      "with AnyFlow2 it saves time only with Split Sigma + H3 Latent Upscale Tiled (TJ)": "AnyFlow2\uC5D0\uC11C\uB294 Split Sigma + H3 Latent Upscale Tiled (TJ)\uC77C \uB54C\uB9CC \uC2DC\uAC04\uC774 \uC904\uC5B4\uB4ED\uB2C8\uB2E4",
      "Skips repeated reference data: 10\u201315% faster with 3 reference images. Best with the pika 5+1 setup; hand motion and small details can change. Non-commercial license.": "\uACB9\uCE58\uB294 \uB808\uD37C\uB7F0\uC2A4 \uB370\uC774\uD130\uB97C \uAC74\uB108\uB701\uB2C8\uB2E4: \uB808\uD37C\uB7F0\uC2A4 \uC774\uBBF8\uC9C0 3\uC7A5\uC77C \uB54C 10~15% \uBE68\uB77C\uC9D1\uB2C8\uB2E4. pika 5+1 \uC124\uC815\uC5D0\uC11C \uAC00\uC7A5 \uC88B\uACE0, \uC190\uB3D9\uC791\uACFC \uC791\uC740 \uB514\uD14C\uC77C\uC774 \uB2EC\uB77C\uC9C8 \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uBE44\uC0C1\uC5C5 \uB77C\uC774\uC120\uC2A4\uC785\uB2C8\uB2E4.",
      "\u26A0 Not used yet: pick the CodecOPSD LoRA (codecopsd_minimax_h3_ref2va).": "\u26A0 \uC544\uC9C1 \uC801\uC6A9\uB418\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4: CodecOPSD LoRA(codecopsd_minimax_h3_ref2va)\uB97C \uACE8\uB77C \uC8FC\uC138\uC694.",
      "Settings are on the H3 Turbo card.": "\uC124\uC815\uC740 H3 Turbo \uCE74\uB4DC\uC5D0 \uC788\uC2B5\uB2C8\uB2E4.",
      "Turbo: connect an H3 Turbo card and pick one there first.": "\uD130\uBCF4: H3 Turbo \uCE74\uB4DC\uB97C \uC5F0\uACB0\uD558\uACE0 \uAC70\uAE30\uC11C \uBA3C\uC800 \uACE8\uB77C \uC8FC\uC138\uC694.",
      "Turbo: pick a Turbo LoRA below first.": "\uD130\uBCF4: \uC544\uB798\uC5D0\uC11C Turbo LoRA\uB97C \uBA3C\uC800 \uACE8\uB77C \uC8FC\uC138\uC694.",
      "already written into the prompt": "\uD504\uB86C\uD504\uD2B8\uC5D0 \uC774\uBBF8 \uB4E4\uC5B4\uAC00 \uC788\uC2B5\uB2C8\uB2E4",
      "Camera Prompt: connect a Camera Prompt card to the Prompt card first.": "\uCE74\uBA54\uB77C \uD504\uB86C\uD504\uD2B8: \uD504\uB86C\uD504\uD2B8 \uCE74\uB4DC\uC5D0 Camera Prompt \uCE74\uB4DC\uB97C \uBA3C\uC800 \uC5F0\uACB0\uD574 \uC8FC\uC138\uC694.",
      "Camera Prompt: use the Camera Prompt card in Canvas mode.": "\uCE74\uBA54\uB77C \uD504\uB86C\uD504\uD2B8: \uCE94\uBC84\uC2A4 \uBAA8\uB4DC\uC758 Camera Prompt \uCE74\uB4DC\uB97C \uC368 \uC8FC\uC138\uC694.",
      "Output size = input size \xD7 scale (2\u20134). 2\xD7 of a 0.5 MP clip is what a 16GB card can do for 10 seconds.": "\uCD9C\uB825 \uD06C\uAE30 = \uC785\uB825 \uD06C\uAE30 \xD7 \uBC30\uC728(2~4). 16GB \uCE74\uB4DC\uC5D0\uC11C\uB294 0.5MP 10\uCD08 \uC601\uC0C1\uC758 2\uBC30\uAC00 \uD55C\uACC4\uC785\uB2C8\uB2E4.",
      "1 or 2 are the official settings (2 is the default); 3 and 4 are experimental.": "1 \uB610\uB294 2\uAC00 \uACF5\uC2DD \uC124\uC815\uC785\uB2C8\uB2E4(\uAE30\uBCF8 2). 3\uACFC 4\uB294 \uC2E4\uD5D8\uC6A9\uC785\uB2C8\uB2E4.",
      "Max load": "\uCD5C\uB300 \uBD80\uD558",
      "Safety stop. Load = the output size in MP (sides padded to 128 px) \xD7 length \xF7 10 s. Above this the run is refused before it starts, because a 16GB card then falls back to the CPU and does not finish. Raise it on a bigger card.": "\uC548\uC804\uC7A5\uCE58\uC785\uB2C8\uB2E4. \uBD80\uD558 = \uCD9C\uB825 \uD06C\uAE30(MP, \uBCC0\uC740 128px \uB2E8\uC704\uB85C \uC62C\uB9BC) \xD7 \uAE38\uC774 \xF7 10\uCD08. \uC774 \uAC12\uC744 \uB118\uC73C\uBA74 \uC2DC\uC791\uD558\uAE30 \uC804\uC5D0 \uBA48\uCDA5\uB2C8\uB2E4. 16GB \uCE74\uB4DC\uC5D0\uC11C\uB294 CPU\uB85C \uB118\uC5B4\uAC00 \uB05D\uB098\uC9C0 \uC54A\uAE30 \uB54C\uBB38\uC785\uB2C8\uB2E4. \uB354 \uD070 \uCE74\uB4DC\uB77C\uBA74 \uC62C\uB9AC\uC138\uC694.",
      "Use the clip's reference images": "\uD074\uB9BD\uC758 \uB808\uD37C\uB7F0\uC2A4 \uC774\uBBF8\uC9C0 \uC0AC\uC6A9",
      "Reference mode clips: the first 3 reference images guide the details. Asset Library references are not used here.": "\uB808\uD37C\uB7F0\uC2A4 \uBAA8\uB4DC\uB85C \uB9CC\uB4E0 \uD074\uB9BD\uC740 \uCC98\uC74C 3\uC7A5\uC758 \uB808\uD37C\uB7F0\uC2A4 \uC774\uBBF8\uC9C0\uB85C \uB514\uD14C\uC77C\uC744 \uC7A1\uC2B5\uB2C8\uB2E4. \uC5D0\uC14B \uB77C\uC774\uBE0C\uB7EC\uB9AC \uCC38\uC870\uB294 \uC4F0\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.",
      "Reference short edge": "\uB808\uD37C\uB7F0\uC2A4 \uC9E7\uC740 \uBCC0",
      "512\u20132048 px. Bigger keeps more reference detail and uses more VRAM.": "512~2048px. \uD074\uC218\uB85D \uB808\uD37C\uB7F0\uC2A4 \uB514\uD14C\uC77C\uC774 \uC0B4\uC544\uB098\uACE0 VRAM\uC744 \uB354 \uC501\uB2C8\uB2E4.",
      "not picked \u2014 Settings \u2192 Video models \u2192 MiniMax H3": "\uACE0\uB974\uC9C0 \uC54A\uC74C \u2014 \uC124\uC815 \u2192 \uC601\uC0C1 \uBAA8\uB378 \u2192 MiniMax H3",
      "Slow: 7\u201314 minutes for a 10 s clip to 2.0 MP on a 16GB card. Colors and contrast get deeper, a white background can turn yellowish, and small logos or makeup can change.": "\uB290\uB9BD\uB2C8\uB2E4: 16GB \uCE74\uB4DC\uC5D0\uC11C 10\uCD08 \uC601\uC0C1\uC744 2.0MP\uB85C \uB9CC\uB4DC\uB294 \uB370 7~14\uBD84. \uC0C9\uACFC \uB300\uBE44\uAC00 \uC9C4\uD574\uC9C0\uACE0, \uD770 \uBC30\uACBD\uC774 \uB178\uB797\uAC8C \uB420 \uC218 \uC788\uC73C\uBA70, \uC791\uC740 \uB85C\uACE0\uB098 \uBA54\uC774\uD06C\uC5C5\uC774 \uB2EC\uB77C\uC9C8 \uC218 \uC788\uC2B5\uB2C8\uB2E4.",
      "\u26A0 ComfyUI-TaoMate-RefVSR is not installed \u2014 install it and restart ComfyUI.": "\u26A0 ComfyUI-TaoMate-RefVSR\uAC00 \uC124\uCE58\uB418\uC5B4 \uC788\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4 \u2014 \uC124\uCE58\uD558\uACE0 ComfyUI\uB97C \uB2E4\uC2DC \uC2DC\uC791\uD558\uC138\uC694.",
      "Video upscalers \u2014 TaoMate-RefVSR": "\uC601\uC0C1 \uC5C5\uC2A4\uCF00\uC77C\uB7EC \u2014 TaoMate-RefVSR",
      "H3 Ref2VA model": "H3 Ref2VA \uBAA8\uB378",
      "Latent upsampler": "\uB798\uD134\uD2B8 \uC5C5\uC0D8\uD50C\uB7EC",
      "Used when the Video Upscale card is set to TaoMate-RefVSR. The text encoder and VAEs are the H3 ones. The PCA r16 LoRA is made for minimax_h3_ref2va_pruned_int8_convrot, so pick that model with it.": "\uC601\uC0C1 \uC5C5\uC2A4\uCF00\uC77C \uCE74\uB4DC\uC5D0\uC11C TaoMate-RefVSR\uB97C \uACE0\uB974\uBA74 \uC4F0\uC785\uB2C8\uB2E4. \uD14D\uC2A4\uD2B8 \uC778\uCF54\uB354\uC640 VAE\uB294 H3 \uAC83\uC744 \uC501\uB2C8\uB2E4. PCA r16 LoRA\uB294 minimax_h3_ref2va_pruned_int8_convrot\uC6A9\uC774\uB2C8 \uADF8 \uBAA8\uB378\uACFC \uD568\uAED8 \uACE0\uB974\uC138\uC694.",
      "Needs the pack": "\uD544\uC694\uD55C \uB178\uB4DC \uD329:",
      "Load All": "\uBAA8\uB450 \uBD88\uB7EC\uC624\uAE30",
      "Loading\u2026": "\uBD88\uB7EC\uC624\uB294 \uC911\u2026",
      "CodecOPSD LoRA": "CodecOPSD LoRA",
      "Seed of this result": "\uC774 \uACB0\uACFC\uC758 \uC2DC\uB4DC",
      "Use this seed again": "\uC774 \uC2DC\uB4DC\uB97C \uB2E4\uC2DC \uC4F0\uAE30",
      "ComfyUI restarted or dropped this job, so it will not finish. Press Generate again.": "ComfyUI\uAC00 \uB2E4\uC2DC \uC2DC\uC791\uB410\uAC70\uB098 \uC791\uC5C5\uC774 \uC0AC\uB77C\uC838\uC11C \uB05D\uB098\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4. \uC0DD\uC131\uC744 \uB2E4\uC2DC \uB20C\uB7EC \uC8FC\uC138\uC694."
    };
  }
});

// src/i18n.director.ts
var KO_DIRECTOR;
var init_i18n_director = __esm({
  "src/i18n.director.ts"() {
    "use strict";
    KO_DIRECTOR = {
      // the staff
      "Producer desk": "\uC81C\uC791 \uB370\uC2A4\uD06C",
      Writer: "\uC791\uAC00",
      Director: "\uB514\uB809\uD130",
      Cinematographer: "\uCD2C\uC601 \uAC10\uB3C5",
      "Art department": "\uBBF8\uC220\xB7\uCE90\uC2A4\uD305",
      "Sound director": "\uC74C\uD5A5 \uAC10\uB3C5",
      "Music director": "\uC74C\uC545 \uAC10\uB3C5",
      // steps
      Brief: "\uBE0C\uB9AC\uD504",
      Casting: "\uCE90\uC2A4\uD305",
      Scenario: "\uC2DC\uB098\uB9AC\uC624",
      Episode: "\uD3B8 \uC791\uC131",
      Generate: "\uC0DD\uC131",
      Review: "\uAC80\uD1A0",
      "Next episode": "\uB2E4\uC74C \uD3B8",
      episodes: "\uD3B8",
      clips: "\uD074\uB9BD",
      Episodes: "\uD3B8\uC218",
      Clips: "\uD074\uB9BD",
      "per episode": "/ \uD3B8",
      "Check the script": "\uB300\uBCF8 \uC9C4\uB2E8",
      "Check the script: do not change anything, tell me what is weak and how to fix it.": "\uB300\uBCF8\uC744 \uC9C4\uB2E8\uD574\uC918. \uACE0\uCE58\uC9C0 \uB9D0\uACE0, \uC57D\uD55C \uBD80\uBD84\uACFC \uACE0\uCE60 \uBC29\uBC95\uC744 \uC54C\uB824\uC918.",
      waiting: "\uB300\uAE30 \uC911",
      "the crew is working\u2026": "\uC791\uC5C5\uD300\uC774 \uC791\uC5C5 \uC911\u2026",
      "waiting for your approval": "\uC2B9\uC778\uC744 \uAE30\uB2E4\uB9AC\uB294 \uC911",
      approved: "\uC2B9\uC778\uB428",
      failed: "\uC2E4\uD328",
      finished: "\uC644\uB8CC",
      blocked: "\uB9C9\uD798",
      // welcome / chat
      "You are the producer. Say what you want to make in the chat below; the crew (writer, director, art, sound, music) does the work and asks for your approval at each step.": "\uB2F9\uC2E0\uC740 \uC81C\uC791\uC790\uC785\uB2C8\uB2E4. \uC544\uB798 \uCC44\uD305\uCC3D\uC5D0 \uB9CC\uB4E4\uACE0 \uC2F6\uC740 \uAC83\uC744 \uB9D0\uD558\uBA74 \uC791\uC5C5\uD300(\uC791\uAC00\xB7\uAC10\uB3C5\xB7\uBBF8\uC220\xB7\uC74C\uD5A5\xB7\uC74C\uC545)\uC774 \uC791\uC5C5\uD558\uACE0, \uB2E8\uACC4\uB9C8\uB2E4 \uC2B9\uC778\uC744 \uBC1B\uC2B5\uB2C8\uB2E4.",
      "Try it without an LLM (scripted demo crew)": "LLM \uC5C6\uC774 \uCCB4\uD5D8\uD574 \uBCF4\uAE30 (\uB370\uBAA8 \uC791\uC5C5\uD300)",
      "The crew is working\u2026": "\uC791\uC5C5\uD300\uC774 \uC791\uC5C5 \uC911\u2026",
      "The crew is working. Wait until it is done.": "\uC791\uC5C5\uD300\uC774 \uC791\uC5C5 \uC911\uC785\uB2C8\uB2E4. \uB05D\uB0A0 \uB54C\uAE4C\uC9C0 \uAE30\uB2E4\uB824 \uC8FC\uC138\uC694.",
      "Enter to send, Shift+Enter for a new line": "Enter \uC804\uC1A1, Shift+Enter \uC904\uBC14\uAFC8",
      Approve: "\uC2B9\uC778",
      "Try again": "\uB2E4\uC2DC \uC2DC\uB3C4",
      "Not yet": "\uC544\uC9C1 \uC548 \uB428",
      "To change something, tell the crew below.": "\uACE0\uCE60 \uAC83\uC774 \uC788\uC73C\uBA74 \uC544\uB798\uC5D0 \uB9D0\uB85C \uC9C0\uC2DC\uD558\uC138\uC694.",
      "Tell the crew what to do, or what to change\u2026": "\uC791\uC5C5\uD300\uC5D0\uAC8C \uD560 \uC77C\uC774\uB098 \uACE0\uCE60 \uC810\uC744 \uB9D0\uD558\uC138\uC694\u2026",
      "Say what you want to make\u2026": "\uB9CC\uB4E4\uACE0 \uC2F6\uC740 \uAC83\uC744 \uB9D0\uD558\uC138\uC694\u2026",
      Send: "\uBCF4\uB0B4\uAE30",
      // clip status, casting groups, meters
      draft: "\uCD08\uC548",
      ready: "\uC900\uBE44\uB428",
      queued: "\uB300\uAE30",
      generating: "\uC0DD\uC131 \uC911",
      review: "\uAC80\uD1A0",
      done: "\uC644\uB8CC",
      Actors: "\uBC30\uC6B0",
      Locations: "\uC7A5\uC18C",
      Props: "\uC18C\uD488",
      "images ready": "\uC774\uBBF8\uC9C0 \uC644\uB8CC",
      "clips generated": "\uD074\uB9BD \uC0DD\uC131\uB428",
      // kinds of work
      "Kind of work": "\uC791\uD488 \uC885\uB958",
      "Drama series": "\uB4DC\uB77C\uB9C8 \uC2DC\uB9AC\uC988",
      "Short film": "\uB2E8\uD3B8 \uC601\uD654",
      "Ad / commercial": "\uAD11\uACE0",
      "Music video": "\uBBA4\uC9C1\uBE44\uB514\uC624",
      Vlog: "\uBE0C\uC774\uB85C\uADF8",
      "Short-form video": "\uC20F\uD3FC \uC601\uC0C1",
      "Models & product": "\uBAA8\uB378 \xB7 \uC81C\uD488",
      Storyboard: "\uC2A4\uD1A0\uB9AC\uBCF4\uB4DC",
      Ad: "\uAD11\uACE0",
      Model: "\uBAA8\uB378",
      Product: "\uC81C\uD488",
      Models: "\uBAA8\uB378",
      "Products & props": "\uC81C\uD488 \xB7 \uC18C\uD488",
      "Artists & looks": "\uC544\uD2F0\uC2A4\uD2B8 \xB7 \uC758\uC0C1",
      Artist: "\uC544\uD2F0\uC2A4\uD2B8",
      Artists: "\uC544\uD2F0\uC2A4\uD2B8",
      "Prop / outfit": "\uC18C\uD488 \xB7 \uC758\uC0C1",
      "Props & outfits": "\uC18C\uD488 \xB7 \uC758\uC0C1",
      "Host & places": "\uC9C4\uD589\uC790 \xB7 \uC7A5\uC18C",
      Outline: "\uAD6C\uC131\uC548",
      Host: "\uC9C4\uD589\uC790",
      Hosts: "\uC9C4\uD589\uC790",
      Place: "\uC7A5\uC18C",
      Places: "\uC7A5\uC18C",
      Person: "\uC778\uBB3C",
      People: "\uC778\uBB3C",
      Short: "\uC20F\uD3FC",
      Film: "\uC601\uD654",
      // brief settings you can change, prompt view, demo
      "You changed the settings.": "\uC124\uC815\uC744 \uBC14\uAFE8\uC2B5\uB2C8\uB2E4.",
      Apply: "\uC801\uC6A9",
      Undo: "\uB418\uB3CC\uB9AC\uAE30",
      Prompt: "\uD504\uB86C\uD504\uD2B8",
      "Scenario and clips that are already written are not changed: ask the crew in the chat to rewrite them if needed.": "\uC774\uBBF8 \uC4F4 \uC2DC\uB098\uB9AC\uC624\uC640 \uD074\uB9BD\uC740 \uBC14\uB00C\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4. \uD544\uC694\uD558\uBA74 \uCC44\uD305\uC73C\uB85C \uB2E4\uC2DC \uC4F0\uB3C4\uB85D \uC9C0\uC2DC\uD558\uC138\uC694.",
      "English is what the image model receives.": "\uC601\uC5B4\uAC00 \uC774\uBBF8\uC9C0 \uBAA8\uB378\uC5D0 \uB4E4\uC5B4\uAC00\uB294 \uAC12\uC785\uB2C8\uB2E4.",
      "Korean is for reading and for asking for changes (the model gets the English prompt).": "\uD55C\uAD6D\uC5B4\uB294 \uBCF4\uAE30\uC640 \uC218\uC815 \uC694\uCCAD\uC6A9\uC785\uB2C8\uB2E4 (\uBAA8\uB378\uC5D0\uB294 \uC601\uC5B4 \uD504\uB86C\uD504\uD2B8\uAC00 \uB4E4\uC5B4\uAC11\uB2C8\uB2E4).",
      "Demo: nothing is generated, stand-in pictures are used": "\uB370\uBAA8: \uC544\uBB34\uAC83\uB3C4 \uC0DD\uC131\uD558\uC9C0 \uC54A\uACE0 \uB300\uCCB4 \uC774\uBBF8\uC9C0\uB97C \uC501\uB2C8\uB2E4",
      "Demo: go through every step without an LLM or a GPU (stand-in pictures)": "\uB370\uBAA8: LLM\uB3C4 GPU\uB3C4 \uC5C6\uC774 \uBAA8\uB4E0 \uB2E8\uACC4\uB97C \uC9C4\uD589 (\uB300\uCCB4 \uC774\uBBF8\uC9C0)",
      "The demo does not make canvas files. Turn the demo off to build the real canvas.": "\uB370\uBAA8\uC5D0\uC11C\uB294 \uCE94\uBC84\uC2A4 \uD30C\uC77C\uC744 \uB9CC\uB4E4\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4. \uC2E4\uC81C \uCE94\uBC84\uC2A4\uB294 \uB370\uBAA8\uB97C \uB044\uACE0 \uB9CC\uB4DC\uC138\uC694.",
      // casting: model, generate all / one, register
      "Image model": "\uC774\uBBF8\uC9C0 \uBAA8\uB378",
      "Generate all": "\uC804\uCCB4 \uC77C\uAD04 \uC0DD\uC131",
      "Make this one": "\uC774 \uD56D\uBAA9 \uC0DD\uC131",
      "Register as assets": "\uC5D0\uC14B \uB4F1\uB85D",
      "Register all now": "\uC9C0\uAE08 \uC804\uCCB4 \uB4F1\uB85D",
      "Nothing to register.": "\uB4F1\uB85D\uD560 \uC774\uBBF8\uC9C0\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4.",
      "Automatic: all of them when the casting is approved": "\uC790\uB3D9: \uCE90\uC2A4\uD305\uC744 \uC2B9\uC778\uD560 \uB54C \uC804\uBD80 \uB4F1\uB85D",
      "Manual: only the ones I register": "\uC218\uB3D9: \uB0B4\uAC00 \uB4F1\uB85D\uD55C \uAC83\uB9CC",
      "Or make one entry at a time on its card, choose an image from the Asset Library or the Gallery, or make one again for a different take.": "\uB610\uB294 \uCE74\uB4DC\uC5D0\uC11C \uD56D\uBAA9\uC744 \uD558\uB098\uC529 \uC0DD\uC131\uD558\uAC70\uB098, \uC5D0\uC14B \uB77C\uC774\uBE0C\uB7EC\uB9AC/\uAC24\uB7EC\uB9AC\uC5D0\uC11C \uC774\uBBF8\uC9C0\uB97C \uACE0\uB974\uAC70\uB098, \uB2E4\uB978 \uACB0\uACFC\uAC00 \uD544\uC694\uD558\uBA74 \uB2E4\uC2DC \uC0DD\uC131\uD558\uC138\uC694.",
      "Other takes: click one to use it": "\uB2E4\uB978 \uACB0\uACFC: \uB20C\uB7EC\uC11C \uC0AC\uC6A9",
      // register a result as an asset (right-click)
      "Register in the Asset Library": "\uC5D0\uC14B \uB77C\uC774\uBE0C\uB7EC\uB9AC\uC5D0 \uB4F1\uB85D",
      "To Asset": "\uC5D0\uC14B \uB4F1\uB85D",
      "Register this result in the Asset Library": "\uC774 \uACB0\uACFC\uB97C \uC5D0\uC14B \uB77C\uC774\uBE0C\uB7EC\uB9AC\uC5D0 \uB4F1\uB85D\uD569\uB2C8\uB2E4",
      "In a prompt:": "\uD504\uB86C\uD504\uD2B8\uC5D0\uB294:",
      "Sub-category": "\uD558\uC704 \uCE74\uD14C\uACE0\uB9AC",
      "sub-category (folder, optional)": "\uD558\uC704 \uCE74\uD14C\uACE0\uB9AC(\uD3F4\uB354, \uC120\uD0DD)",
      "memo (optional)": "\uBA54\uBAA8(\uC120\uD0DD)",
      "The name is already used": "\uC774\uBBF8 \uC0AC\uC6A9 \uC911\uC778 \uC774\uB984\uC785\uB2C8\uB2E4",
      "Try": "\uCD94\uCC9C",
      "Registered as": "\uB4F1\uB85D\uD588\uC2B5\uB2C8\uB2E4",
      "Pick an image": "\uC774\uBBF8\uC9C0 \uACE0\uB974\uAE30",
      "Search name or tag\u2026": "\uC774\uB984\uC774\uB098 \uD0DC\uADF8 \uAC80\uC0C9\u2026",
      "No image assets here.": "\uC5EC\uAE30\uC5D0\uB294 \uC774\uBBF8\uC9C0 \uC5D0\uC14B\uC774 \uC5C6\uC2B5\uB2C8\uB2E4.",
      "Asset Library is not reachable (ComfyUI-TJ_NODE).": "\uC5D0\uC14B \uB77C\uC774\uBE0C\uB7EC\uB9AC\uC5D0 \uC5F0\uACB0\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4 (ComfyUI-TJ_NODE).",
      "Could not load the asset": "\uC5D0\uC14B\uC744 \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4",
      "Register as asset": "\uC5D0\uC14B\uC73C\uB85C \uB4F1\uB85D",
      "Asset name": "\uC5D0\uC14B \uC774\uB984",
      "Write it in a prompt as": "\uD504\uB86C\uD504\uD2B8\uC5D0\uB294 \uC774\uB807\uAC8C \uC501\uB2C8\uB2E4",
      "Use letters, numbers, _ and Korean": "\uAE00\uC790, \uC22B\uC790, _ \uC640 \uD55C\uAE00\uC744 \uC4F8 \uC218 \uC788\uC2B5\uB2C8\uB2E4",
      "Characters that cannot be used were replaced with _": "\uC4F8 \uC218 \uC5C6\uB294 \uBB38\uC790\uB294 _ \uB85C \uBC14\uAFE8\uC2B5\uB2C8\uB2E4",
      "This image was already registered as": "\uAC19\uC740 \uC774\uBBF8\uC9C0\uAC00 \uC774\uBBF8 \uB4F1\uB85D\uB418\uC5B4 \uC788\uC2B5\uB2C8\uB2E4:",
      Category: "\uCE74\uD14C\uACE0\uB9AC",
      Register: "\uB4F1\uB85D",
      Registered: "\uB4F1\uB85D\uD588\uC2B5\uB2C8\uB2E4",
      // model settings of the Director
      "Model settings": "\uBAA8\uB378 \uC124\uC815",
      "Used by the Director crew only": "\uB514\uB809\uD130 \uC791\uC5C5\uD300 \uC804\uC6A9",
      "Director LLM": "\uB514\uB809\uD130 LLM",
      "Main LLM": "\uBA54\uC778 LLM",
      "no model chosen": "\uBAA8\uB378 \uBBF8\uC120\uD0DD",
      "The Director crew follows the main LLM. Untick to give it its own backend / model (a stronger model writes better scenarios).": "\uB514\uB809\uD130 \uC791\uC5C5\uD300\uC774 \uBA54\uC778 LLM\uC744 \uB530\uB985\uB2C8\uB2E4. \uCCB4\uD06C\uB97C \uD480\uBA74 \uB514\uB809\uD130 \uC804\uC6A9 \uBC31\uC5D4\uB4DC/\uBAA8\uB378\uC744 \uC4F8 \uC218 \uC788\uC2B5\uB2C8\uB2E4 (\uB354 \uAC15\uD55C \uBAA8\uB378\uC774 \uC2DC\uB098\uB9AC\uC624\uB97C \uB354 \uC798 \uC501\uB2C8\uB2E4).",
      // steps you can click, episode strip, batches, seeds
      "not started": "\uC2DC\uC791 \uC804",
      writing: "\uC791\uC131 \uC911",
      "waiting for approval": "\uC2B9\uC778 \uB300\uAE30",
      canvas: "\uCE94\uBC84\uC2A4",
      "Opens when the scenario is approved": "\uC2DC\uB098\uB9AC\uC624\uB97C \uC2B9\uC778\uD558\uBA74 \uC5F4\uB9BD\uB2C8\uB2E4",
      "Look at this step": "\uC774 \uB2E8\uACC4 \uBCF4\uAE30",
      "Several episodes together": "\uC5EC\uB7EC \uD3B8 \uD568\uAED8",
      All: "\uC804\uCCB4",
      "Not started": "\uC2DC\uC791 \uC804\uC778 \uD3B8",
      "At this step": "\uC774 \uB2E8\uACC4\uC778 \uD3B8",
      None: "\uD574\uC81C",
      "Tick episodes above": "\uC704\uC5D0\uC11C \uD3B8\uC744 \uCCB4\uD06C\uD558\uC138\uC694",
      "Start writing": "\uC791\uC131 \uC2DC\uC791",
      "This episode has not been started": "\uC774 \uD3B8\uC740 \uC544\uC9C1 \uC2DC\uC791\uD558\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4",
      "Start writing this episode": "\uC774 \uD3B8 \uC791\uC131 \uC2DC\uC791",
      "The crew writes its clips from the scenario and the cast. Episodes are written one at a time: an episode starts after the one before it is finished.": "\uC791\uC5C5\uD300\uC774 \uC2DC\uB098\uB9AC\uC624\uC640 \uCD9C\uC5F0\uC9C4\uC73C\uB85C \uC774 \uD3B8\uC758 \uD074\uB9BD\uC744 \uC501\uB2C8\uB2E4. \uD3B8\uC740 \uD55C \uD3B8\uC529 \uC501\uB2C8\uB2E4. \uC774\uC804 \uD3B8\uC774 \uB05D\uB098\uC57C \uC774 \uD3B8\uC744 \uC2DC\uC791\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.",
      "Select this clip": "\uC774 \uD074\uB9BD \uC120\uD0DD",
      Seed: "\uC2DC\uB4DC",
      random: "\uBB34\uC791\uC704",
      "A new random seed": "\uC0C8 \uBB34\uC791\uC704 \uC2DC\uB4DC",
      "Make this clip again with a new seed": "\uC0C8 \uC2DC\uB4DC\uB85C \uC774 \uD074\uB9BD\uB9CC \uB2E4\uC2DC \uC0DD\uC131",
      "Make again": "\uB2E4\uC2DC \uC0DD\uC131",
      "Which episodes": "\uB300\uC0C1 \uD3B8",
      "This episode": "\uC774 \uD3B8",
      "Ticked episodes": "\uCCB4\uD06C\uD55C \uD3B8",
      "Every episode at this step": "\uC774 \uB2E8\uACC4\uC758 \uBAA8\uB4E0 \uD3B8",
      "If an episode fails": "\uD3B8\uC774 \uC2E4\uD328\uD558\uBA74",
      "Stop at the first failure": "\uCC98\uC74C \uC2E4\uD328\uC5D0\uC11C \uBA48\uCDA4",
      "Skip the failed episode and go on": "\uC2E4\uD328\uD55C \uD3B8\uC740 \uAC74\uB108\uB6F0\uACE0 \uACC4\uC18D",
      "Generate the ticked clips": "\uCCB4\uD06C\uD55C \uD074\uB9BD \uC0DD\uC131",
      "with new seeds": "\uC0C8 \uC2DC\uB4DC\uB85C",
      "Tick all clips": "\uD074\uB9BD \uC804\uCCB4 \uC120\uD0DD",
      "Clips without a result": "\uACB0\uACFC \uC5C6\uB294 \uD074\uB9BD",
      Batch: "\uBC30\uCE58",
      skipped: "\uAC74\uB108\uB700",
      cancelled: "\uCDE8\uC18C\uB428",
      "Go back to this step": "\uC774 \uB2E8\uACC4\uB85C \uB418\uB3CC\uB9AC\uAE30",
      "You are looking at a step that is not the current one. Tell the crew below what to change, or go back to it.": "\uC9C0\uAE08 \uC9C4\uD589 \uC911\uC778 \uB2E8\uACC4\uAC00 \uC544\uB2CC \uACF3\uC744 \uBCF4\uACE0 \uC788\uC2B5\uB2C8\uB2E4. \uACE0\uCE60 \uAC83\uC740 \uC544\uB798\uC5D0 \uB9D0\uB85C \uC9C0\uC2DC\uD558\uAC70\uB098, \uC774 \uB2E8\uACC4\uB85C \uB418\uB3CC\uB9AC\uC138\uC694.",
      "Generate these now? Generating uses the GPU and takes time.": "\uC774\uAC83\uB4E4\uC744 \uC9C0\uAE08 \uC0DD\uC131\uD560\uAE4C\uC694? \uC0DD\uC131\uC740 GPU\uB97C \uC4F0\uACE0 \uC2DC\uAC04\uC774 \uAC78\uB9BD\uB2C8\uB2E4.",
      " ep": "\uD654",
      "This episode is not at the generate step.": "\uC774 \uD3B8\uC740 \uC0DD\uC131 \uB2E8\uACC4\uAC00 \uC544\uB2D9\uB2C8\uB2E4.",
      // cast follows, choosing images, generating
      Cast: "\uCD9C\uC5F0\uC9C4",
      "Choose the image": "\uC774\uBBF8\uC9C0 \uACE0\uB974\uAE30",
      Gallery: "\uAC24\uB7EC\uB9AC",
      "The Gallery is empty.": "\uAC24\uB7EC\uB9AC\uAC00 \uBE44\uC5B4 \uC788\uC2B5\uB2C8\uB2E4.",
      "Change image": "\uC774\uBBF8\uC9C0 \uBC14\uAFB8\uAE30",
      "Choose from Library / Gallery": "\uB77C\uC774\uBE0C\uB7EC\uB9AC / \uAC24\uB7EC\uB9AC\uC5D0\uC11C \uACE0\uB974\uAE30",
      "Reference images connected": "\uC5F0\uACB0\uD55C \uCC38\uC870 \uC774\uBBF8\uC9C0",
      files: "\uAC1C \uD30C\uC77C",
      "Not included": "\uD3EC\uD568\uD558\uC9C0 \uBABB\uD55C \uAC83",
      "How do you want to make this episode?": "\uC774 \uD3B8\uC744 \uC5B4\uB5BB\uAC8C \uB9CC\uB4E4\uAE4C\uC694?",
      Automatic: "\uC790\uB3D9",
      Manual: "\uC218\uB3D9",
      "The crew connects the cast images, generates every approved clip one after another, and shows the results here.": "\uC791\uC5C5\uD300\uC774 \uCD9C\uC5F0\uC9C4 \uC774\uBBF8\uC9C0\uB97C \uC54C\uC544\uC11C \uC5F0\uACB0\uD558\uACE0, \uC2B9\uC778\uB41C \uD074\uB9BD\uC744 \uCC28\uB840\uB85C \uC0DD\uC131\uD55C \uB4A4 \uACB0\uACFC\uB97C \uC5EC\uAE30\uC5D0 \uBCF4\uC5EC \uB4DC\uB9BD\uB2C8\uB2E4.",
      "You decide: open the episode in the Canvas, or take it as a file (ZIP) and make it yourself.": "\uC9C1\uC811 \uC815\uD569\uB2C8\uB2E4: \uC774 \uD3B8\uC744 \uCE94\uBC84\uC2A4\uC5D0\uC11C \uC5F4\uAC70\uB098, \uD30C\uC77C(ZIP)\uB85C \uBC1B\uC544\uC11C \uC9C1\uC811 \uC9C4\uD589\uD569\uB2C8\uB2E4.",
      "Switch to manual": "\uC218\uB3D9\uC73C\uB85C \uBC14\uAFB8\uAE30",
      "Switch to automatic": "\uC790\uB3D9\uC73C\uB85C \uBC14\uAFB8\uAE30",
      "Start generating": "\uC0DD\uC131 \uC2DC\uC791",
      "Take it as a file (ZIP)": "\uD30C\uC77C(ZIP)\uB85C \uBC1B\uAE30",
      "Before it starts you will be asked once. Generating uses the GPU and takes time; it stops at the first failure.": "\uC2DC\uC791\uD558\uAE30 \uC804\uC5D0 \uD55C \uBC88 \uBB3C\uC5B4\uBD05\uB2C8\uB2E4. \uC0DD\uC131\uC740 GPU\uB97C \uC4F0\uACE0 \uC2DC\uAC04\uC774 \uAC78\uB9AC\uBA70, \uCC98\uC74C \uC2E4\uD328\uD558\uBA74 \uBA48\uCDA5\uB2C8\uB2E4.",
      'Open the episode in the Canvas to run it there, or take it as a file. When you have results, press "Sync results".': '\uCE94\uBC84\uC2A4\uC5D0\uC11C \uC5F4\uC5B4 \uAC70\uAE30\uC11C \uC2E4\uD589\uD558\uAC70\uB098 \uD30C\uC77C\uB85C \uBC1B\uC73C\uC138\uC694. \uACB0\uACFC\uAC00 \uC0DD\uAE30\uBA74 "\uACB0\uACFC \uAC00\uC838\uC624\uAE30"\uB97C \uB204\uB974\uC138\uC694.',
      // brief
      "Per episode": "\uD3B8\uB2F9 \uAE38\uC774",
      "Total length": "\uC804\uCCB4 \uBD84\uB7C9",
      "Clips per episode": "\uD3B8\uB2F9 \uD074\uB9BD",
      "Aspect \xB7 resolution": "\uD654\uBA74 \uBE44\uC728 \xB7 \uD574\uC0C1\uB3C4",
      Rendering: "\uC0DD\uC131 \uBC29\uC2DD",
      "Picture size (MP)": "\uADF8\uB9BC \uD06C\uAE30 (MP)",
      Concept: "\uCEE8\uC149",
      "How one episode is cut": "\uD55C \uD3B8\uC740 \uC774\uB807\uAC8C \uB098\uB215\uB2C8\uB2E4",
      "Every episode is written as clips of this length, so each clip renders at the length the model handles best.": "\uBAA8\uB4E0 \uD3B8\uC740 \uC774 \uAE38\uC774\uC758 \uD074\uB9BD\uC73C\uB85C \uC501\uB2C8\uB2E4. \uD074\uB9BD\uB9C8\uB2E4 \uBAA8\uB378\uC774 \uAC00\uC7A5 \uC548\uC815\uC801\uC73C\uB85C \uB9CC\uB4DC\uB294 \uAE38\uC774\uAC00 \uB429\uB2C8\uB2E4.",
      "I decided these for you": "\uC81C\uAC00 \uC774\uB807\uAC8C \uC815\uD588\uC2B5\uB2C8\uB2E4",
      "Tell me in the chat if any of them is wrong.": "\uD2C0\uB9B0 \uAC83\uC774 \uC788\uC73C\uBA74 \uCC44\uD305\uC73C\uB85C \uB9D0\uC500\uD574 \uC8FC\uC138\uC694.",
      Title: "\uC81C\uBAA9",
      Genre: "\uC7A5\uB974",
      Tone: "\uBD84\uC704\uAE30",
      Picture: "\uD654\uBA74",
      Sound: "\uC74C\uD5A5",
      Music: "\uC74C\uC545",
      Dialogue: "\uB300\uC0AC",
      "Assumptions (tell me if wrong)": "\uAC00\uC815\uD55C \uAC83 (\uD2C0\uB9AC\uBA74 \uB9D0\uD574 \uC8FC\uC138\uC694)",
      Continues: "\uC774\uC5B4\uC11C \uB9CC\uB4DC\uB294 \uC791\uD488",
      // casting
      "Actors, locations and props are cast first; the story is written with them.": "\uBC30\uC6B0\xB7\uC7A5\uC18C\xB7\uC18C\uD488\uC744 \uBA3C\uC800 \uC12D\uC678\uD558\uACE0, \uADF8 \uC704\uC5D0\uC11C \uC774\uC57C\uAE30\uB97C \uC501\uB2C8\uB2E4.",
      "Make the cast images": "\uC12D\uC678 \uC774\uBBF8\uC9C0 \uB9CC\uB4E4\uAE30",
      "No image yet": "\uC544\uC9C1 \uC774\uBBF8\uC9C0 \uC5C6\uC74C",
      Actor: "\uBC30\uC6B0",
      Location: "\uC7A5\uC18C",
      Prop: "\uC18C\uD488",
      "look of": "\uC758\uC0C1/\uBAA8\uC2B5:",
      Asset: "\uC5D0\uC14B",
      Failed: "\uC2E4\uD328",
      "Every cast entry already has an image.": "\uBAA8\uB4E0 \uC12D\uC678 \uD56D\uBAA9\uC5D0 \uC774\uBBF8\uC9C0\uAC00 \uC774\uBBF8 \uC788\uC2B5\uB2C8\uB2E4.",
      "Make the cast images now? Generating uses the GPU and takes time.": "\uC12D\uC678 \uC774\uBBF8\uC9C0\uB97C \uC9C0\uAE08 \uB9CC\uB4E4\uAE4C\uC694? \uC0DD\uC131\uC740 GPU\uB97C \uC4F0\uACE0 \uC2DC\uAC04\uC774 \uAC78\uB9BD\uB2C8\uB2E4.",
      "Cancelled.": "\uCDE8\uC18C\uD588\uC2B5\uB2C8\uB2E4.",
      // canvas
      "The episode is set up as a canvas": "\uC774 \uD3B8\uC744 \uCE94\uBC84\uC2A4\uB85C \uAD6C\uC131\uD588\uC2B5\uB2C8\uB2E4",
      "with the shared 7+1 card": "\uACF5\uC6A9 7+1 \uCE74\uB4DC \uD3EC\uD568",
      "The canvas is being built\u2026": "\uCE94\uBC84\uC2A4\uB97C \uAD6C\uC131\uD558\uB294 \uC911\u2026",
      // side menu
      "Director projects": "\uB514\uB809\uD130 \uD504\uB85C\uC81D\uD2B8",
      'Start a new project by writing in the chat. To continue an earlier one, name it: "\u20261\uD3B8\uC5D0 \uC774\uC5B4\uC11C 2\uD3B8\uC744 \uB9CC\uB4E4\uC790".': '\uC0C8 \uD504\uB85C\uC81D\uD2B8\uB294 \uCC44\uD305\uCC3D\uC5D0 \uC4F0\uBA74 \uC2DC\uC791\uB429\uB2C8\uB2E4. \uC774\uC804 \uC791\uD488\uC5D0 \uC774\uC5B4 \uB9CC\uB4E4\uB824\uBA74 \uC774\uB984\uC744 \uB9D0\uD558\uC138\uC694: "\u20261\uD3B8\uC5D0 \uC774\uC5B4\uC11C 2\uD3B8\uC744 \uB9CC\uB4E4\uC790".',
      // casting is one description, the scenario names the cast and places of every episode, per-clip check, final review
      "Edit description": "\uC124\uBA85 \uACE0\uCE58\uAE30",
      "This text is the source. A prompt for the chosen image model is written from it; check that prompt before the image is made.": "\uC774 \uAE00\uC774 \uC6D0\uBCF8\uC785\uB2C8\uB2E4. \uACE0\uB978 \uC774\uBBF8\uC9C0 \uBAA8\uB378\uC5D0 \uB9DE\uB294 \uD504\uB86C\uD504\uD2B8\uB97C \uC774 \uAE00\uC5D0\uC11C \uB9CC\uB4E4\uACE0, \uD655\uC778\uD55C \uB4A4 \uC774\uBBF8\uC9C0\uB97C \uB9CC\uB4ED\uB2C8\uB2E4.",
      // casting: the prompt is written (in the model's format) and checked BEFORE any image is made
      "Image prompt": "\uC774\uBBF8\uC9C0 \uD504\uB86C\uD504\uD2B8",
      "No prompt yet": "\uD504\uB86C\uD504\uD2B8 \uC5C6\uC74C",
      "Check this prompt": "\uC774 \uD504\uB86C\uD504\uD2B8 \uD655\uC778",
      Checked: "\uD655\uC778\uB428",
      Writing: "\uC791\uC131 \uC911",
      "Write the image prompt": "\uC774\uBBF8\uC9C0 \uD504\uB86C\uD504\uD2B8 \uB9CC\uB4E4\uAE30",
      "Write the prompt again": "\uD504\uB86C\uD504\uD2B8 \uB2E4\uC2DC \uB9CC\uB4E4\uAE30",
      "Write all prompts": "\uD504\uB86C\uD504\uD2B8 \uC804\uCCB4 \uB9CC\uB4E4\uAE30",
      "Prompt format": "\uD504\uB86C\uD504\uD2B8 \uD615\uC2DD",
      "Prompts checked": "\uD504\uB86C\uD504\uD2B8 \uD655\uC778",
      "written for another model": "\uB2E4\uB978 \uBAA8\uB378\uC6A9\uC73C\uB85C \uC791\uC131\uB428",
      "Write the prompt for this image model first. The image is made only from a prompt you have checked.": "\uBA3C\uC800 \uC774 \uC774\uBBF8\uC9C0 \uBAA8\uB378\uC5D0 \uB9DE\uB294 \uD504\uB86C\uD504\uD2B8\uB97C \uB9CC\uB4DC\uC138\uC694. \uD655\uC778\uD55C \uD504\uB86C\uD504\uD2B8\uB85C\uB9CC \uC774\uBBF8\uC9C0\uB97C \uB9CC\uB4ED\uB2C8\uB2E4.",
      "Use the description as it is": "\uC124\uBA85 \uADF8\uB300\uB85C \uC4F0\uAE30",
      "Send the description to the image model as it is, without the LLM step": "LLM \uB2E8\uACC4 \uC5C6\uC774 \uC124\uBA85\uC744 \uADF8\uB300\uB85C \uC774\uBBF8\uC9C0 \uBAA8\uB378\uC5D0 \uBCF4\uB0C5\uB2C8\uB2E4",
      "Make and check the image prompt first": "\uC774\uBBF8\uC9C0 \uD504\uB86C\uD504\uD2B8\uB97C \uBA3C\uC800 \uB9CC\uB4E4\uACE0 \uD655\uC778\uD558\uC138\uC694",
      "Check every prompt first: the image is made only from a checked prompt.": "\uBAA8\uB4E0 \uD504\uB86C\uD504\uD2B8\uB97C \uBA3C\uC800 \uD655\uC778\uD558\uC138\uC694. \uD655\uC778\uD55C \uD504\uB86C\uD504\uD2B8\uB85C\uB9CC \uC774\uBBF8\uC9C0\uB97C \uB9CC\uB4ED\uB2C8\uB2E4.",
      "The order is: check the card, write the prompt for this image model, check the prompt, then make the image. A checked prompt is sent to the model as it is (no second rewrite).": "\uC21C\uC11C: \uCE74\uB4DC \uB0B4\uC6A9 \uD655\uC778 \u2192 \uC774\uBBF8\uC9C0 \uBAA8\uB378\uC6A9 \uD504\uB86C\uD504\uD2B8 \uB9CC\uB4E4\uAE30 \u2192 \uD504\uB86C\uD504\uD2B8 \uD655\uC778 \u2192 \uC774\uBBF8\uC9C0 \uB9CC\uB4E4\uAE30. \uD655\uC778\uD55C \uD504\uB86C\uD504\uD2B8\uB294 \uB2E4\uC2DC \uACE0\uCE58\uC9C0 \uC54A\uACE0 \uADF8\uB300\uB85C \uBAA8\uB378\uC5D0 \uBCF4\uB0C5\uB2C8\uB2E4.",
      "Write the prompts for all of them? The LLM writes one prompt per entry.": "\uD504\uB86C\uD504\uD2B8\uB97C \uBAA8\uB450 \uB9CC\uB4E4\uAE4C\uC694? \uD56D\uBAA9\uB9C8\uB2E4 LLM\uC774 \uD504\uB86C\uD504\uD2B8\uB97C \uD558\uB098\uC529 \uC501\uB2C8\uB2E4.",
      "Every prompt is written.": "\uBAA8\uB4E0 \uD504\uB86C\uD504\uD2B8\uAC00 \uC791\uC131\uB418\uC5B4 \uC788\uC2B5\uB2C8\uB2E4.",
      "Open the casting canvas": "\uCE90\uC2A4\uD305 \uCE94\uBC84\uC2A4 \uC5F4\uAE30",
      "Look at the cast cards in the Canvas, change a card's model and run it there. The canvas is temporary: it goes away when the casting is approved.": "\uCE94\uBC84\uC2A4\uC5D0\uC11C \uC12D\uC678 \uCE74\uB4DC\uB97C \uBCF4\uACE0, \uCE74\uB4DC\uB9C8\uB2E4 \uBAA8\uB378\uC744 \uBC14\uAFD4 \uC2E4\uD589\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uC784\uC2DC \uCE94\uBC84\uC2A4\uB77C \uCE90\uC2A4\uD305\uC744 \uC2B9\uC778\uD558\uBA74 \uC5C6\uC5B4\uC9D1\uB2C8\uB2E4.",
      "No cast yet": "\uC778\uBB3C\xB7\uC18C\uD488 \uC5C6\uC74C",
      "No place yet": "\uC7A5\uC18C \uC5C6\uC74C",
      "Generate & check": "\uC0DD\uC131\xB7\uD655\uC778",
      "Final review": "\uCD5C\uC885 \uAC80\uD1A0",
      "Passed": "\uD569\uACA9",
      "Pass": "\uD569\uACA9",
      "Left out": "\uC81C\uC678",
      "In the joined video": "\uD569\uCE5C \uC601\uC0C1\uC5D0 \uB123\uAE30",
      "The clip is good: it can be joined": "\uC774 \uD074\uB9BD\uC774 \uC88B\uC2B5\uB2C8\uB2E4: \uD569\uCE60 \uC218 \uC788\uC2B5\uB2C8\uB2E4",
      "Every clip that stays in the video must be passed first.": "\uC601\uC0C1\uC5D0 \uB0A8\uB294 \uD074\uB9BD\uC740 \uBAA8\uB450 \uBA3C\uC800 \uD569\uACA9\uC774\uC5B4\uC57C \uD569\uB2C8\uB2E4.",
      "clips are left out of the joined video.": "\uAC1C \uD074\uB9BD\uC740 \uD569\uCE5C \uC601\uC0C1\uC5D0\uC11C \uBE60\uC9D1\uB2C8\uB2E4.",
      "Make each clip, look at it and pass it (or make it again). Clips you do not want can be left out. Then join the passed clips; the joined video is checked in the next step.": "\uD074\uB9BD\uC744 \uB9CC\uB4E4\uACE0, \uD558\uB098\uC529 \uBCF4\uACE0 \uD569\uACA9\uC2DC\uD0A4\uAC70\uB098 \uB2E4\uC2DC \uB9CC\uB4DC\uC138\uC694. \uD544\uC694 \uC5C6\uB294 \uD074\uB9BD\uC740 \uBE84 \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uADF8\uB2E4\uC74C \uD569\uACA9\uD55C \uD074\uB9BD\uC744 \uD569\uCE58\uBA74, \uD569\uCE5C \uC601\uC0C1\uC740 \uB2E4\uC74C \uB2E8\uACC4\uC5D0\uC11C \uAC80\uD1A0\uD569\uB2C8\uB2E4.",
      "Pass all clips that have a result": "\uACB0\uACFC \uC788\uB294 \uD074\uB9BD \uBAA8\uB450 \uD569\uACA9",
      "Your verdict on the joined video": "\uD569\uCE5C \uC601\uC0C1 \uD310\uC815",
      'Watch the whole video. If something must change, tell the crew in the chat (for example: "make clip 3 darker", "leave out clip 5", "change the ending"): the clips that change go back to be generated again. If it is good, approve to finish this episode.': '\uC601\uC0C1 \uC804\uCCB4\uB97C \uBCF4\uC138\uC694. \uACE0\uCE60 \uACF3\uC774 \uC788\uC73C\uBA74 \uCC44\uD305\uC73C\uB85C \uC791\uC5C5\uD300\uC5D0\uAC8C \uB9D0\uD558\uC138\uC694(\uC608: "3\uBC88 \uD074\uB9BD\uC744 \uB354 \uC5B4\uB461\uAC8C", "5\uBC88 \uD074\uB9BD \uBE7C\uC918", "\uC5D4\uB529 \uBC14\uAFD4\uC918"). \uBC14\uB010 \uD074\uB9BD\uC740 \uB2E4\uC2DC \uC0DD\uC131\uD558\uB7EC \uB3CC\uC544\uAC11\uB2C8\uB2E4. \uC88B\uC73C\uBA74 \uC2B9\uC778\uD574\uC11C \uC774 \uD3B8\uC744 \uB05D\uB0C5\uB2C8\uB2E4.',
      "Back to the clips": "\uD074\uB9BD\uC73C\uB85C \uB3CC\uC544\uAC00\uAE30",
      "Clips in this video": "\uC774 \uC601\uC0C1\uC758 \uD074\uB9BD",
      "Leave at least one clip in the video.": "\uC601\uC0C1\uC5D0 \uB123\uC744 \uD074\uB9BD\uC774 \uD558\uB098\uB3C4 \uC5C6\uC2B5\uB2C8\uB2E4.",
      "s": "\uCD08",
      "thinking": "\uC0DD\uAC01 \uC911",
      "answering": "\uB2F5 \uC4F0\uB294 \uC911",
      "running": "\uCC98\uB9AC \uC911",
      "cut off": "\uC798\uB9BC",
      "Recent LLM calls": "\uCD5C\uADFC LLM \uD638\uCD9C",
      "Clear": "\uC9C0\uC6B0\uAE30",
      "Nothing yet. Every call of the crew is listed here with its size and speed.": "\uC544\uC9C1 \uC5C6\uC2B5\uB2C8\uB2E4. \uC791\uC5C5\uD300\uC774 LLM \uC744 \uBD80\uB97C \uB54C\uB9C8\uB2E4 \uC785\uB825\xB7\uCD9C\uB825 \uD06C\uAE30\uC640 \uC18D\uB3C4\uAC00 \uC5EC\uAE30\uC5D0 \uC313\uC785\uB2C8\uB2E4.",
      "Seconds": "\uCD08",
      "chars": "\uC790",
      "Token numbers are estimates from the characters unless the server reports its own.": "\uD1A0\uD070 \uC218\uB294 \uC11C\uBC84\uAC00 \uC54C\uB824 \uC8FC\uC9C0 \uC54A\uC73C\uBA74 \uAE00\uC790 \uC218\uB85C \uC5B4\uB9BC\uD55C \uAC12\uC785\uB2C8\uB2E4.",
      // the producer's own changes (cast / scenario / clips)
      "Name": "\uC774\uB984",
      "Remove this entry": "\uC774 \uD56D\uBAA9 \uBE7C\uAE30",
      "Remove this entry?": "\uC774 \uD56D\uBAA9\uC744 \uBE84\uAE4C\uC694? (\uD074\uB9BD\uACFC \uD3B8\uC5D0\uC11C\uB3C4 \uBE60\uC9D1\uB2C8\uB2E4)",
      "That name already exists.": "\uAC19\uC740 \uC774\uB984\uC774 \uC774\uBBF8 \uC788\uC2B5\uB2C8\uB2E4.",
      "Add a cast entry yourself": "\uC9C1\uC811 \uCD94\uAC00\uD558\uAE30",
      "Add a cast entry": "\uCE90\uC2A4\uD305 \uD56D\uBAA9 \uCD94\uAC00",
      "Describe how it looks": "\uBAA8\uC2B5\uC744 \uC124\uBA85\uD558\uC138\uC694",
      "Add": "\uCD94\uAC00",
      "Cancel": "\uCDE8\uC18C",
      "Story line": "\uC904\uAC70\uB9AC",
      "Take out": "\uBE7C\uAE30",
      "Add cast / place": "\uCD9C\uC5F0\uC790\xB7\uC7A5\uC18C \uCD94\uAC00",
      "Add a clip": "\uD074\uB9BD \uCD94\uAC00",
      "Delete this clip": "\uC774 \uD074\uB9BD \uC0AD\uC81C",
      "Delete this clip?": "\uC774 \uD074\uB9BD\uC744 \uC0AD\uC81C\uD560\uAE4C\uC694?",
      "Picture (for reading)": "\uD654\uBA74 (\uBCF4\uAE30\uC6A9)",
      "Picture (the model gets this, English)": "\uD654\uBA74 (\uBAA8\uB378 \uC785\uB825, \uC601\uC5B4)",
      // song step / finished video
      "New look": "\uC0C8 \uBAA8\uC2B5",
      "The same one with another costume, hair or look (a new entry)": "\uAC19\uC740 \uC778\uBB3C\xB7\uC7A5\uC18C\uC758 \uB2E4\uB978 \uC758\uC0C1\xB7\uBA38\uB9AC\xB7\uBD84\uC704\uAE30 (\uC0C8 \uD56D\uBAA9)",
      "Describe the new look (costume, hair, age, season \u2026)": "\uC0C8 \uBAA8\uC2B5\uC744 \uC124\uBA85\uD558\uC138\uC694 (\uC758\uC0C1, \uBA38\uB9AC, \uB098\uC774, \uACC4\uC808 \u2026)",
      "Other screen ratios": "\uB2E4\uB978 \uD654\uBA74\uBE44",
      "Make the same piece in more ratios (for example an ad as 16:9, 9:16 and 1:1). Each ratio gets its own canvas with the same prompts, cast images and seeds; you generate them in the Canvas.": "\uAC19\uC740 \uC791\uD488\uC744 \uB2E4\uB978 \uD654\uBA74\uBE44\uB85C\uB3C4 \uB9CC\uB4ED\uB2C8\uB2E4(\uC608: \uAD11\uACE0\uB97C 16:9, 9:16, 1:1\uB85C). \uD654\uBA74\uBE44\uB9C8\uB2E4 \uAC19\uC740 \uD504\uB86C\uD504\uD2B8\xB7\uCE90\uC2A4\uD2B8 \uC774\uBBF8\uC9C0\xB7\uC2DC\uB4DC\uC758 \uCE94\uBC84\uC2A4\uAC00 \uB530\uB85C \uB9CC\uB4E4\uC5B4\uC9C0\uACE0, \uC0DD\uC131\uC740 \uCE94\uBC84\uC2A4\uC5D0\uC11C \uD569\uB2C8\uB2E4.",
      "Make the canvases for the other ratios": "\uB2E4\uB978 \uD654\uBA74\uBE44 \uCE94\uBC84\uC2A4 \uB9CC\uB4E4\uAE30",
      "Canvases made": "\uB9CC\uB4E0 \uCE94\uBC84\uC2A4",
      "Narration": "\uB0B4\uB808\uC774\uC158",
      "Registered as an asset": "\uC5D0\uC14B\uC73C\uB85C \uB4F1\uB85D\uB428",
      "Register the song as an asset": "\uB178\uB798\uB97C \uC5D0\uC14B\uC73C\uB85C \uB4F1\uB85D",
      "Song": "\uB178\uB798",
      "Where does the song come from?": "\uB178\uB798\uB294 \uC5B4\uB514\uC11C \uAC00\uC838\uC62C\uAE4C\uC694?",
      "The music video is cut to the song: use your own song, or let the AI make one.": "\uBBA4\uC9C1\uBE44\uB514\uC624\uB294 \uB178\uB798\uC5D0 \uB9DE\uCDB0 \uB098\uB215\uB2C8\uB2E4. \uB0B4 \uB178\uB798\uB97C \uC4F0\uAC70\uB098 AI\uAC00 \uB9CC\uB4E4\uAC8C \uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.",
      "My own song": "\uB0B4 \uB178\uB798",
      "Upload a music file. The crew proposes its structure (intro, verse, chorus \u2026).": "\uC74C\uC545 \uD30C\uC77C\uC744 \uC62C\uB9AC\uBA74 \uC791\uC5C5\uD300\uC774 \uAD6C\uC870(\uC778\uD2B8\uB85C\xB7\uBC8C\uC2A4\xB7\uCF54\uB7EC\uC2A4\u2026)\uB97C \uC81C\uC548\uD569\uB2C8\uB2E4.",
      "Make with the AI": "AI\uB85C \uB9CC\uB4E4\uAE30",
      "The crew writes the style and lyrics, the music model makes the song.": "\uC791\uC5C5\uD300\uC774 \uC2A4\uD0C0\uC77C\uACFC \uAC00\uC0AC\uB97C \uC4F0\uACE0, \uC74C\uC545 \uBAA8\uB378\uC774 \uB178\uB798\uB97C \uB9CC\uB4ED\uB2C8\uB2E4.",
      'You can also say it in the chat: "use my own song" or "make the song with the AI".': '\uCC44\uD305\uC73C\uB85C \uB9D0\uD574\uB3C4 \uB429\uB2C8\uB2E4: "\uB0B4 \uB178\uB798\uB85C \uD560\uAC8C", "AI\uB85C \uB178\uB798 \uB9CC\uB4E4\uC5B4\uC918".',
      "Your song file": "\uB0B4 \uB178\uB798 \uD30C\uC77C",
      "Choose another file": "\uB2E4\uB978 \uD30C\uC77C \uACE0\uB974\uAE30",
      "Choose the song file": "\uB178\uB798 \uD30C\uC77C \uACE0\uB974\uAE30",
      "Ask the crew to propose the structure": "\uC791\uC5C5\uD300\uC5D0\uAC8C \uAD6C\uC870 \uC81C\uC548 \uBC1B\uAE30",
      "Make the song": "\uB178\uB798 \uB9CC\uB4E4\uAE30",
      "Music model": "\uC74C\uC545 \uBAA8\uB378",
      "Ask the crew to write the song": "\uC791\uC5C5\uD300\uC5D0\uAC8C \uB178\uB798 \uC4F0\uAC8C \uD558\uAE30",
      "Make another take": "\uB2E4\uB978 \uD14C\uC774\uD06C \uB9CC\uB4E4\uAE30",
      "No song came back.": "\uB178\uB798\uAC00 \uB3CC\uC544\uC624\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4.",
      "Style": "\uC2A4\uD0C0\uC77C",
      "Lyrics": "\uAC00\uC0AC",
      "The song": "\uB178\uB798",
      "Length (s)": "\uAE38\uC774(\uCD08)",
      "Language": "\uC5B8\uC5B4",
      "Uploaded": "\uC5C5\uB85C\uB4DC",
      "Take": "\uD14C\uC774\uD06C",
      "Use this take": "\uC774 \uD14C\uC774\uD06C \uC4F0\uAE30",
      "Sections of the song": "\uB178\uB798\uC758 \uAD6C\uAC04",
      "Which part of the song each clip covers": "\uD074\uB9BD\uC774 \uB9E1\uB294 \uB178\uB798 \uBD80\uBD84",
      "Clip": "\uD074\uB9BD",
      "Reset the sections to a typical song": "\uAD6C\uAC04\uC744 \uC77C\uBC18\uC801\uC778 \uB178\uB798 \uAD6C\uC870\uB85C \uB418\uB3CC\uB9AC\uAE30",
      "Choose an audio file (mp3, wav, flac, m4a, ogg).": "\uC624\uB514\uC624 \uD30C\uC77C(mp3, wav, flac, m4a, ogg)\uC744 \uACE0\uB974\uC138\uC694.",
      "The song could not be uploaded.": "\uB178\uB798\uB97C \uC62C\uB9AC\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4.",
      'Choose "Make with the AI" first.': '\uBA3C\uC800 "AI\uB85C \uB9CC\uB4E4\uAE30"\uB97C \uACE0\uB974\uC138\uC694.',
      "The song needs a style and lyrics first. Ask the crew to write them, or type them.": "\uBA3C\uC800 \uC2A4\uD0C0\uC77C\uACFC \uAC00\uC0AC\uAC00 \uD544\uC694\uD569\uB2C8\uB2E4. \uC791\uC5C5\uD300\uC5D0\uAC8C \uC4F0\uAC8C \uD558\uAC70\uB098 \uC9C1\uC811 \uC785\uB825\uD558\uC138\uC694.",
      "Make the song now? Generating uses the GPU and takes time.": "\uC9C0\uAE08 \uB178\uB798\uB97C \uB9CC\uB4E4\uAE4C\uC694? \uC0DD\uC131\uC740 GPU\uB97C \uC4F0\uACE0 \uC2DC\uAC04\uC774 \uAC78\uB9BD\uB2C8\uB2E4.",
      "Every clip needs a result before the clips can be joined.": "\uD074\uB9BD\uC744 \uD569\uCE58\uB824\uBA74 \uBAA8\uB4E0 \uD074\uB9BD\uC5D0 \uACB0\uACFC\uAC00 \uC788\uC5B4\uC57C \uD569\uB2C8\uB2E4.",
      'The canvas has no card for the finished episode (Video Stitch). Press "Update Canvers canvas".': '\uCE94\uBC84\uC2A4\uC5D0 \uC644\uC131\uBCF8 \uCE74\uB4DC(\uC601\uC0C1 \uC2A4\uD2F0\uCE58)\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4. "Canvers \uCE94\uBC84\uC2A4 \uAC31\uC2E0"\uC744 \uB204\uB974\uC138\uC694.',
      "Join the clips into one video now?": "\uC9C0\uAE08 \uD074\uB9BD\uC744 \uD55C \uC601\uC0C1\uC73C\uB85C \uD569\uCE60\uAE4C\uC694?",
      "Finished video (clips joined + the song)": "\uC644\uC131 \uC601\uC0C1 (\uD074\uB9BD \uD569\uCE58\uAE30 + \uB178\uB798)",
      "Finished video (clips joined)": "\uC644\uC131 \uC601\uC0C1 (\uD074\uB9BD \uD569\uCE58\uAE30)",
      "Join the clips again": "\uD074\uB9BD \uB2E4\uC2DC \uD569\uCE58\uAE30",
      "Join the clips and add the song": "\uD074\uB9BD\uC744 \uD569\uCE58\uACE0 \uB178\uB798 \uB123\uAE30",
      "Join the clips": "\uD074\uB9BD \uD569\uCE58\uAE30",
      "No finished video came back.": "\uC644\uC131 \uC601\uC0C1\uC774 \uB3CC\uC544\uC624\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4.",
      "There is no song yet: the clips are joined without it.": "\uC544\uC9C1 \uB178\uB798\uAC00 \uC5C6\uC5B4 \uB178\uB798 \uC5C6\uC774 \uD569\uCCD0\uC9D1\uB2C8\uB2E4.",
      // cast image viewer
      "Click to enlarge": "\uD074\uB9AD\uD558\uBA74 \uD06C\uAC8C \uBCF4\uAE30",
      "Previous cast": "\uC774\uC804 \uCE90\uC2A4\uD305",
      "Next cast": "\uB2E4\uC74C \uCE90\uC2A4\uD305",
      "Close viewer": "\uB2EB\uAE30",
      // cast again, deleting a card, the chat width
      Delete: "\uC0AD\uC81C",
      "Delete this cast entry": "\uC774 \uCE90\uC2A4\uD305 \uD56D\uBAA9 \uC0AD\uC81C",
      "Cast again": "\uB2E4\uC2DC \uCE90\uC2A4\uD305",
      "What to cast again": "\uB2E4\uC2DC \uCE90\uC2A4\uD305\uD560 \uB300\uC0C1",
      "All of them": "\uC804\uCCB4",
      "There is nothing to cast again.": "\uB2E4\uC2DC \uCE90\uC2A4\uD305\uD560 \uD56D\uBAA9\uC774 \uC5C6\uC2B5\uB2C8\uB2E4.",
      "Cast these again? The entries and their images are replaced, and the casting has to be approved again.": "\uC774 \uD56D\uBAA9\uB4E4\uC744 \uB2E4\uC2DC \uCE90\uC2A4\uD305\uD560\uAE4C\uC694? \uAE30\uC874 \uD56D\uBAA9\uACFC \uC774\uBBF8\uC9C0\uAC00 \uBC14\uB00C\uACE0, \uCE90\uC2A4\uD305\uC744 \uB2E4\uC2DC \uC2B9\uC778\uD574\uC57C \uD569\uB2C8\uB2E4.",
      "images will be replaced": "\uAC1C\uC758 \uC774\uBBF8\uC9C0\uAC00 \uBC14\uB01D\uB2C8\uB2E4",
      "The old entries of that kind and their images are replaced. The casting has to be approved again, and the story continues from the new cast.": "\uADF8 \uC885\uB958\uC758 \uAE30\uC874 \uD56D\uBAA9\uACFC \uC774\uBBF8\uC9C0\uAC00 \uC0C8\uAC83\uC73C\uB85C \uBC14\uB01D\uB2C8\uB2E4. \uCE90\uC2A4\uD305\uC744 \uB2E4\uC2DC \uC2B9\uC778\uD574\uC57C \uD558\uBA70, \uC774\uD6C4 \uC774\uC57C\uAE30\uB294 \uC0C8 \uCE90\uC2A4\uD305\uC73C\uB85C \uC774\uC5B4\uC9D1\uB2C8\uB2E4.",
      "Drag to change the width of the chat": "\uB04C\uC5B4\uC11C \uCC44\uD305\uCC3D \uD3ED \uC870\uC808",
      "Double-click to reset": "\uB450 \uBC88 \uD074\uB9AD\uD558\uBA74 \uAE30\uBCF8 \uD3ED",
      // canvas step: the per-clip video prompts the producer reviews and edits
      "Video prompts": "\uC601\uC0C1 \uD504\uB86C\uD3EC\uD2B8",
      "Video prompt of clip": "\uD074\uB9BD\uC758 \uC601\uC0C1 \uD504\uB86C\uD3EC\uD2B8",
      edited: "\uC218\uC815\uB428",
      Original: "\uC6D0\uBCF8",
      "Restore the original": "\uC6D0\uB798 \uAE00\uC790\uB85C \uB418\uB3CC\uB9AC\uAE30",
      "Reset all prompts": "\uD504\uB86C\uD3EC\uD2B8 \uC804\uCCB4 \uB418\uB3CC\uB9AC\uAE30",
      "Reset the edited prompts back to the original?": "\uC218\uC815\uD55C \uD504\uB86C\uD3EC\uD2B8\uB97C \uC6D0\uB798 \uAE00\uC790\uB85C \uB418\uB3CC\uB9B4\uAE4C\uC694?",
      'This is the text each video generator card gets. Review and fix the clips below; "Open in Canvas" puts them all on the canvas prompt cards, and your settings in the canvas are kept.': '\uAC01 \uC601\uC0C1 \uC0DD\uC131 \uCE74\uB4DC\uAC00 \uBC1B\uB294 \uD14D\uC2A4\uD2B8\uC785\uB2C8\uB2E4. \uC544\uB798 \uD074\uB9BD\uB4E4\uC744 \uAC80\uD1A0\uD558\uACE0 \uACE0\uCE5C \uB4A4 "\uCE94\uBC84\uC2A4\uC5D0\uC11C \uC5F4\uAE30"\uB97C \uB204\uB974\uBA74 \uC804\uBD80 \uCE94\uBC84\uC2A4 \uD504\uB86C\uD3EC\uD2B8 \uCE74\uB4DC\uC5D0 \uC801\uC6A9\uB429\uB2C8\uB2E4(\uCE94\uBC84\uC2A4\uC5D0\uC11C \uBC14\uAFBC \uC124\uC815\uC740 \uC720\uC9C0\uB429\uB2C8\uB2E4).',
      'Review and fix the prompts below; "Verify the generation canvas" puts them all on the canvas prompt cards, and your settings in the canvas are kept.': '\uC544\uB798 \uD504\uB86C\uD3EC\uD2B8\uB97C \uAC80\uD1A0\uD558\uACE0 \uACE0\uCE5C \uB4A4 "\uC0DD\uC131\uC6A9 \uCE94\uBC84\uC2A4 \uD655\uC778"\uC744 \uB204\uB974\uBA74 \uC804\uBD80 \uCE94\uBC84\uC2A4 \uD504\uB86C\uD3EC\uD2B8 \uCE74\uB4DC\uC5D0 \uC801\uC6A9\uB429\uB2C8\uB2E4(\uCE94\uBC84\uC2A4\uC5D0\uC11C \uBC14\uAFBC \uC124\uC815\uC740 \uC720\uC9C0\uB429\uB2C8\uB2E4).',
      "Verify the generation canvas": "\uC0DD\uC131\uC6A9 \uCE94\uBC84\uC2A4 \uD655\uC778",
      "Prompts & check": "\uD504\uB86C\uD3EC\uD2B8 \uC0DD\uC131 \uBC0F \uD655\uC778",
      "Put the edited prompts on the canvas prompt cards and open the canvas. Your settings in the canvas are kept, and nothing runs by itself.": "\uC218\uC815\uD55C \uD504\uB86C\uD3EC\uD2B8\uB97C \uCE94\uBC84\uC2A4 \uD504\uB86C\uD3EC\uD2B8 \uCE74\uB4DC\uC5D0 \uC801\uC6A9\uD558\uACE0 \uCE94\uBC84\uC2A4\uB97C \uC5FD\uB2C8\uB2E4. \uCE94\uBC84\uC2A4\uC5D0\uC11C \uBC14\uAFBC \uC124\uC815\uC740 \uC720\uC9C0\uB429\uB2C8\uB2E4. \uC790\uB3D9 \uC2E4\uD589\uC740 \uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.",
      "Apply to the canvas prompt cards": "\uCE94\uBC84\uC2A4 \uD504\uB86C\uD3EC\uD2B8 \uCE74\uB4DC\uC5D0 \uC801\uC6A9",
      "Put the prompts on the canvas prompt cards so the next generation uses them.": "\uD504\uB86C\uD3EC\uD2B8\uB97C \uCE94\uBC84\uC2A4 \uD504\uB86C\uD3EC\uD2B8 \uCE74\uB4DC\uC5D0 \uBC18\uC601\uD574 \uB2E4\uC74C \uC0DD\uC131\uC5D0\uC11C \uC774 \uAE00\uC744 \uC4F0\uAC8C \uD569\uB2C8\uB2E4.",
      "Applied to the canvas prompt cards: the next generation uses these texts.": "\uCE94\uBC84\uC2A4 \uD504\uB86C\uD3EC\uD2B8 \uCE74\uB4DC\uC5D0 \uBC18\uC601\uD588\uC2B5\uB2C8\uB2E4. \uB2E4\uC74C \uC0DD\uC131\uC740 \uC218\uC815\uB41C \uAE00\uC744 \uC0AC\uC6A9\uD569\uB2C8\uB2E4.",
      // the crew failed: the model's original answer, shown and downloadable
      "The model's original answer": "\uBAA8\uB378\uC774 \uBCF4\uB0B8 \uC6D0\uBB38 \uB2F5\uBCC0",
      "Download the answer": "\uB2F5\uBCC0 \uB2E4\uC6B4\uB85C\uB4DC",
      "Add the missing episodes": "\uBE60\uC9C4 \uD3B8 \uCD94\uAC00",
      "The crew did not write these; add a blank row and fill it yourself": "\uC791\uC5C5\uD300\uC774 \uC4F0\uC9C0 \uC54A\uC740 \uD3B8\uC785\uB2C8\uB2E4. \uBE48 \uC904\uC744 \uCD94\uAC00\uD574 \uC9C1\uC811 \uCC44\uC6CC \uBCF4\uC138\uC694",
      "Clip description": "\uD074\uB9BD \uC124\uBA85",
      "Shot description": "\uC0F7 \uC124\uBA85",
      "Generating prompt": "\uD504\uB86C\uD3EC\uD2B8 \uC0DD\uC131\uC911",
      Waiting: "\uB300\uAE30 \uC911",
      generated: "\uC0DD\uC131\uB428",
      "Generating the official H3 prompt of each clip one by one\u2026": "\uD074\uB9BD\uBCC4 \uACF5\uC2DD H3 \uD504\uB86C\uD3EC\uD2B8\uB97C \uD558\uB098\uC529 \uC0DD\uC131 \uC911\uC785\uB2C8\uB2E4\u2026",
      // Director <-> canvas pairs
      "Stop generating": "\uC0DD\uC131 \uC815\uC9C0",
      "A Director project is open and not saved yet. Continue it there, or save it first.": "\uC800\uC7A5 \uC548 \uB41C \uB514\uB809\uD130 \uD504\uB85C\uC81D\uD2B8\uAC00 \uC5F4\uB824 \uC788\uC2B5\uB2C8\uB2E4. \uAC70\uAE30\uC11C \uC774\uC5B4\uC11C \uD558\uAC70\uB098 \uBA3C\uC800 \uC800\uC7A5\uD574 \uC8FC\uC138\uC694.",
      "If your first sentence asks for a canvas, it opens the canvas; if it asks for a drama, ad, music video or other production, it opens the Director.": "\uCCAB \uBB38\uC7A5\uC774 \uCE94\uBC84\uC2A4\uB97C \uB9CC\uB4E4\uC5B4 \uB2EC\uB77C\uB294 \uB9D0\uC774\uBA74 \uCE94\uBC84\uC2A4\uB85C, \uB4DC\uB77C\uB9C8\xB7\uAD11\uACE0\xB7\uBBA4\uC9C1\uBE44\uB514\uC624 \uAC19\uC740 \uC791\uD488 \uC81C\uC791\uC774\uBA74 \uB514\uB809\uD130\uB85C \uBC14\uB85C \uC5F4\uB9BD\uB2C8\uB2E4.",
      "Connection & language": "\uC5F0\uACB0 \xB7 \uC5B8\uC5B4",
      "Output & legacy": "\uCD9C\uB825 \xB7 \uC61B \uD328\uB110",
      "Set separately": "\uB530\uB85C \uC124\uC815",
      "Same as": "\uAC19\uAC8C \uC0AC\uC6A9:",
      "Brief LLM": "\uBE0C\uB9AC\uD504 LLM",
      "Vision LLM": "\uC774\uBBF8\uC9C0 \uC124\uBA85 LLM",
      'Uses the same settings as the chosen LLM. Choose "Set separately" to give this one its own backend / model.': '\uC120\uD0DD\uD55C LLM\uACFC \uAC19\uC740 \uC124\uC815\uC744 \uC0AC\uC6A9\uD569\uB2C8\uB2E4. \uC774 \uD56D\uBAA9\uB9CC \uB530\uB85C \uC4F0\uB824\uBA74 "\uB530\uB85C \uC124\uC815"\uC744 \uACE0\uB974\uC138\uC694.',
      "Translation test": "\uBC88\uC5ED \uC2DC\uD5D8",
      "Projects": "\uD504\uB85C\uC81D\uD2B8",
      "Has content": "\uB0B4\uC6A9 \uC788\uC74C",
      "Canvas name": "\uCE94\uBC84\uC2A4 \uC774\uB984",
      "Make a copy": "\uBCF5\uC81C",
      "Send to": "\uBCF4\uB0BC \uD504\uB85C\uC81D\uD2B8",
      "Copy": "\uBCF5\uC0AC",
      "Move": "\uC774\uB3D9",
      "Rename": "\uC774\uB984 \uBCC0\uACBD",
      "results": "\uACB0\uACFC",
      "There is no open project yet. It is made automatically when you create something, or press New project.": "\uC5F4\uB9B0 \uD504\uB85C\uC81D\uD2B8\uAC00 \uC544\uC9C1 \uC5C6\uC2B5\uB2C8\uB2E4. \uBB34\uC5B8\uAC00 \uB9CC\uB4E4\uBA74 \uC790\uB3D9\uC73C\uB85C \uB9CC\uB4E4\uC5B4\uC9C0\uACE0, [\uC0C8 \uD504\uB85C\uC81D\uD2B8]\uB85C \uC9C1\uC811 \uB9CC\uB4E4 \uC218\uB3C4 \uC788\uC2B5\uB2C8\uB2E4.",
      "No projects yet.": "\uC800\uC7A5\uB41C \uD504\uB85C\uC81D\uD2B8\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4.",
      "Canvases made by the Director belong to it and go with it.": "\uB514\uB809\uD130\uAC00 \uB9CC\uB4E0 \uCE94\uBC84\uC2A4\uB294 \uB514\uB809\uD130\uC5D0 \uC18D\uD574\uC11C \uD568\uAED8 \uC6C0\uC9C1\uC785\uB2C8\uB2E4.",
      "has unsaved changes. Continue?": "\uC800\uC7A5 \uC548 \uB41C \uB0B4\uC6A9\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uACC4\uC18D\uD560\uAE4C\uC694?",
      "Nothing to copy yet.": "\uC544\uC9C1 \uBCF5\uC81C\uD560 \uB0B4\uC6A9\uC774 \uC5C6\uC2B5\uB2C8\uB2E4.",
      "Name of the copy": "\uBCF5\uC81C\uBCF8 \uC774\uB984",
      "Copied as": "\uBCF5\uC81C\uB428",
      "Could not copy": "\uBCF5\uC81C\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4",
      "Not a project file.": "\uD504\uB85C\uC81D\uD2B8 \uD30C\uC77C\uC774 \uC544\uB2D9\uB2C8\uB2E4.",
      "already has a Director project. Add this one next to it (the old one stays as a file)?": "\uC5D0 \uC774\uBBF8 \uB514\uB809\uD130 \uD504\uB85C\uC81D\uD2B8\uAC00 \uC788\uC2B5\uB2C8\uB2E4. \uC774\uCABD \uAC83\uC73C\uB85C \uBC14\uAFC0\uAE4C\uC694? (\uAE30\uC874 \uAC83\uC740 \uD30C\uC77C\uB85C \uB0A8\uC2B5\uB2C8\uB2E4)",
      "Sent to": "\uBCF4\uB0C8\uC2B5\uB2C8\uB2E4",
      "Could not send": "\uBCF4\uB0B4\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4",
      "Remove from this project": "\uC774 \uD504\uB85C\uC81D\uD2B8\uC5D0\uC11C \uC9C0\uC6C0",
      "This cannot be undone.": "\uB418\uB3CC\uB9B4 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.",
      "the Director project and its canvases": "\uB514\uB809\uD130 \uD504\uB85C\uC81D\uD2B8\uC640 \uADF8 \uCE94\uBC84\uC2A4",
      "all canvases": "\uBAA8\uB4E0 \uCE94\uBC84\uC2A4",
      "the Simple feed": "\uC2EC\uD50C \uC791\uC5C5 \uBAA9\uB85D",
      "Delete this project with everything in it (Director project, canvases, Simple feed)?": "\uC774 \uD504\uB85C\uC81D\uD2B8\uB97C \uC548\uC5D0 \uB4E0 \uAC83(\uB514\uB809\uD130 \uD504\uB85C\uC81D\uD2B8, \uCE94\uBC84\uC2A4, \uC2EC\uD50C \uC791\uC5C5)\uAE4C\uC9C0 \uBAA8\uB450 \uC0AD\uC81C\uD560\uAE4C\uC694?",
      "Tidy up": "\uC815\uB9AC\uD558\uAE30",
      "A generation is running. Wait until it is done, or stop it.": "\uC0DD\uC131\uC774 \uC9C4\uD589 \uC911\uC785\uB2C8\uB2E4. \uB05D\uB09C \uB4A4\uC5D0, \uB610\uB294 \uC911\uC9C0\uD55C \uB4A4\uC5D0 \uC804\uD658\uD558\uC138\uC694.",
      Paste: "\uBD99\uC5EC\uB123\uAE30",
      "Load": "\uBD88\uB7EC\uC624\uAE30",
      "This project is open.": "\uC774 \uD504\uB85C\uC81D\uD2B8\uAC00 \uC5F4\uB824 \uC788\uC2B5\uB2C8\uB2E4.",
      "the Director project (the canvas stays)": "\uB514\uB809\uD130 \uD504\uB85C\uC81D\uD2B8(\uCE94\uBC84\uC2A4\uB294 \uADF8\uB300\uB85C \uB0A8\uC2B5\uB2C8\uB2E4)",
      cards: "\uCE74\uB4DC",
      "Double-click to rename": "\uB354\uBE14\uD074\uB9AD\uC73C\uB85C \uC774\uB984 \uBCC0\uACBD",
      "Tidy up the cards so none overlap (the selected cards, or all of them)": "\uCE74\uB4DC\uAC00 \uACB9\uCE58\uC9C0 \uC54A\uAC8C \uC815\uB9AC\uD569\uB2C8\uB2E4(\uC120\uD0DD\uD55C \uCE74\uB4DC, \uC5C6\uC73C\uBA74 \uC804\uCCB4)",
      General: "\uC77C\uBC18",
      Vision: "\uC774\uBBF8\uC9C0 \uC124\uBA85",
      Translation: "\uBC88\uC5ED",
      "Joining the clips and adding the song\u2026 this can take a few minutes. Please wait.": "\uD074\uB9BD\uC744 \uD569\uCE58\uACE0 \uB178\uB798\uB97C \uC5B9\uB294 \uC911\uC785\uB2C8\uB2E4\u2026 \uBA87 \uBD84 \uAC78\uB9B4 \uC218 \uC788\uC5B4\uC694. \uC7A0\uC2DC\uB9CC \uAE30\uB2E4\uB824 \uC8FC\uC138\uC694.",
      "Joining the clips\u2026 this can take a few minutes. Please wait.": "\uD074\uB9BD\uC744 \uD569\uCE58\uB294 \uC911\uC785\uB2C8\uB2E4\u2026 \uBA87 \uBD84 \uAC78\uB9B4 \uC218 \uC788\uC5B4\uC694. \uC7A0\uC2DC\uB9CC \uAE30\uB2E4\uB824 \uC8FC\uC138\uC694.",
      "Joining\u2026": "\uD569\uCE58\uB294 \uC911\u2026",
      "This clip is being made. Save after it finishes.": "\uC774 \uD074\uB9BD\uC744 \uB9CC\uB4DC\uB294 \uC911\uC785\uB2C8\uB2E4. \uB05D\uB09C \uB4A4\uC5D0 \uC800\uC7A5\uD558\uC138\uC694.",
      "Cancel the clip that is being made and do not start the next ones.": "\uB9CC\uB4E4\uACE0 \uC788\uB294 \uD074\uB9BD\uC744 \uCDE8\uC18C\uD558\uACE0 \uB2E4\uC74C \uD074\uB9BD\uC740 \uC2DC\uC791\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.",
      "Different from the Director": "\uB514\uB809\uD130\uC640 \uB2E4\uB984",
      "Apply to the Director": "\uB514\uB809\uD130\uC5D0 \uC801\uC6A9",
      "The generation canvas is missing": "\uC0DD\uC131\uC6A9 \uCE94\uBC84\uC2A4\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4",
      "Make the generation canvas": "\uC0DD\uC131\uC6A9 \uCE94\uBC84\uC2A4 \uC0DD\uC131",
      "There is no canvas paired with this episode. Make the generation canvas to continue.": "\uC774 \uD3B8\uACFC \uC9DD\uC774 \uB418\uB294 \uCE94\uBC84\uC2A4\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4. \uACC4\uC18D\uD558\uB824\uBA74 \uC0DD\uC131\uC6A9 \uCE94\uBC84\uC2A4\uB97C \uB9CC\uB4E4\uC5B4 \uC8FC\uC138\uC694.",
      "The paired canvas of these episodes is missing (never made, or deleted in the Canvas):": "\uB2E4\uC74C \uD3B8\uC758 \uC9DD \uCE94\uBC84\uC2A4\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4(\uB9CC\uB4E0 \uC801\uC774 \uC5C6\uAC70\uB098 \uCE94\uBC84\uC2A4\uC5D0\uC11C \uC0AD\uC81C\uB428):",
      "Make the generation canvas now?": "\uC9C0\uAE08 \uC0DD\uC131\uC6A9 \uCE94\uBC84\uC2A4\uB97C \uB9CC\uB4E4\uAE4C\uC694?",
      "Open in Director": "\uB514\uB809\uD130\uC5D0\uC11C \uC5F4\uAE30",
      "No Director project": "\uB514\uB809\uD130 \uC9DD \uC5C6\uC74C",
      "This canvas has no Director project. A new Director project replaces it with a new canvas made for the Director (you are asked to save first).": "\uC774 \uCE94\uBC84\uC2A4\uC5D0\uB294 \uC9DD\uC774 \uB418\uB294 \uB514\uB809\uD130 \uD504\uB85C\uC81D\uD2B8\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4. \uB514\uB809\uD130\uC5D0\uC11C \uC0C8 \uD504\uB85C\uC81D\uD2B8\uB97C \uB9CC\uB4E4\uBA74 \uC774 \uCE94\uBC84\uC2A4\uB294 \uB514\uB809\uD130\uC6A9 \uC0C8 \uCE94\uBC84\uC2A4\uB85C \uBC14\uB01D\uB2C8\uB2E4(\uBA3C\uC800 \uC800\uC7A5\uD560\uC9C0 \uBB3C\uC5B4\uBD05\uB2C8\uB2E4).",
      "The open canvas has no Director project. A new Director project replaces it with a new canvas made for the Director.": "\uC5F4\uB824 \uC788\uB294 \uCE94\uBC84\uC2A4\uC5D0\uB294 \uC9DD\uC774 \uB418\uB294 \uB514\uB809\uD130 \uD504\uB85C\uC81D\uD2B8\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4. \uC0C8 \uB514\uB809\uD130 \uD504\uB85C\uC81D\uD2B8\uB97C \uB9CC\uB4E4\uBA74 \uC774 \uCE94\uBC84\uC2A4\uB294 \uB514\uB809\uD130\uC6A9 \uC0C8 \uCE94\uBC84\uC2A4\uB85C \uBC14\uB01D\uB2C8\uB2E4.",
      "Save this canvas first, then continue?": "\uC774 \uCE94\uBC84\uC2A4\uB97C \uBA3C\uC800 \uC800\uC7A5\uD558\uACE0 \uACC4\uC18D\uD560\uAE4C\uC694?",
      "This canvas belongs to a Director project that was replaced or renamed.": "\uC774 \uCE94\uBC84\uC2A4\uC758 \uB514\uB809\uD130 \uD504\uB85C\uC81D\uD2B8\uAC00 \uBC14\uB00C\uC5C8\uAC70\uB098 \uC774\uB984\uC774 \uB2EC\uB77C\uC84C\uC2B5\uB2C8\uB2E4.",
      "The Director project of this canvas could not be opened.": "\uC774 \uCE94\uBC84\uC2A4\uC758 \uB514\uB809\uD130 \uD504\uB85C\uC81D\uD2B8\uB97C \uC5F4 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.",
      "ComfyUI native \u2014 Generate Text details": "ComfyUI \uAE30\uBCF8 \u2014 Generate Text \uC0C1\uC138 \uC635\uC158",
      "MTP": "MTP",
      "Reset to defaults": "\uAE30\uBCF8\uAC12\uC73C\uB85C \uB418\uB3CC\uB9AC\uAE30",
      "Used by every tool that writes with ComfyUI Generate Text. Today the Prompt Enhance routes take the length, the temperature and the seed; the other options are kept for the Generate Text node (TextGenerateV2 when ComfyUI has it).": "ComfyUI Generate Text\uB85C \uAE00\uC744 \uC4F0\uB294 \uBAA8\uB4E0 \uAE30\uB2A5\uC774 \uD568\uAED8 \uC501\uB2C8\uB2E4. \uC9C0\uAE08 \uD504\uB86C\uD504\uD2B8 \uD5A5\uC0C1 \uACBD\uB85C\uAC00 \uBC1B\uB294 \uAC12\uC740 \uAE38\uC774\xB7\uC628\uB3C4\xB7\uC2DC\uB4DC\uC774\uACE0, \uB098\uBA38\uC9C0 \uC635\uC158\uC740 Generate Text \uB178\uB4DC(ComfyUI\uC5D0 \uC788\uC73C\uBA74 TextGenerateV2)\uC6A9\uC73C\uB85C \uC800\uC7A5\uD574 \uB461\uB2C8\uB2E4.",
      "Max length": "\uCD5C\uB300 \uAE38\uC774",
      "Sampling Mode": "\uC0D8\uD50C\uB9C1 \uBAA8\uB4DC",
      "Top K": "Top K",
      "Top P": "Top P",
      "Min P": "Min P",
      "Presence penalty": "\uC874\uC7AC \uD328\uB110\uD2F0",
      "Thinking (all LLM calls, every node)": "\uC0DD\uAC01 \uBAA8\uB4DC (\uBAA8\uB4E0 LLM \uD638\uCD9C, \uBAA8\uB4E0 \uB178\uB4DC)",
      "Off (answer at once)": "\uB054 (\uBC14\uB85C \uB2F5\uD568)",
      "On (model default)": "\uCF2C (\uBAA8\uB378 \uAE30\uBCF8\uAC12)",
      "Not saved. Try again in a moment.": "\uC800\uC7A5\uB418\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4. \uC7A0\uC2DC \uD6C4 \uB2E4\uC2DC \uC2DC\uB3C4\uD558\uC138\uC694.",
      "On (model default: {x})": "\uCF2C (\uBAA8\uB378 \uAE30\uBCF8\uAC12: {x})",
      "{x} (only {m})": "{x} ({m}\uB9CC \uAC00\uB2A5)",
      "{x} (not in this model: model default)": "{x} (\uC774 \uBAA8\uB378\uC5D0 \uC5C6\uC74C: \uBAA8\uB378 \uAE30\uBCF8\uAC12 \uC0AC\uC6A9)",
      "Off: the model answers at once. On: it reasons first - slower, and it needs more output tokens. The levels are the ones the chosen model offers; a model without the chosen level uses its own default. Used by every LLM call in every node. Some models cannot turn thinking off.": "\uB054: \uBC14\uB85C \uB2F5\uD569\uB2C8\uB2E4. \uCF2C: \uBA3C\uC800 \uC0DD\uAC01\uD55C \uB4A4 \uB2F5\uD574\uC11C \uB354 \uB290\uB9AC\uACE0 \uCD9C\uB825 \uD1A0\uD070\uC774 \uB354 \uD544\uC694\uD569\uB2C8\uB2E4. \uB2E8\uACC4\uB294 \uACE0\uB978 \uBAA8\uB378\uC774 \uC81C\uACF5\uD558\uB294 \uAC83\uB9CC \uB098\uC624\uACE0, \uADF8 \uB2E8\uACC4\uAC00 \uC5C6\uB294 \uBAA8\uB378\uC740 \uC790\uAE30 \uAE30\uBCF8\uAC12\uC744 \uC501\uB2C8\uB2E4. \uBAA8\uB4E0 \uB178\uB4DC\uC758 \uBAA8\uB4E0 LLM \uD638\uCD9C\uC5D0 \uC801\uC6A9\uB429\uB2C8\uB2E4. \uC0DD\uAC01\uC744 \uB04C \uC218 \uC5C6\uB294 \uBAA8\uB378\uB3C4 \uC788\uC2B5\uB2C8\uB2E4.",
      "Use default template": "\uAE30\uBCF8 \uD15C\uD50C\uB9BF \uC0AC\uC6A9"
    };
  }
});

// src/i18n.ts
function t(key) {
  return useLang.getState().lang === "ko" ? KO[key] ?? key : key;
}
var KO, read, report, useLang;
var init_i18n = __esm({
  "src/i18n.ts"() {
    "use strict";
    init_esm();
    init_i18n_cards();
    init_i18n_director();
    KO = {
      // chrome
      // Director mode
      "How generation is started": "\uC0DD\uC131\uC744 \uC2DC\uC791\uD558\uB294 \uBC29\uC2DD",
      Manual: "\uC218\uB3D9",
      "Approval required": "\uC2B9\uC778 \uD6C4 \uC2E4\uD589",
      "Step by step": "\uD55C \uB2E8\uACC4\uC529",
      Hybrid: "\uD63C\uD569",
      "Run next": "\uB2E4\uC74C \uC0F7 \uC2E4\uD589",
      "Run all approved": "\uC2B9\uC778\uB41C \uC0F7 \uBAA8\uB450 \uC2E4\uD589",
      "Sync results": "\uACB0\uACFC \uAC00\uC838\uC624\uAE30",
      "Results added": "\uCD94\uAC00\uB41C \uACB0\uACFC",
      "No new results.": "\uC0C8 \uACB0\uACFC\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4.",
      "Manual: nothing is generated from this screen. Generate in Canvas mode.": "\uC218\uB3D9: \uC774 \uD654\uBA74\uC5D0\uC11C\uB294 \uC544\uBB34\uAC83\uB3C4 \uC0DD\uC131\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4. \uCE94\uBC84\uC2A4 \uBAA8\uB4DC\uC5D0\uC11C \uC0DD\uC131\uD558\uC138\uC694.",
      "Approval required: each approved shot has a Run button and asks before it starts.": "\uC2B9\uC778 \uD6C4 \uC2E4\uD589: \uC2B9\uC778\uB41C \uC0F7\uB9C8\uB2E4 \uC2E4\uD589 \uBC84\uD2BC\uC774 \uC788\uACE0, \uC2DC\uC791 \uC804\uC5D0 \uBB3C\uC5B4\uBD05\uB2C8\uB2E4.",
      'Step by step: "Run next" runs the next approved shot, one at a time, and asks every time.': '\uD55C \uB2E8\uACC4\uC529: "\uB2E4\uC74C \uC0F7 \uC2E4\uD589"\uC774 \uC2B9\uC778\uB41C \uB2E4\uC74C \uC0F7 \uD558\uB098\uB9CC \uC2E4\uD589\uD558\uACE0, \uB9E4\uBC88 \uBB3C\uC5B4\uBD05\uB2C8\uB2E4.',
      'Hybrid: "Run all approved" asks once, then runs the approved shots one after another and stops at the first failure.': '\uD63C\uD569: "\uC2B9\uC778\uB41C \uC0F7 \uBAA8\uB450 \uC2E4\uD589"\uC740 \uD55C \uBC88 \uBB3B\uACE0 \uC2B9\uC778\uB41C \uC0F7\uC744 \uCC28\uB840\uB85C \uC2E4\uD589\uD558\uBA70, \uCC98\uC74C \uC2E4\uD328\uC5D0\uC11C \uBA48\uCDA5\uB2C8\uB2E4.',
      "Manual mode: nothing is run from this screen.": "\uC218\uB3D9 \uBAA8\uB4DC: \uC774 \uD654\uBA74\uC5D0\uC11C\uB294 \uC544\uBB34\uAC83\uB3C4 \uC2E4\uD589\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.",
      "Only approved shots can be run.": "\uC2B9\uC778\uB41C \uC0F7\uB9CC \uC2E4\uD589\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.",
      "No approved shot is waiting to run.": "\uC2E4\uD589\uC744 \uAE30\uB2E4\uB9AC\uB294 \uC2B9\uC778\uB41C \uC0F7\uC774 \uC5C6\uC2B5\uB2C8\uB2E4.",
      'In step-by-step mode use "Run next".': '\uD55C \uB2E8\uACC4\uC529 \uBAA8\uB4DC\uC5D0\uC11C\uB294 "\uB2E4\uC74C \uC0F7 \uC2E4\uD589"\uC744 \uC4F0\uC138\uC694.',
      "Use the Run button of a shot.": "\uC0F7\uC758 \uC2E4\uD589 \uBC84\uD2BC\uC744 \uC4F0\uC138\uC694.",
      'This shot has no cards in the canvas yet. Press "Update Canvers canvas".': '\uC774 \uC0F7\uC740 \uCE94\uBC84\uC2A4\uC5D0 \uCE74\uB4DC\uAC00 \uC544\uC9C1 \uC5C6\uC2B5\uB2C8\uB2E4. "Canvers \uCE94\uBC84\uC2A4 \uAC31\uC2E0"\uC744 \uB204\uB974\uC138\uC694.',
      "Unknown shot.": "\uC54C \uC218 \uC5C6\uB294 \uC0F7\uC785\uB2C8\uB2E4.",
      "Make the Canvers canvas first.": "\uBA3C\uC800 Canvers \uCE94\uBC84\uC2A4\uB97C \uB9CC\uB4DC\uC138\uC694.",
      'The prompts changed after the canvas was made. Press "Update Canvers canvas" first.': '\uCE94\uBC84\uC2A4\uB97C \uB9CC\uB4E0 \uB4A4 \uD504\uB86C\uD504\uD2B8\uAC00 \uBC14\uB00C\uC5C8\uC2B5\uB2C8\uB2E4. \uBA3C\uC800 "Canvers \uCE94\uBC84\uC2A4 \uAC31\uC2E0"\uC744 \uB204\uB974\uC138\uC694.',
      "The linked canvas is not open.": "\uC5F0\uACB0\uB41C \uCE94\uBC84\uC2A4\uB97C \uC5F4\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4.",
      'A card of this shot is missing in the canvas. Press "Update Canvers canvas".': '\uC774 \uC0F7\uC758 \uCE74\uB4DC\uAC00 \uCE94\uBC84\uC2A4\uC5D0 \uC5C6\uC2B5\uB2C8\uB2E4. "Canvers \uCE94\uBC84\uC2A4 \uAC31\uC2E0"\uC744 \uB204\uB974\uC138\uC694.',
      "This shot is already running.": "\uC774 \uC0F7\uC740 \uC774\uBBF8 \uC2E4\uD589 \uC911\uC785\uB2C8\uB2E4.",
      "Run these shots now? Generating uses the GPU and takes time.": "\uC774 \uC0F7\uB4E4\uC744 \uC9C0\uAE08 \uC2E4\uD589\uD560\uAE4C\uC694? \uC0DD\uC131\uC740 GPU\uB97C \uC4F0\uACE0 \uC2DC\uAC04\uC774 \uAC78\uB9BD\uB2C8\uB2E4.",
      "A shot failed. The rest were not started.": "\uC0F7 \uD558\uB098\uAC00 \uC2E4\uD328\uD588\uC2B5\uB2C8\uB2E4. \uB098\uBA38\uC9C0\uB294 \uC2DC\uC791\uD558\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4.",
      "Cancelled. The rest were not started.": "\uCDE8\uC18C\uD588\uC2B5\uB2C8\uB2E4. \uB098\uBA38\uC9C0\uB294 \uC2DC\uC791\uD558\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4.",
      Picked: "\uC120\uD0DD\uB428",
      "Pick this result": "\uC774 \uACB0\uACFC \uC120\uD0DD",
      "Card made for each shot": "\uC0F7\uB9C8\uB2E4 \uB9CC\uB4E4 \uCE74\uB4DC",
      "Make Canvers canvas": "Canvers \uCE94\uBC84\uC2A4 \uB9CC\uB4E4\uAE30",
      "Update Canvers canvas": "Canvers \uCE94\uBC84\uC2A4 \uAC31\uC2E0",
      "Open in Canvas": "\uCE94\uBC84\uC2A4\uC5D0\uC11C \uC5F4\uAE30",
      "Save the project to keep the link to this canvas.": "\uC774 \uCE94\uBC84\uC2A4\uC640\uC758 \uC5F0\uACB0\uC744 \uB0A8\uAE30\uB824\uBA74 \uD504\uB85C\uC81D\uD2B8\uB97C \uC800\uC7A5\uD558\uC138\uC694.",
      "Add at least one shot first.": "\uBA3C\uC800 \uC0F7\uC744 \uD558\uB098 \uC774\uC0C1 \uCD94\uAC00\uD558\uC138\uC694.",
      "Cards made": "\uB9CC\uB4E0 \uCE74\uB4DC",
      "Cards updated": "\uAC31\uC2E0\uD55C \uCE74\uB4DC",
      "Cards made again (deleted in the canvas)": "\uB2E4\uC2DC \uB9CC\uB4E0 \uCE74\uB4DC (\uCE94\uBC84\uC2A4\uC5D0\uC11C \uC9C0\uC6CC\uC838 \uC788\uC5C8\uC74C)",
      "Prompts you changed in the canvas were kept (shots)": "\uCE94\uBC84\uC2A4\uC5D0\uC11C \uC9C1\uC811 \uACE0\uCE5C \uD504\uB86C\uD504\uD2B8\uB294 \uADF8\uB300\uB85C \uB460 (\uC0F7)",
      "Shots that are no longer in the project (their cards were left alone)": "\uD504\uB85C\uC81D\uD2B8\uC5D0\uC11C \uBE60\uC9C4 \uC0F7 (\uCE74\uB4DC\uB294 \uADF8\uB300\uB85C \uB460)",
      "Shots with an empty prompt": "\uD504\uB86C\uD504\uD2B8\uAC00 \uBE48 \uC0F7",
      "Shots with assets (assets are not connected to cards yet)": "\uC5D0\uC14B\uC774 \uC788\uB294 \uC0F7 (\uC5D0\uC14B\uC740 \uC544\uC9C1 \uCE74\uB4DC\uC5D0 \uC5F0\uACB0\uB418\uC9C0 \uC54A\uC74C)",
      "Not built": "\uB9CC\uB4E4\uC9C0 \uBABB\uD568",
      "Nothing to change.": "\uBC14\uAFC0 \uAC83\uC774 \uC5C6\uC2B5\uB2C8\uB2E4.",
      "Director projects": "\uB514\uB809\uD130 \uD504\uB85C\uC81D\uD2B8",
      "No Director projects yet.": "\uC544\uC9C1 \uB514\uB809\uD130 \uD504\uB85C\uC81D\uD2B8\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4.",
      scenes: "\uC52C",
      shots: "\uC0F7",
      "Plan the film here: brief, story, scenes and shots. Nothing is generated from this screen.": "\uC5EC\uAE30\uC11C \uC601\uC0C1\uC744 \uAE30\uD68D\uD569\uB2C8\uB2E4: \uBE0C\uB9AC\uD504, \uC2A4\uD1A0\uB9AC, \uC52C, \uC0F7. \uC774 \uD654\uBA74\uC5D0\uC11C\uB294 \uC544\uBB34\uAC83\uB3C4 \uC0DD\uC131\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.",
      "New project": "\uC0C8 \uD504\uB85C\uC81D\uD2B8",
      "Project name": "\uD504\uB85C\uC81D\uD2B8 \uC774\uB984",
      "That name cannot be used as a file name.": "\uC774 \uC774\uB984\uC740 \uD30C\uC77C \uC774\uB984\uC73C\uB85C \uC4F8 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.",
      "This project has unsaved changes. Continue?": "\uC800\uC7A5\uD558\uC9C0 \uC54A\uC740 \uBCC0\uACBD\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uACC4\uC18D\uD560\uAE4C\uC694?",
      "Read-only (saved by a newer version)": "\uC77D\uAE30 \uC804\uC6A9 (\uB354 \uC0C8 \uBC84\uC804\uC5D0\uC11C \uC800\uC7A5\uB428)",
      "Not saved": "\uC800\uC7A5 \uC548 \uB428",
      Brief: "\uBE0C\uB9AC\uD504",
      Story: "\uC2A4\uD1A0\uB9AC",
      "Scenes & shots": "\uC52C / \uC0F7",
      Title: "\uC81C\uBAA9",
      Purpose: "\uBAA9\uC801",
      Audience: "\uB300\uC0C1",
      Tone: "\uBD84\uC704\uAE30",
      Notes: "\uBA54\uBAA8",
      "Brief approved": "\uBE0C\uB9AC\uD504 \uC2B9\uC778",
      Logline: "\uD55C \uC904 \uC694\uC57D",
      Synopsis: "\uC2DC\uB189\uC2DC\uC2A4",
      Draft: "\uCD08\uC548",
      Approved: "\uC2B9\uC778\uBCF8",
      "Replace the approved story with this draft?": "\uC2B9\uC778\uB41C \uC2A4\uD1A0\uB9AC\uB97C \uC774 \uCD08\uC548\uC73C\uB85C \uBC14\uAFC0\uAE4C\uC694?",
      "Approve draft": "\uCD08\uC548 \uC2B9\uC778",
      "Nothing approved yet. Approving copies the draft here; a new draft never overwrites it.": "\uC544\uC9C1 \uC2B9\uC778\uB41C \uAC83\uC774 \uC5C6\uC2B5\uB2C8\uB2E4. \uC2B9\uC778\uD558\uBA74 \uCD08\uC548\uC774 \uC5EC\uAE30\uB85C \uBCF5\uC0AC\uB418\uACE0, \uC0C8 \uCD08\uC548\uC774 \uC774\uAC83\uC744 \uB36E\uC5B4\uC4F0\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.",
      "Scene title": "\uC52C \uC81C\uBAA9",
      "Scene summary": "\uC52C \uC694\uC57D",
      Shot: "\uC0F7",
      Scene: "\uC52C",
      Camera: "\uCE74\uBA54\uB77C",
      "In this project": "\uC774 \uD504\uB85C\uC81D\uD2B8\uC758 \uC5D0\uC14B",
      "No assets yet. Add some from the Asset Library below.": "\uC544\uC9C1 \uC5D0\uC14B\uC774 \uC5C6\uC2B5\uB2C8\uB2E4. \uC544\uB798 \uC5D0\uC14B \uB77C\uC774\uBE0C\uB7EC\uB9AC\uC5D0\uC11C \uCD94\uAC00\uD558\uC138\uC694.",
      "The Asset Library is not available": "\uC5D0\uC14B \uB77C\uC774\uBE0C\uB7EC\uB9AC\uB97C \uC4F8 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4",
      "The Asset Library is empty.": "\uC5D0\uC14B \uB77C\uC774\uBE0C\uB7EC\uB9AC\uAC00 \uBE44\uC5B4 \uC788\uC2B5\uB2C8\uB2E4.",
      Director: "\uB514\uB809\uD130",
      Canvas: "\uCE94\uBC84\uC2A4",
      Simple: "\uC2EC\uD50C",
      Settings: "\uC124\uC815",
      Gallery: "\uAC24\uB7EC\uB9AC",
      Nodes: "\uB178\uB4DC",
      Assets: "\uC5D0\uC14B",
      Models: "\uBAA8\uB378",
      Search: "\uAC80\uC0C9",
      "Search nodes\u2026": "\uB178\uB4DC \uAC80\uC0C9\u2026",
      Run: "\uC2E4\uD589",
      Stop: "\uC911\uC9C0",
      "Run all": "\uC804\uCCB4 \uC2E4\uD589",
      Save: "\uC800\uC7A5",
      "Save as": "\uB2E4\uB978 \uC774\uB984\uC73C\uB85C \uC800\uC7A5",
      Open: "\uC5F4\uAE30",
      New: "\uC0C8\uB85C \uB9CC\uB4E4\uAE30",
      Undo: "\uC2E4\uD589 \uCDE8\uC18C",
      Redo: "\uB2E4\uC2DC \uC2E4\uD589",
      Delete: "\uC0AD\uC81C",
      Duplicate: "\uBCF5\uC81C",
      Group: "\uADF8\uB8F9",
      Ungroup: "\uADF8\uB8F9 \uD574\uC81C",
      Lock: "\uC7A0\uAE08",
      Unlock: "\uC7A0\uAE08 \uD574\uC81C",
      "Zoom to fit": "\uD654\uBA74\uC5D0 \uB9DE\uCDA4",
      Close: "\uB2EB\uAE30",
      Apply: "\uC801\uC6A9",
      Cancel: "\uCDE8\uC18C",
      Download: "\uB2E4\uC6B4\uB85C\uB4DC",
      "Add node": "\uB178\uB4DC \uCD94\uAC00",
      "Clear results": "\uACB0\uACFC \uC9C0\uC6B0\uAE30",
      "Copy to input": "\uC785\uB825\uC73C\uB85C \uBCF5\uC0AC",
      // settings
      "Make this video on RunningHub? It costs points, and video costs far more than an image (7+1 cannot be used).": "RunningHub\uC5D0\uC11C \uC601\uC0C1\uC744 \uB9CC\uB4E4\uAE4C\uC694? \uD3EC\uC778\uD2B8\uAC00 \uB4E4\uBA70, \uC601\uC0C1\uC740 \uADF8\uB9BC\uBCF4\uB2E4 \uD6E8\uC52C \uB9CE\uC774 \uB4ED\uB2C8\uB2E4 (7+1\uC740 \uC4F8 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4).",
      "saved model not on RunningHub": "\uC800\uC7A5\uD55C \uBAA8\uB378\uC740 RunningHub\uC5D0 \uC5C6\uC74C",
      "Models used": "\uC0AC\uC6A9\uD558\uB294 \uBAA8\uB378",
      "Make this video on RunningHub? It costs points, and video costs far more than an image.": "RunningHub\uC5D0\uC11C \uC601\uC0C1\uC744 \uB9CC\uB4E4\uAE4C\uC694? \uD3EC\uC778\uD2B8\uAC00 \uB4E4\uBA70, \uC601\uC0C1\uC740 \uADF8\uB9BC\uBCF4\uB2E4 \uD6E8\uC52C \uB9CE\uC774 \uB4ED\uB2C8\uB2E4.",
      "Turbo steps: 8 for an 8-step LoRA, 4 for the 4-step LoRA, 7 for pika.": "\uD130\uBCF4 \uC2A4\uD15D: 8-step LoRA\uB294 8, 4-step LoRA\uB294 4, pika\uB294 7.",
      "Without a turbo LoRA it runs the full steps and costs the most.": "\uD130\uBCF4 LoRA\uAC00 \uC5C6\uC73C\uBA74 \uC804\uCCB4 \uC2A4\uD15D\uC73C\uB85C \uB3CC\uC544 \uAC00\uC7A5 \uB9CE\uC774 \uB4ED\uB2C8\uB2E4.",
      "Choose a turbo LoRA on the H3 Turbo card (Turbo LoRA, reference)": "H3 \uD130\uBCF4 \uCE74\uB4DC\uC758 \uD130\uBCF4 LoRA(\uCC38\uC870)\uB97C \uACE0\uB974\uC138\uC694",
      "Choose a turbo LoRA on the H3 Turbo card (Turbo LoRA, first/last)": "H3 \uD130\uBCF4 \uCE74\uB4DC\uC758 \uD130\uBCF4 LoRA(\uCCAB/\uB05D)\uB97C \uACE0\uB974\uC138\uC694",
      "Tiled upscaler is not available on RunningHub \u2014 choose the H3 upscaler": "Tiled \uC5C5\uC2A4\uCF00\uC77C\uB7EC\uB294 RunningHub\uC5D0\uC11C \uC4F8 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4 \u2014 H3 \uC5C5\uC2A4\uCF00\uC77C\uB7EC\uB97C \uACE0\uB974\uC138\uC694",
      "Choose the models first: Settings \u2192 Video models \u2192 MiniMax H3.": "\uBAA8\uB378\uC744 \uC120\uD0DD\uD558\uC138\uC694: \uC124\uC815 \u2192 \uBE44\uB514\uC624 \uBAA8\uB378 \u2192 MiniMax H3.",
      "Choose the models first: Settings \u2192 Image models": "\uBAA8\uB378\uC744 \uC120\uD0DD\uD558\uC138\uC694: \uC124\uC815 \u2192 \uC774\uBBF8\uC9C0 \uBAA8\uB378",
      "(choose a model)": "(\uBAA8\uB378 \uC120\uD0DD)",
      "(choose)": "(\uBAA8\uB378 \uC120\uD0DD)",
      "(no model file found)": "(\uBAA8\uB378 \uD30C\uC77C \uC5C6\uC74C)",
      "The stored translation setting could not be read from the server, so nothing was saved. Try again in a moment.": "\uC11C\uBC84\uC5D0 \uC800\uC7A5\uB41C \uBC88\uC5ED \uC124\uC815\uC744 \uC77D\uC9C0 \uBABB\uD574 \uC800\uC7A5\uD558\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4. \uC7A0\uC2DC \uB4A4 \uB2E4\uC2DC \uB20C\uB7EC \uC8FC\uC138\uC694.",
      "Saving and checking\u2026 (free)": "\uC800\uC7A5\uD558\uACE0 \uD655\uC778\uD558\uB294 \uC911\uC785\uB2C8\uB2E4\u2026 (\uBB34\uB8CC)",
      "Files checked": "\uD655\uC778\uD55C \uD30C\uC77C",
      "On RunningHub": "RunningHub\uC5D0 \uC788\uB294 \uAC83",
      "Check failed": "\uD655\uC778 \uC2E4\uD328",
      "Found": "\uC788\uC74C",
      "Not found": "\uC5C6\uC74C",
      "This kind cannot be checked": "\uD655\uC778\uD560 \uC218 \uC5C6\uB294 \uC885\uB958",
      "RunningHub model files": "RunningHub \uBAA8\uB378 \uD30C\uC77C",
      "Files found on RunningHub are added to the model lists; names it does not have cannot be chosen. Nothing is selected for you.": "RunningHub\uC5D0 \uC788\uB294 \uD30C\uC77C\uC740 \uBAA8\uB378 \uBAA9\uB85D\uC5D0 \uCD94\uAC00\uB418\uACE0, \uC5C6\uB2E4\uACE0 \uD655\uC778\uB41C \uC774\uB984\uC740 \uACE0\uB97C \uC218 \uC5C6\uC2B5\uB2C8\uB2E4. \uB300\uC2E0 \uACE8\uB77C \uC8FC\uC9C0\uB294 \uC54A\uC2B5\uB2C8\uB2E4.",
      "ComfyUI models folder on this computer (optional, one per line)": "\uC774 PC\uC758 ComfyUI models \uD3F4\uB354 (\uC120\uD0DD \uC0AC\uD56D, \uD55C \uC904\uC5D0 \uD558\uB098)",
      "Save & check": "\uC800\uC7A5\uD558\uACE0 \uD655\uC778",
      "Needs install": "\uC124\uCE58 \uD544\uC694",
      "Local": "\uB85C\uCEEC",
      "Costs RunningHub points": "RunningHub \uD3EC\uC778\uD2B8\uAC00 \uB4ED\uB2C8\uB2E4",
      "Enter the RunningHub API key and workflow ID first (Settings).": "RunningHub API Key\uC640 Workflow ID\uB97C \uBA3C\uC800 \uC785\uB825\uD558\uC138\uC694 (\uC124\uC815).",
      "There is no ComfyUI on this computer, so only RunningHub can be used.": "\uC774 PC\uC5D0 ComfyUI\uAC00 \uC5C6\uC5B4\uC11C RunningHub\uB9CC \uC4F8 \uC218 \uC788\uC2B5\uB2C8\uB2E4.",
      "The app is in cloud mode. Switch the app to your local ComfyUI? Other cards stay on RunningHub.": "\uC9C0\uAE08\uC740 \uD074\uB77C\uC6B0\uB4DC \uBAA8\uB4DC\uC785\uB2C8\uB2E4. \uC571\uC744 \uB0B4 ComfyUI\uB85C \uBC14\uAFC0\uAE4C\uC694? \uB2E4\uB978 \uCE74\uB4DC\uB294 RunningHub \uADF8\uB300\uB85C\uC785\uB2C8\uB2E4.",
      "RunningHub needs the STUDIO ONE node pack v1.76 or newer.": "RunningHub\uB97C \uC4F0\uB824\uBA74 \uC6D0\uB178\uB4DC \uD329 v1.76 \uC774\uC0C1\uC774 \uD544\uC694\uD569\uB2C8\uB2E4.",
      "RunningHub: uploading": "RunningHub: \uC5C5\uB85C\uB4DC \uC911",
      "RunningHub: waiting for a free slot": "RunningHub: \uC790\uB9AC \uAE30\uB2E4\uB9AC\uB294 \uC911",
      "RunningHub does not have this file. Type the name the same model has on RunningHub (it is remembered).": "RunningHub\uC5D0 \uC774 \uD30C\uC77C\uC774 \uC5C6\uC2B5\uB2C8\uB2E4. RunningHub\uC5D0 \uC788\uB294 \uAC19\uC740 \uBAA8\uB378\uC758 \uD30C\uC77C \uC774\uB984\uC744 \uC801\uC5B4 \uC8FC\uC138\uC694 (\uAE30\uC5B5\uD574 \uB461\uB2C8\uB2E4).",
      "RunningHub: generating": "RunningHub: \uC0DD\uC131 \uC911",
      "RunningHub: queued": "RunningHub: \uB300\uAE30 \uC911",
      "This RunningHub task was cancelled or has expired": "RunningHub\uC5D0\uC11C \uCDE8\uC18C\uB410\uAC70\uB098 \uB9CC\uB8CC\uB41C \uC791\uC5C5\uC785\uB2C8\uB2E4",
      "The refined part could not be joined back, so only that part is shown.": "\uACE0\uCE5C \uAD6C\uAC04\uC744 \uC6D0\uBCF8\uC5D0 \uC774\uC5B4 \uBD99\uC774\uC9C0 \uBABB\uD574 \uADF8 \uAD6C\uAC04\uB9CC \uBCF4\uC5EC \uC90D\uB2C8\uB2E4.",
      "The local ComfyUI is off, so the RunningHub settings cannot be checked. Switch the app to the cloud backend in Settings.": "\uB85C\uCEEC ComfyUI\uAC00 \uAEBC\uC838 \uC788\uC5B4 RunningHub \uC124\uC815\uC744 \uD655\uC778\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4. \uC124\uC815\uC5D0\uC11C \uC571\uC744 \uD074\uB77C\uC6B0\uB4DC \uBC31\uC5D4\uB4DC\uB85C \uBC14\uAFB8\uC138\uC694.",
      "Select the H3 models in Settings.": "\uC124\uC815\uC5D0\uC11C H3 \uBAA8\uB378\uC744 \uC120\uD0DD\uD558\uC138\uC694.",
      "Pick from the RunningHub list": "RunningHub \uBAA8\uB378 \uACE0\uB974\uAE30",
      "VAE / text encoder": "VAE / \uD14D\uC2A4\uD2B8 \uC778\uCF54\uB354",
      "VAE": "VAE",
      "RunningHub cannot search this kind: pick a name the app knows, or type the file name.": "RunningHub\uB294 \uC774 \uC885\uB958\uB97C \uAC80\uC0C9\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4. \uC571\uC774 \uC544\uB294 \uC774\uB984\uC744 \uACE0\uB974\uAC70\uB098 \uD30C\uC77C \uC774\uB984\uC744 \uC9C1\uC811 \uC785\uB825\uD558\uC138\uC694.",
      "Type it in": "\uC9C1\uC811 \uC785\uB825",
      "Checks that RunningHub has it, then uses it.": "RunningHub\uC5D0 \uC788\uB294\uC9C0 \uD655\uC778\uD55C \uB4A4 \uC0AC\uC6A9\uD569\uB2C8\uB2E4.",
      "Not a name RunningHub has.": "RunningHub\uC5D0 \uC5C6\uB294 \uC774\uB984\uC785\uB2C8\uB2E4.",
      "Not on RunningHub": "RunningHub\uC5D0 \uC5C6\uC74C",
      "Finds the public items on RunningHub. Files you uploaded privately may not appear.": "RunningHub\uC5D0 \uACF5\uAC1C\uB41C \uD56D\uBAA9\uC744 \uCC3E\uC2B5\uB2C8\uB2E4. \uC9C1\uC811 \uC62C\uB9B0 \uBE44\uACF5\uAC1C \uD30C\uC77C\uC740 \uB098\uC624\uC9C0 \uC54A\uC744 \uC218 \uC788\uC2B5\uB2C8\uB2E4.",
      "Name (e.g. qwen, turbo)": "\uC774\uB984 (\uC608: qwen, turbo)",
      "Searching\u2026": "\uCC3E\uB294 \uC911\u2026",
      "Trigger": "\uD2B8\uB9AC\uAC70",
      "Nothing found.": "\uCC3E\uC740 \uD56D\uBAA9\uC774 \uC5C6\uC2B5\uB2C8\uB2E4.",
      "Show more": "\uB354 \uBCF4\uAE30",
      "Search on RunningHub": "RunningHub\uC5D0\uC11C \uAC80\uC0C9",
      "account": "\uACC4\uC815",
      "points left": "\uB0A8\uC740",
      "points are charged": "\uD3EC\uC778\uD2B8 \uCC28\uAC10",
      " and ": "\uC640 ",
      "\u26A0 RunningHub {x} missing \u2014 click to enter": "\u26A0 RunningHub {x} \uBBF8\uC785\uB825 \u2014 \uB20C\uB7EC\uC11C \uC785\uB825",
      "\u26A0 RunningHub {x} is not entered": "\u26A0 RunningHub {x}\uAC00 \uC785\uB825\uB418\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4",
      "You cannot generate with RunningHub until it is entered. Type it below and press Close.": "\uC785\uB825\uD558\uAE30 \uC804\uC5D0\uB294 RunningHub\uB85C \uC0DD\uC131\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4. \uC544\uB798\uC5D0 \uC785\uB825\uD558\uACE0 \uB2EB\uAE30\uB97C \uB204\uB974\uC138\uC694.",
      "Recharge needed": "\uCDA9\uC804 \uD544\uC694",
      "Recharge points": "\uD3EC\uC778\uD2B8 \uCDA9\uC804\uD558\uAE30",
      "Open the subscription page": "\uAD6C\uB3C5 \uD398\uC774\uC9C0 \uC5F4\uAE30",
      "Your RunningHub points are running low": "RunningHub \uD3EC\uC778\uD2B8\uAC00 \uBD80\uC871\uD569\uB2C8\uB2E4",
      "{n}P left (under 1000P).": "\uB0A8\uC740 \uD3EC\uC778\uD2B8\uAC00 {n}P\uC785\uB2C8\uB2E4 (1000P \uBBF8\uB9CC).",
      "The balance is too low, so the task was not accepted.\nRecharge and generate again.": "\uC794\uC561\uC774 \uBAA8\uC790\uB77C \uC791\uC5C5\uC774 \uC811\uC218\uB418\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4.\n\uCDA9\uC804\uD55C \uB4A4 \uB2E4\uC2DC \uC0DD\uC131\uD558\uC138\uC694.",
      "A RunningHub subscription is needed": "RunningHub \uAD6C\uB3C5\uC774 \uD544\uC694\uD569\uB2C8\uB2E4",
      "The API works only on a paid subscription account.\nSubscribe and generate again.": "API \uC0AC\uC6A9\uC740 \uC720\uB8CC \uAD6C\uB3C5 \uACC4\uC815\uC5D0\uC11C\uB9CC \uB429\uB2C8\uB2E4.\n\uAD6C\uB3C5\uD55C \uB4A4 \uB2E4\uC2DC \uC0DD\uC131\uD558\uC138\uC694.",
      "clicked at frame": "\uD074\uB9AD\uD55C \uD504\uB808\uC784",
      "Stop on a scene and click the face (one person)": "\uC7A5\uBA74\uC5D0\uC11C \uBA48\uCD94\uACE0 \uC5BC\uAD74\uC744 \uD074\uB9AD\uD558\uC138\uC694 (\uD55C \uBA85)",
      "The local backend is not connected, so this was not run.": "\uB85C\uCEEC \uBC31\uC5D4\uB4DC\uAC00 \uC5F0\uACB0\uB418\uC5B4 \uC788\uC9C0 \uC54A\uC544 \uC2E4\uD589\uD558\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4.",
      "Not available on RunningHub, generating without": "RunningHub\uC5D0\uC11C \uC0AC\uC6A9\uD560 \uC218 \uC5C6\uC5B4 \uBE7C\uACE0 \uC0DD\uC131\uD569\uB2C8\uB2E4",
      "RunningHub cancel failed": "RunningHub \uCDE8\uC18C \uC2E4\uD328",
      "If the task keeps running you are charged. Task number": "\uC791\uC5C5\uC774 \uACC4\uC18D \uB3CC\uBA74 \uACFC\uAE08\uB429\uB2C8\uB2E4. \uC791\uC5C5 \uBC88\uD638",
      "RunningHub GPU (H3 only). 15 s at 2.0 MP needs 48 GB. 48 GB costs more points.": "RunningHub GPU (H3 \uC804\uC6A9). 15\uCD08 2.0MP\uB294 48GB\uAC00 \uD544\uC694\uD569\uB2C8\uB2E4. 48GB\uB294 \uD3EC\uC778\uD2B8\uAC00 \uB354 \uB4ED\uB2C8\uB2E4.",
      "There are RunningHub tasks left. They are charged if they run to the end. Cancel them?": "RunningHub\uC5D0 \uB0A8\uC740 \uC791\uC5C5\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uB05D\uAE4C\uC9C0 \uB3CC\uBA74 \uACFC\uAE08\uB429\uB2C8\uB2E4. \uCDE8\uC18C\uD560\uAE4C\uC694?",
      "The page was closed while this was being sent to RunningHub. It was not sent again: check your RunningHub task list.": "RunningHub\uB85C \uBCF4\uB0B4\uB294 \uC911\uC5D0 \uD654\uBA74\uC774 \uB2EB\uD614\uC2B5\uB2C8\uB2E4. \uB2E4\uC2DC \uBCF4\uB0B4\uC9C0 \uC54A\uC558\uC73C\uB2C8 RunningHub \uC791\uC5C5 \uBAA9\uB85D\uC744 \uD655\uC778\uD558\uC138\uC694.",
      "RunningHub API key": "RunningHub API \uD0A4",
      "Saved (type only to change)": "\uC800\uC7A5\uB428 (\uBC14\uAFC0 \uB54C\uB9CC \uC785\uB825)",
      "Workflow ID": "\uC6CC\uD06C\uD50C\uB85C ID",
      "Instance": "\uC778\uC2A4\uD134\uC2A4",
      "(same as the H3 video choice)": "(H3 \uC601\uC0C1\uC5D0\uC11C \uACE0\uB978 \uAC83\uACFC \uAC19\uAC8C)",
      "Diffusion model": "\uC0DD\uC131 \uBAA8\uB378",
      "Checkpoint": "\uCCB4\uD06C\uD3EC\uC778\uD2B8",
      "Not available on RunningHub": "RunningHub\uC5D0\uC11C\uB294 \uC0AC\uC6A9\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4",
      "Backend": "\uBC31\uC5D4\uB4DC",
      "In use": "\uC0AC\uC6A9 \uC911",
      "Local ComfyUI": "\uB85C\uCEEC ComfyUI",
      "Cloud (RunningHub)": "\uD074\uB77C\uC6B0\uB4DC (RunningHub)",
      "Needs your own ComfyUI": "\uB0B4 ComfyUI \uAC00 \uD544\uC694\uD569\uB2C8\uB2E4",
      "Never switches by itself. It can only be changed on the computer running Canvers.": "\uC790\uB3D9\uC73C\uB85C \uBC14\uB00C\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4. Canvers \uB97C \uC2E4\uD589\uD558\uB294 \uCEF4\uD4E8\uD130\uC5D0\uC11C\uB9CC \uBC14\uAFC0 \uC218 \uC788\uC2B5\uB2C8\uB2E4.",
      "Switch to the cloud backend? Everything you generate there costs RunningHub points. Images, MiniMax H3 video and music can be made there; LTX 2.5 video and YuE2 cover music cannot. Prompt AI and translation use OpenRouter / Connect Custom.": "\uD074\uB77C\uC6B0\uB4DC \uBC31\uC5D4\uB4DC\uB85C \uBC14\uAFC0\uAE4C\uC694? \uAC70\uAE30\uC11C \uC0DD\uC131\uD560 \uB54C\uB9C8\uB2E4 RunningHub \uD3EC\uC778\uD2B8\uAC00 \uCC28\uAC10\uB429\uB2C8\uB2E4. \uC774\uBBF8\uC9C0, MiniMax H3 \uC601\uC0C1, \uC74C\uC545\uC744 \uB9CC\uB4E4 \uC218 \uC788\uACE0, LTX 2.5 \uC601\uC0C1\uACFC YuE2 \uCEE4\uBC84 \uC74C\uC545\uC740 \uC548 \uB429\uB2C8\uB2E4. \uD504\uB86C\uD504\uD2B8 AI\xB7\uBC88\uC5ED\uC740 OpenRouter / Connect Custom \uC744 \uC501\uB2C8\uB2E4.",
      "This backend needs your own ComfyUI. Choose OpenRouter or Connect Custom.": "\uC774 \uBC29\uC2DD\uC740 \uB0B4 ComfyUI \uAC00 \uD544\uC694\uD569\uB2C8\uB2E4. OpenRouter \uB098 Connect Custom \uC744 \uACE0\uB974\uC138\uC694.",
      "Cloud backend: images, prompt AI and translation": "\uD074\uB77C\uC6B0\uB4DC \uBC31\uC5D4\uB4DC: \uC774\uBBF8\uC9C0\xB7\uD504\uB86C\uD504\uD2B8 AI\xB7\uBC88\uC5ED",
      "ComfyUI connection": "ComfyUI \uC5F0\uACB0",
      "Server address": "\uC11C\uBC84 \uC8FC\uC18C",
      "Same origin (proxy)": "\uB3D9\uC77C \uCD9C\uCC98(\uD504\uB85D\uC2DC)",
      Test: "\uD14C\uC2A4\uD2B8",
      Connected: "\uC5F0\uACB0\uB428",
      "Not connected": "\uC5F0\uACB0 \uC548 \uB428",
      Language: "\uC5B8\uC5B4",
      "LLM backend": "LLM \uBC31\uC5D4\uB4DC",
      "Local GGUF (llama.cpp)": "\uB85C\uCEEC GGUF (llama.cpp)",
      "ComfyUI TextGenerate": "ComfyUI TextGenerate",
      OpenRouter: "OpenRouter",
      "Connect Custom": "Connect Custom (OpenAI \uD638\uD658)",
      "GGUF model": "GGUF \uBAA8\uB378",
      "Vision projector (mmproj)": "\uBE44\uC804 \uD504\uB85C\uC81D\uD130 (mmproj)",
      "Text encoder": "\uD14D\uC2A4\uD2B8 \uC778\uCF54\uB354",
      "Loader type": "\uB85C\uB354 \uD0C0\uC785",
      "API key": "API \uD0A4",
      "Text model": "\uD14D\uC2A4\uD2B8 \uBAA8\uB378",
      "Vision model": "\uBE44\uC804 \uBAA8\uB378",
      "Basalt LLM server - free the GPU for this app (one setting)": "Basalt LLM \uC11C\uBC84 - \uC774 \uC571\uC774 \uC4F8 \uB54C GPU \uBE44\uC6B0\uAE30 (\uACF5\uC6A9 \uC124\uC815 \uD558\uB098)",
      "On (unload Basalt while this app needs the VRAM)": "\uCF2C (\uC774 \uC571\uC774 VRAM\uC744 \uC4F0\uB294 \uB3D9\uC548 Basalt\uB97C \uB0B4\uB9BC)",
      "Basalt address (this PC)": "Basalt \uC8FC\uC18C (\uC774 PC)",
      "Basalt API key file (only its path is stored)": "Basalt API \uD0A4 \uD30C\uC77C (\uACBD\uB85C\uB9CC \uC800\uC7A5\uB429\uB2C8\uB2E4)",
      "C:\\path\\api-key.txt (empty = no key)": "C:\\\uACBD\uB85C\\api-key.txt (\uBE44\uC6B0\uBA74 \uD0A4 \uC5C6\uC74C)",
      "Basalt is not running at this address. Generations start as usual.": "\uC774 \uC8FC\uC18C\uC5D0\uC11C Basalt\uAC00 \uC2E4\uD589 \uC911\uC774 \uC544\uB2D9\uB2C8\uB2E4. \uC0DD\uC131\uC740 \uD3C9\uC18C\uCC98\uB7FC \uC2DC\uC791\uB429\uB2C8\uB2E4.",
      "Basalt is finishing its answer. Your job starts right after it.": "Basalt\uAC00 \uB2F5\uBCC0\uC744 \uB9C8\uCE58\uB294 \uC911\uC785\uB2C8\uB2E4. \uB05D\uB098\uBA74 \uBC14\uB85C \uC791\uC5C5\uC744 \uC2DC\uC791\uD569\uB2C8\uB2E4.",
      "Before a generation or a local LLM call of this app Basalt unloads its model; an answer it is writing is finished first. One minute after the last job it loads the model again. Other programs can still use Basalt meanwhile: their request loads the model at once, which then shares the VRAM with your job. Connect Custom with this address uses the same key file, so no key has to be typed there.": "\uC774 \uC571\uC774 \uC0DD\uC131\uD558\uAC70\uB098 \uB85C\uCEEC LLM\uC744 \uBD80\uB974\uAE30 \uC804\uC5D0 Basalt\uAC00 \uBAA8\uB378\uC744 \uB0B4\uB9BD\uB2C8\uB2E4. \uC4F0\uACE0 \uC788\uB358 \uB2F5\uBCC0\uC740 \uBA3C\uC800 \uB05D\uB0C5\uB2C8\uB2E4. \uB9C8\uC9C0\uB9C9 \uC791\uC5C5\uC774 \uB05D\uB098\uACE0 1\uBD84 \uB4A4 \uBAA8\uB378\uC744 \uB2E4\uC2DC \uC62C\uB9BD\uB2C8\uB2E4. \uADF8\uB3D9\uC548\uC5D0\uB3C4 \uB2E4\uB978 \uD504\uB85C\uADF8\uB7A8\uC740 Basalt\uB97C \uC4F8 \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uC694\uCCAD\uC774 \uC624\uBA74 \uBAA8\uB378\uC774 \uBC14\uB85C \uC62C\uB77C\uC624\uACE0, \uADF8\uB54C\uB294 VRAM\uC744 \uC791\uC5C5\uACFC \uB098\uB220 \uC501\uB2C8\uB2E4. Connect Custom\uC5D0 \uC774 \uC8FC\uC18C\uB97C \uC4F0\uBA74 \uAC19\uC740 \uD0A4 \uD30C\uC77C\uC744 \uC4F0\uBBC0\uB85C \uD0A4\uB97C \uB530\uB85C \uB123\uC9C0 \uC54A\uC544\uB3C4 \uB429\uB2C8\uB2E4.",
      "Base URL": "\uAE30\uBCF8 URL",
      Model: "\uBAA8\uB378",
      "Context size": "\uCEE8\uD14D\uC2A4\uD2B8 \uD06C\uAE30",
      "Connect & test": "\uC5F0\uACB0 \uBC0F \uD14C\uC2A4\uD2B8",
      "Key is kept in server memory only.": "\uD0A4\uB294 \uC11C\uBC84 \uBA54\uBAA8\uB9AC\uC5D0\uB9CC \uBCF4\uAD00\uB429\uB2C8\uB2E4.",
      "Key stored on server": "\uC11C\uBC84\uC5D0 \uD0A4 \uC800\uC7A5\uB428",
      Temperature: "\uC628\uB3C4",
      "Max tokens": "\uCD5C\uB300 \uD1A0\uD070",
      "Save LLM settings": "LLM \uC124\uC815 \uC800\uC7A5",
      Saved: "\uC800\uC7A5\uB428",
      "Output folder": "\uCD9C\uB825 \uD3F4\uB354",
      "Image models": "\uC774\uBBF8\uC9C0 \uBAA8\uB378",
      // nodes (titles)
      Prompt: "\uD504\uB86C\uD504\uD2B8",
      "Prompt Concatenator": "\uD504\uB86C\uD504\uD2B8 \uACB0\uD569",
      "Prompt Enhancer": "\uD504\uB86C\uD504\uD2B8 \uAC15\uD654",
      "Image Describer": "\uC774\uBBF8\uC9C0 \uC124\uBA85",
      "LLM (TJ)": "LLM (TJ)",
      "Image Generate": "\uC774\uBBF8\uC9C0 \uC0DD\uC131",
      "Image Edit": "\uC774\uBBF8\uC9C0 \uD3B8\uC9D1",
      Inpaint: "\uC778\uD398\uC778\uD2B8",
      Outpaint: "\uC544\uC6C3\uD398\uC778\uD2B8",
      "Remove Background": "\uBC30\uACBD \uC81C\uAC70",
      "Face Swap": "\uC5BC\uAD74 \uAD50\uCCB4",
      Upscale: "\uC5C5\uC2A4\uCF00\uC77C",
      "Video Generate": "\uBE44\uB514\uC624 \uC0DD\uC131",
      Crop: "\uC790\uB974\uAE30",
      Resize: "\uD06C\uAE30 \uC870\uC815",
      Blur: "\uBE14\uB7EC",
      Levels: "\uB808\uBCA8",
      "Rotate and flip": "\uD68C\uC804/\uBC18\uC804",
      "Color correction": "\uC0C9 \uBCF4\uC815",
      Sharpen: "\uC120\uBA85\uD558\uAC8C",
      Grayscale: "\uD751\uBC31",
      Threshold: "\uC784\uACC4\uAC12",
      Posterize: "\uD3EC\uC2A4\uD130\uD654",
      "Hue Rotate": "\uC0C9\uC0C1 \uD68C\uC804",
      Vignette: "\uBE44\uB124\uD2B8",
      Pixelate: "\uD53D\uC140\uD654",
      Blend: "\uBE14\uB80C\uB4DC",
      Invert: "\uBC18\uC804",
      Channels: "\uCC44\uB110",
      "Color palette": "\uC0C9\uC0C1 \uD314\uB808\uD2B8",
      "Extract Video Frame": "\uBE44\uB514\uC624 \uD504\uB808\uC784 \uCD94\uCD9C",
      "Matte Grow/Shrink": "\uB9C8\uC2A4\uD06C \uD655\uC7A5/\uCD95\uC18C",
      Painter: "\uD398\uC778\uD130",
      Import: "\uAC00\uC838\uC624\uAE30",
      Export: "\uB0B4\uBCF4\uB0B4\uAE30",
      Preview: "\uBBF8\uB9AC\uBCF4\uAE30",
      Router: "\uB77C\uC6B0\uD130",
      Compare: "\uBE44\uAD50",
      "Sticky Note": "\uBA54\uBAA8",
      Number: "\uC22B\uC790",
      Text: "\uD14D\uC2A4\uD2B8",
      Toggle: "\uD1A0\uAE00",
      Seed: "\uC2DC\uB4DC",
      // categories
      "Text / LLM": "\uD14D\uC2A4\uD2B8 / LLM",
      Image: "\uC774\uBBF8\uC9C0",
      Video: "\uBE44\uB514\uC624",
      Edit: "\uD3B8\uC9D1",
      Matte: "\uB9C8\uC2A4\uD06C",
      Utility: "\uC720\uD2F8\uB9AC\uD2F0",
      Data: "\uB370\uC774\uD130",
      // node bodies
      "Replace\u2026": "\uBC14\uAFB8\uAE30\u2026",
      "Choose file\u2026": "\uD30C\uC77C \uC120\uD0DD\u2026",
      "or drop a file on the canvas": "\uB610\uB294 \uCE94\uBC84\uC2A4\uC5D0 \uD30C\uC77C\uC744 \uB04C\uC5B4\uB2E4 \uB193\uC73C\uC138\uC694",
      "Connect A and B": "A\uC640 B\uB97C \uC5F0\uACB0\uD558\uC138\uC694",
      "Nothing connected yet": "\uC544\uC9C1 \uC5F0\uACB0\uB41C \uAC83\uC774 \uC5C6\uC2B5\uB2C8\uB2E4",
      Advanced: "\uACE0\uAE09",
      "Open painter": "\uD398\uC778\uD130 \uC5F4\uAE30",
      planned: "\uC608\uC815",
      Mask: "\uB9C8\uC2A4\uD06C",
      Paint: "\uD398\uC778\uD2B8",
      Brush: "\uBE0C\uB7EC\uC2DC",
      Eraser: "\uC9C0\uC6B0\uAC1C",
      Size: "\uD06C\uAE30",
      Fill: "\uCC44\uC6B0\uAE30",
      Empty: "\uBE44\uC6B0\uAE30",
      Clear: "\uCD08\uAE30\uD654",
      "Aspect ratio": "\uD654\uBA74 \uBE44\uC728",
      "Size (MP)": "\uD06C\uAE30 (MP)",
      Steps: "\uC2A4\uD15D",
      Guidance: "\uAC00\uC774\uB358\uC2A4",
      Sampler: "\uC0D8\uD50C\uB7EC",
      Scheduler: "\uC2A4\uCF00\uC904\uB7EC",
      "Negative prompt": "\uB124\uAC70\uD2F0\uBE0C \uD504\uB86C\uD504\uD2B8",
      Batch: "\uBC30\uCE58",
      "LoRA 1": "LoRA 1",
      "LoRA 2": "LoRA 2",
      "LoRA 1 strength": "LoRA 1 \uAC15\uB3C4",
      "LoRA 2 strength": "LoRA 2 \uAC15\uB3C4",
      Denoise: "\uB514\uB178\uC774\uC988",
      "System prompt": "\uC2DC\uC2A4\uD15C \uD504\uB86C\uD504\uD2B8",
      "Temperature (0 = settings)": "\uC628\uB3C4 (0 = \uC124\uC815\uAC12)",
      Guidelines: "\uC9C0\uCE68",
      "Write in English": "\uC601\uC5B4\uB85C \uC791\uC131",
      For: "\uC6A9\uB3C4",
      "Describe as": "\uC124\uBA85 \uBC29\uC2DD",
      "Extra guidelines": "\uCD94\uAC00 \uC9C0\uCE68",
      Separator: "\uAD6C\uBD84\uC790",
      "Add-ons": "\uCD94\uAC00",
      Texts: "\uD14D\uC2A4\uD2B8",
      Images: "\uC774\uBBF8\uC9C0",
      "Left px": "\uC67C\uCABD px",
      "Top px": "\uC704 px",
      "Right px": "\uC624\uB978\uCABD px",
      "Bottom px": "\uC544\uB798 px",
      "File name": "\uD30C\uC77C \uC774\uB984",
      Note: "\uBA54\uBAA8",
      Value: "\uAC12",
      Scale: "\uBC30\uC728",
      "Final scale": "\uCD5C\uC885 \uBC30\uC728",
      Radius: "\uBC18\uACBD",
      Amount: "\uC591",
      Level: "\uB808\uBCA8",
      Degrees: "\uAC01\uB3C4",
      Strength: "\uAC15\uB3C4",
      Softness: "\uBD80\uB4DC\uB7EC\uC6C0",
      "Block size": "\uBE14\uB85D \uD06C\uAE30",
      Opacity: "\uBD88\uD22C\uBA85\uB3C4",
      Mode: "\uBAA8\uB4DC",
      Brightness: "\uBC1D\uAE30",
      Contrast: "\uB300\uBE44",
      Saturation: "\uCC44\uB3C4",
      Warmth: "\uC0C9\uC628\uB3C4",
      Gamma: "\uAC10\uB9C8",
      "Black point": "\uBE14\uB799 \uD3EC\uC778\uD2B8",
      "White point": "\uD654\uC774\uD2B8 \uD3EC\uC778\uD2B8",
      Channel: "\uCC44\uB110",
      "Canvas width": "\uCE94\uBC84\uC2A4 \uB108\uBE44",
      "Canvas height": "\uCE94\uBC84\uC2A4 \uB192\uC774",
      Feather: "\uD398\uB354",
      "Position %": "\uC704\uCE58 %",
      Colors: "\uC0C9\uC0C1",
      // simple mode
      Generate: "\uC0DD\uC131",
      Reference: "\uCC38\uC870",
      Options: "\uC635\uC158",
      Enhance: "\uD504\uB86C\uD504\uD2B8 \uAC15\uD654",
      "Use as reference": "\uCC38\uC870\uB85C \uC0AC\uC6A9",
      "To canvas": "\uCE94\uBC84\uC2A4\uB85C",
      "Describe your image\u2026": "\uB9CC\uB4E4\uACE0 \uC2F6\uC740 \uC774\uBBF8\uC9C0\uB97C \uC124\uBA85\uD558\uC138\uC694\u2026",
      "Describe what you want below and press Generate.": "\uC544\uB798\uC5D0 \uC6D0\uD558\uB294 \uAC83\uC744 \uC801\uACE0 \uC0DD\uC131\uC744 \uB204\uB974\uC138\uC694.",
      "Leave empty to use the built-in proxy (recommended).": "\uBE44\uC6CC\uB450\uBA74 \uB0B4\uC7A5 \uD504\uB85D\uC2DC\uB97C \uC0AC\uC6A9\uD569\uB2C8\uB2E4 (\uAD8C\uC7A5).",
      "Write a prompt first.": "\uBA3C\uC800 \uD504\uB86C\uD504\uD2B8\uB97C \uC785\uB825\uD558\uC138\uC694.",
      Restore: "\uB418\uB3CC\uB9AC\uAE30",
      "Load workflow (API JSON)\u2026": "\uC6CC\uD06C\uD50C\uB85C\uC6B0 \uBD88\uB7EC\uC624\uAE30 (API JSON)\u2026",
      "Replace workflow\u2026": "\uC6CC\uD06C\uD50C\uB85C\uC6B0 \uBC14\uAFB8\uAE30\u2026",
      "ComfyUI Workflow": "ComfyUI \uC6CC\uD06C\uD50C\uB85C\uC6B0",
      Workflow: "\uC6CC\uD06C\uD50C\uB85C\uC6B0",
      "Prompt field": "\uD504\uB86C\uD504\uD2B8 \uCE78",
      "Image 1 field": "\uC774\uBBF8\uC9C0 1 \uCE78",
      "Image 2 field": "\uC774\uBBF8\uC9C0 2 \uCE78",
      "Video field": "\uBE44\uB514\uC624 \uCE78",
      "Seed field": "\uC2DC\uB4DC \uCE78",
      "Music models": "\uC74C\uC545 \uBAA8\uB378",
      "Music Generate": "\uC74C\uC545 \uC0DD\uC131",
      Audio: "\uC624\uB514\uC624",
      "Length (s)": "\uAE38\uC774 (\uCD08)",
      Key: "\uD0A4",
      Lyrics: "\uAC00\uC0AC",
      Style: "\uC2A4\uD0C0\uC77C",
      "Video models": "\uBE44\uB514\uC624 \uBAA8\uB378",
      "First frame": "\uCCAB \uD504\uB808\uC784",
      "Last frame": "\uB9C8\uC9C0\uB9C9 \uD504\uB808\uC784",
      "Stage-2 sigmas": "2\uB2E8\uACC4 \uC2DC\uADF8\uB9C8",
      "Model downloads": "\uBAA8\uB378 \uB2E4\uC6B4\uB85C\uB4DC",
      "Start the server with COMFY_DIR=<ComfyUI folder> to download here. Links below open in your browser.": "\uC11C\uBC84\uB97C COMFY_DIR=<ComfyUI \uD3F4\uB354> \uB85C \uC2E4\uD589\uD558\uBA74 \uC5EC\uAE30\uC11C \uBC14\uB85C \uB0B4\uB824\uBC1B\uC2B5\uB2C8\uB2E4. \uC9C0\uAE08\uC740 \uB9C1\uD06C\uAC00 \uBE0C\uB77C\uC6B0\uC800\uC5D0\uC11C \uC5F4\uB9BD\uB2C8\uB2E4.",
      "Open melody editor": "\uBA5C\uB85C\uB514 \uC5D0\uB514\uD130 \uC5F4\uAE30",
      "empty \u2014 open the editor": "\uBE44\uC5B4 \uC788\uC74C \u2014 \uC5D0\uB514\uD130\uB97C \uC5EC\uC138\uC694",
      Play: "\uC7AC\uC0DD",
      Record: "\uB179\uC74C",
      notes: "\uC74C\uD45C",
      bars: "\uB9C8\uB514",
      Bars: "\uB9C8\uB514",
      "overlapping notes dropped": "\uACB9\uCE5C \uC74C \uC81C\uC678",
      "Melody Editor": "\uBA5C\uB85C\uB514 \uC5D0\uB514\uD130",
      "Melody (ABC)": "\uBA5C\uB85C\uB514 (ABC)",
      "Click = add note \xB7 drag = move \xB7 drag right edge (or Shift+drag) = length \xB7 double-click / right-click = delete \xB7 Space = play": "\uD074\uB9AD = \uC74C \uCD94\uAC00 \xB7 \uB4DC\uB798\uADF8 = \uC774\uB3D9 \xB7 \uC624\uB978\uCABD \uB05D \uB4DC\uB798\uADF8(\uB610\uB294 Shift+\uB4DC\uB798\uADF8) = \uAE38\uC774 \xB7 \uB354\uBE14\uD074\uB9AD/\uC6B0\uD074\uB9AD = \uC0AD\uC81C \xB7 \uC2A4\uD398\uC774\uC2A4 = \uC7AC\uC0DD",
      // messages
      "Nothing here yet.": "\uC544\uC9C1 \uC544\uBB34\uAC83\uB3C4 \uC5C6\uC2B5\uB2C8\uB2E4.",
      "Connect an input first.": "\uBA3C\uC800 \uC785\uB825\uC744 \uC5F0\uACB0\uD558\uC138\uC694."
    };
    for (const [k, v] of Object.entries(KO_CARDS)) if (!(k in KO)) KO[k] = v;
    for (const [k, v] of Object.entries(KO_DIRECTOR)) if (!(k in KO)) KO[k] = v;
    read = () => {
      try {
        const v = localStorage.getItem("canvers.lang");
        if (v === "en" || v === "ko") return v;
      } catch {
      }
      return /^ko/i.test(typeof navigator === "undefined" ? "" : navigator.language) ? "ko" : "en";
    };
    report = (lang) => {
      try {
        void fetch("/canvers/applang", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ lang }) }).catch(() => void 0);
      } catch {
      }
    };
    useLang = create((set2) => ({
      lang: read(),
      setLang: (lang) => {
        try {
          localStorage.setItem("canvers.lang", lang);
        } catch {
        }
        report(lang);
        set2({ lang });
      }
    }));
    report(useLang.getState().lang);
  }
});

// src/ui/money.ts
async function offer(title, body, button, url2) {
  if (await askAction(`${t(title)}

${body}`, t(button), t("Close"))) window.open(url2, "_blank", "noopener");
}
function warnLowPoints(n4) {
  if (warned || n4 >= LOW_POINTS || dialogOpen()) return;
  warned = true;
  void offer("Your RunningHub points are running low", t("{n}P left (under 1000P).").replace("{n}", n4.toLocaleString()), "Recharge points", RECHARGE_URL);
}
function warnNeedSubscription(error) {
  if (warnedSub || dialogOpen() || !/\b(801|436)\b|APIKEY_UNSUPPORTED_FREE_USER|TASK_USER_EXCLAPI_REQUIRED/.test(error)) return;
  warnedSub = true;
  void offer("A RunningHub subscription is needed", t("The API works only on a paid subscription account.\nSubscribe and generate again."), "Open the subscription page", SUBSCRIBE_URL);
}
function moneyError(message) {
  if (/NOT_ENOUGH_WALLET|(RunningHub:\s*|^)416\b/.test(message)) void offer("Your RunningHub points are running low", t("The balance is too low, so the task was not accepted.\nRecharge and generate again."), "Recharge points", RECHARGE_URL);
  else if (/(RunningHub:\s*|^)(801|436)\b/.test(message)) void offer("A RunningHub subscription is needed", t("The API works only on a paid subscription account.\nSubscribe and generate again."), "Open the subscription page", SUBSCRIBE_URL);
}
var RECHARGE_URL, SUBSCRIBE_URL, LOW_POINTS, warned, warnedSub;
var init_money = __esm({
  "src/ui/money.ts"() {
    "use strict";
    init_dialog();
    init_i18n();
    RECHARGE_URL = "https://www.runninghub.ai/ko/vip-rights/9";
    SUBSCRIBE_URL = "https://www.runninghub.ai/ko/vip-rights/2?defaultPlan=year_top&trackSource=nav_pricing";
    LOW_POINTS = 1e3;
    warned = false;
    warnedSub = false;
  }
});

// src/ui/rhKey.tsx
async function checkKey() {
  const c = await rhConfig().catch(() => null);
  if (!c || c.hasKey === void 0) return;
  const was = useKey.getState();
  const noKey = !c.hasKey, noFlow = !c.workflowId;
  useKey.setState({ noKey, noFlow, ...(noKey || noFlow) && !was.noKey && !was.noFlow ? { open: true } : {} });
}
var import_react4, import_jsx_runtime2, useKey;
var init_rhKey = __esm({
  "src/ui/rhKey.tsx"() {
    "use strict";
    import_react4 = __toESM(require_react(), 1);
    init_esm();
    init_rh();
    init_i18n();
    import_jsx_runtime2 = __toESM(require_jsx_runtime(), 1);
    useKey = create(() => ({ noKey: false, noFlow: false, open: false }));
  }
});

// src/ui/points.ts
function load3(now = false) {
  if (!now && Date.now() - usePoints.getState().at < 2e4) return;
  usePoints.setState({ at: Date.now() });
  void checkKey();
  void getJson("/tj_studio_one/runninghub/account").then((d) => {
    if (d.ok && d.coins != null && Number.isFinite(Number(d.coins))) {
      usePoints.setState({ n: Number(d.coins), type: d.type == null ? "" : String(d.type) });
      warnLowPoints(Number(d.coins));
    } else if (!d.ok) warnNeedSubscription(String(d.error ?? ""));
  }).catch(() => {
  });
}
var import_react5, usePoints, refreshPoints, pointsAfterTask;
var init_points = __esm({
  "src/ui/points.ts"() {
    "use strict";
    import_react5 = __toESM(require_react(), 1);
    init_esm();
    init_http();
    init_money();
    init_i18n();
    init_rhKey();
    usePoints = create(() => ({ n: null, type: "", at: 0 }));
    refreshPoints = () => load3(true);
    pointsAfterTask = () => {
      load3(true);
      setTimeout(() => load3(true), 8e3);
    };
  }
});

// src/backend/rh.ts
function syncModelMode() {
  const s = useRh.getState();
  if (!isCloud() && s.def === "rh" && !s.comfy) return;
  const on = rhActive();
  if (lastActive !== void 0 && on !== lastActive) resetOptions();
  lastActive = on;
  applyModelMode(on ? "rh" : "local");
}
async function loadComfy() {
  const cloud = isCloud();
  const comfy = await (cloud ? getJson("/object_info/TJ_H3Reference").then((d) => !!d.TJ_H3Reference) : getJson("/system_stats").then((d) => !!d.system)).catch(() => false);
  if (isCloud() === cloud) useRh.setState({ comfy, down: !comfy });
}
async function pollRh(task) {
  const have = finished.get(String(task.taskId));
  if (have) return { ok: true, state: "SUCCESS", byNode: have };
  const r = await postJson(`${BASE2}poll`, task).catch((e) => ({ ok: false, error: e.message }));
  if (r.ok) {
    const n4 = r.code === 807 ? (notFound.get(String(task.taskId)) ?? 0) + 1 : 0;
    notFound.set(String(task.taskId), n4);
    if (n4 >= 3) return { ok: true, state: "FAILED", error: rhGone() };
  }
  if (r.ok && r.state === "SUCCESS" && Object.keys(r.byNode || {}).length) {
    finished.set(String(task.taskId), r.byNode);
    console.info("[RunningHub] cost:", r.cost);
  }
  return r;
}
async function recoverRh(id) {
  const task = rhTaskOf(id);
  if (!task) return "unknown";
  const r = await pollRh(task);
  if (r.ok && r.state === "SUCCESS" && r.byNode) return { byNode: r.byNode };
  return r.ok && r.state === "FAILED" ? "failed" : "pending";
}
async function cancelRh(id) {
  const taskId = rhTaskOf(id)?.taskId;
  if (!taskId || cancelled.has(taskId)) return;
  cancelled.add(taskId);
  const r = await postJson(`${BASE2}cancel`, { taskId }).catch((e) => ({ ok: false, error: e.message }));
  if (!r.ok && !String(r.error).includes("NOT_FOUND")) {
    cancelled.delete(taskId);
    void cancelRefused(r.error, taskId);
  }
}
async function followRh(id, signal, progress) {
  const task = rhTaskOf(id);
  if (!task) throw new Error(rhLost());
  const t0 = Date.now();
  const stop = () => {
    void cancelRh(id);
  };
  signal?.addEventListener("abort", stop);
  try {
    for (let errors = 0; ; ) {
      if (signal?.aborted) {
        await cancelRh(id);
        throw new Error("cancelled");
      }
      const r = await pollRh(task);
      refreshPoints();
      if (signal?.aborted) continue;
      if (!r.ok) {
        if (++errors > 5) {
          await cancelRh(id);
          throw new Error(r.error || "RunningHub poll failed");
        }
      } else if (r.state === "FAILED") throw new Error(r.error === rhGone() ? r.error : `RunningHub: ${r.error || "task failed"}`);
      else if (r.state === "SUCCESS") {
        if (!Object.keys(r.byNode || {}).length) throw new Error("RunningHub finished but returned no files");
        return r.byNode;
      } else errors = 0;
      progress(`${r.state === "RUNNING" ? t("RunningHub: generating") : t("RunningHub: queued")} ${clockSince(t0)}`);
      await pause(5e3, signal);
    }
  } finally {
    signal?.removeEventListener("abort", stop);
    pointsAfterTask();
  }
}
async function runOnRunningHub(graph, signal, progress, remember, plus = false) {
  if (Object.values(graph).some((n4) => n4.class_type === "TextGenerate")) return null;
  const check = await postJson(`${BASE2}check`, { graph }).catch(() => null);
  if (!check) throw new Error(t("RunningHub needs the STUDIO ONE node pack v1.76 or newer."));
  if (check.local) return null;
  const g = structuredClone(graph);
  const named = KNOWN_NAMES;
  for (const n4 of Object.values(g)) for (const [k, v] of Object.entries(n4.inputs)) if (typeof v === "string" && named[baseName(v)]) n4.inputs[k] = named[baseName(v)];
  if (!Object.values(g).some((n4) => n4.class_type === "SaveImage")) {
    for (const n4 of Object.values(g)) if (n4.class_type === "PreviewImage") {
      n4.class_type = "SaveImage";
      n4.inputs.filename_prefix = "runninghub_preview/RH";
    }
  }
  const t0 = Date.now();
  const clock = () => clockSince(t0);
  const stop = () => {
    if (signal?.aborted) throw new Error("cancelled");
  };
  stop();
  progress(t("RunningHub: uploading"));
  remember(RH_ID);
  const send2 = { graph: g, ...plus ? { instanceType: "plus" } : {} };
  let task = await postJson(`${BASE2}submit`, send2);
  while (!task.ok && String(task.error).includes("TASK_QUEUE_MAXED")) {
    stop();
    progress(`${t("RunningHub: waiting for a free slot")} ${clock()}`);
    await pause(1e4, signal);
    stop();
    task = await postJson(`${BASE2}submit`, send2);
  }
  if (!task.ok) {
    const missing = String(task.error).match(/_name\d?: '([^']+\.(?:safetensors|ckpt|gguf|pt|pth))' not in|Model not found in [^:]+: ([^"\\]+?\.(?:safetensors|ckpt|gguf|pt|pth))|with filename '([^']+)' not found/)?.slice(1).find(Boolean);
    if (missing) throw new Error(`RunningHub\uC5D0 \uC5C6\uB294 \uBAA8\uB378\uC785\uB2C8\uB2E4: ${baseName(missing)}. \uBAA8\uB378 \uC124\uC815\uC5D0\uC11C \u{1F50E} RunningHub\uB85C \uACE8\uB77C \uC8FC\uC138\uC694.`);
    throw new Error(task.error || "RunningHub submit failed");
  }
  const id = rhTaskId({ taskId: task.taskId, ids: task.ids, prefixes: task.prefixes });
  remember(id);
  return followRh(id, signal, progress);
}
var import_react6, BACKEND_PARAM, DEFAULT_KEY, readDefault, useRh, rhActive, lastActive, backendOf, BASE2, rhConfig, KNOWN_NAMES, useMissing, GPU_PARAM, isH3Card, baseName, RH_ID, isRhId, rhTaskId, rhTaskOf, notFound, rhGone, finished, rhLost, cancelled, warned2, cancelRefused, pause, clockSince;
var init_rh = __esm({
  "src/backend/rh.ts"() {
    "use strict";
    import_react6 = __toESM(require_react(), 1);
    init_esm();
    init_http();
    init_options();
    init_cloud();
    init_dialog();
    init_i18n();
    init_points();
    init_rhKey();
    BACKEND_PARAM = "__backend";
    DEFAULT_KEY = "canvers.rh.default";
    readDefault = () => {
      try {
        return localStorage.getItem(DEFAULT_KEY) === "rh" ? "rh" : "local";
      } catch {
        return "local";
      }
    };
    useRh = create(() => ({ def: readDefault(), comfy: false, down: false }));
    rhActive = () => isCloud() || useRh.getState().comfy && useRh.getState().def === "rh";
    useRh.subscribe(syncModelMode);
    useCloud.subscribe(syncModelMode);
    backendOf = (own) => isCloud() ? "rh" : own === "rh" || own === "local" ? own : useRh.getState().def;
    if (typeof window !== "undefined") {
      void loadComfy();
      window.addEventListener("focus", () => {
        void loadComfy();
      });
      useCloud.subscribe(() => {
        void loadComfy();
      });
      setInterval(() => {
        void loadComfy();
      }, 8e3);
    }
    BASE2 = "/tj_studio_one/runninghub/";
    rhConfig = () => getJson(`${BASE2}config`);
    KNOWN_NAMES = { "z-Image-Vae.safetensors": "ae.safetensors" };
    useMissing = create(() => ({ set: /* @__PURE__ */ new Set(), asked: false }));
    GPU_PARAM = "__gpu";
    isH3Card = (defId, engineId) => defId === "h3-image" || defId === "video-generate" && (engineId ?? "h3").startsWith("h3");
    baseName = (v) => v.split("\\").join("/").split("/").pop() || v;
    RH_ID = "rh:";
    isRhId = (id) => id.startsWith(RH_ID);
    rhTaskId = (task) => RH_ID + JSON.stringify(task);
    rhTaskOf = (id) => {
      try {
        return JSON.parse(id.slice(RH_ID.length));
      } catch {
        return null;
      }
    };
    notFound = /* @__PURE__ */ new Map();
    rhGone = () => t("This RunningHub task was cancelled or has expired");
    finished = /* @__PURE__ */ new Map();
    rhLost = () => t("The page was closed while this was being sent to RunningHub. It was not sent again: check your RunningHub task list.");
    cancelled = /* @__PURE__ */ new Set();
    warned2 = /* @__PURE__ */ new Set();
    cancelRefused = (reason, taskId) => warned2.has(taskId) ? Promise.resolve() : (warned2.add(taskId), notify(`${t("RunningHub cancel failed")}: ${reason || "?"}
${t("If the task keeps running you are charged. Task number")} ${taskId}`));
    pause = (ms, signal) => new Promise((done) => {
      const end = () => {
        clearTimeout(timer2);
        signal?.removeEventListener("abort", end);
        done();
      };
      const timer2 = setTimeout(end, ms);
      signal?.addEventListener("abort", end);
    });
    clockSince = (t0) => {
      const s = Math.round((Date.now() - t0) / 1e3);
      return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
    };
  }
});

// src/backend/llmGuard.ts
async function comfyGenerating() {
  try {
    const q = await getJson("/queue");
    return (q.queue_running?.length ?? 0) + (q.queue_pending?.length ?? 0) > 0;
  } catch {
    return false;
  }
}
function show(place, text3) {
  useLlmNotice.setState({ [place]: text3 });
}
async function acquireLocalLlm(backend, place = "bottom") {
  if (isCloud() || !isLocalBackend(backend)) return () => {
  };
  let done = false, free;
  const mine = new Promise((r) => {
    free = r;
  });
  const prev = chain;
  chain = chain.then(() => mine);
  const release = () => {
    if (done) return;
    done = true;
    if (activeLocal > 0 && started) activeLocal--;
    free();
  };
  let started = false;
  await prev;
  let cancelled2 = false;
  const entry = { place, cancel: () => {
    cancelled2 = true;
  } };
  try {
    let idle = 0, shown = false, sawBusy = false;
    while (!cancelled2) {
      if (await comfyGenerating()) {
        sawBusy = true;
        idle = 0;
      } else if (!sawBusy || ++idle >= IDLE_CHECKS) break;
      if (!shown) {
        shown = true;
        waiting.add(entry);
        show(place, t("Generating now \u2014 the local LLM waits until it is done (a local LLM running together with a generation can make it fail and stop ComfyUI). To use the AI right away, switch the LLM to OpenRouter."));
      }
      await sleep(2e3);
    }
  } catch (e) {
    cleanup();
    release();
    throw e;
  }
  cleanup();
  if (cancelled2) {
    release();
    throw new Error(t("Cancelled while waiting for the generation to finish"));
  }
  started = true;
  activeLocal++;
  return release;
  function cleanup() {
    waiting.delete(entry);
    if (![...waiting].some((w) => w.place === place)) show(place, null);
  }
}
async function waitForLocalLlmIdle(cancelled2 = () => false) {
  if (activeLocal === 0 || cancelled2()) return;
  show("bottom", t("A local LLM is running \u2014 the generation starts as soon as it is done (they must not run together)."));
  try {
    while (activeLocal > 0 && !cancelled2()) await sleep(200);
  } finally {
    show("bottom", null);
  }
}
var useLlmNotice, isLocalBackend, IDLE_CHECKS, sleep, waiting, chain, activeLocal;
var init_llmGuard = __esm({
  "src/backend/llmGuard.ts"() {
    "use strict";
    init_esm();
    init_http();
    init_cloud();
    init_i18n();
    useLlmNotice = create(() => ({ live: null, bottom: null }));
    isLocalBackend = (backend) => backend !== "openrouter";
    IDLE_CHECKS = 2;
    sleep = (ms) => new Promise((r) => setTimeout(r, ms));
    waiting = /* @__PURE__ */ new Set();
    chain = Promise.resolve();
    activeLocal = 0;
  }
});

// src/backend/translationsFirst.ts
function setTranslationsFirst(fn) {
  first = fn;
}
async function translationsFirst(cancelled2 = () => false) {
  while (active && first() && !cancelled2()) await new Promise((r) => setTimeout(r, 100));
}
var active, first;
var init_translationsFirst = __esm({
  "src/backend/translationsFirst.ts"() {
    "use strict";
    active = 0;
    first = () => false;
  }
});

// src/backend/comfy.ts
var comfy_exports = {};
__export(comfy_exports, {
  LOST_MESSAGE: () => LOST_MESSAGE,
  assetFromFile: () => assetFromFile,
  cancelPrompt: () => cancelPrompt,
  clearInflight: () => clearInflight,
  clearPlan: () => clearPlan,
  clientId: () => clientId,
  ensureInput: () => ensureInput,
  fetchBlob: () => fetchBlob,
  forgetInflight: () => forgetInflight,
  freeModels: () => freeModels,
  interrupt: () => interrupt,
  keepSocket: () => keepSocket,
  markResume: () => markResume,
  objectInfo: () => objectInfo,
  onSocket: () => onSocket,
  onSocketOpen: () => onSocketOpen,
  promptGone: () => promptGone,
  readInflight: () => readInflight,
  readPlans: () => readPlans,
  recoverPrompt: () => recoverPrompt,
  rhPlus: () => rhPlus,
  rhRuns: () => rhRuns,
  runContext: () => runContext,
  runPrompt: () => runPrompt,
  systemStats: () => systemStats,
  takeResume: () => takeResume,
  uid: () => uid,
  uploadToInput: () => uploadToInput,
  viewUrl: () => viewUrl,
  writePlan: () => writePlan
});
async function systemStats() {
  return getJson("/system_stats");
}
async function objectInfo(cls) {
  return getJson(`/object_info/${encodeURIComponent(cls)}`);
}
function friendlyError(m) {
  if (/VHS failed to extract audio/i.test(m)) return "This video has no sound track, and the video loader needs one. Add a sound track first (Add Audio to Video card), or use a clip that was generated here.";
  return m;
}
async function interrupt(promptId) {
  if (!promptId) return;
  try {
    const res = await fetch(url("/interrupt"), { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ prompt_id: promptId }) });
    const d = await res.json().catch(() => null);
    if (d?.taskId) void cancelRefused(d.error, d.taskId);
  } catch {
  }
}
async function cancelPrompt(promptId) {
  if (isRhId(promptId)) return cancelRh(promptId);
  try {
    await fetch(url("/queue"), { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ delete: [promptId] }) });
  } catch {
  }
  await interrupt(promptId);
}
async function promptGone(promptId) {
  try {
    const q = await getJson("/queue");
    if ([...q.queue_running ?? [], ...q.queue_pending ?? []].some((j) => j[1] === promptId)) return false;
    return !(await getJson(`/history/${promptId}`))[promptId];
  } catch {
    return false;
  }
}
async function uploadToInput(blob, name) {
  const ext = blob.type.includes("jpeg") ? "jpg" : blob.type.includes("webp") ? "webp" : blob.type.includes("mp4") ? "mp4" : blob.type.includes("webm") ? "webm" : "png";
  const fd = new FormData();
  fd.append("image", blob, name ?? `canvers_${uid("")}.${ext}`);
  fd.append("type", "input");
  fd.append("overwrite", "true");
  const r = await fetch(url("/upload/image"), { method: "POST", body: fd });
  if (!r.ok) throw new Error(`upload failed: HTTP ${r.status}`);
  const j = await r.json();
  return { filename: j.name, subfolder: j.subfolder ?? "", type: "input" };
}
async function fetchBlob(a) {
  const u = typeof a === "string" ? a : a.url;
  const r = await fetch(u);
  if (!r.ok) throw new Error(`cannot read ${u}: HTTP ${r.status}`);
  return r.blob();
}
async function ensureInput(a) {
  if (a.file?.type === "input") return a.file.subfolder ? `${a.file.subfolder}/${a.file.filename}` : a.file.filename;
  const ref = await uploadToInput(await fetchBlob(a));
  return ref.filename;
}
function assetFromFile(f, type = "image", port) {
  return { id: uid(), type, url: viewUrl(f), file: f, port };
}
function openSocket() {
  if (ws && ws.readyState === WebSocket.OPEN) return Promise.resolve();
  if (opening) return opening;
  opening = new Promise((resolve) => {
    const s = new WebSocket(wsUrl(clientId));
    ws = s;
    s.onopen = () => {
      opening = null;
      resolve();
      for (const l of openers) l();
    };
    s.onerror = () => {
      opening = null;
      resolve();
    };
    s.onclose = () => {
      if (ws === s) {
        ws = null;
        opening = null;
      }
    };
    s.binaryType = "blob";
    s.onmessage = (ev) => {
      if (typeof ev.data !== "string") {
        void ev.data.arrayBuffer().then((buf2) => {
          const v = new DataView(buf2);
          const kind = v.getUint32(0);
          if (kind === 1 || kind === 4) {
            const fmt = v.getUint32(4);
            const blob = new Blob([buf2.slice(kind === 4 ? 8 + v.getUint32(4) : 8)], { type: fmt === 2 ? "image/png" : "image/jpeg" });
            for (const l of listeners2) l({ type: "b_preview", data: blob });
          }
        });
        return;
      }
      try {
        const m = JSON.parse(ev.data);
        for (const l of listeners2) l(m);
      } catch {
      }
    };
  });
  return opening;
}
function onSocket(l) {
  listeners2.add(l);
  void openSocket();
  return () => listeners2.delete(l);
}
function onSocketOpen(l) {
  openers.add(l);
  if (ws?.readyState === WebSocket.OPEN) l();
  else void openSocket();
  return () => {
    openers.delete(l);
  };
}
function readInflight() {
  try {
    return JSON.parse(localStorage.getItem(winKey(INFLIGHT_KEY)) ?? "{}");
  } catch {
    return {};
  }
}
function writeInflight(v) {
  try {
    localStorage.setItem(winKey(INFLIGHT_KEY), JSON.stringify(v));
  } catch {
  }
}
function forgetInflight(promptId) {
  const v = readInflight();
  let changed = false;
  for (const [k, e] of Object.entries(v)) if (e.promptId === promptId) {
    delete v[k];
    changed = true;
  }
  if (changed) writeInflight(v);
}
function readPlans() {
  try {
    return JSON.parse(localStorage.getItem(winKey(PLAN_KEY)) ?? "{}");
  } catch {
    return {};
  }
}
function writePlan(nodeId, plan) {
  const v = readPlans();
  v[nodeId] = plan;
  try {
    localStorage.setItem(winKey(PLAN_KEY), JSON.stringify(v));
  } catch {
  }
}
function clearPlan(nodeId) {
  const v = readPlans();
  if (nodeId in v) {
    delete v[nodeId];
    try {
      localStorage.setItem(winKey(PLAN_KEY), JSON.stringify(v));
    } catch {
    }
  }
}
function takeResume(nodeId) {
  if (!resumeNodes.delete(nodeId)) return void 0;
  return readPlans()[nodeId];
}
function clearInflight() {
  try {
    localStorage.removeItem(winKey(INFLIGHT_KEY));
    localStorage.removeItem(winKey(PLAN_KEY));
  } catch {
  }
}
function collectOutput(out, nodeId, output) {
  out.raw[nodeId] = output;
  for (const im of output?.images ?? []) out.images.push({ filename: im.filename, subfolder: im.subfolder ?? "", type: im.type ?? "output" });
  for (const v of output?.gifs ?? output?.videos ?? []) out.videos.push({ filename: v.filename, subfolder: v.subfolder ?? "", type: v.type ?? "output" });
  for (const a of output?.audio ?? []) out.audios.push({ filename: a.filename, subfolder: a.subfolder ?? "", type: a.type ?? "output" });
  for (const tx of output?.text ?? []) out.texts.push(String(tx));
}
function rhResult(promptId, byNode) {
  const out = { promptId, images: [], videos: [], audios: [], texts: [], raw: {} };
  for (const [nid, o] of Object.entries(byNode)) collectOutput(out, nid, o);
  return out;
}
async function recoverPrompt(promptId) {
  if (isRhId(promptId)) {
    const r = await recoverRh(promptId);
    return r === "pending" || r === "unknown" ? "pending" : r === "failed" ? "failed" : rhResult(promptId, r.byNode);
  }
  try {
    const e = (await getJson(`/history/${promptId}`))[promptId];
    if (e) {
      if (e.status?.status_str === "error") return "failed";
      if (!e.status?.completed && !Object.keys(e.outputs ?? {}).length) return "pending";
      const out = { promptId, images: [], videos: [], audios: [], texts: [], raw: {} };
      for (const [nid, o] of Object.entries(e.outputs ?? {})) collectOutput(out, nid, o);
      return out;
    }
    const q = await getJson("/queue");
    if ([...q.queue_running ?? [], ...q.queue_pending ?? []].some((j) => j[1] === promptId)) return "pending";
  } catch {
    return "pending";
  }
  return null;
}
async function runPrompt(graph, opts = {}) {
  const run = () => queuePrompt(graph, opts).catch((e) => {
    moneyError(e.message ?? "");
    throw e;
  });
  if (!isCloud()) return run();
  const timer2 = setInterval(refreshPoints, 5e3);
  try {
    return await run();
  } finally {
    clearInterval(timer2);
    pointsAfterTask();
  }
}
async function queuePrompt(graph, opts) {
  const cancelled2 = () => !!opts.signal?.aborted;
  const stopped = () => {
    if (cancelled2()) throw new Error("cancelled");
  };
  await waitForLocalLlmIdle(cancelled2);
  stopped();
  const ctx = opts.signal ? runContext.get(opts.signal) : void 0;
  const nodeOfRun = ctx?.node;
  const meta = opts.meta || ctx?.seed !== void 0 ? { ...ctx?.seed !== void 0 ? { seed: ctx.seed } : {}, ...opts.meta } : void 0;
  const attached = !!opts.attach && isRhId(opts.attach);
  if (attached || !opts.attach && opts.signal && rhRuns.has(opts.signal)) {
    let id = attached ? opts.attach : "";
    const remember = (next) => {
      id = next;
      opts.onQueued?.(next);
      if (nodeOfRun) {
        const v = readInflight();
        v[nodeOfRun] = { promptId: next, t: Date.now(), ...meta ? { meta } : {} };
        writeInflight(v);
      }
    };
    const progress = (label) => opts.onProgress?.(50, label);
    if (attached && opts.signal) rhRuns.add(opts.signal);
    try {
      const byNode = attached ? await followRh(id, opts.signal, progress) : await runOnRunningHub(graph, opts.signal, progress, remember, !!opts.signal && rhPlus.has(opts.signal));
      if (byNode) return rhResult(id, byNode);
    } finally {
      if (id) forgetInflight(id);
    }
  }
  await openSocket();
  let promptId;
  if (opts.attach) promptId = opts.attach;
  else {
    await translationsFirst(cancelled2);
    stopped();
    const res = await fetch(url("/prompt"), {
      method: "POST",
      headers: { "Content-Type": "application/json", ...OURS },
      // VHS_VideoCombine reads these from the workflow extra: without them it leaves a silent video and a first-frame PNG next to the "-audio" file
      body: JSON.stringify({ prompt: graph, client_id: clientId, ...opts.signal && rhPlus.has(opts.signal) ? { instanceType: "plus" } : {}, extra_data: { extra_pnginfo: { workflow: { extra: { VHS_KeepIntermediate: false, VHS_MetadataImage: false } } } } })
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || data.error) {
      const nodeErr = data.node_errors ? Object.values(data.node_errors).map((n4) => (n4.errors ?? []).map((e) => e.message + (e.details ? ` (${e.details})` : "")).join("; ")).filter(Boolean).join(" | ") : "";
      throw new Error([data.error?.message, nodeErr].filter(Boolean).join(" \u2014 ") || `queue failed: HTTP ${res.status}`);
    }
    promptId = data.prompt_id;
  }
  if (opts.signal?.aborted) {
    await cancelPrompt(promptId);
    throw new Error("cancelled");
  }
  opts.onQueued?.(promptId);
  if (nodeOfRun) {
    const v = readInflight();
    v[nodeOfRun] = { promptId, t: Date.now(), ...meta ? { meta } : {} };
    writeInflight(v);
  }
  return new Promise((resolve, reject) => {
    const out = { promptId, images: [], videos: [], audios: [], texts: [], raw: {} };
    let settled = false;
    let poll;
    const finish = (err) => {
      if (settled) return;
      settled = true;
      forgetInflight(promptId);
      off();
      if (poll) clearInterval(poll);
      opts.signal?.removeEventListener("abort", onAbort);
      if (err) return reject(err);
      if (out.images.length || out.videos.length || out.audios.length || out.texts.length) return resolve(out);
      void (async () => {
        for (let i = 0; i < 6; i++) {
          try {
            const h = (await getJson(`/history/${promptId}`))[promptId];
            if (h?.outputs && Object.keys(h.outputs).length) {
              for (const [nid, o] of Object.entries(h.outputs)) collect(nid, o);
              break;
            }
          } catch {
          }
          await new Promise((r) => setTimeout(r, 400));
        }
        resolve(out);
      })();
    };
    const collect = (nodeId, output) => {
      out.raw[nodeId] = output;
      for (const im of output?.images ?? []) out.images.push({ filename: im.filename, subfolder: im.subfolder ?? "", type: im.type ?? "output" });
      for (const v of output?.gifs ?? output?.videos ?? []) out.videos.push({ filename: v.filename, subfolder: v.subfolder ?? "", type: v.type ?? "output" });
      for (const a of output?.audio ?? []) out.audios.push({ filename: a.filename, subfolder: a.subfolder ?? "", type: a.type ?? "output" });
      for (const tx of output?.text ?? []) out.texts.push(String(tx));
    };
    let seen = false;
    const off = onSocket((m) => {
      const d = m.data ?? {};
      if (d.prompt_id && d.prompt_id !== promptId) return;
      if (d.prompt_id === promptId && m.type !== "execution_success") seen = true;
      if (m.type === "kj_preview_override") {
        if (opts.previewKey && seen && typeof d.image === "string") opts.onPreview?.(`data:${d.mime ?? "image/jpeg"};base64,${d.image}`, d.step, d.total);
      } else if (m.type === "progress" && d.max) {
        opts.onProgress?.(Math.round(d.value / d.max * 100), `${d.value}/${d.max}`);
        opts.onStep?.(d.value, d.max, String(d.node ?? ""));
      } else if (m.type === "executing" && d.node === null) finish();
      else if (m.type === "executed") collect(String(d.node), d.output);
      else if (m.type === "execution_success") finish();
      else if (m.type === "execution_error") finish(new Error(friendlyError(d.exception_message || "execution error")));
      else if (m.type === "execution_interrupted") finish(new Error("cancelled"));
    });
    const onAbort = () => {
      void cancelPrompt(promptId);
      finish(new Error("cancelled"));
    };
    opts.signal?.addEventListener("abort", onAbort);
    let ticks = 0;
    poll = setInterval(async () => {
      try {
        const h = await getJson(`/history/${promptId}`);
        const e = h[promptId];
        if (!e) {
          if (++ticks % 6 === 0 && await promptGone(promptId)) finish(new Error(LOST_MESSAGE));
          return;
        }
        if (e.status?.status_str === "error") {
          if ((e.status.messages ?? []).some((x) => x?.[0] === "execution_interrupted")) return finish(new Error("cancelled"));
          const msg = (e.status.messages ?? []).find((x) => x[0] === "execution_error")?.[1]?.exception_message;
          return finish(new Error(friendlyError(msg || "execution error")));
        }
        if (e.outputs && (e.status?.completed || Object.keys(e.outputs).length)) {
          out.images = [];
          out.videos = [];
          out.audios = [];
          out.texts = [];
          for (const [nid, o] of Object.entries(e.outputs)) collect(nid, o);
          if (e.status?.completed) finish();
        }
      } catch {
      }
    }, 1500);
  });
}
async function freeModels() {
  try {
    await postJson("/free", { unload_models: true, free_memory: true });
  } catch {
  }
}
var clientId, viewUrl, LOST_MESSAGE, ws, listeners2, openers, opening, keepSocket, runContext, rhRuns, rhPlus, INFLIGHT_KEY, PLAN_KEY, resumeNodes, markResume;
var init_comfy = __esm({
  "src/backend/comfy.ts"() {
    "use strict";
    init_rh();
    init_points();
    init_money();
    init_cloud();
    init_http();
    init_llmGuard();
    init_translationsFirst();
    init_windowSlot();
    init_uid();
    init_uid();
    clientId = globalThis.crypto?.randomUUID?.() ?? String(Math.random()).slice(2);
    viewUrl = (f) => url(`/view?filename=${encodeURIComponent(f.filename)}&subfolder=${encodeURIComponent(f.subfolder)}&type=${f.type}`);
    LOST_MESSAGE = "ComfyUI restarted or dropped this job, so it will not finish. Press Generate again.";
    ws = null;
    listeners2 = /* @__PURE__ */ new Set();
    openers = /* @__PURE__ */ new Set();
    opening = null;
    keepSocket = () => {
      void openSocket();
    };
    runContext = /* @__PURE__ */ new WeakMap();
    rhRuns = /* @__PURE__ */ new WeakSet();
    rhPlus = /* @__PURE__ */ new WeakSet();
    INFLIGHT_KEY = "canvers.inflight.v1";
    PLAN_KEY = "canvers.runplan.v1";
    resumeNodes = /* @__PURE__ */ new Set();
    markResume = (nodeId) => {
      resumeNodes.add(nodeId);
    };
  }
});

// mcp/server.ts
init_settings();
import fs from "node:fs";
import path2 from "node:path";

// src/engine/run.ts
init_comfy();

// src/backend/installNeed.ts
init_rh();
init_esm();
init_comfy();
init_cloud();
init_cloudLimits();
init_i18n();
var SEEDVR2 = ["SeedVR2LoadDiTModel", "SeedVR2LoadVAEModel", "SeedVR2VideoUpscaler"];
var CARDS = {
  "krea2-edit": ["Krea2EfficientEdit", "Krea2EditGroundedEncode"],
  "krea2-identity": ["Krea2EditModelPatch", "Krea2EditGroundedEncode"],
  "krea2-control": ["Krea2ControlLoRALoader", "Krea2ControlImageEncode", "Krea2ControlApply"],
  controlnet: ["AIO_Preprocessor"],
  "face-redraw": ["UltralyticsDetectorProvider"],
  "pp-deblur": ["TJ_RTXDeblur"],
  "pp-denoise": ["TJ_NODE_RTXDenoise"],
  "pp-skin": ["TJ_SkinRetouch"],
  "pp-motion": ["TJ_MotionSmooth"],
  "pp-interpolate": ["RIFEInterpolation"]
};
var ENGINES = {
  // "card/engine" or engine
  ideogram46: ["Ideogram46MagicPrompt", "Ideogram4Scheduler"],
  "ideogram46-edit": ["Ideogram46MagicPrompt", "Ideogram46Snapback"],
  seedvr2: SEEDVR2,
  kandinsky: ["KandinskyImageSRLoader", "KandinskyImageSRUpscale"],
  vosr: ["VOSR2ModelLoader", "VOSR2Upscale"],
  flashvsr: ["FlashVSRInitPipe", "FlashVSRNodeAdv"],
  recavsr: ["ReCaVSRLoader", "ReCaVSRUpscale"],
  relayvsr: ["RelayVSRConditioning", "VSRDecode"],
  taomate: ["TaoMateUpsamplerLoader", "TaoMateVSRPrepare", "TaoMateVSRSampling"],
  rtx: ["TJ_NODE_RTXVSR"],
  "outpaint/klein": ["ImagePadKJ"]
};
var UPSCALER = { h3: ["MinimaxH3LatentUpscaler3D"], tiled: ["TJLatentUpscaleTiledMP"] };
var DEBLUR = ["TJ_RTXDeblur"];
var OPTIONS = {
  // param id -> value
  hires_upscaler: UPSCALER,
  h3_upscaler: UPSCALER,
  turbo: { anyflow2: ["AnyFlow2LoraLoader", "AnyFlow2Sigmas"] },
  hires_upscale_dim: { "2d": ["MinimaxH3LatentUpscalerNode2D"] },
  continuity: { onetake: ["TJ_H3_LatentContinuation"] },
  attn_backend: { solattn_kijai: ["SolAttnPatch"] },
  deblur: { LOW: DEBLUR, MEDIUM: DEBLUR, HIGH: DEBLUR, ULTRA: DEBLUR },
  grain_on: { true: ["TJ_FilmGrain"] },
  codec_on: { true: ["CodecOPSDRef2VAEncode", "CodecOPSDLoRA"] }
};
var GGUF = ["UnetLoaderGGUF"];
var LOCAL = ["TJ_H3Reference"];
var CLOUD_CARDS = { "pp-skin": ["TJ_SkinRetouch"], "pp-motion": ["TJ_MotionSmooth"], "pp-grain": LOCAL, "krea2-edit": LOCAL };
var CLOUD_ENGINES = { recavsr: ENGINES.recavsr, taomate: ENGINES.taomate };
var CLOUD_OPTIONS = {
  h3_upscaler: { tiled: UPSCALER.tiled },
  mode: { Ratio: LOCAL },
  grain_on: { true: LOCAL }
};
var cloudOption = (paramId, value) => CLOUD_OPTIONS[paramId]?.[value];
var ALL = [...new Set([CARDS, ENGINES, ...Object.values(OPTIONS)].flatMap((m) => Object.values(m).flat()).concat(GGUF))];
var CLOUD_ALL = [...new Set([...Object.values(CLOUD_CARDS), ...Object.values(CLOUD_ENGINES), ...Object.values(CLOUD_OPTIONS).flatMap((m) => Object.values(m)), LOCAL].flat())];
var useInstall = create(() => ({ missing: /* @__PURE__ */ new Set() }));
async function loadInstalled() {
  const cloud = useCloud.getState().cloud;
  const gone = await Promise.all((cloud ? CLOUD_ALL : [.../* @__PURE__ */ new Set([...ALL, ...CLOUD_ALL])]).map((c) => objectInfo(c).then((r) => r && !r[c] ? c : "").catch(() => "")));
  if (useCloud.getState().cloud === cloud) useInstall.setState({ missing: new Set(gone.filter(Boolean)) });
}
var why = (names) => {
  const miss = (names ?? []).filter((n4) => useInstall.getState().missing.has(n4));
  return miss.length ? `${t("Needs install")}: ${miss.join(", ")}` : "";
};
var cloudNow = () => useCloud.getState().cloud;
var down = (names, rh) => (rh || cloudNow()) && !!names && useRh.getState().down;
var cardDown = (defId, rh = useRh.getState().def === "rh") => down(CLOUD_CARDS[defId], rh);
var engineDown = (engineId, rh = false) => down(CLOUD_ENGINES[engineId ?? ""], rh);
var optionDown = (paramId, value, rh = false) => down(cloudOption(paramId, value), rh);
var local = (names, rh) => (rh || cloudNow()) && !!names && (useRh.getState().down || !why(names));
var engineLocal = (engineId, rh = false) => local(CLOUD_ENGINES[engineId ?? ""], rh);
if (typeof window !== "undefined") {
  void loadInstalled();
  window.addEventListener("focus", () => {
    void loadInstalled();
  });
  useCloud.subscribe(() => {
    void loadInstalled();
  });
  useRh.subscribe((s, was) => {
    if (s.down !== was.down) void loadInstalled();
  });
}

// src/engine/run.ts
init_rh();
init_dialog();
init_cloud();
init_http();

// src/backend/h3.ts
init_cloud();
init_http();

// src/backend/codecopsd.ts
init_http();
var CODEC_NODES = ["CodecOPSDRef2VAEncode", "CodecOPSDLoRA"];
var codecBlocked = (t2) => t2?.turbo === "anyflow2" && !(t2.hires && t2.hires_upscaler === "tiled") ? "with AnyFlow2 it saves time only with Split Sigma + H3 Latent Upscale Tiled (TJ)" : "";
var codecLoraNode = (c, model) => ({ class_type: "CodecOPSDLoRA", inputs: { model, lora_name: c.lora, strength: Number(c.strength) || 1 } });
function swapCodecEncode(g) {
  let left = false;
  for (const node of Object.values(g)) {
    if (node.class_type === "TJ_H3Reference") left = true;
    if (node.class_type !== "MiniMaxH3ReferenceToVideo") continue;
    const { ref_image_size: _drop, ...inputs } = node.inputs;
    node.class_type = "CodecOPSDRef2VAEncode";
    node.inputs = { ...inputs, codec_pruning: "default", drop_rate: 66, vlm_drop: true, picture_size: "Adjusted (CodecOPSD)", video_size: "Adjusted (CodecOPSD)", vlm_precision: "bf16" };
  }
  return left;
}
async function expandForCodec(graph) {
  const d = await postJson("/tj_studio_one/runninghub/expand", { graph });
  if (!d.ok) throw new Error(`CodecOPSD: could not read the Asset Library references \u2014 ${d.error || ""}`);
  if (swapCodecEncode(d.graph)) throw new Error("CodecOPSD: the Asset Library references could not be converted.");
  return d.graph;
}

// src/backend/ltx.ts
init_http();

// src/backend/preview.ts
init_http();
init_options();

// src/backend/post.ts
init_i18n();
init_cloud();
init_comfy();
init_http();
var nodeCache = /* @__PURE__ */ new Map();
function hasNode(cls) {
  if (!nodeCache.has(cls)) nodeCache.set(cls, (isCloud() ? getJson("/minimax_h3_one/node_availability").then((r) => !!r.available?.[cls]) : objectInfo(cls).then((r) => !!r?.[cls])).catch(() => false));
  return nodeCache.get(cls);
}
async function need(cls, label, pack) {
  if (!await hasNode(cls)) throw new Error(`${label} (${cls}) is not installed${pack ? ` \u2014 it comes with ${pack}` : ""}.`);
}
async function addReCaVSR(g, p, images, fps) {
  await need("ReCaVSRLoader", "ReCaVSR", "ComfyUI-ReCaVSR (run install_requirements and restart ComfyUI)");
  await need("ReCaVSRUpscale", "ReCaVSR", "ComfyUI-ReCaVSR");
  await need("GetVideoComponents", "GetVideoComponents", "a newer ComfyUI core");
  if (!p.transformer || p.transformer === "none") throw new Error("ReCaVSR: pick a transformer file (models/recavsr).");
  const decoder = p.decoder || "flashdecoder";
  if (decoder === "vae" && (!p.vae || p.vae === "none")) throw new Error('ReCaVSR: the "vae" decoder needs the Wan 2.2 VAE \u2014 pick it.');
  g["P:rc_load"] = { class_type: "ReCaVSRLoader", inputs: { transformer: p.transformer } };
  const inputs = {
    model: ["P:rc_load", 0],
    images,
    scale: Math.min(8, Math.max(0.5, p.scale || 2)),
    color_fix: p.colorFix || "wavelet",
    seed: Math.max(0, Math.round(Number(p.seed ?? 42)) || 0),
    decoder,
    kernels: p.kernels || "fast",
    kv_offload: !!p.kvOffload,
    encoder: p.encoder || "auto",
    fps: Math.round(fps || FPS) || FPS
  };
  if (decoder === "vae") {
    g["P:rc_vae"] = { class_type: "VAELoader", inputs: { vae_name: p.vae } };
    inputs.vae = ["P:rc_vae", 0];
  }
  g["P:rc_up"] = { class_type: "ReCaVSRUpscale", inputs };
  g["P:rc_frames"] = { class_type: "GetVideoComponents", inputs: { video: ["P:rc_up", 0] } };
  return ["P:rc_frames", 0];
}
async function addRelayVSR(g, p, images) {
  await need("RelayVSRConditioning", "RelayVSR", "a newer ComfyUI core");
  await need("VSRDecode", "RelayVSR (VSRDecode)", "a newer ComfyUI core");
  if (!p.unet || p.unet === "none") throw new Error("RelayVSR: pick the RelayVSR UNET.");
  if (!p.vae || p.vae === "none") throw new Error("RelayVSR: pick the RelayVSR VAE (the x2 UNET goes with the x2 VAE).");
  g["P:rl_unet"] = { class_type: "UNETLoader", inputs: { unet_name: p.unet, weight_dtype: "default" } };
  g["P:rl_cond"] = { class_type: "RelayVSRConditioning", inputs: { model: ["P:rl_unet", 0], images } };
  g["P:rl_samp"] = { class_type: "KSampler", inputs: { model: ["P:rl_unet", 0], positive: ["P:rl_cond", 0], negative: ["P:rl_cond", 0], latent_image: ["P:rl_cond", 1], seed: p.seed, steps: 1, cfg: 1, sampler_name: "euler", scheduler: "simple", denoise: 1 } };
  const factor = p.unet.match(/relayvsr_x([24])_/i)?.[1];
  const vae = factor ? p.vae.replace(/(relayvsr_flash_vae_x)[24]/i, `$1${factor}`) : p.vae;
  g["P:rl_vae"] = { class_type: "VAELoader", inputs: { vae_name: vae } };
  g["P:rl_dec"] = { class_type: "VSRDecode", inputs: { vae: ["P:rl_vae", 0], samples: ["P:rl_samp", 0], images, detail: 1 } };
  return ["P:rl_dec", 0];
}
var TAOMATE_NODES = ["TaoMateUpsamplerLoader", "TaoMateVSRPrepare", "TaoMateVSRConditioning", "TaoMateVSRSampling", "TaoMateVSRFinish", "MiniMaxH3LatentUpscaleWithModel"];
var TAOMATE_PROMPT = "Restore natural detail and clarity. Preserve the original content, style, framing, lighting, colors and motion. Use any reference images only for details that match the scene. Keep textures stable across frames without introducing new elements.";
function taomateLoad(w, h, frames, scale) {
  const pad = (v) => Math.ceil(v / 128) * 128;
  return pad(w) * pad(h) * scale * scale / 1e6 * (Math.max(1, frames || 243) / 243);
}
async function addTaoMate(g, p, images, fps) {
  const miss = [];
  for (const n4 of TAOMATE_NODES) if (!await hasNode(n4)) miss.push(n4);
  if (miss.length) throw new Error(`TaoMate-RefVSR is not installed (${miss.join(", ")}) \u2014 install ComfyUI-TaoMate-RefVSR and restart ComfyUI.`);
  for (const [v, name] of [[p.unet, "H3 Ref2VA model"], [p.lora, "RefVSR LoRA"], [p.upsampler, "latent upsampler"]]) if (!v || v === "none") throw new Error(`TaoMate-RefVSR: no ${name} selected \u2014 pick it in Settings \u2192 Video models \u2192 MiniMax H3.`);
  const scale = Math.min(4, Math.max(2, Math.round(p.scale)));
  if (!(p.srcW > 0) || !(p.srcH > 0) || !(p.frames > 0)) throw new Error(t("Could not read the clip's size and length. Pick the source again."));
  const load4 = taomateLoad(p.srcW, p.srcH, p.frames, scale);
  if (load4 > p.maxMp) throw new Error(`TaoMate-RefVSR: ${p.srcW}\xD7${p.srcH} \xD7${scale} (${p.frames || "?"} frames) needs a load of ${load4.toFixed(1)}, above the limit of ${p.maxMp}. Generate smaller (about 0.5 MP) or shorter, or raise Max load if your GPU has more than 16 GB.`);
  const id = (n4) => `P:tao_${n4}`;
  const add = (n4, class_type, inputs) => {
    g[id(n4)] = { class_type, inputs };
    return [id(n4), 0];
  };
  const clip2 = add("clip", "CLIPLoader", { clip_name: p.clipName, type: "minimax", device: "default" });
  const vae = add("vae", "VAELoader", { vae_name: p.vaeVideo });
  const audioVae = add("audio_vae", "VAELoader", { vae_name: p.vaeAudio });
  const video = add("video", "CreateVideo", { images, fps, ...p.hasAudio ? { audio: ["P:load", 2] } : {} });
  const prep = add("prepare", "TaoMateVSRPrepare", { video, vae, audio_vae: audioVae, scale, output_width: 0, output_height: 0 });
  const upModel = add("up_model", "TaoMateUpsamplerLoader", { model_name: p.upsampler });
  const up = add("upsample", "MiniMaxH3LatentUpscaleWithModel", { model: upModel, samples: prep, width: [id("prepare"), 1], height: [id("prepare"), 2] });
  const cond = { clip: clip2, vae, prompt: TAOMATE_PROMPT, short_edge: Math.round(p.shortEdge / 32) * 32 };
  p.refs.slice(0, 9).forEach((image, i) => {
    cond[`reference_${i + 1}`] = add(`ref${i}`, "LoadImage", { image });
  });
  const conditioning = add("cond", "TaoMateVSRConditioning", cond);
  let model = add("unet", "UNETLoader", { unet_name: p.unet, weight_dtype: "default" });
  model = add("lora", "LoraLoaderModelOnly", { model, lora_name: p.lora, strength_model: 1 });
  if (await hasNode("ModelAttentionBackend")) model = add("attn", "ModelAttentionBackend", { model, attention: "comfy kitchen attention" });
  if (await hasNode("BlockSparseAttention")) model = add("sparse", "BlockSparseAttention", { model, selection: "spark-attn", "selection.keep_percent": 20, start_percent: 0, end_percent: 1, dense_blocks: "", min_tokens: 12288, extra_tokens: 256, sink_conditioning: "exact_kv_and_rows", verbose: false });
  add("inputs", "TaoMateVSRSampling", { model, samples: up, steps: Math.min(4, Math.max(1, Math.round(p.steps))), sigma: 0.5, seed: p.seed });
  add("guider", "BasicGuider", { model: [id("inputs"), 0], conditioning });
  add("sampler_sel", "KSamplerSelect", { sampler_name: "euler" });
  const out = add("sampler", "SamplerCustomAdvanced", { noise: [id("inputs"), 2], guider: [id("guider"), 0], sampler: [id("sampler_sel"), 0], sigmas: [id("inputs"), 3], latent_image: [id("inputs"), 1] });
  const frames = add("decode", "VAEDecode", { samples: out, vae });
  const fin = add("finish", "TaoMateVSRFinish", { images: frames, info: [id("prepare"), 3] });
  return add("frames", "GetVideoComponents", { video: fin });
}
function rtxTarget(r, srcW, srcH) {
  const round8 = (v) => Math.max(8, Math.round(v / 8) * 8);
  if (r.mode === "short" || r.mode === "long") {
    const short = Math.min(srcW, srcH), long = Math.max(srcW, srcH);
    const target = Math.max(8, Math.round(r.mode === "short" ? r.short : r.long));
    const other = r.mode === "short" ? target * (long / short) : target * (short / long);
    const wSide = srcW <= srcH;
    const width = r.mode === "short" ? wSide ? target : round8(other) : wSide ? round8(other) : target;
    const height = r.mode === "short" ? wSide ? round8(other) : target : wSide ? target : round8(other);
    return { type: "dims", width: round8(width), height: round8(height), crop: null };
  }
  if (r.mode === "wh") {
    const width = round8(r.w), height = round8(r.h);
    const ta = width / height, sa = srcW / srcH;
    let cw = srcW, ch = srcH;
    if (sa > ta) cw = Math.round(srcH * ta);
    else if (sa < ta) ch = Math.round(srcW / ta);
    const x = r.anchor === "left" ? 0 : r.anchor === "right" ? srcW - cw : Math.round((srcW - cw) / 2);
    const y = r.anchor === "top" ? 0 : r.anchor === "bottom" ? srcH - ch : Math.round((srcH - ch) / 2);
    return { type: "dims", width, height, crop: cw < srcW || ch < srcH ? { x, y, width: cw, height: ch } : null };
  }
  return { type: "scale", scale: r.scale, width: 0, height: 0, crop: null };
}
var GRAIN_SHADER = `#version 300 es
precision highp float;
uniform sampler2D u_image0;
uniform vec2 u_resolution;
uniform float u_float0; // amount
uniform float u_float1; // size
uniform float u_float2; // colour
uniform float u_float3; // luminance bias
uniform int   u_int0;   // 0 smooth, 1 grainy
in vec2 v_texCoord;
layout(location = 0) out vec4 fragColor0;
uint pcg(uint v){uint s=v*747796405u+2891336453u;uint w=((s>>((s>>28u)+4u))^s)*277803737u;return (w>>22u)^w;}
uint hash2d(uvec2 p){return pcg(p.x+pcg(p.y));}
float hashf(uvec2 p,uint o){return float(pcg(hash2d(p)+o))/float(0xffffffffu);}
float gauss(uvec2 p,uint o){return (hashf(p,o)+hashf(p,o+1u)+hashf(p,o+2u)+hashf(p,o+3u)-2.0)*0.7;}
float smoothNoise(vec2 p,uint o){
  vec2 i=floor(p);vec2 f=fract(p);f=f*f*f*(f*(f*6.0-15.0)+10.0);uvec2 u=uvec2(i);
  return mix(mix(gauss(u,o),gauss(u+uvec2(1u,0u),o),f.x),mix(gauss(u+uvec2(0u,1u),o),gauss(u+uvec2(1u,1u),o),f.x),f.y);
}
void main(){
  vec4 c=texture(u_image0,v_texCoord);
  float luma=dot(c.rgb,vec3(0.2126,0.7152,0.0722));
  vec2 uv=v_texCoord*u_resolution/max(u_float1,0.01);
  uvec2 gp=uvec2(uv);
  float g; vec3 rgb;
  if(u_int0==1){g=gauss(gp,0u);rgb=vec3(gauss(gp,100u),gauss(gp,200u),gauss(gp,300u));}
  else{g=smoothNoise(uv,0u);rgb=vec3(smoothNoise(uv,100u),smoothNoise(uv,200u),smoothNoise(uv,300u));}
  float lw=mix(1.0,1.0-luma,clamp(u_float3,0.0,1.0));
  vec3 gc=mix(vec3(g),rgb,clamp(u_float2,0.0,1.0));
  c.rgb+=gc*(u_float0*0.15)*lw;
  fragColor0=vec4(clamp(c.rgb,0.0,1.0),c.a);
}
`;
async function addVideoSave(g, images, audio, fps, prefix, pfx = "S") {
  if (await hasNode("VHS_VideoCombine")) {
    g[`${pfx}:save`] = { class_type: "VHS_VideoCombine", inputs: { images, ...audio ? { audio } : {}, frame_rate: fps, loop_count: 0, filename_prefix: prefix, format: "video/nvenc_h264-mp4", pingpong: false, save_output: true } };
  } else {
    g[`${pfx}:video`] = { class_type: "CreateVideo", inputs: { images, fps, ...audio ? { audio } : {} } };
    g[`${pfx}:save`] = { class_type: "SaveVideo", inputs: { video: [`${pfx}:video`, 0], filename_prefix: prefix, format: "auto", codec: "auto" } };
  }
  return `${pfx}:save`;
}
async function addVideoLoad(g, file, id = "P:load", skip = 0, cap = 0) {
  await need("VHS_LoadVideo", "Video loader", "ComfyUI-VideoHelperSuite");
  g[id] = { class_type: "VHS_LoadVideo", inputs: { video: file, force_rate: 0, custom_width: 0, custom_height: 0, frame_load_cap: cap, skip_first_frames: skip, select_every_nth: 1, format: "AnimateDiff" } };
}
async function buildPostGraph(job) {
  const g = {};
  await addVideoLoad(g, job.file, "P:load", job.skip ?? 0, job.cap ?? 0);
  let images = ["P:load", 0];
  let fps = job.fps && job.fps > 0 ? job.fps : FPS;
  const s = job.step;
  let label = s.kind;
  if (s.kind === "deblur") {
    await need("TJ_RTXDeblur", "RTX Deblur", "ComfyUI-TJ_NODE_STUDIO_ONE (NVIDIA RTX GPU)");
    g["P:step"] = { class_type: "TJ_RTXDeblur", inputs: { images, strength: s.strength } };
    images = ["P:step", 0];
  } else if (s.kind === "denoise") {
    await need("TJ_NODE_RTXDenoise", "RTX Denoise", "ComfyUI-TJ_NODE (NVIDIA RTX GPU)");
    g["P:step"] = { class_type: "TJ_NODE_RTXDenoise", inputs: { images, strength: s.strength } };
    images = ["P:step", 0];
  } else if (s.kind === "upscale") {
    label = `upscale (${s.method}${s.twoPass && s.method !== "rtx" ? " + RTX" : ""})`;
    if (s.method === "flashvsr") {
      await need("FlashVSRNodeAdv", "FlashVSR", "ComfyUI-FlashVSR_Ultra_Fast");
      const f = s.flashvsr;
      g["P:pipe"] = { class_type: "FlashVSRInitPipe", inputs: { model: f.model, mode: f.mode, alt_vae: "none", force_offload: true, precision: "bf16", device: "cuda:0", attention_mode: "sparse_sage_attention" } };
      g["P:step"] = { class_type: "FlashVSRNodeAdv", inputs: { pipe: ["P:pipe", 0], frames: images, scale: Math.min(4, Math.max(2, Math.round(f.scale))), color_fix: f.colorFix, tiled_vae: true, tiled_dit: true, tile_size: f.tileSize, tile_overlap: f.tileOverlap, unload_dit: false, sparse_ratio: 2, kv_ratio: 3, local_range: 11, seed: f.seed } };
      images = ["P:step", 0];
    } else if (s.method === "recavsr") {
      if (!s.recavsr) throw new Error("ReCaVSR: no settings");
      images = await addReCaVSR(g, s.recavsr, images, fps);
    } else if (s.method === "relayvsr") {
      if (!s.relayvsr) throw new Error("RelayVSR: no settings");
      images = await addRelayVSR(g, s.relayvsr, images);
    } else if (s.method === "taomate") {
      if (!s.taomate) throw new Error("TaoMate-RefVSR: no settings");
      images = await addTaoMate(g, s.taomate, images, fps);
      fps = FPS;
    } else if (s.method === "rtx") {
      await need("TJ_NODE_RTXVSR", "RTX VSR", "ComfyUI-TJ_NODE (NVIDIA RTX GPU)");
      const t2 = rtxTarget(s.rtx, s.srcW, s.srcH);
      if (t2.crop) {
        g["P:crop"] = { class_type: "ImageCrop", inputs: { image: images, ...t2.crop } };
        images = ["P:crop", 0];
      }
      g["P:step"] = { class_type: "TJ_NODE_RTXVSR", inputs: { images, resize_type: t2.type === "scale" ? "scale by multiplier" : "target dimensions", scale: t2.type === "scale" ? t2.scale : 2, width: t2.width || 1920, height: t2.height || 1080, quality: s.rtx.quality } };
      images = ["P:step", 0];
    } else {
      if (!s.modelName || s.modelName === "none") throw new Error("Pick an upscale model first");
      g["P:model"] = { class_type: "UpscaleModelLoader", inputs: { model_name: s.modelName } };
      g["P:step"] = { class_type: "ImageUpscaleWithModel", inputs: { upscale_model: ["P:model", 0], image: images } };
      images = ["P:step", 0];
    }
    if (s.twoPass && s.method !== "rtx") {
      await need("TJ_NODE_RTXVSR", "2-pass upscale (RTX VSR)", "ComfyUI-TJ_NODE (NVIDIA RTX GPU)");
      const p = s.pass2;
      const inp = { images, resize_type: "scale by multiplier", scale: Math.max(1, p.scale), width: 1920, height: 1080, quality: p.quality };
      if (p.mode === "short" || p.mode === "long") {
        inp.resize_type = p.mode === "short" ? "short edge" : "long edge";
        inp.edge = Math.max(8, Math.round(p.mode === "short" ? p.short : p.long));
      } else if (p.mode === "wh") {
        inp.resize_type = "target dimensions (crop to fit)";
        inp.width = Math.max(8, Math.round(p.w));
        inp.height = Math.max(8, Math.round(p.h));
        inp.crop_anchor = p.anchor;
      }
      g["P:rtx2"] = { class_type: "TJ_NODE_RTXVSR", inputs: inp };
      images = ["P:rtx2", 0];
    }
  } else if (s.kind === "skin") {
    await need("TJ_SkinRetouch", "Skin Retouch", "ComfyUI-TJ_NODE");
    g["P:step"] = { class_type: "TJ_SkinRetouch", inputs: { images, evenness: s.evenness, smoothing: s.smoothing, redness: s.redness, shine: s.shine, blemish_mode: s.blemish, preserve_marks: s.preserveMarks, microtexture_strength: s.microtexture } };
    images = ["P:step", 0];
  } else if (s.kind === "motion") {
    if (!await hasNode("TJ_MotionSmooth")) throw new Error("Motion Smooth (TJ_MotionSmooth) is not installed \u2014 update ComfyUI-TJ_NODE to v2.39.0 or newer.");
    if (!s.fixTiming && !s.motionBlur) throw new Error("Motion Smooth: turn on Fix timing and/or Motion blur.");
    g["P:step"] = { class_type: "TJ_MotionSmooth", inputs: { images, fix_timing: s.fixTiming, motion_blur: s.motionBlur, blur_strength: Math.max(0, Math.min(3, s.blurStrength)) } };
    images = ["P:step", 0];
  } else if (s.kind === "grain" && await hasNode("TJ_FilmGrain")) {
    g["P:step"] = { class_type: "TJ_FilmGrain", inputs: { images, amount: s.amount, size: s.size, color: s.color, lum_bias: s.lumBias, noise_mode: s.noise === "grainy" ? "grainy" : "smooth", seed: 0, animated: s.animated !== false } };
    images = ["P:step", 0];
  } else if (s.kind === "grain") {
    await need("GLSLShader", "Film grain (GLSLShader)", "a newer ComfyUI core");
    await need("SplitImageWithAlpha", "SplitImageWithAlpha", "a newer ComfyUI core");
    g["P:step"] = { class_type: "GLSLShader", inputs: { fragment_shader: GRAIN_SHADER, size_mode: "from_input", "images.image0": images, "floats.u_float0": s.amount, "floats.u_float1": s.size, "floats.u_float2": s.color, "floats.u_float3": s.lumBias, "ints.u_int0": s.noise === "grainy" ? 1 : 0 } };
    g["P:dealpha"] = { class_type: "SplitImageWithAlpha", inputs: { image: ["P:step", 0] } };
    images = ["P:dealpha", 0];
  } else if (s.kind === "interpolate") {
    await need("RIFEInterpolation", "RIFE frame interpolation", "ComfyUI-Frame-Interpolation");
    const dst = Math.max(fps, s.targetFps || fps * 2);
    g["P:step"] = { class_type: "RIFEInterpolation", inputs: { images, source_fps: fps, target_fps: dst, scale: s.scale, model_name: s.modelName || "flownet.pkl", batch_size: Math.max(1, Math.round(s.batchSize)), use_fp16: s.fp16 } };
    images = ["P:step", 0];
    fps = dst;
  } else if (s.kind === "resize") {
    await need("TJ_VideoResize", "Video Resize", "ComfyUI-TJ_NODE");
    g["P:step"] = { class_type: "TJ_VideoResize", inputs: { images, mode: s.mode, upscale_method: s.method, target_px: Math.max(8, Math.round(s.targetPx)), ratio_w: Math.max(1, Math.round(s.ratioW)), ratio_h: Math.max(1, Math.round(s.ratioH)), megapixels: Math.max(0.01, s.megapixels), target_width: Math.max(8, Math.round(s.width)), target_height: Math.max(8, Math.round(s.height)), crop_mode: s.crop } };
    images = ["P:step", 0];
  }
  const save2 = await addVideoSave(g, images, ["P:load", 2], fps, `${job.folder}/${job.stem}_${s.kind}`, "P");
  return { graph: g, save: save2, label };
}

// src/backend/preview.ts
init_rh();
function addPreview(g, model, pv, has, audioVae) {
  if (!pv || !has("ModelPreviewOverrideKJ")) return model;
  const inputs = { model, max_resolution: pv.maxResolution, jpeg_quality: pv.quality, suppress_default_preview: true, preview_frames: Math.max(1, pv.frames), preview_fps: pv.fps, cache_tag: pv.key };
  if (pv.tinyVae && pv.tinyVae !== "none") inputs.tiny_vae = pv.tinyVae;
  if (pv.audio && audioVae) inputs.audio_vae = audioVae;
  g[pv.key] = { class_type: "ModelPreviewOverrideKJ", inputs };
  return [pv.key, 0];
}
async function addImagePreview(g, nodeId) {
  if (!await hasNode("ModelPreviewOverrideKJ")) return void 0;
  const key = `cvprev_${nodeId}`;
  const links = /* @__PURE__ */ new Map();
  for (const node of Object.values(g)) {
    const model = node?.inputs?.model;
    if (!/Sampler|Guider|^Krea2EfficientEdit$/.test(node?.class_type ?? "") || !Array.isArray(model)) continue;
    let id = links.get(model.join());
    if (!id) {
      id = `${key}_${links.size}`;
      links.set(model.join(), id);
      g[id] = { class_type: "ModelPreviewOverrideKJ", inputs: { model, max_resolution: 1024, jpeg_quality: 100, suppress_default_preview: true, preview_frames: 1, preview_fps: 1, cache_tag: id } };
    }
    node.inputs.model = [id, 0];
  }
  return links.size ? key : void 0;
}
async function previewFor(nodeId, tiny, stillOnly = false, ltxUpscale = false) {
  let j;
  try {
    const { useGraph: useGraph2 } = await Promise.resolve().then(() => (init_graph(), graph_exports));
    const g = useGraph2.getState();
    const to = g.edges.find((e) => e.source === nodeId && e.sourceHandle === "preview" && g.nodes.find((n5) => n5.id === e.target)?.defId === "video-preview")?.target;
    j = g.nodes.find((n5) => n5.id === to)?.params;
    if (!j) {
      const own = g.nodes.find((n5) => n5.id === nodeId);
      if (!own || backendOf(own.params[BACKEND_PARAM]) === "rh") return void 0;
      const file = tiny === "taeh3" || ltxUpscale ? "minimax_h3_one" : "ltx25_one";
      const v = await getJson(`/${file}/config`).catch(() => ({}));
      const pre = ltxUpscale ? "ltx_" : "";
      if (v[`${pre}preview_enabled`] === false) return void 0;
      const at = (k, d) => v[`${pre}preview_${k}`] ?? d;
      j = { preview_frames: at("frames", 8), preview_fps: at("fps", 12), max_resolution: at("max_res", 512), jpeg_quality: at("quality", 85), tiny_vae: v[ltxUpscale ? "ltx_tiny_vae" : "preview_tiny_vae"] || "none" };
    }
  } catch {
  }
  if (!j) return void 0;
  const have = await loadOptions("tinyvaes");
  const auto = have.find((x) => x.startsWith(tiny)) ?? "none";
  const n4 = (v, d) => Number.isFinite(Number(v)) && v !== "" && v != null ? Number(v) : d;
  const tv = String(j.tiny_vae ?? "auto");
  return { key: `cvprev_${nodeId}`, maxResolution: n4(j.max_resolution, 1024), quality: n4(j.jpeg_quality, 85), frames: stillOnly ? 1 : n4(j.preview_frames, 1024), fps: n4(j.preview_fps, 8), tinyVae: tv === "auto" ? auto : tv, audio: !stillOnly && !!j.with_audio };
}

// src/backend/ltx.ts
var FPS = 24;
var cache2 = null;
function ltxModelLists() {
  cache2 ??= getJson("/ltx25_one/models").catch(() => getJson("/minimax_h3_one/models")).catch((e) => {
    cache2 = null;
    throw e;
  });
  return cache2;
}
var availCache = null;
var availability = () => availCache ??= getJson("/ltx25_one/node_availability").then((r) => r.available ?? r).catch(() => ({}));
var real = (a) => (a ?? []).filter((x) => x && x !== "none");
async function resolveLtxModels(user) {
  const l = await ltxModelLists();
  const pick = (k, list, re, not) => {
    if (user[k]) return user[k];
    const c = real(list).filter((x) => re.test(x) && !(not && not.test(x))).sort((a, b) => Number(/q[12]_/i.test(a)) - Number(/q[12]_/i.test(b)));
    return c.find((x) => /2[._]?5/.test(x)) ?? c[0] ?? "";
  };
  return {
    unet: pick("ltx_unet", l.diffusion_models, /ltx/i),
    clip: pick("ltx_clip", l.text_encoders_all ?? l.text_encoders, /gemma|ltx/i, /t5gemma|stable_audio/i),
    vaeVideo: pick("ltx_vae_video", l.vaes, /ltx/i, /audio/i),
    vaeAudio: pick("ltx_vae_audio", l.vaes, /ltx.*audio|audio.*vae/i),
    upscaler: pick("ltx_upscaler", l.latent_upscale_models, /spatial|upscal/i, /temporal|duration/i)
  };
}
var alignFrames = (n4) => Math.max(9, 8 * Math.round((n4 - 1) / 8) + 1);
function ltxSize(aspect2, mp) {
  const [a, b] = aspect2.split(":").map(Number);
  const ratio = a && b ? a / b : 16 / 9;
  const target = Math.max(0.1, mp) * 1e6;
  const h = Math.sqrt(target / ratio), w = h * ratio;
  const snap = (v) => Math.max(64, Math.round(v / 64) * 64);
  return { width: snap(w), height: snap(h) };
}
var emptyTimeline = (prompt, frames) => ({
  mainTrackEnabled: true,
  audioTrackEnabled: true,
  motionTrackEnabled: true,
  propHeight: 90,
  globalPropHeight: 60,
  showFilenames: true,
  showPromptZones: true,
  overrideAudio: false,
  inpaint_audio: true,
  global_prompt: prompt,
  retake_global_prompt: "",
  retakeMode: false,
  retakeStart: 24,
  retakeLength: 48,
  retakePrompt: "",
  retakeStrength: 1,
  retakeVideo: null,
  normalStartFrame: 0,
  normalDurationFrames: frames,
  reference_mode: "OFF",
  disable_prompt_relay: true,
  msr_prefix_frames: 41,
  analyzeProvider: "ollama",
  analyzeBaseUrl: "",
  analyzeModel: "",
  characters: [{ images: [], description: "" }, { images: [], description: "" }, { images: [], description: "" }],
  segments: [],
  motionSegments: [],
  audioSegments: []
});
async function buildLtxGraph(job) {
  const m = await resolveLtxModels(job.models);
  const miss = [["LTX diffusion model", m.unet], ["text encoder", m.clip], ["video VAE", m.vaeVideo], ["audio VAE", m.vaeAudio], ["latent upscaler", m.upscaler]].filter(([, v]) => !v).map(([k]) => k);
  if (miss.length) throw new Error(`Pick the LTX 2.5 ${miss.join(", ")} in Settings \u2192 Video models.`);
  if (!job.prompt.trim()) throw new Error("Prompt is empty");
  const avail = await availability();
  const has = (n4) => !!avail[n4];
  const frames = alignFrames(job.seconds * FPS);
  const { width: W, height: H } = job.size ?? ltxSize(job.aspect, job.megapixels);
  const secs = frames / FPS;
  const gg = (s) => s.toLowerCase().endsWith(".gguf");
  const g = {};
  g.unet = gg(m.unet) ? { class_type: "UnetLoaderGGUF", inputs: { unet_name: m.unet } } : { class_type: "UNETLoader", inputs: { unet_name: m.unet, weight_dtype: "default" } };
  let model = ["unet", 0];
  g.clip = gg(m.clip) ? { class_type: "TJ_LTX25ClipLoaderGGUF", inputs: { clip_name: m.clip } } : { class_type: "CLIPLoader", inputs: { clip_name: m.clip, type: "ltxv", device: "default" } };
  g.vaeV = { class_type: "VAELoader", inputs: { vae_name: m.vaeVideo } };
  g.vaeA = { class_type: "VAELoader", inputs: { vae_name: m.vaeAudio } };
  g.upModel = { class_type: "LatentUpscaleModelLoader", inputs: { model_name: m.upscaler } };
  job.loras.forEach((l, i) => {
    if (!l.name || l.name === "none" || !(l.strength > 0)) return;
    g[`lora${i}`] = { class_type: "LoraLoaderModelOnly", inputs: { model, lora_name: l.name, strength_model: l.strength } };
    model = [`lora${i}`, 0];
  });
  model = addPreview(g, model, job.preview, has, ["vaeA", 0]);
  if (has("LTXVChunkFeedForward")) {
    g.chunkFF = { class_type: "LTXVChunkFeedForward", inputs: { model, chunks: 2, dim_threshold: 4096 } };
    model = ["chunkFF", 0];
  }
  const tl = emptyTimeline(job.prompt, frames);
  const ANCHOR = 24;
  const seg = (file, last, i) => ({ id: `cv-${i}`, start: last ? Math.max(0, frames - ANCHOR) : 0, length: ANCHOR, prompt: "", type: "image", isAnchor: false, imageFile: file, imageB64: "", isEndFrame: last });
  if (job.first) tl.segments.push(seg(job.first, false, 0));
  if (job.last) tl.segments.push(seg(job.last, true, 1));
  let localPrompts = "", segLens = "", guideStrength = "", useAudio = false, useMotion = false;
  if (job.timeline) {
    const T = job.timeline;
    const fr = (sec) => Math.max(0, Math.min(frames - 1, Math.round(sec * FPS)));
    const texts = [...T.texts].sort((a, b) => a.startSec - b.startSec);
    texts.forEach((t2, i) => {
      const st = i === 0 ? 0 : fr(t2.startSec);
      const en = i === texts.length - 1 ? frames : Math.max(st + 1, fr(t2.endSec));
      tl.segments.push({ id: `cvt-${i}`, start: st, length: en - st, prompt: t2.prompt, type: "text" });
    });
    const imgs = [...T.images].sort((a, b) => a.startSec - b.startSec);
    imgs.forEach((im, i) => tl.segments.push({ id: `cvi-${i}`, start: im.end ? Math.max(0, fr(im.startSec) - ANCHOR + 1) : fr(im.startSec), length: ANCHOR, prompt: "", type: "image", isAnchor: false, imageFile: im.file, imageB64: "", isEndFrame: !!im.end }));
    if (texts.length) {
      tl.disable_prompt_relay = false;
      localPrompts = texts.map((t2) => t2.prompt).join(" | ");
      segLens = tl.segments.filter((x) => x.type === "text").map((x) => x.length).join(",");
    }
    if (T.audio) {
      const st = fr(T.audio.startSec);
      const len = Math.max(1, Math.min(frames - st, Math.round((T.audio.lengthSec ?? secs - T.audio.startSec) * FPS)));
      tl.audioSegments.push({ id: "cva-0", start: st, length: len, trimStart: 0, audioFile: T.audio.file });
      useAudio = true;
    }
    if (T.motion) {
      const st = fr(T.motion.startSec);
      const len = Math.max(1, Math.min(frames - st, Math.round((T.motion.lengthSec ?? secs - T.motion.startSec) * FPS)));
      tl.motionSegments.push({ id: "cvm-0", type: "motion_video", start: st, length: len, trimStart: 0, videoDurationFrames: len, videoFile: T.motion.file, fileName: T.motion.file, videoStrength: T.motion.strength ?? 1, videoAttentionStrength: T.motion.attention ?? 0.65, resampleMode: "nearest" });
      useMotion = true;
    }
    if (imgs.some((i) => i.strength !== void 0)) guideStrength = imgs.map((i) => (i.strength ?? 1).toFixed(2)).join(",");
  }
  g.dir = { class_type: "LTXDirectorTJ25", inputs: {
    model,
    clip: ["clip", 0],
    audio_vae: ["vaeA", 0],
    vae: ["vaeV", 0],
    start_second: 0,
    end_second: secs,
    duration_seconds: secs,
    start_frame: 0,
    end_frame: frames,
    duration_frames: frames,
    timeline_data: JSON.stringify(tl),
    local_prompts: localPrompts,
    segment_lengths: segLens,
    epsilon: 1e-3,
    guide_strength: guideStrength,
    global_prompt: job.prompt,
    use_custom_audio: useAudio,
    use_custom_motion: useMotion,
    inpaint_audio: true,
    frame_rate: FPS,
    display_mode: "seconds",
    custom_width: W,
    custom_height: H,
    resize_method: "stretch to fit",
    divisible_by: 32,
    img_compression: 18,
    override_audio: false,
    reference_strength: 1
  } };
  g.dirZero = { class_type: "ConditioningZeroOut", inputs: { conditioning: ["dir", 2] } };
  g.cond = { class_type: "LTXVConditioning", inputs: { positive: ["dir", 1], negative: ["dirZero", 0], frame_rate: ["dir", 7] } };
  let pos = ["cond", 0], neg = ["cond", 1];
  if (has("TJ_FreeTextEncoderVRAM")) {
    g.freeP = { class_type: "TJ_FreeTextEncoderVRAM", inputs: { clip: ["clip", 0], trigger: pos } };
    g.freeN = { class_type: "TJ_FreeTextEncoderVRAM", inputs: { clip: ["clip", 0], trigger: neg } };
    pos = ["freeP", 0];
    neg = ["freeN", 0];
  }
  const guide = (p, n4, latent, scale) => ({ class_type: "LTXDirectorGuideTJ25", inputs: {
    positive: p,
    negative: n4,
    vae: ["vaeV", 0],
    latent,
    guide_data: ["dir", 5],
    motion_guide_data: ["dir", 6],
    model: ["dir", 0],
    ic_lora_name: "None",
    ic_lora_strength: 1,
    scale_by: scale,
    upscale_method: "bicubic",
    image_attention_strength: 1,
    crop: "center",
    auto_snap_ic_grid: true,
    use_tiled_encode: false,
    tile_size: 256,
    tile_overlap: 64,
    retake_mode: false,
    msr_strength: 0
  } });
  g.g1 = guide(pos, neg, ["dir", 3], 0.5);
  g.cat1 = { class_type: "LTXVConcatAVLatent", inputs: { video_latent: ["g1", 2], audio_latent: ["dir", 4] } };
  g.guider = { class_type: "CFGGuider", inputs: { model: ["g1", 3], positive: ["g1", 0], negative: ["g1", 1], cfg: job.cfg } };
  g.sched = { class_type: "BasicScheduler", inputs: { model: ["g1", 3], scheduler: job.scheduler, steps: Math.max(1, Math.round(job.steps)), denoise: 1 } };
  g.noise = { class_type: "RandomNoise", inputs: { noise_seed: job.seed } };
  g.sel = { class_type: "KSamplerSelect", inputs: { sampler_name: job.sampler } };
  g.samp1 = { class_type: "SamplerCustomAdvanced", inputs: { noise: ["noise", 0], guider: ["guider", 0], sampler: ["sel", 0], sigmas: ["sched", 0], latent_image: ["cat1", 0] } };
  g.sep1 = { class_type: "LTXVSeparateAVLatent", inputs: { av_latent: ["samp1", 0] } };
  g.crop1 = { class_type: "LTXDirectorCropGuidesTJ25", inputs: { positive: ["g1", 0], negative: ["g1", 1], latent: ["sep1", 0] } };
  g.up = { class_type: "LTXVLatentUpsampler", inputs: { samples: ["crop1", 2], upscale_model: ["upModel", 0], vae: ["vaeV", 0] } };
  g.g2 = guide(["dir", 1], ["dir", 2], ["up", 0], 1);
  g.cat2 = { class_type: "LTXVConcatAVLatent", inputs: { video_latent: ["g2", 2], audio_latent: ["sep1", 1] } };
  g.guider2 = { class_type: "CFGGuider", inputs: { model: ["g2", 3], positive: ["g2", 0], negative: ["g2", 1], cfg: job.cfg } };
  g.sig2 = { class_type: "ManualSigmas", inputs: { sigmas: job.stage2Sigmas } };
  g.samp2 = { class_type: "SamplerCustomAdvanced", inputs: { noise: ["noise", 0], guider: ["guider2", 0], sampler: ["sel", 0], sigmas: ["sig2", 0], latent_image: ["cat2", 0] } };
  g.sep2 = { class_type: "LTXVSeparateAVLatent", inputs: { av_latent: ["samp2", 0] } };
  g.crop2 = { class_type: "LTXDirectorCropGuidesTJ25", inputs: { positive: ["g2", 0], negative: ["g2", 1], latent: ["sep2", 0] } };
  g.dec = { class_type: "VAEDecode", inputs: { samples: ["crop2", 2], vae: ["vaeV", 0] } };
  g.decA = { class_type: "LTXVAudioVAEDecode", inputs: { samples: ["sep1", 1], audio_vae: ["vaeA", 0] } };
  const prefix = `${job.saveSubfolder}/LTX25`;
  if (has("VHS_VideoCombine")) {
    g.save = { class_type: "VHS_VideoCombine", inputs: { images: ["dec", 0], audio: ["decA", 0], frame_rate: FPS, loop_count: 0, filename_prefix: prefix, format: "video/nvenc_h264-mp4", pingpong: false, save_output: true } };
  } else {
    g.video = { class_type: "CreateVideo", inputs: { images: ["dec", 0], fps: FPS, audio: ["decA", 0] } };
    g.save = { class_type: "SaveVideo", inputs: { video: ["video", 0], filename_prefix: prefix, format: "auto", codec: "auto" } };
  }
  return g;
}

// src/backend/h3.ts
function hiresTotalSteps(o, turbo = o.turbo) {
  return turbo === "none" ? 8 : Math.max(2, Math.round(Number(o.turboSteps) || 8));
}
function hiresHighOf(high, total) {
  const v = Math.round(Number(high ?? 1));
  return Math.min(total - 1, Math.max(1, Number.isFinite(v) ? v : 1));
}
function splitStepOf(o, turbo = o.turbo) {
  const total = hiresTotalSteps(o, turbo);
  return total - hiresHighOf(o.hiresHighSteps, total);
}
var DEFAULT_OPT = {
  attnBackend: "none",
  attnForward: "none",
  optimizer: "none",
  blockCache: "none",
  spectrum: false,
  fusedModulation: false,
  turbo: "none",
  turboLora: "none",
  turboStrength: 1,
  turboSteps: 8,
  hires: false,
  hiresStartMp: 0.7,
  hiresFinalMp: 1.6,
  shiftVideo: 12,
  shiftAudio: 3
};
var ONE_TAKE_OVERLAP_FRAMES = 39;
var alignFrameCount = (n4) => {
  let f = Math.max(5, Math.round(n4));
  while (f % 17 !== 5) f++;
  return f;
};
var ONE_TAKE_OVERLAP_SEC = alignFrameCount(ONE_TAKE_OVERLAP_FRAMES) / 24;
var TAIL_CANDIDATES = 8;
var cache3 = null;
var h3ModelLists = () => cache3 ??= getJson("/minimax_h3_one/models").catch((e) => {
  cache3 = null;
  throw e;
});
var availCache2 = null;
var h3Availability = () => availCache2 ??= getJson("/minimax_h3_one/node_availability").then((r) => r.available ?? r).catch(() => ({}));
var real2 = (a) => (a ?? []).filter((x) => x && x !== "none");
async function resolveH3Models(user, mode) {
  const l = await h3ModelLists();
  const pick = (k, list, re, not) => isCloud() ? list?.includes(user[k]) ? user[k] : "" : user[k] || real2(list).find((x) => re.test(x) && !(not && not.test(x))) || "";
  return {
    unet: mode === "reference" ? pick("h3_unet_ref", l.diffusion_models, /h3.*ref/i) : pick("h3_unet_fl", l.diffusion_models, /h3.*(fl2va|first|fl)/i),
    clip: pick("h3_clip", l.text_encoders_all ?? l.text_encoders, /h3/i, /music|ace15/i),
    vaeVideo: pick("h3_vae_video", l.vaes, /h3.*video/i),
    vaeAudio: pick("h3_vae_audio", l.vaes, /h3.*audio/i)
  };
}
function h3Frames(seconds) {
  return Math.min(362, Math.max(124, Math.round((seconds * FPS - 5) / 17) * 17 + 5));
}
function h3Size(aspect2, mp) {
  const [a, b] = aspect2.split(":").map(Number);
  const ratio = a && b ? a / b : 16 / 9;
  const t2 = Math.max(0.1, mp) * 1e6, h = Math.sqrt(t2 / ratio), w = h * ratio;
  const snap = (v) => Math.max(32, Math.round(v / 32) * 32);
  return { width: snap(w), height: snap(h) };
}
function effectiveTurbo(o, has) {
  const lora = !!o.turboLora && o.turboLora !== "none";
  if (o.turbo === "anyflow2") return lora && has("AnyFlow2LoraLoader") && has("AnyFlow2Sigmas") ? "anyflow2" : "none";
  if (o.turbo === "pdd") return lora ? "pdd" : "none";
  return "none";
}
var isDistilled = (turbo) => turbo === "pdd" || turbo === "anyflow2";
var distilledLoraNode = (o, turbo, model) => turbo === "anyflow2" ? { class_type: "AnyFlow2LoraLoader", inputs: { model, lora_name: o.turboLora, strength: o.turboStrength } } : { class_type: "LoraLoaderModelOnly", inputs: { model, lora_name: o.turboLora, strength_model: o.turboStrength } };
function h3LatentUpNode(o, latent, width, height) {
  if (o.hiresUpscaleDim === "2d") return { class_type: "MinimaxH3LatentUpscalerNode2D", inputs: { latent, model_name: "minimax_h3_latent_upscaler_2d_conv_v1_bf16.safetensors", mode: "target dimensions", "mode.width": width, "mode.height": height, sharpness: 1, align: 32, temporal_chunking: "chunked", "temporal_chunking.chunk_frames": 32, force_unload: true, device: "cuda", precision: "fp16" } };
  return { class_type: "MinimaxH3LatentUpscaler3D", inputs: { latent, model_name: "minimax_h3_latent_upscaler_3d_bf16.safetensors", mode: "target dimensions", "mode.width": width, "mode.height": height, align: 32, enable_temporal_chunking: true, force_unload: true, device: "cuda", precision: "fp16" } };
}
function tiledTileCount(srcW, srcH, mp) {
  const curW = Math.floor(srcW / 16) * 16, curH = Math.floor(srcH / 16) * 16;
  const aspect2 = curW / curH;
  const rawH = Math.sqrt(Math.max(1, Math.min(8.5, mp)) * 1e6 / aspect2), rawW = rawH * aspect2;
  const px = (v) => Math.max(32, Math.round(v / 32) * 32);
  const lat = (v) => Math.max(2, Math.floor(px(v) / 16 / 2) * 2);
  const coords = (total, win, overlap) => {
    if (total <= win) return [0];
    const stride = Math.max(2, Math.floor((win - overlap) / 2) * 2);
    const out = [];
    for (let c = 0; c < total - win; c += stride) out.push(c);
    if (!out.length || out[out.length - 1] !== total - win) out.push(total - win);
    return out;
  };
  const H = lat(rawH), W = lat(rawW);
  const winH = Math.min(H, 44), winW = Math.min(W, 56);
  return coords(H, winH, Math.min(12, Math.floor(winH / 3))).length * coords(W, winW, Math.min(16, Math.floor(winW / 3))).length;
}
function h3ModelChain(g, start, o, turbo, loras2, has) {
  let model = start;
  if (o.attnBackend === "ck" && has("ModelAttentionBackend")) {
    g.ck = { class_type: "ModelAttentionBackend", inputs: { model, attention: "comfy kitchen attention" } };
    model = ["ck", 0];
  } else if (o.attnBackend === "sage" && has("PathchSageAttentionKJ")) {
    g.sage = { class_type: "PathchSageAttentionKJ", inputs: { model, sage_attention: "auto" } };
    model = ["sage", 0];
  } else if (o.attnBackend === "solattn_kijai" && has("SolAttnPatch")) {
    g.sol = { class_type: "SolAttnPatch", inputs: { model, tau: 1.3, start_percent: 0.2, end_percent: 0.9, min_tokens: 4096, int8_qk: true, sink_conditioning: "exact_kv_and_rows", morton: false, morton_curve: "2d_frame", int8_pv: true, verbose: false, use_tma: false, dense_blocks: "" } };
    model = ["sol", 0];
  }
  if ((o.attnForward === "memeff_sage" || o.attnForward === "solattn_sag") && has("MiniMaxH3MemoryEfficientSageAttentionPatch")) {
    g.memSage = { class_type: "MiniMaxH3MemoryEfficientSageAttentionPatch", inputs: { model } };
    model = ["memSage", 0];
  }
  if (o.attnForward === "solattn_sag" && has("MiniMaxH3ScheduledSolAttentionPatch")) {
    g.solSag = { class_type: "MiniMaxH3ScheduledSolAttentionPatch", inputs: { model, enabled: true, tau_start: 1.3, tau_end: 0.8, curve: "linear", min_tokens: 4096, strict: false, dense_percent: 0, thresh_type: "diag", int8_qk: false, int8_pv: false, sink_conditioning: "exact_kv", dense_blocks: "" } };
    model = ["solSag", 0];
  }
  g.shift = { class_type: "MiniMaxH3SigmaShift", inputs: { model, shift_video: isDistilled(turbo) ? 12 : o.shiftVideo, shift_audio: isDistilled(turbo) ? 3 : o.shiftAudio } };
  model = ["shift", 0];
  loras2.forEach((l, i) => {
    if (!l.name || l.name === "none" || !(l.strength > 0)) return;
    g[`lora${i}`] = { class_type: "LoraLoaderModelOnly", inputs: { model, lora_name: l.name, strength_model: l.strength } };
    model = [`lora${i}`, 0];
  });
  if (isDistilled(turbo)) {
    g.turbo = distilledLoraNode(o, turbo, model);
    model = ["turbo", 0];
  }
  if (o.codec) {
    g.codecLora = codecLoraNode(o.codec, model);
    model = ["codecLora", 0];
  }
  if (o.blockCache === "fbcache" && turbo === "none" && has("ApplyMiniMaxH3FirstBlockCache")) {
    g.fbc = { class_type: "ApplyMiniMaxH3FirstBlockCache", inputs: { model, mode: "H3 Fast \u2014 0.10 / max 2", threshold: 0.1, start_percent: 0.1, end_percent: 0.95, max_consecutive_hits: 2, temporal_guard: false } };
    model = ["fbc", 0];
  }
  if ((o.optimizer === "memory" || o.optimizer === "memory_sparse") && has("H3MemoryOptimization")) {
    g.h3mem = { class_type: "H3MemoryOptimization", inputs: { model, fused_qkv: "auto", preserve_precision: true, embedding_memory_mode: "Auto", mlp_memory: "auto", chunk_rows: 4096, precision_mode: "Auto", qkv_streaming_mode: "Auto", kitchen_v_memory_mode: "Standard" } };
    model = ["h3mem", 0];
  }
  if (o.optimizer === "memory_sparse" && turbo === "none" && has("H3SparseAttention")) {
    g.h3sparse = { class_type: "H3SparseAttention", inputs: { model, video_budget: 0.15, denser_early_late_steps: true, layer_video_budgets: "" } };
    model = ["h3sparse", 0];
  }
  if (o.spectrum && has("SpectrumApplyMiniMaxH3")) {
    g.spec = { class_type: "SpectrumApplyMiniMaxH3", inputs: { model, enabled: true, blend_weight: 0.5, degree: 1, ridge_lambda: 0.1, window_size: 2, flex_window: 0.75, warmup_steps: 1, tail_actual_steps: 1, max_history: 8, debug: false, history_storage: "system_ram", bootstrap_first_forecast: true } };
    model = ["spec", 0];
  }
  if (o.fusedModulation && has("MiniMaxH3FusedModulation")) {
    g.fused = { class_type: "MiniMaxH3FusedModulation", inputs: { model, enabled: true } };
    model = ["fused", 0];
  }
  if (o.attnBackend === "sla" && has("H3SLAAttention")) {
    g.sla = { class_type: "H3SLAAttention", inputs: { model, sparsity_ratio: 0.9, block_size: "64", min_seq_len: 8192, dense_last_steps: 0, protect_audio: true, enabled: true } };
    model = ["sla", 0];
  }
  return model;
}
async function buildH3Graph(job) {
  const o = job.opt;
  const m = await resolveH3Models(job.models, job.mode);
  const miss = [["H3 diffusion model", m.unet], ["text encoder", m.clip], ["video VAE", m.vaeVideo], ["audio VAE", m.vaeAudio]].filter(([, v]) => !v).map(([k]) => k);
  if (miss.length) throw new Error(`Pick the MiniMax H3 ${miss.join(", ")} in Settings \u2192 Video models.`);
  if (!job.prompt.trim()) throw new Error("Prompt is empty");
  if (job.mode === "reference" && !job.refs.length && !job.assetRef) throw new Error("Connect at least one reference image or an Asset Library card");
  const avail = await h3Availability();
  const has = (n4) => !!avail[n4];
  const needNode = (n4, why2) => {
    if (!has(n4)) throw new Error(`${why2} needs the ${n4} node \u2014 install the ComfyUI pack that provides it, or switch the option off.`);
  };
  const frames = h3Frames(job.seconds);
  const turbo = effectiveTurbo(o, has);
  const hires = o.hires && (isDistilled(turbo) || o.turbo === "none");
  const final = h3Size(job.aspect, hires ? o.hiresFinalMp : job.megapixels);
  const start = hires ? h3Size(job.aspect, o.hiresStartMp) : final;
  const steps = hires ? hiresTotalSteps(o, o.turbo === "none" ? "none" : turbo) : turbo === "none" ? Math.max(1, Math.round(job.steps)) : Math.max(1, Math.round(o.turboSteps));
  const g = {};
  g.unet = m.unet.toLowerCase().endsWith(".gguf") ? { class_type: "UnetLoaderGGUF", inputs: { unet_name: m.unet } } : { class_type: "UNETLoader", inputs: { unet_name: m.unet, weight_dtype: "default" } };
  let model = ["unet", 0];
  model = h3ModelChain(g, model, o, turbo, job.loras, has);
  model = addPreview(g, model, job.preview, has, ["vaeA", 0]);
  g.clip = { class_type: "CLIPLoader", inputs: { clip_name: m.clip, type: "minimax", device: "default" } };
  g.vaeV = { class_type: "VAELoader", inputs: { vae_name: m.vaeVideo } };
  g.vaeA = { class_type: "VAELoader", inputs: { vae_name: m.vaeAudio } };
  const cond = (key, w, h, noKeys = false) => {
    if (job.mode === "reference" && job.assetRef && !noKeys) {
      needNode("TJ_H3Reference", "Asset Library references");
      const lib = { clip: ["clip", 0], vae: ["vaeV", 0], audio_vae: ["vaeA", 0], prompt: job.prompt, width: w, height: h, length: frames, ref_image_size: "match", match_check: "warn" };
      if (job.assetRef.project) {
        lib.mode = "project";
        lib.project = String(job.assetRef.project);
      } else {
        const ids = job.assetRef.ids.slice(0, 15);
        lib.mode = "assets";
        lib.asset_count = ids.length;
        ids.forEach((id, i) => {
          lib[`asset_${i + 1}`] = String(id);
        });
      }
      g[key] = { class_type: "TJ_H3Reference", inputs: lib };
    } else if (job.mode === "reference") {
      const inputs = { clip: ["clip", 0], vae: ["vaeV", 0], audio_vae: ["vaeA", 0], prompt: job.prompt, width: w, height: h, length: frames, ref_image_size: "match" };
      job.refs.slice(0, 9).forEach((f, i) => {
        g[`ref${i}`] ??= { class_type: "LoadImage", inputs: { image: f } };
        inputs[`ref_images.ref_image_${i}`] = [`ref${i}`, 0];
      });
      g[key] = { class_type: "MiniMaxH3ReferenceToVideo", inputs };
    } else {
      const inputs = { clip: ["clip", 0], vae: ["vaeV", 0], prompt: job.prompt, width: w, height: h, length: frames };
      if (job.mode === "firstlast" && !noKeys) {
        if (job.first) {
          g.first ??= { class_type: "LoadImage", inputs: { image: job.first } };
          inputs.first_frame = ["first", 0];
        }
        if (job.last) {
          g.last ??= { class_type: "LoadImage", inputs: { image: job.last } };
          inputs.last_frame = ["last", 0];
        }
      }
      g[key] = { class_type: "MiniMaxH3ImageToVideo", inputs };
    }
  };
  cond("cond", start.width, start.height);
  const imageCond = job.mode === "reference" || job.mode === "firstlast" && (job.first || job.last);
  const tiled = hires && o.hiresUpscaler === "tiled";
  const tiledFl = tiled && job.mode === "firstlast";
  const hrCond = hires && (imageCond || tiledFl);
  if (hrCond) cond("hrCond", final.width, final.height, tiledFl);
  g.noise = { class_type: "RandomNoise", inputs: { noise_seed: job.seed } };
  g.sel = { class_type: "KSamplerSelect", inputs: { sampler_name: isDistilled(turbo) ? "euler" : job.sampler } };
  g.sched = turbo === "anyflow2" ? { class_type: "AnyFlow2Sigmas", inputs: { steps, mode: job.mode === "reference" ? "ref2va" : "t2va" } } : { class_type: "BasicScheduler", inputs: { model, scheduler: job.scheduler, steps, denoise: 1 } };
  let condLink = ["cond", 0], hrCondLink = hrCond ? ["hrCond", 0] : condLink;
  if (o.refMod && job.mode === "reference") {
    needNode("MiniMaxH3RefModsLoader", "RefMod");
    needNode("MiniMaxH3RefModApply", "RefMod");
    const loader = { show_info: false };
    for (let i = 1; i <= 8; i++) {
      const s = o.refMod.slots[i - 1];
      loader[`mod_${i}`] = s?.name || "(none)";
      loader[`strength_${i}`] = s?.name ? s.strength : 1;
      loader[`copies_${i}`] = s?.name ? s.copies : 1;
    }
    g.refModLoader = { class_type: "MiniMaxH3RefModsLoader", inputs: loader };
    const apply = (key, cond2) => {
      g[key] = { class_type: "MiniMaxH3RefModApply", inputs: { conditioning: cond2, mods: ["refModLoader", 0], override: false, retention: o.refMod.retention, curve_direction: "constant", scramble_seed: -1, curve_shape: "linear", curve_value: 1 } };
      return [key, 0];
    };
    const was = hrCond;
    condLink = apply("refModApply", condLink);
    hrCondLink = was ? apply("refModApplyHr", hrCondLink) : condLink;
  }
  if (has("TJ_FreeTextEncoderVRAM")) {
    g.free = { class_type: "TJ_FreeTextEncoderVRAM", inputs: { clip: ["clip", 0], trigger: hrCond ? hrCondLink : condLink } };
    if (hires) hrCondLink = ["free", 0];
    else condLink = hrCondLink = ["free", 0];
  }
  g.guider = { class_type: "BasicGuider", inputs: { model, conditioning: condLink } };
  let latent = ["cond", 1];
  let locked = false;
  if (o.audioLock) {
    needNode("TJ_H3_AudioLock", "Audio lock");
    g.lockAud = { class_type: "LoadAudio", inputs: { audio: o.audioLock.file } };
    let aud = ["lockAud", 0];
    if (has("TrimAudioDuration")) {
      g.lockTrim = { class_type: "TrimAudioDuration", inputs: { audio: aud, start_index: o.audioLock.startSec, duration: frames / FPS } };
      aud = ["lockTrim", 0];
    }
    g.audioLock = { class_type: "TJ_H3_AudioLock", inputs: { av_latent: latent, audio: aud, audio_vae: ["vaeA", 0], mode: o.audioLock.mode, strength: o.audioLock.strength, fit: o.audioLock.fit, get_name_av_latent: "(none)", get_name_audio: "(none)", get_name_audio_vae: "(none)", auto_set: false } };
    latent = ["audioLock", 0];
    locked = true;
  }
  if (job.checkpoint !== void 0 || job.prevCheckpoint) {
    needNode("TJ_H3_LatentContinuation", "One-Take");
    if (job.clipIndex > 0 && job.prevCheckpoint) {
      needNode("TJ_H3_LoadLatentCheckpoint", "One-Take");
      g.chkLoad = { class_type: "TJ_H3_LoadLatentCheckpoint", inputs: { checkpoint_name: job.prevCheckpoint, strict: true } };
      g.cont = { class_type: "TJ_H3_LatentContinuation", inputs: { overlap_frames: ONE_TAKE_OVERLAP_FRAMES, lock_audio: false, prev_latent: ["chkLoad", 0], target_latent: latent } };
      latent = ["cont", 0];
    }
  }
  let sigmas = ["sched", 0];
  if (hires) {
    g.split = { class_type: "SplitSigmas", inputs: { sigmas, step: splitStepOf(o, o.turbo === "none" ? "none" : turbo) } };
    sigmas = ["split", 0];
  }
  g.samp = { class_type: "SamplerCustomAdvanced", inputs: { noise: ["noise", 0], guider: ["guider", 0], sampler: ["sel", 0], sigmas, latent_image: latent } };
  if (job.checkpoint && has("TJ_H3_SaveLatentCheckpoint")) g.chkSave = { class_type: "TJ_H3_SaveLatentCheckpoint", inputs: { latent: hires ? ["samp", 1] : ["samp", 0], checkpoint_name: job.checkpoint } };
  let samples = ["samp", 0];
  if (tiled) {
    if (!has("TJLatentUpscaleTiledMP")) throw new Error("Split Sigma H3 Latent Upscale Tiled (TJ) needs the H3-Latent-Upscale-Tiled-TJ- pack \u2014 install it (github.com/designloves2/H3-Latent-Upscale-Tiled-TJ-), or pick H3 Latent Upscaler.");
    if (!o.hiresNoOpt) needNode("H3MemoryOptimization", "Split Sigma");
    if (!(o.hiresFinalMp >= 1 && o.hiresFinalMp <= 8.5)) throw new Error("H3 Latent Upscale Tiled (TJ) supports Final MP 1.0 \u2013 8.5.");
    if (o.hiresLastFixed) {
      if (!o.hiresLastModel || o.hiresLastModel === "none") throw new Error("Split Sigma last step is set to a fixed model but none is selected");
      g.hr_unet = o.hiresLastModel.toLowerCase().endsWith(".gguf") ? { class_type: "UnetLoaderGGUF", inputs: { unet_name: o.hiresLastModel } } : { class_type: "UNETLoader", inputs: { unet_name: o.hiresLastModel, weight_dtype: "default" } };
    }
    let hm = [o.hiresLastFixed ? "hr_unet" : "unet", 0];
    job.loras.forEach((l, i) => {
      if (!l.name || l.name === "none" || !(l.strength > 0)) return;
      g[`hrLora${i}`] = { class_type: "LoraLoaderModelOnly", inputs: { model: hm, lora_name: l.name, strength_model: l.strength } };
      hm = [`hrLora${i}`, 0];
    });
    if (isDistilled(turbo)) {
      g.hrPdd = distilledLoraNode(o, turbo, hm);
      hm = ["hrPdd", 0];
    }
    if (o.codec) {
      g.hrCodec = codecLoraNode(o.codec, hm);
      hm = ["hrCodec", 0];
    }
    g.hrShift = { class_type: "MiniMaxH3SigmaShift", inputs: { model: hm, shift_video: isDistilled(turbo) ? 12 : o.shiftVideo, shift_audio: isDistilled(turbo) ? 3 : o.shiftAudio } };
    let stage = ["hrShift", 0];
    if (!o.hiresNoOpt) {
      g.hrMem = { class_type: "H3MemoryOptimization", inputs: { model: stage, fused_qkv: "auto", preserve_precision: true, embedding_memory_mode: "Auto", mlp_memory: "auto", chunk_rows: Math.round(o.hiresChunkRows ?? 2048), precision_mode: "Preserve native", qkv_streaming_mode: "Forced", kitchen_v_memory_mode: "Lower VRAM (slower)" } };
      stage = ["hrMem", 0];
    }
    g.hrNeg = { class_type: "ConditioningZeroOut", inputs: { conditioning: hrCondLink } };
    g.hrTiled = { class_type: "TJLatentUpscaleTiledMP", inputs: { model: stage, conditioning: hrCondLink, latent: ["samp", 1], noise: ["noise", 0], sampler: ["sel", 0], sigmas: ["split", 1], negative: ["hrNeg", 0], model_name: o.hiresTiledUp === "bicubic" ? "None (Bicubic)" : o.hiresTiledUp === "trilinear" ? "None (Trilinear)" : "minimax_h3_latent_upscaler_3d_bf16.safetensors", upscale_by: "megapixels", target_megapixels: o.hiresFinalMp, scale: 2, align: 32, precision: "fp16", cfg: 1, color_match: true } };
    samples = ["hrTiled", 0];
  } else if (hires) {
    for (const n4 of [o.hiresUpscaleDim === "2d" ? "MinimaxH3LatentUpscalerNode2D" : "MinimaxH3LatentUpscaler3D", ...o.hiresNoOpt ? [] : ["H3MemoryOptimization"], "BlockSparseAttention"]) needNode(n4, "Split Sigma");
    g.hrSep = { class_type: "LTXVSeparateAVLatent", inputs: { av_latent: ["samp", 1] } };
    g.hrUp = h3LatentUpNode(o, ["hrSep", 0], final.width, final.height);
    g.hrCat = { class_type: "LTXVConcatAVLatent", inputs: { video_latent: ["hrUp", 0], audio_latent: ["hrSep", 1] } };
    let hl = ["hrCat", 0];
    if (locked) {
      g.hrLock = { class_type: "TJ_H3_AudioLock", inputs: { ...g.audioLock.inputs, av_latent: hl } };
      hl = ["hrLock", 0];
    }
    if (o.hiresLastFixed) {
      if (!o.hiresLastModel || o.hiresLastModel === "none") throw new Error("Split Sigma last step is set to a fixed model but none is selected");
      g.hr_unet = o.hiresLastModel.toLowerCase().endsWith(".gguf") ? { class_type: "UnetLoaderGGUF", inputs: { unet_name: o.hiresLastModel } } : { class_type: "UNETLoader", inputs: { unet_name: o.hiresLastModel, weight_dtype: "default" } };
    }
    let hm = [o.hiresLastFixed ? "hr_unet" : "unet", 0];
    job.loras.forEach((l, i) => {
      if (!l.name || l.name === "none" || !(l.strength > 0)) return;
      g[`hrLora${i}`] = { class_type: "LoraLoaderModelOnly", inputs: { model: hm, lora_name: l.name, strength_model: l.strength } };
      hm = [`hrLora${i}`, 0];
    });
    if (isDistilled(turbo)) {
      g.hrPdd = distilledLoraNode(o, turbo, hm);
      hm = ["hrPdd", 0];
    }
    if (o.codec) {
      g.hrCodec = codecLoraNode(o.codec, hm);
      hm = ["hrCodec", 0];
    }
    g.hrShift = { class_type: "MiniMaxH3SigmaShift", inputs: { model: hm, shift_video: isDistilled(turbo) ? 12 : o.shiftVideo, shift_audio: isDistilled(turbo) ? 3 : o.shiftAudio } };
    let stage = ["hrShift", 0];
    if (!o.hiresNoOpt) {
      g.hrMem = { class_type: "H3MemoryOptimization", inputs: { model: stage, fused_qkv: "auto", preserve_precision: true, embedding_memory_mode: "Auto", mlp_memory: "auto", chunk_rows: Math.round(o.hiresChunkRows ?? 2048), precision_mode: "Preserve native", qkv_streaming_mode: "Forced", kitchen_v_memory_mode: "Lower VRAM (slower)" } };
      stage = ["hrMem", 0];
    }
    g.hrSparse = { class_type: "BlockSparseAttention", inputs: { model: stage, selection: "sol-attn", "selection.tau": 1.3, start_percent: 0.2, end_percent: 1, dense_blocks: "", min_tokens: 12288, extra_tokens: 256, sink_conditioning: "exact_kv_and_rows", verbose: true } };
    g.hrGuider = { class_type: "BasicGuider", inputs: { model: ["hrSparse", 0], conditioning: hrCondLink } };
    g.hrSamp = { class_type: "SamplerCustomAdvanced", inputs: { noise: ["noise", 0], guider: ["hrGuider", 0], sampler: ["sel", 0], sigmas: ["split", 1], latent_image: hl } };
    samples = ["hrSamp", 0];
  }
  g.dec = { class_type: "VAEDecode", inputs: { samples, vae: ["vaeV", 0] } };
  g.decA = { class_type: "VAEDecodeAudio", inputs: { samples, vae: ["vaeA", 0] } };
  let images = ["dec", 0];
  if (job.upscaleModel && job.upscaleModel !== "none") {
    g.upModel = { class_type: "UpscaleModelLoader", inputs: { model_name: job.upscaleModel } };
    g.upApply = { class_type: "ImageUpscaleWithModel", inputs: { upscale_model: ["upModel", 0], image: images } };
    images = ["upApply", 0];
  }
  const audio = locked && !tiled ? ["audioLock", 1] : ["decA", 0];
  const tag = String(job.clipIndex + 1).padStart(3, "0");
  const prefix = `${job.saveSubfolder}/${job.stem}_clip${tag}`;
  if (has("VHS_VideoCombine")) g.save = { class_type: "VHS_VideoCombine", inputs: { images, audio, frame_rate: FPS, loop_count: 0, filename_prefix: prefix, format: "video/nvenc_h264-mp4", pingpong: false, save_output: true } };
  else {
    g.video = { class_type: "CreateVideo", inputs: { images, fps: FPS, audio } };
    g.save = { class_type: "SaveVideo", inputs: { video: ["video", 0], filename_prefix: prefix, format: "auto", codec: "auto" } };
  }
  const out = { graph: g, videoNode: "save", checkpoint: job.checkpoint, ...tiled ? { tiles: tiledTileCount(start.width, start.height, o.hiresFinalMp) } : {} };
  if (job.saveLastFrame) {
    g.lastF = { class_type: "ImageFromBatch", inputs: { image: images, batch_index: Math.max(0, frames - 1), length: 1 } };
    g.saveLF = { class_type: "SaveImage", inputs: { images: ["lastF", 0], filename_prefix: `${job.saveSubfolder}/frames/${job.stem}_clip${tag}_last` } };
    const tail = Math.min(TAIL_CANDIDATES, frames);
    g.tailF = { class_type: "ImageFromBatch", inputs: { image: images, batch_index: Math.max(0, frames - tail), length: tail } };
    g.tailPrev = { class_type: "PreviewImage", inputs: { images: ["tailF", 0] } };
    out.lastFrameNode = "saveLF";
    out.tailNode = "tailPrev";
  }
  if (o.codec && swapCodecEncode(g)) out.graph = await expandForCodec(g);
  return out;
}
var pickChainFrame = (images) => postJson("/minimax_h3_one/pick_chain_frame", { images });
var copyToInput = (f) => postJson("/minimax_h3_one/copy_to_input", f);
var deleteOutput = (filename, subfolder) => postJson("/minimax_h3_one/delete", { filename, subfolder });
var clipLastFrame = (filename, subfolder) => postJson("/minimax_h3_one/clip_last_frame", { filename, subfolder });
var stitchClips = (clips, filenamePrefix, overlapSeconds, overrideAudio, trimSeconds) => postJson("/minimax_h3_one/stitch", { clips, filename_prefix: filenamePrefix, ...overlapSeconds ? { overlap_seconds: overlapSeconds } : {}, ...trimSeconds !== void 0 ? { trim_seconds: trimSeconds } : {}, ...overrideAudio ? { override_audio: { type: "input", subfolder: "", start: 0, ...overrideAudio } } : {} });

// src/engine/run.ts
init_i18n();

// src/backend/angle.ts
init_http();
init_studio();
var n = (v, d) => v === void 0 || v === "" || !Number.isFinite(Number(v)) ? d : Number(v);
var angleOf = (p) => ({ h: n(p.angle_h, 0), v: n(p.angle_v, 0), z: n(p.angle_zoom, 5) });
function anglePrompt(p, family) {
  const { h, v, z } = angleOf(p);
  const az = ["front view", "front-right quarter view", "right side view", "back-right quarter view", "back view", "back-left quarter view", "left side view", "front-left quarter view"][Math.round((h % 360 + 360) % 360 / 45) % 8];
  const elev = v < -15 ? "low-angle shot" : v < 15 ? "eye-level shot" : v < 45 ? "elevated shot" : "high-angle shot";
  return `${family === "qwen21" ? "" : "<sks> "}${az} ${elev} ${z < 4 ? "close-up" : z < 7 ? "medium shot" : "wide shot"}`;
}
async function savedAngleLora() {
  const c = await getJson(`${FAMILIES.qwen21.prefix}/config`).catch(() => null);
  const name = c?.angle_lora_model;
  return name && name !== "none" ? { name, strength: Number(c?.angle_lora_strength ?? 1) } : null;
}

// src/engine/run.ts
init_cloudLimits();

// src/backend/promptHistory.ts
init_registry();

// src/ui/prompt_history.js
var URL2 = "/tj_shared/prompt_history";
var DEFAULT_MAX = 50;
function getMax(node) {
  const n4 = parseInt(localStorage.getItem(`tj_history_max_${node}`) || "", 10);
  return n4 >= 1 ? Math.min(n4, 1e3) : DEFAULT_MAX;
}
var hash = (s) => {
  let h = 5381;
  const t2 = String(s).trim();
  for (let i = 0; i < t2.length; i++) h = (h << 5) + h + t2.charCodeAt(i) | 0;
  return String(h) + ":" + t2.length;
};
var mKey = (node) => `tj_history_machine_${node}`;
function machineList(node) {
  try {
    return JSON.parse(localStorage.getItem(mKey(node)) || "[]");
  } catch {
    return [];
  }
}
function markMachine(node, ...texts) {
  if (!node) return;
  const list = machineList(node);
  for (const t2 of texts) if (String(t2 || "").trim()) {
    const h = hash(t2);
    if (!list.includes(h)) list.push(h);
  }
  try {
    localStorage.setItem(mKey(node), JSON.stringify(list.slice(-300)));
  } catch {
  }
}
function isMachine(node, text3) {
  return machineList(node).includes(hash(text3));
}
async function call(node, body) {
  const r = await fetch(URL2, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ node, max: getMax(node), ...body }) });
  const d = await r.json();
  if (!d.ok) throw new Error(d.error || "history error");
  return d.items;
}
var lastSent = {};
async function recordPrompt(node, text3, mode = "") {
  const t2 = String(text3 || "").trim();
  if (!node || !t2 || isMachine(node, t2) || lastSent[node] === t2) return;
  lastSent[node] = t2;
  try {
    await call(node, { action: "add", text: t2, mode });
  } catch {
    lastSent[node] = "";
  }
}

// src/backend/promptHistory.ts
function historyKeyOf(defId, engineId) {
  if (defId === "h3-image") return "minimax_h3";
  const def = byId.get(defId);
  const eng = def && engineFor(def, engineId);
  if (defId === "video-generate" && eng?.family === "h3") return "minimax_h3_video";
  if (eng?.family === "ltx25") return "ltx25";
  const f = eng?.family;
  if (f === "qwen") return "qwen2511";
  return f && ["krea2", "zimage", "klein", "sdxl", "anima", "moss", "qwen21", "ideogram46"].includes(f) ? f : "";
}

// src/engine/run.ts
init_registry();
init_comfy();

// src/ideogram46/core.js
var SUBFOLDER = "one_ideogram46";
var RESOLUTIONS = [
  { label: "1184 \xD7 1760 (2:3)", w: 1184, h: 1760 },
  { label: "1760 \xD7 1184 (3:2)", w: 1760, h: 1184 },
  { label: "1440 \xD7 1440 (1:1)", w: 1440, h: 1440 },
  { label: "1248 \xD7 1664 (3:4)", w: 1248, h: 1664 },
  { label: "1664 \xD7 1248 (4:3)", w: 1664, h: 1248 },
  { label: "1088 \xD7 1920 (9:16)", w: 1088, h: 1920 },
  { label: "1920 \xD7 1088 (16:9)", w: 1920, h: 1088 },
  { label: "1024 \xD7 1024 (1:1)", w: 1024, h: 1024 },
  { label: "2048 \xD7 2048 (1:1)", w: 2048, h: 2048 },
  { label: "2048 \xD7 768 (21:9)", w: 2048, h: 768 },
  { label: "Custom", w: 0, h: 0 }
];
var snap32 = (v) => Math.max(256, Math.round(v / 32) * 32);

// src/ideogram46/graph.js
var isSet = (v) => !!v && v !== "none";
var promptFor = (state, mode) => state.promptsByMode?.[mode] ?? (state.prompt || "");
function isCaption(text3) {
  const t2 = String(text3 || "").trim();
  if (!t2.startsWith("{")) return false;
  try {
    const o = JSON.parse(t2);
    return !!(o.high_level_description || o.compositional_deconstruction || o.instruction_caption || o.target_canvas);
  } catch {
    return false;
  }
}
function loaders(state) {
  if (!isSet(state.model)) throw new Error("No diffusion model selected. Please set one in \u2699 Settings.");
  if (!isSet(state.textEncoder)) throw new Error("No text encoder selected. Please set one in \u2699 Settings.");
  if (!isSet(state.vae)) throw new Error("No VAE selected. Please set one in \u2699 Settings.");
  return {
    "IG:unet": { class_type: "UNETLoader", inputs: { unet_name: state.model, weight_dtype: "default" } },
    "IG:clip": { class_type: "CLIPLoader", inputs: { clip_name: state.textEncoder, type: "ideogram4", device: "default" } },
    "IG:vae": { class_type: "VAELoader", inputs: { vae_name: state.vae } }
  };
}
function magicNode(g, state, { prompt, seed: seed2, temperature, width, height, images }) {
  if (!isSet(state.magicLora)) throw new Error("Magic Prompt LoRA is not set: pick qwen3vl_8b_ideogram_4.6_magic_prompt_lora in \u2699 Settings.");
  g["IG:magicLora"] = { class_type: "LoraLoader", inputs: { model: ["IG:unet", 0], clip: ["IG:clip", 0], lora_name: state.magicLora, strength_model: 0, strength_clip: 1 } };
  const inputs = { clip: ["IG:magicLora", 1], prompt, seed: seed2, max_length: 8192, temperature, top_k: 20, top_p: 0.8, width, height };
  (images || []).forEach((link, i) => {
    inputs[`images.image${i + 1}`] = link;
  });
  g["IG:magic"] = { class_type: "Ideogram46MagicPrompt", inputs };
  return ["IG:magic", 0];
}
function sources(g, state) {
  if (!state.editImage) throw new Error("No source image uploaded for EDIT.");
  const files = [state.editImage, ...(state.editRefs || []).filter(Boolean).slice(0, 3)];
  return files.map((file, i) => {
    g[`IG:load${i}`] = { class_type: "LoadImage", inputs: { image: file } };
    g[`IG:fit${i}`] = { class_type: "ResizeImageMaskNode", inputs: { input: [`IG:load${i}`, 0], resize_type: "stretch to multiple", "resize_type.multiple": 32, scale_method: "lanczos" } };
    return { raw: [`IG:load${i}`, 0], fit: [`IG:fit${i}`, 0] };
  });
}
function sample(g, state, { model, conditioning, latent, steps, width, height }) {
  g["IG:guider"] = { class_type: "BasicGuider", inputs: { model, conditioning } };
  g["IG:ks"] = { class_type: "KSamplerSelect", inputs: { sampler_name: state.sampler || "euler" } };
  g["IG:noise"] = { class_type: "RandomNoise", inputs: { noise_seed: state.seed ?? 0 } };
  g["IG:sigmas"] = { class_type: "Ideogram4Scheduler", inputs: { steps, width, height, mu: 1.25, std: 2.25, alpha: 0.25 } };
  g["IG:sampler"] = { class_type: "SamplerCustomAdvanced", inputs: { noise: ["IG:noise", 0], guider: ["IG:guider", 0], sampler: ["IG:ks", 0], sigmas: ["IG:sigmas", 0], latent_image: latent } };
  g["IG:decode"] = { class_type: "VAEDecode", inputs: { samples: ["IG:sampler", 0], vae: ["IG:vae", 0] } };
  return ["IG:decode", 0];
}
function save(g, state, images) {
  g["IG:save"] = state.outputMode === "preview" ? { class_type: "PreviewImage", inputs: { images } } : { class_type: "SaveImage", inputs: { images, filename_prefix: `${state.saveSubfolder || SUBFOLDER}/Ideogram` } };
  return g;
}
function t2iSampling(g, state) {
  let model = userLoras(g, state);
  if (!(state.turboT2I && isSet(state.turboLoraT2I))) return { model, steps: state.steps ?? 12 };
  g["IG:turbo"] = { class_type: "LoraLoaderModelOnly", inputs: { model, lora_name: state.turboLoraT2I, strength_model: 1 } };
  return { model: ["IG:turbo", 0], steps: state.turboStepsT2I || 4 };
}
function userLoras(g, state) {
  let out = ["IG:unet", 0];
  (state.loras || []).forEach((l, i) => {
    const s = parseFloat(l.strength ?? 1);
    if (!isSet(l.name) || l.enabled === false || !(s > 0)) return;
    g[`IG:lora${i}`] = { class_type: "LoraLoaderModelOnly", inputs: { model: out, lora_name: l.name, strength_model: s } };
    out = [`IG:lora${i}`, 0];
  });
  return out;
}
function buildT2IGraph(state) {
  const g = loaders(state);
  const width = snap32(state.width || 1184), height = snap32(state.height || 1760);
  const text3 = promptFor(state, "t2i");
  const boxed = state.layoutOn && (state.boxes || []).length > 0;
  if (!boxed && !text3.trim()) throw new Error("Write a prompt first.");
  const cond = boxed ? layoutCaption(state, width, height) : state.autoT2I && !isCaption(text3) ? magicNode(g, state, { prompt: text3, seed: 42, temperature: state.enhanceTemperature ?? 0.7, width, height }) : text3;
  g["IG:positive"] = { class_type: "CLIPTextEncode", inputs: { clip: ["IG:clip", 0], text: cond } };
  g["IG:latent"] = { class_type: "EmptyFlux2LatentImage", inputs: { width, height, batch_size: 1 } };
  return save(g, state, sample(g, state, { ...t2iSampling(g, state), conditioning: ["IG:positive", 0], latent: ["IG:latent", 0], width, height }));
}
function paletteList(text3) {
  return (String(text3 || "").match(/#?[0-9a-fA-F]{6}\b/g) || []).map((c) => "#" + c.replace("#", "").toUpperCase()).slice(0, 16);
}
function layoutCaption(state, width, height) {
  const text3 = promptFor(state, "t2i").trim();
  let base2 = null;
  if (isCaption(text3)) base2 = JSON.parse(text3);
  const norm = (v, size) => Math.max(0, Math.min(1e3, Math.round(v / size * 1e3)));
  const elements = (state.boxes || []).filter((b) => b && b.width > 0 && b.height > 0).map((b) => {
    const m = b.metadata || {}, type = m.type === "text" ? "text" : "obj";
    const e = { type, bbox: [norm(b.y, height), norm(b.x, width), norm(b.y + b.height, height), norm(b.x + b.width, width)] };
    if (type === "text") e.text = m.text || "";
    e.desc = m.desc || (type === "text" ? "Clear, legible lettering." : "An object.");
    const own = paletteList((m.palette || []).join(" ")).slice(0, 5);
    if (own.length) e.color_palette = own;
    return e;
  });
  const old = base2?.compositional_deconstruction || {};
  const out = {};
  const summary = base2 ? base2.high_level_description : text3;
  if (summary) out.high_level_description = summary;
  const colors = paletteList(state.palette);
  let style = base2?.style_description;
  if (colors.length) {
    const photo = state.paletteMedium === "photograph";
    const s = style || { aesthetics: "cohesive, well composed", lighting: "soft even light", ...photo ? { photo: "sharp focus, eye-level", medium: "photograph" } : { medium: state.paletteMedium, art_style: "clean, consistent style" } };
    const { color_palette, ...rest } = s;
    style = { ...rest, color_palette: colors };
  }
  if (style) out.style_description = style;
  out.compositional_deconstruction = { background: old.background || summary || "A plain background.", elements: elements.length ? elements : old.elements || [] };
  return JSON.stringify(out);
}
function buildEditGraph(state) {
  const g = loaders(state);
  const src = sources(g, state);
  const text3 = promptFor(state, "edit");
  if (!text3.trim()) throw new Error("Write what to change first.");
  g["IG:size"] = { class_type: "GetImageSize", inputs: { image: src[0].fit } };
  const width = ["IG:size", 0], height = ["IG:size", 1];
  const cond = state.autoEdit && !isCaption(text3) ? magicNode(g, state, { prompt: text3, seed: 42, temperature: state.enhanceTemperature ?? 0.7, width, height, images: src.map((s) => s.raw) }) : text3;
  g["IG:positive"] = { class_type: "CLIPTextEncode", inputs: { clip: ["IG:clip", 0], text: cond } };
  const ref = { positive: ["IG:positive", 0], vae: ["IG:vae", 0], resolution: "keep resolution" };
  src.forEach((s, i) => {
    ref[`images.image${i}`] = s.fit;
  });
  g["IG:ref"] = { class_type: "ReferenceMultiLatent", inputs: ref };
  let model = userLoras(g, state);
  if (state.turbo) {
    if (!isSet(state.turboLora)) throw new Error("Turbo LoRA is not set: pick ideogram_4_turbotime in \u2699 Settings, or turn Turbo off.");
    g["IG:turbo"] = { class_type: "LoraLoaderModelOnly", inputs: { model, lora_name: state.turboLora, strength_model: 1 } };
    model = ["IG:turbo", 0];
  }
  let out = sample(g, state, { model, conditioning: ["IG:ref", 0], latent: ["IG:ref", 2], steps: state.turbo ? state.turboSteps || 2 : state.editSteps || 12, width, height });
  if (state.snapback) {
    g["IG:snap"] = { class_type: "Ideogram46Snapback", inputs: {
      image: out,
      reference: src[0].raw,
      change_threshold: state.snapThreshold ?? 15,
      blur: state.snapBlur ?? 8,
      feather: state.snapFeather ?? 60,
      shade_match: state.snapShade !== false
    } };
    out = ["IG:snap", 0];
  }
  return save(g, state, out);
}
function buildEnhanceGraph(state, text3, seed2) {
  const g = loaders(state);
  delete g["IG:vae"];
  let width, height, images;
  if (state.mode === "edit") {
    const src = sources(g, state);
    g["IG:size"] = { class_type: "GetImageSize", inputs: { image: src[0].fit } };
    width = ["IG:size", 0];
    height = ["IG:size", 1];
    images = src.map((s) => s.raw);
  } else {
    width = snap32(state.width || 1184);
    height = snap32(state.height || 1760);
  }
  g["IG:text"] = { class_type: "PreviewAny", inputs: { source: magicNode(g, state, { prompt: text3, seed: seed2, temperature: state.enhanceTemperature ?? 0.7, width, height, images }) } };
  return g;
}

// src/backend/ideogram46.ts
init_comfy();
init_studio();
init_cloud();
init_settings();
init_i18n();
var IG_FILES = [
  ["model", "selected_model", "diffusion_models", /ideogram_4\.6_int8_convrot\.safetensors$/i],
  ["textEncoder", "selected_text_encoder", "text_encoders", /qwen3vl_8b_int8_convrot\.safetensors$/i],
  ["vae", "selected_vae", "vaes", /flux2-vae\.safetensors$/i],
  ["magicLora", "selected_magic_lora", "loras", /ideogram_4\.6_magic_prompt_lora[^\\/]*\.safetensors$/i],
  ["turboLora", "selected_turbo_lora", "loras", /ideogram_4_turbotime[^\\/]*\.safetensors$/i],
  ["turboLoraT2I", "selected_turbo_lora_t2i", "loras", null]
];
async function igModels() {
  const saved = useSettings.getState().models.ideogram46 ?? {};
  const [lists, cfg3] = await Promise.all([getModels("ideogram46").catch(() => null), getConfig("ideogram46").catch(() => ({}))]);
  const out = {};
  for (const [key, cfgKey, listKey, official] of IG_FILES) {
    const list = lists?.[listKey] ?? [];
    const has = (n4) => !!n4 && n4 !== "none" && (!list.length || list.includes(n4));
    const found = isCloud() ? "" : has(cfg3[cfgKey]) ? cfg3[cfgKey] : official && list.find((n4) => official.test(n4)) || "";
    out[key] = saved[key] && saved[key] !== "none" ? saved[key] : found;
  }
  return out;
}
function igSize(p) {
  const r = RESOLUTIONS.find((x) => x.label === p.resolution && x.w);
  return r ? { width: r.w, height: r.h } : { width: snap32(Number(p.width) || 1184), height: snap32(Number(p.height) || 1760) };
}
function igBoxes(p) {
  let boxes = [];
  try {
    boxes = JSON.parse(String(p.ig_boxes || "[]"));
  } catch {
  }
  const [w0, h0] = String(p.ig_boxsize || "").split("x").map(Number);
  const { width, height } = igSize(p);
  if (!w0 || !h0 || w0 === width && h0 === height) return boxes;
  const fx = width / w0, fy = height / h0;
  return boxes.map((b) => ({ ...b, x: Math.round(b.x * fx), width: Math.round(b.width * fx), y: Math.round(b.y * fy), height: Math.round(b.height * fy) }));
}
async function igState(mode, p, prompt, files, loras2, seed2) {
  const edit2 = mode === "edit";
  return {
    mode,
    ...await igModels(),
    ...igSize(p),
    promptsByMode: { [mode]: prompt },
    seed: seed2,
    sampler: String(p.ig_sampler || "euler"),
    steps: Number(p.ig_steps) || 12,
    turboT2I: !edit2 && !!p.ig_turbo,
    turboStepsT2I: Number(p.turbo_steps) || 4,
    autoT2I: !edit2 && !!p.auto_prompt,
    autoEdit: edit2 && !!p.auto_prompt,
    enhanceTemperature: Number(p.temperature ?? 0.7),
    loras: loras2.map((l) => ({ ...l, enabled: true })),
    layoutOn: !edit2 && !!p.ig_layout,
    boxes: igBoxes(p),
    palette: String(p.ig_palette ?? ""),
    paletteMedium: String(p.ig_medium || "photograph"),
    editImage: files[0] ?? null,
    editRefs: files.slice(1, 4),
    turbo: !!p.ig_turbo,
    turboSteps: Number(p.turbo_steps) || 2,
    editSteps: Number(p.ig_steps) || 12,
    snapback: p.snapback !== false,
    snapThreshold: Number(p.snap_threshold ?? 15),
    snapBlur: Number(p.snap_blur ?? 8),
    snapFeather: Number(p.snap_feather ?? 60),
    snapShade: p.snap_shade !== false,
    outputMode: "save",
    saveSubfolder: ""
  };
}
function igCheck(build) {
  try {
    build();
  } catch (e) {
    throw new Error(t(e.message));
  }
}
async function igEnhance(o) {
  const files = [];
  if (o.mode === "edit") for (const a of o.images.slice(0, 4)) files.push(await ensureInput(a));
  const state = await igState(o.mode, o.params, o.text, files, [], 0);
  const graph = buildEnhanceGraph(state, o.text, Math.floor(Math.random() * 1e15));
  const res = await runPrompt(graph, { onProgress: o.progress, signal: o.signal });
  const out = res.texts.join("").trim();
  if (!out) throw new Error("Magic Prompt returned no text");
  return out;
}

// src/backend/translate.ts
var import_react10 = __toESM(require_react(), 1);
init_http();

// src/backend/translateConfig.ts
var import_react7 = __toESM(require_react(), 1);
init_http();
init_comfy();
init_cloud();
var TRANSLATE_DEFAULTS = { backend: "native", native_clip: "", or_model: "", llama_model: "", llama_n_ctx: 16e3, llama_max_tokens: 4096, llama_thinking: false, thinking_effort: "", custom_base: "", custom_model: "", custom_ctx: 0 };
var cfg = { ...TRANSLATE_DEFAULTS };
var stored = cfg;
var loaded = null;
var asking = false;
var news = 0;
var read2 = false;
var take = () => void 0;
var onStoredTranslate = (fn) => {
  take = fn;
};
var subs = /* @__PURE__ */ new Set();
var put = (d) => {
  cfg = { ...TRANSLATE_DEFAULTS, ...d ?? {} };
  subs.forEach((f) => f());
  return cfg;
};
var fromServer = (d) => {
  news++;
  read2 = true;
  stored = put(d);
  take(stored);
  return stored;
};
var listening = false;
function listenOnce() {
  if (listening) return;
  listening = true;
  onSocket((m) => {
    if (m?.type === "tj_translate_config") fromServer(m.data);
  });
  useCloud.subscribe((s, was) => {
    if (s.cloud === was.cloud) return;
    news++;
    read2 = false;
    asking = false;
    void loadTranslateConfig(true);
  });
}
function loadTranslateConfig(force = false) {
  listenOnce();
  if (loaded && (!force || asking)) return loaded;
  const at = news;
  asking = true;
  const mine = getJson("/tj_shared/translate_config").then((d) => at === news ? fromServer(d) : cfg).catch(() => {
    if (at === news) read2 = false;
    if (loaded === mine) loaded = null;
    return cfg;
  }).finally(() => {
    if (loaded === mine || !loaded) asking = false;
  });
  return loaded = mine;
}
async function thinkingOn() {
  await loadTranslateConfig();
  return !!cfg.llama_thinking;
}

// src/backend/nativeOpts.ts
init_esm();
var NATIVE_DEFAULTS = {
  max_length: 2048,
  sampling: true,
  temperature: 0.7,
  top_k: 64,
  top_p: 0.95,
  min_p: 0.05,
  repetition_penalty: 1.05,
  presence_penalty: 0,
  seed: 0,
  use_default_template: true,
  mtp: "auto"
};
var KEY3 = "canvers.nativeLlm.v1";
function read3() {
  try {
    const v = JSON.parse(localStorage.getItem(KEY3) ?? "null");
    return { ...NATIVE_DEFAULTS, ...v ?? {} };
  } catch {
    return { ...NATIVE_DEFAULTS };
  }
}
var useNativeOpts = create((set2, get) => ({
  opts: read3(),
  set: (p) => {
    const opts = { ...get().opts, ...p };
    set2({ opts });
    try {
      localStorage.setItem(KEY3, JSON.stringify(opts));
    } catch {
    }
  },
  reset: () => {
    set2({ opts: { ...NATIVE_DEFAULTS } });
    try {
      localStorage.removeItem(KEY3);
    } catch {
    }
  }
}));
var nativeOpts = () => useNativeOpts.getState().opts;
async function nativeRequest() {
  const o = nativeOpts();
  return { max_tokens: Math.max(1, Math.round(o.max_length)), temperature: o.sampling ? o.temperature : 0, seed: Math.max(0, Math.round(o.seed)), native: { ...o, thinking: await thinkingOn() } };
}

// src/backend/llmLog.ts
init_esm();
var estTokens = (chars) => Math.round(chars / 2.5);
function mapBackend(name) {
  const n4 = String(name || "").toLowerCase();
  if (n4.includes("gguf") || n4.includes("llama")) return "local";
  if (n4.includes("textgenerate") || n4.includes("comfy")) return "comfy";
  if (n4.includes("open router") || n4.includes("openrouter")) return "openrouter";
  if (n4.includes("custom")) return "custom";
  if (n4.includes("ollama")) return "ollama";
  return String(name || "");
}
var seq = 0;
var newCallId = () => `cv-${Date.now().toString(36)}-${(++seq).toString(36)}`;
var useLlmLog = create((set2, get) => ({
  entries: [],
  live: {},
  add: (e) => {
    const entry = { ...e, id: ++seq, at: (/* @__PURE__ */ new Date()).toISOString() };
    set2((s) => ({ entries: [...s.entries, entry].slice(-60) }));
    const tokOut = e.usage?.output ?? estTokens(e.outChars);
    const speed = e.usage?.tokPerSec ?? (e.ms > 0 ? tokOut / (e.ms / 1e3) : 0);
    console.info(`[LLM] ${e.tag || "call"} ${e.backend} ${e.model} in ${e.inChars} chars, out ${e.outChars} chars (~${tokOut} tokens), ${(e.ms / 1e3).toFixed(1)} s${speed ? `, ~${speed.toFixed(1)} tok/s` : ""}${e.ok ? "" : ` FAILED: ${e.error}`}`);
  },
  clear: () => set2({ entries: [] }),
  begin: (c) => set2((s) => ({ live: { ...s.live, [c.callId]: { ...c, startedAt: Date.now(), phase: "prompt" } } })),
  end: (callId) => set2((s) => {
    if (!s.live[callId]) return s;
    const { [callId]: _gone, ...rest } = s.live;
    void _gone;
    return { live: rest };
  }),
  event: (d) => {
    const id = String(d.call_id ?? "");
    const cur = get().live[id];
    if (!cur) return;
    const num3 = (v) => typeof v === "number" && Number.isFinite(v) ? v : void 0;
    const phase = ["prompt", "thinking", "answer", "done", "error"].includes(String(d.phase)) ? String(d.phase) : cur.phase;
    set2((s) => ({ live: { ...s.live, [id]: {
      ...cur,
      phase,
      backend: d.backend ? mapBackend(String(d.backend)) : cur.backend,
      model: d.model ? String(d.model) : cur.model,
      inputTokens: num3(d.input_tokens) ?? cur.inputTokens,
      outputTokens: num3(d.output_tokens) ?? cur.outputTokens,
      chars: num3(d.chars) ?? cur.chars,
      tokPerSec: num3(d.tok_per_sec) ?? cur.tokPerSec,
      estimated: typeof d.estimated === "boolean" ? d.estimated : cur.estimated,
      // each event carries only the new piece of text: keep the last part of what has come so far
      delta: typeof d.delta === "string" && d.delta ? `${cur.delta ?? ""}${d.delta}`.slice(-400) : cur.delta
    } } }));
  }
}));

// src/backend/llm.ts
init_llmGuard();
init_http();
init_cloud();
init_comfy();
init_dialog();
init_settings();
var isNativeModel = (name) => /\.safetensors$/i.test(name ?? "");
function modelMissing(l, where = "LLM") {
  if (l.backend === "comfy" && !isNativeModel(l.text_encoder_name)) return `ComfyUI Native \uBAA8\uB378\uC774 \uC120\uD0DD\uB418\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4. \uC124\uC815 > ${where} \uC5D0\uC11C safetensors \uBAA8\uB378\uC744 \uC120\uD0DD\uD558\uC138\uC694.`;
  if (l.backend === "local" && !l.gguf_model) return `Local GGUF \uBAA8\uB378\uC774 \uC120\uD0DD\uB418\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4. \uC124\uC815 > ${where} \uC5D0\uC11C \uBAA8\uB378\uC744 \uC120\uD0DD\uD558\uAC70\uB098 \uBC31\uC5D4\uB4DC\uB97C OpenRouter / Connect Custom \uC73C\uB85C \uBC14\uAFB8\uC138\uC694.`;
  return "";
}
var PREFIX = "canvers_llm_";
var VPREFIX = "canvers_vision_";
var saves = 0;
async function loadServerSettings() {
  try {
    const asked = saves;
    const { settings } = await getJson("/tj_shared/llm_settings");
    if (asked !== saves) return loadServerSettings();
    const was = { main: new Set(llmDirty.main), vision: new Set(llmDirty.vision), same: llmDirty.same };
    const patch = {};
    for (const k of Object.keys(DEFAULT_LLM)) {
      const v = settings?.[PREFIX + k];
      if (v !== void 0 && typeof v === typeof DEFAULT_LLM[k] && !was.main.has(k)) patch[k] = v;
    }
    if (Object.keys(patch).length) useSettings.getState().setLlm(patch);
    const vp = {};
    for (const k of Object.keys(DEFAULT_LLM)) {
      const v = settings?.[VPREFIX + k];
      if (v !== void 0 && typeof v === typeof DEFAULT_LLM[k] && !was.vision.has(k)) vp[k] = v;
    }
    if (Object.keys(vp).length) useSettings.getState().setVisionLlm(vp);
    if (typeof settings?.[VPREFIX + "same"] === "boolean" && !was.same) useSettings.getState().setVision({ same: settings[VPREFIX + "same"] });
    llmDirty.main = was.main;
    llmDirty.vision = was.vision;
    llmDirty.same = was.same;
  } catch {
  }
}
var sentKeys = /* @__PURE__ */ new Map();
var ROLES = { text: "img_enhance", vision: "img_i2p" };
async function connectCustom(role = ROLES.text, which) {
  const { keys } = useSettings.getState();
  const llm = which ?? useSettings.getState().llm;
  const res = await postJson("/tj_shared/custom_llm/connect", {
    role,
    base_url: llm.custom_base,
    api_key: keys.custom,
    model: llm.custom_model
  });
  if (res.ok && keys.custom) sentKeys.set(role, `${llm.custom_base}|${keys.custom}`);
  return res;
}
async function ensureCustomKeys(roles, which) {
  const { keys } = useSettings.getState();
  const llm = which ?? useSettings.getState().llm;
  if (!keys.custom) return;
  for (const r of roles) {
    if (sentKeys.get(r) !== `${llm.custom_base}|${keys.custom}`) await connectCustom(r, which);
  }
}
var toDataUrl = (b) => new Promise((res, rej) => {
  const fr = new FileReader();
  fr.onload = () => res(String(fr.result));
  fr.onerror = () => rej(fr.error);
  fr.readAsDataURL(b);
});
async function imageDataUrl(a, maxEdge = 1280) {
  const blob = await fetchBlob(a);
  const bmp = await createImageBitmap(blob);
  const k = Math.min(1, maxEdge / Math.max(bmp.width, bmp.height));
  const c = document.createElement("canvas");
  c.width = Math.max(1, Math.round(bmp.width * k));
  c.height = Math.max(1, Math.round(bmp.height * k));
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, c.width, c.height);
  ctx.drawImage(bmp, 0, 0, c.width, c.height);
  const out = await new Promise((res, rej) => c.toBlob((b) => b ? res(b) : rej(new Error("encode failed")), "image/jpeg", 0.9));
  return toDataUrl(out);
}
async function common(l, req) {
  const nat = l.backend === "comfy" ? await nativeRequest() : null;
  return {
    call_id: req.callId,
    backend: l.backend,
    temperature: req.temperature ?? nat?.temperature ?? l.temperature,
    max_tokens: req.max_tokens ?? nat?.max_tokens ?? l.max_tokens,
    ...nat ? { seed: nat.seed, native: nat.native } : {},
    gguf_model: l.gguf_model,
    mmproj_file: l.mmproj_file,
    n_ctx: l.n_ctx,
    n_gpu_layers: l.n_gpu_layers,
    text_encoder_name: l.text_encoder_name,
    clip_loader_type: l.clip_loader_type,
    or_model: l.or_model_text,
    custom_base: l.custom_base,
    custom_model: l.custom_model,
    custom_ctx: l.custom_ctx || void 0
  };
}
var warmed = false;
async function warmUpServer() {
  if (warmed) return;
  warmed = true;
  try {
    await postJson("/prompt", { prompt: { 1: { class_type: "EmptyImage", inputs: { width: 64, height: 64, batch_size: 1, color: 0 } }, 2: { class_type: "PreviewImage", inputs: { images: ["1", 0] } } } }, void 0, OURS);
    await new Promise((r) => setTimeout(r, 2500));
  } catch {
  }
}
function llmFor(req) {
  if (req.llm) return req.llm;
  const { llm } = useSettings.getState();
  return req.images?.length ? effectiveLlm("vision") : llm;
}
var usageOf = /* @__PURE__ */ new Map();
var listening2 = false;
function listenOnce2() {
  if (listening2) return;
  listening2 = true;
  onSocket((m) => {
    if (m?.type === "tj_llm_progress" && m.data) useLlmLog.getState().event(m.data);
  });
}
async function runLlm(req) {
  const l = llmFor(req);
  const missing = modelMissing(l);
  if (missing) {
    void notify(missing);
    throw new Error(missing);
  }
  const release = await acquireLocalLlm(l.backend, req.where);
  listenOnce2();
  const callId = newCallId();
  const t0 = Date.now();
  const inChars = (req.system?.length ?? 0) + (req.prompt?.length ?? 0) + (req.refine?.length ?? 0);
  const model = l.backend === "local" ? l.gguf_model : l.backend === "comfy" ? l.text_encoder_name : l.backend === "openrouter" ? l.or_model_text : l.custom_model;
  try {
    useLlmLog.getState().begin({ callId, tag: req.tag ?? "", backend: l.backend, model: String(model ?? "") });
    const out = await runLlmNow({ ...req, llm: l, callId }, false);
    useLlmLog.getState().add({ tag: req.tag ?? "", backend: l.backend, model: String(model ?? ""), inChars, outChars: out.length, ms: Date.now() - t0, ok: true, usage: usageOf.get(callId) });
    return out;
  } catch (e) {
    useLlmLog.getState().add({ tag: req.tag ?? "", backend: l.backend, model: String(model ?? ""), inChars, outChars: 0, ms: Date.now() - t0, ok: false, error: e.message.slice(0, 200) });
    throw e;
  } finally {
    usageOf.delete(callId);
    useLlmLog.getState().end(callId);
    release();
  }
}
async function runLlmNow(req, retried) {
  const l = req.llm ?? useSettings.getState().llm;
  const images = req.images ?? [];
  if (images.length > 1) {
    const out = [];
    for (const im of images) out.push(await runLlmNow({ ...req, images: [im] }, retried));
    return out.filter(Boolean).join("\n");
  }
  if (l.backend === "openrouter" && !(images.length ? l.or_model_vision : l.or_model_text).trim()) {
    const msg = "OpenRouter \uBAA8\uB378\uC774 \uC120\uD0DD\uB418\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4. \uC124\uC815 > LLM \uC5D0\uC11C \uBAA8\uB378\uC744 \uC120\uD0DD\uD558\uC138\uC694.";
    void notify(msg);
    throw new Error(msg);
  }
  if (l.backend === "custom") {
    if (!l.custom_base.trim()) throw new Error("Connect Custom: set the base URL in Settings \u2192 LLM");
    if (!l.custom_model.trim()) throw new Error("Connect Custom: pick a model in Settings \u2192 LLM");
    await ensureCustomKeys(images.length ? [ROLES.text, ROLES.vision] : [ROLES.text], req.llm);
  }
  const limit = isCloud() ? AbortSignal.timeout(7e5) : void 0;
  let res;
  if (images.length) {
    const b64 = await imageDataUrl(images[0]);
    const instruction = [req.system, req.prompt].filter(Boolean).join("\n\n");
    res = await postJson("/tj_studio_one/llm/image_to_prompt", {
      ...await common(l, req),
      or_model: l.or_model_vision,
      image_b64: b64,
      vision_task: "Custom Instruction",
      custom_instruction: instruction,
      model_format: "Universal Natural Language"
    }, limit, OURS);
  } else {
    res = await postJson("/tj_studio_one/llm/enhance", {
      ...await common(l, req),
      ...req.refine ? { refine_instruction: req.refine, ...req.style ?? {} } : req.style ? { ...req.style } : { system_override: req.system || "You are a helpful assistant. Answer concisely." },
      prompt: req.prompt
    }, limit, OURS);
  }
  if (!res.ok && !retried && /last_prompt_id/.test(res.error ?? "")) {
    await warmUpServer();
    return runLlmNow(req, true);
  }
  if (!res.ok) {
    if (/NO_GGUF_FILES|NO_TEXT_ENCODER|NO_[A-Z_]+_IN_MODELS/.test(res.error ?? "")) throw new Error("No local LLM model found in models/text_encoders. This backend needs a local model: put one there, or switch the backend to OpenRouter / Connect Custom in Settings \u2192 LLM (no local model needed).");
    throw new Error(res.error || "LLM request failed");
  }
  const u = res.usage;
  if (u && req.callId) {
    const n4 = (v) => typeof v === "number" && Number.isFinite(v) ? v : void 0;
    usageOf.set(req.callId, {
      input: n4(u.input_tokens) ?? n4(u.prompt_tokens),
      output: n4(u.output_tokens) ?? n4(u.completion_tokens),
      tokPerSec: n4(u.tok_per_sec),
      elapsedMs: n4(u.elapsed_ms),
      finish: typeof u.finish_reason === "string" ? u.finish_reason : void 0,
      thinkingChars: n4(u.thinking_chars) ?? null,
      answerChars: n4(u.answer_chars) ?? null,
      estimated: u.estimated === true
    });
  }
  return (res.result ?? "").trim();
}

// src/backend/translate.ts
init_dialog();
init_settings();
init_graph();
init_registry();

// src/backend/basalt.ts
var import_react9 = __toESM(require_react(), 1);
init_http();
init_comfy();

// src/ui/FreeMemory.tsx
var import_react8 = __toESM(require_react(), 1);
init_esm();
init_comfy();
init_http();
init_i18n();
var import_jsx_runtime3 = __toESM(require_jsx_runtime(), 1);
var useNote = create(() => ({ text: "" }));

// src/backend/basalt.ts
init_i18n();
var cfg2 = null;
function onBasalt(base2) {
  if (!cfg2?.enabled) return false;
  const place = (u) => {
    try {
      const x = new URL(String(u || "").trim());
      return ["127.0.0.1", "localhost", "[::1]"].includes(x.hostname) ? x.port || "80" : "";
    } catch {
      return "";
    }
  };
  return !!place(base2) && place(base2) === place(cfg2.url);
}

// src/backend/translate.ts
init_translationsFirst();

// src/backend/bilingual.ts
var koKey = (key) => `${key}Ko`;
var newestKey = (key) => `${key}Newest`;

// src/backend/translate.ts
var fromTranslateConfig = (c) => ({
  backend: c.backend === "llamagguf" ? "local" : c.backend === "native" ? "comfy" : c.backend === "openrouter" ? "openrouter" : "custom",
  gguf_model: c.llama_model,
  n_ctx: c.llama_n_ctx,
  text_encoder_name: c.native_clip,
  or_model_text: c.or_model,
  custom_base: c.custom_base,
  custom_model: c.custom_model,
  custom_ctx: c.custom_ctx
});
var takeStored = (c) => useSettings.getState().setTranslateLlm(Object.fromEntries(Object.entries(fromTranslateConfig(c)).filter(([k]) => !llmDirty.translate.has(k))), true);
onStoredTranslate(takeStored);
var translationSlot = () => {
  const t2 = useSettings.getState().translate;
  return t2.same ? effectiveLlm(t2.follow) : t2.llm;
};
setTranslationsFirst(() => {
  const l = translationSlot();
  return l.backend === "custom" && onBasalt(l.custom_base);
});
function putEnglish(id, key, text3, ko = "") {
  const g = useGraph.getState();
  g.setParam(id, key, text3);
  g.setParam(id, koKey(key), ko);
  g.setParam(id, newestKey(key), "");
}

// src/engine/run.ts
init_graph();

// src/backend/imageGen.ts
init_i18n();
init_cloud();
init_studio();
var set = (g, id, key, v) => {
  if (g[id]) g[id].inputs[key] = v;
};
var isGguf = (n4) => n4.toLowerCase().endsWith(".gguf");
function unet(name) {
  return isGguf(name) ? { class_type: "UnetLoaderGGUF", inputs: { unet_name: name } } : { class_type: "UNETLoader", inputs: { unet_name: name, weight_dtype: "default" } };
}
function clip(name, type) {
  return isGguf(name) ? { class_type: "CLIPLoaderGGUF", inputs: { clip_name: name, type } } : { class_type: "CLIPLoader", inputs: { clip_name: name, type, device: "default" } };
}
function loraChain(g, src, loras2, prefix) {
  let prev = src;
  loras2.forEach((l, i) => {
    if (!l.name || l.name === "none" || !(l.strength > 0)) return;
    const id = `${prefix}lora${i}`;
    g[id] = { class_type: "LoraLoaderModelOnly", inputs: { model: prev, lora_name: l.name, strength_model: l.strength } };
    prev = [id, 0];
  });
  return prev;
}
function saveNode(job, link, tag) {
  return { class_type: "SaveImage", inputs: { images: link, filename_prefix: `${job.saveSubfolder}/${tag}` } };
}
var FK = { unet: "FK:165", clip: "FK:155", vae: "FK:153", pos: "FK:166", neg: "FK:156", sampling: "FK:169", latent: "FK:170", sampler: "FK:171", save: "FK:86" };
function kleinCommon(g, job, m, ids, kvId) {
  g[ids.unet] = { ...g[ids.unet], ...unet(m.model), _meta: g[ids.unet]?._meta };
  g[ids.clip] = { ...g[ids.clip], ...clip(m.textEncoder, "flux2"), _meta: g[ids.clip]?._meta };
  set(g, ids.vae, "vae_name", m.vae);
  const useKv = /kv/i.test(m.model);
  let modelSrc = [ids.unet, 0];
  if (kvId) {
    if (useKv) {
      g[kvId].inputs.model = modelSrc;
      modelSrc = [kvId, 0];
    } else {
      delete g[kvId];
    }
  } else if (useKv) {
    g["FK:KV"] = { class_type: "FluxKVCache", inputs: { model: modelSrc } };
    modelSrc = ["FK:KV", 0];
  }
  const out = loraChain(g, modelSrc, job.loras, "FKL:");
  const sampling = ids.sampling ?? Object.keys(g).find((k) => g[k].class_type === "ModelSamplingAuraFlow");
  if (sampling) set(g, sampling, "model", out);
  else set(g, ids.sampler, "model", out);
  set(g, ids.pos, "text", job.prompt);
  if (ids.neg) set(g, ids.neg, "text", job.negative);
  const s = ids.sampler;
  set(g, s, "seed", job.seed);
  set(g, s, "steps", job.steps);
  set(g, s, "cfg", job.cfg);
  set(g, s, "sampler_name", job.sampler);
  set(g, s, "scheduler", job.scheduler);
  g[ids.save].inputs.filename_prefix = `${job.saveSubfolder}/FK`;
  return out;
}
async function buildKlein(job, m) {
  const f = "klein";
  const need3 = (n4, what) => {
    if (job.images.length < n4) throw new Error(`${what} is required`);
  };
  if (job.mode === "t2i") {
    const g = await getWorkflow(f, "t2i");
    kleinCommon(g, job, m, { ...FK, sampling: FK.sampling }, void 0);
    set(g, FK.latent, "width", job.width);
    set(g, FK.latent, "height", job.height);
    set(g, FK.latent, "batch_size", job.batch);
    set(g, FK.sampler, "denoise", 1);
    return { graph: g, hint: "Klein T2I" };
  }
  if (job.mode === "i2i") {
    need3(1, "Source image");
    const g = await getWorkflow(f, "i2i");
    kleinCommon(g, job, m, { ...FK }, void 0);
    set(g, "FKI2I:img", "image", job.images[0]);
    if (job.width > 0 && job.height > 0) {
      g["FKI2I:scale"] = { class_type: "ImageScale", inputs: { image: ["FKI2I:img", 0], width: job.width, height: job.height, upscale_method: "lanczos", crop: "disabled" } };
      set(g, "FKI2I:vae", "pixels", ["FKI2I:scale", 0]);
    }
    set(g, FK.sampler, "denoise", job.denoise);
    return { graph: g, hint: "Klein I2I" };
  }
  if (job.mode === "edit" || job.mode === "outpaint") {
    need3(1, "Image 1");
    const g = await getWorkflow(f, "edit");
    kleinCommon(g, job, m, { ...FK }, void 0);
    set(g, "FK:91", "image", job.images[0]);
    set(g, FK.sampler, "denoise", 1);
    if (job.mode === "outpaint") {
      const { left, top, right, bottom } = job.pad;
      if (left + top + right + bottom <= 0) throw new Error("Set at least one expansion above 0 px");
      set(g, FK.pos, "text", `Extend the composition of this image. Replace all black areas with a logical continuation of the background and foreground. Ensure the transition is invisible and the new elements match the perspective and color palette of the original. Scene description: ${job.prompt}`);
      g["FKO:pad"] = { class_type: "ImagePadKJ", inputs: { image: ["FK:91", 0], left, top, right, bottom, extra_padding: 0, pad_mode: "color", color: "0, 0, 0" } };
      set(g, "FK:163", "image", ["FKO:pad", 0]);
      set(g, "FK:167", "image", ["FK:163", 0]);
      for (const id of ["FK:88", "FK:163b", "FK:232", "FK:233", "FK:231"]) delete g[id];
      set(g, FK.sampler, "positive", ["FK:133", 0]);
      set(g, FK.sampler, "negative", ["FK:131", 0]);
      return { graph: g, hint: "Klein Outpaint (needs ComfyUI-KJNodes)" };
    }
    if (job.images[1]) {
      set(g, "FK:88", "image", job.images[1]);
    } else {
      for (const id of ["FK:88", "FK:163b", "FK:232", "FK:233", "FK:231"]) delete g[id];
      set(g, FK.sampler, "positive", ["FK:133", 0]);
      set(g, FK.sampler, "negative", ["FK:131", 0]);
    }
    return { graph: g, hint: "Klein Edit" };
  }
  if (job.mode === "inpaint") {
    need3(1, "Source image");
    if (!job.mask) throw new Error("A mask is required");
    const g = await getWorkflow(f, "inpaint");
    const I = { unet: "FKI:194", clip: "FKI:195", vae: "FKI:196", pos: "FKI:6", sampler: "FKI:163", save: "FKI:203" };
    const out = kleinCommon(g, job, m, { ...I, sampling: "FKI:__none" }, "FKI:216");
    set(g, "FKI:163", "model", out);
    set(g, "FKI:198", "image", job.images[0]);
    set(g, "FKI:199", "image", job.mask);
    set(g, "FKI:163", "denoise", job.denoise);
    return { graph: g, hint: "Klein Inpaint (needs Inpaint-CropAndStitch)" };
  }
  if (job.mode === "faceswap") {
    need3(2, "Target image and face source");
    const g = await getWorkflow(f, "faceswap");
    const W = { unet: "FKF:225", clip: "FKF:223", vae: "FKF:235", sampling: "FKF:239", sampler: "FKF:228", pos: "FKF:227", save: "FKF:232" };
    g[W.unet] = { ...g[W.unet], ...unet(m.model) };
    g[W.clip] = { ...g[W.clip], ...clip(m.textEncoder, "flux2") };
    set(g, W.vae, "vae_name", m.vae);
    set(g, "FKF:234", "image", job.images[0]);
    set(g, "FKF:236", "image", job.images[1]);
    const face = job.loras.find((l) => l.name && l.name !== "none" && l.strength > 0);
    if (face) {
      set(g, "FKF:226", "lora_name", face.name);
      set(g, "FKF:226", "strength_model", face.strength);
    } else {
      delete g["FKF:226"];
      set(g, W.sampling, "model", [W.unet, 0]);
    }
    if (job.prompt.trim()) set(g, W.pos, "text", job.prompt);
    const s = W.sampler;
    set(g, s, "seed", job.seed);
    set(g, s, "steps", job.steps);
    set(g, s, "cfg", job.cfg);
    set(g, s, "sampler_name", job.sampler);
    set(g, s, "scheduler", job.scheduler);
    set(g, s, "denoise", job.denoise);
    g[W.save].inputs.filename_prefix = `${job.saveSubfolder}/FK`;
    return { graph: g, hint: "Klein Face Swap" };
  }
  throw new Error(`Flux.2 Klein has no "${job.mode}" mode`);
}
function zBase(job, m, diffDiff = false) {
  const g = {};
  g["Z:unet"] = unet(m.model);
  g["Z:clip"] = clip(m.textEncoder, "lumina2");
  g["Z:vae"] = { class_type: "VAELoader", inputs: { vae_name: m.vae } };
  const model = loraChain(g, ["Z:unet", 0], job.loras, "Z:");
  g["Z:sampling"] = { class_type: "ModelSamplingAuraFlow", inputs: { model, shift: 3 } };
  let modelOut = ["Z:sampling", 0];
  if (diffDiff) {
    g["Z:dd"] = { class_type: "DifferentialDiffusion", inputs: { model: modelOut } };
    modelOut = ["Z:dd", 0];
  }
  g["Z:pos"] = { class_type: "CLIPTextEncode", inputs: { clip: ["Z:clip", 0], text: job.prompt } };
  g["Z:neg"] = job.negative.trim() ? { class_type: "CLIPTextEncode", inputs: { clip: ["Z:clip", 0], text: job.negative } } : { class_type: "ConditioningZeroOut", inputs: { conditioning: ["Z:pos", 0] } };
  return { g, modelOut };
}
function zSampler(job, modelOut, latent, denoise) {
  return {
    class_type: "KSampler",
    inputs: {
      model: modelOut,
      positive: ["Z:pos", 0],
      negative: ["Z:neg", 0],
      latent_image: latent,
      seed: job.seed,
      steps: job.steps,
      cfg: job.cfg,
      sampler_name: job.sampler,
      scheduler: job.scheduler,
      denoise
    }
  };
}
function buildZImage(job, m) {
  const finish = (g, from) => {
    g["Z:decode"] = { class_type: "VAEDecode", inputs: { samples: from, vae: ["Z:vae", 0] } };
    g["Z:save"] = saveNode(job, ["Z:decode", 0], "ZIT");
    return g;
  };
  if (job.mode === "t2i") {
    const { g, modelOut } = zBase(job, m);
    g["Z:latent"] = { class_type: "EmptySD3LatentImage", inputs: { width: job.width, height: job.height, batch_size: job.batch } };
    g["Z:sampler"] = zSampler(job, modelOut, ["Z:latent", 0], 1);
    return { graph: finish(g, ["Z:sampler", 0]), hint: "Z-Image T2I" };
  }
  if (job.mode === "i2i" || job.mode === "edit") {
    if (!job.images[0]) throw new Error("Source image is required");
    const { g, modelOut } = zBase(job, m);
    g["Z:load"] = { class_type: "LoadImage", inputs: { image: job.images[0] } };
    let pix = ["Z:load", 0];
    if (job.width > 0 && job.height > 0) {
      g["Z:scale"] = { class_type: "ImageScale", inputs: { image: pix, width: job.width, height: job.height, upscale_method: "lanczos", crop: "disabled" } };
      pix = ["Z:scale", 0];
    }
    g["Z:enc"] = { class_type: "VAEEncode", inputs: { pixels: pix, vae: ["Z:vae", 0] } };
    g["Z:sampler"] = zSampler(job, modelOut, ["Z:enc", 0], job.denoise);
    return { graph: finish(g, ["Z:sampler", 0]), hint: "Z-Image I2I" };
  }
  if (job.mode === "inpaint") {
    if (!job.images[0]) throw new Error("Source image is required");
    if (!job.mask) throw new Error("A mask is required");
    const { g, modelOut } = zBase(job, m, true);
    g["Z:load"] = { class_type: "LoadImage", inputs: { image: job.images[0] } };
    g["Z:loadMask"] = { class_type: "LoadImage", inputs: { image: job.mask } };
    g["Z:mask"] = { class_type: "ImageToMask", inputs: { image: ["Z:loadMask", 0], channel: "red" } };
    g["Z:enc"] = { class_type: "VAEEncode", inputs: { pixels: ["Z:load", 0], vae: ["Z:vae", 0] } };
    g["Z:noise"] = { class_type: "SetLatentNoiseMask", inputs: { samples: ["Z:enc", 0], mask: ["Z:mask", 0] } };
    g["Z:sampler"] = zSampler(job, modelOut, ["Z:noise", 0], job.denoise);
    return { graph: finish(g, ["Z:sampler", 0]), hint: "Z-Image Inpaint" };
  }
  if (job.mode === "outpaint") {
    if (!job.images[0]) throw new Error("Source image is required");
    const { left, top, right, bottom } = job.pad;
    if (left + top + right + bottom <= 0) throw new Error("Set at least one expansion above 0 px");
    const { g, modelOut } = zBase(job, m, true);
    g["Z:load"] = { class_type: "LoadImage", inputs: { image: job.images[0] } };
    g["Z:pad"] = { class_type: "ImagePadForOutpaint", inputs: { image: ["Z:load", 0], left, top, right, bottom, feathering: 32 } };
    g["Z:enc"] = { class_type: "VAEEncode", inputs: { pixels: ["Z:pad", 0], vae: ["Z:vae", 0] } };
    g["Z:noise"] = { class_type: "SetLatentNoiseMask", inputs: { samples: ["Z:enc", 0], mask: ["Z:pad", 1] } };
    g["Z:sampler"] = zSampler(job, modelOut, ["Z:noise", 0], 1);
    return { graph: finish(g, ["Z:sampler", 0]), hint: "Z-Image Outpaint" };
  }
  if (job.mode === "controlnet" || job.mode === "facedraw") {
    const c = job.control;
    if (!c || !c.patch || c.patch === "none") throw new Error("Pick the Z-Image ControlNet model patch (ModelPatchLoader) on the card");
    if (!job.images[0]) throw new Error("Source image is required");
    const { g } = zBase(job, m);
    const modelIn = g["Z:sampling"].inputs.model;
    delete g["Z:sampling"];
    g["Z:load"] = { class_type: "LoadImage", inputs: { image: job.images[0] } };
    let src = ["Z:load", 0];
    let crop = false;
    if (job.mode === "facedraw") {
      const f = job.face;
      if (!f.detector || f.detector === "none") throw new Error("Pick a face detector on the card");
      g["Z:bbox"] = { class_type: "UltralyticsDetectorProvider", inputs: { model_name: f.detector } };
      g["Z:faceMask"] = { class_type: "BboxDetectorCombined_v2", inputs: { bbox_detector: ["Z:bbox", 0], image: src, threshold: f.threshold, dilation: f.dilation } };
      g["Z:crop"] = { class_type: "InpaintCropImproved", inputs: { image: src, mask: ["Z:faceMask", 0], downscale_algorithm: "bilinear", upscale_algorithm: "bicubic", preresize: false, preresize_mode: "ensure minimum resolution", preresize_min_width: 1024, preresize_min_height: 1024, preresize_max_width: 16384, preresize_max_height: 16384, mask_fill_holes: true, mask_expand_pixels: 0, mask_invert: false, mask_blend_pixels: 32, mask_hipass_filter: 0.1, extend_for_outpainting: false, extend_up_factor: 1, extend_down_factor: 1, extend_left_factor: 1, extend_right_factor: 1, context_from_mask_extend_factor: f.context, output_resize_to_target_size: true, output_target_width: f.size, output_target_height: f.size, output_padding: "32", device_mode: "gpu (much faster)" } };
      src = ["Z:crop", 1];
      crop = true;
    }
    g["Z:pre"] = { class_type: "AIO_Preprocessor", inputs: { image: src, preprocessor: c.preprocessor, resolution: c.resolution } };
    g["Z:patch"] = { class_type: "ModelPatchLoader", inputs: { name: c.patch } };
    g["Z:sampling"] = { class_type: "ModelSamplingAuraFlow", inputs: { model: modelIn, shift: 3 } };
    g["Z:cn"] = { class_type: "ZImageFunControlnet", inputs: { model: ["Z:sampling", 0], model_patch: ["Z:patch", 0], vae: ["Z:vae", 0], strength: c.strength, image: ["Z:pre", 0] } };
    let latent;
    if (crop) {
      g["Z:enc"] = { class_type: "VAEEncode", inputs: { pixels: ["Z:crop", 1], vae: ["Z:vae", 0] } };
      g["Z:noise"] = { class_type: "SetLatentNoiseMask", inputs: { samples: ["Z:enc", 0], mask: ["Z:crop", 2] } };
      latent = ["Z:noise", 0];
    } else {
      g["Z:size"] = { class_type: "GetImageSize", inputs: { image: ["Z:pre", 0] } };
      g["Z:latent"] = { class_type: "EmptySD3LatentImage", inputs: { width: ["Z:size", 0], height: ["Z:size", 1], batch_size: job.batch } };
      latent = ["Z:latent", 0];
    }
    g["Z:sampler"] = { class_type: "KSampler", inputs: { model: ["Z:cn", 0], positive: ["Z:pos", 0], negative: ["Z:neg", 0], latent_image: latent, seed: job.seed, steps: job.steps, cfg: job.cfg, sampler_name: job.sampler, scheduler: job.scheduler, denoise: crop ? job.denoise : 1 } };
    g["Z:decode"] = { class_type: "VAEDecode", inputs: { samples: ["Z:sampler", 0], vae: ["Z:vae", 0] } };
    let out = ["Z:decode", 0];
    if (crop) {
      g["Z:stitch"] = { class_type: "InpaintStitchImproved", inputs: { stitcher: ["Z:crop", 0], inpainted_image: out } };
      out = ["Z:stitch", 0];
    }
    g["Z:save"] = saveNode(job, out, "ZIT");
    return { graph: g, hint: crop ? "Z-Image Face Redraw" : "Z-Image ControlNet" };
  }
  throw new Error(`Z-Image Turbo has no "${job.mode}" mode`);
}
function buildKrea2Region(job, m) {
  const c = job.redit;
  if (!job.images[0]) throw new Error("Source image is required");
  if (!c.lora || c.lora === "none") throw new Error("Pick the Krea 2 identity-edit LoRA on the card");
  if (!job.prompt.trim()) throw new Error("Write an edit instruction (for example: recolor the coat to deep red)");
  const g = {};
  g["K:unet"] = isGguf(m.model) ? { class_type: "TJ_NODE_Krea2UnetLoaderGGUF", inputs: { unet_name: m.model } } : unet(m.model);
  g["K:clip"] = isGguf(m.textEncoder) ? { class_type: "TJ_NODE_Krea2ClipLoaderGGUF", inputs: { clip_name: m.textEncoder } } : clip(m.textEncoder, "krea2");
  g["K:vae"] = { class_type: "VAELoader", inputs: { vae_name: m.vae } };
  g["ED:lora"] = { class_type: "LoraLoaderModelOnly", inputs: { model: ["K:unet", 0], lora_name: c.lora, strength_model: c.strength } };
  const model = loraChain(g, ["ED:lora", 0], job.loras, "ED:");
  g["ED:load"] = { class_type: "LoadImage", inputs: { image: job.images[0] } };
  g["ED:scale"] = { class_type: "ImageScale", inputs: { image: ["ED:load", 0], upscale_method: "lanczos", width: c.width, height: c.height, crop: "center" } };
  const second = {};
  if (job.images[1]) {
    g["ED:loadB"] = { class_type: "LoadImage", inputs: { image: job.images[1] } };
    second.image_b = ["ED:loadB", 0];
  }
  const enc = (prompt) => ({ class_type: "Krea2EditGroundedEncode", inputs: { clip: ["K:clip", 0], prompt, image: ["ED:scale", 0], grounding_px: c.groundingPx, ...second } });
  g["ED:positive"] = enc(job.prompt);
  g["ED:negative"] = enc("");
  g["ED:edit"] = { class_type: "Krea2EfficientEdit", inputs: {
    model,
    positive: ["ED:positive", 0],
    negative: ["ED:negative", 0],
    vae: ["K:vae", 0],
    image: ["ED:scale", 0],
    seed: job.seed,
    steps: job.steps,
    cfg: job.cfg,
    sampler_name: job.sampler,
    scheduler: job.scheduler,
    ref_boost: c.refBoost,
    ref_boost_a: 1,
    mode: c.region,
    crop_after: c.cropAfter,
    max_crop: c.maxCrop,
    batch_size: 1,
    ...second
  } };
  g["ED:save"] = saveNode(job, ["ED:edit", 0], "K2");
  return { graph: g, hint: "Krea 2 region edit" };
}
function buildKrea2(job, m, anima2 = false) {
  const label = anima2 ? "Anima" : "Krea 2";
  if (job.mode === "regionedit" && !anima2) return buildKrea2Region(job, m);
  if (job.mode !== "t2i" && job.mode !== "i2i" && job.mode !== "edit" && !(job.mode === "krea2control" && !anima2) && !(job.mode === "identity" && !anima2) && !(job.mode === "animactrl" && anima2)) throw new Error(`${label} has no "${job.mode}" mode`);
  const g = {};
  g["K:unet"] = isGguf(m.model) && !anima2 ? { class_type: "TJ_NODE_Krea2UnetLoaderGGUF", inputs: { unet_name: m.model } } : unet(m.model);
  g["K:clip"] = isGguf(m.textEncoder) && !anima2 ? { class_type: "TJ_NODE_Krea2ClipLoaderGGUF", inputs: { clip_name: m.textEncoder } } : clip(m.textEncoder, anima2 ? "stable_diffusion" : "krea2");
  g["K:vae"] = { class_type: "VAELoader", inputs: { vae_name: m.vae } };
  const model = loraChain(g, ["K:unet", 0], job.loras, "K:");
  g["K:pos"] = { class_type: "CLIPTextEncode", inputs: { clip: ["K:clip", 0], text: job.prompt } };
  g["K:neg"] = job.negative.trim() ? { class_type: "CLIPTextEncode", inputs: { clip: ["K:clip", 0], text: job.negative } } : { class_type: "ConditioningZeroOut", inputs: { conditioning: ["K:pos", 0] } };
  if (job.mode === "identity") {
    const c = job.identity;
    if (!c.lora || c.lora === "none") throw new Error("Pick the Krea 2 identity-edit LoRA on the card");
    if (!job.images[0]) throw new Error("Source image is required");
    if (!job.prompt.trim()) throw new Error("Write an edit instruction (for example: recolor the car to matte black)");
    const gi = { "K:unet": g["K:unet"], "K:clip": g["K:clip"], "K:vae": g["K:vae"] };
    gi["ID:lora"] = { class_type: "LoraLoaderModelOnly", inputs: { model: ["K:unet", 0], lora_name: c.lora, strength_model: c.strength } };
    const m2 = loraChain(gi, ["ID:lora", 0], job.loras, "ID:");
    gi["ID:load"] = { class_type: "LoadImage", inputs: { image: job.images[0] } };
    gi["ID:enc"] = { class_type: "VAEEncode", inputs: { pixels: ["ID:load", 0], vae: ["K:vae", 0] } };
    const patch = { model: m2, source_latent: ["ID:enc", 0], vae: ["K:vae", 0], source_image: ["ID:load", 0], fit_mode: c.fit, ref_boost: c.refBoost };
    const posEnc = { clip: ["K:clip", 0], prompt: job.prompt, image: ["ID:load", 0], grounding_px: c.groundingPx };
    const negEnc = { clip: ["K:clip", 0], prompt: "", image: ["ID:load", 0], grounding_px: c.groundingPx };
    if (job.images[1]) {
      gi["ID:loadB"] = { class_type: "LoadImage", inputs: { image: job.images[1] } };
      gi["ID:encB"] = { class_type: "VAEEncode", inputs: { pixels: ["ID:loadB", 0], vae: ["K:vae", 0] } };
      patch.source_latent_b = ["ID:encB", 0];
      patch.source_image_b = ["ID:loadB", 0];
      posEnc.image_b = ["ID:loadB", 0];
      negEnc.image_b = ["ID:loadB", 0];
    }
    gi["ID:patch"] = { class_type: "Krea2EditModelPatch", inputs: patch };
    gi["ID:pos"] = { class_type: "Krea2EditGroundedEncode", inputs: posEnc };
    gi["ID:neg"] = { class_type: "Krea2EditGroundedEncode", inputs: negEnc };
    gi["ID:latent"] = { class_type: "EmptySD3LatentImage", inputs: { width: c.width || 1024, height: c.height || 1024, batch_size: 1 } };
    gi["ID:sampler"] = { class_type: "KSampler", inputs: { model: ["ID:patch", 0], positive: ["ID:pos", 0], negative: ["ID:neg", 0], latent_image: ["ID:latent", 0], seed: job.seed, steps: job.steps, cfg: job.cfg, sampler_name: job.sampler, scheduler: job.scheduler, denoise: 1 } };
    gi["ID:decode"] = { class_type: "VAEDecode", inputs: { samples: ["ID:sampler", 0], vae: ["K:vae", 0] } };
    gi["ID:save"] = saveNode(job, ["ID:decode", 0], "K2ID");
    return { graph: gi, hint: "Krea 2 Identity Edit" };
  }
  let latent;
  let denoise = 1;
  let modelOut = model;
  if (job.mode === "animactrl") {
    const a = job.anima;
    if (!job.images[0]) throw new Error("Source image is required");
    if (a.type === "inpaint" && !job.mask) throw new Error("A mask is required for Anima inpainting");
    g["K:src"] = { class_type: "LoadImage", inputs: { image: job.images[0] } };
    if (job.mask) {
      g["K:msrc"] = { class_type: "LoadImage", inputs: { image: job.mask } };
      g["K:mask"] = { class_type: "ImageToMask", inputs: { image: ["K:msrc", 0], channel: "red" } };
    } else g["K:mask"] = { class_type: "SolidMask", inputs: { value: 1, width: job.width || 1024, height: job.height || 1024 } };
    let ctrl = ["K:src", 0];
    if (a.type === "depthcontrol") {
      g["K:depth"] = { class_type: "DepthAnythingV2Preprocessor", inputs: { image: ctrl, ckpt_name: a.depthCkpt || "depth_anything_v2_vitl.pth", resolution: a.resolution } };
      ctrl = ["K:depth", 0];
    }
    if (!a.patch || a.patch === "none") throw new Error("Pick the Anima LLLite model (ModelPatchLoader) on the card");
    g["K:patch"] = { class_type: "ModelPatchLoader", inputs: { name: a.patch } };
    g["K:lllite"] = { class_type: "AnimaLLLiteApply", inputs: { model, model_patch: ["K:patch", 0], image: ctrl, mask: ["K:mask", 0], strength: a.strength, start_percent: a.start, end_percent: a.end } };
    modelOut = ["K:lllite", 0];
    g["K:latent"] = { class_type: "EmptyLatentImage", inputs: { width: job.width || 1024, height: job.height || 1024, batch_size: 1 } };
    latent = ["K:latent", 0];
  } else if (job.mode === "krea2control") {
    const c = job.kcontrol;
    if (!c.lora || c.lora === "none") throw new Error("Pick the control LoRA on the card (depth or canny)");
    if (!job.images[0]) throw new Error("Control image is required");
    g["K:ctrlImg"] = { class_type: "LoadImage", inputs: { image: job.images[0] } };
    g["K:pre"] = c.type === "canny" ? { class_type: "CannyEdgePreprocessor", inputs: { image: ["K:ctrlImg", 0], low_threshold: c.cannyLow, high_threshold: c.cannyHigh, resolution: c.resolution } } : { class_type: "DepthAnythingV2Preprocessor", inputs: { image: ["K:ctrlImg", 0], ckpt_name: c.depthCkpt || "depth_anything_v2_vitl.pth", resolution: c.resolution } };
    g["K:latent"] = { class_type: "EmptyLatentImage", inputs: { width: job.width || 1024, height: job.height || 1024, batch_size: job.batch } };
    latent = ["K:latent", 0];
    if (c.type === "canny") {
      g["K:cscale"] = { class_type: "ImageScaleToTotalPixels", inputs: { image: ["K:pre", 0], upscale_method: "lanczos", megapixels: 1, resolution_steps: 16 } };
      g["K:cenc"] = { class_type: "VAEEncode", inputs: { pixels: ["K:cscale", 0], vae: ["K:vae", 0] } };
      g["K:nk2e"] = { class_type: "NK2EInContextEditNode", inputs: { model, reference: ["K:cenc", 0] } };
      g["K:clora"] = { class_type: "LoraLoaderModelOnly", inputs: { model: ["K:nk2e", 0], lora_name: c.lora, strength_model: c.strength } };
      modelOut = ["K:clora", 0];
      latent = ["K:cenc", 0];
    } else {
      g["K:clora"] = { class_type: "Krea2ControlLoRALoader", inputs: { model, lora_name: c.lora, strength: c.strength } };
      g["K:cenc"] = { class_type: "Krea2ControlImageEncode", inputs: { control_image: ["K:pre", 0], vae: ["K:vae", 0], latent, resize: "match_latent_size", upscale_method: "bicubic", crop: "center", channel_mode: "rgb", normalize: "per_image_minmax", invert: false, batch_mode: "independent_images" } };
      g["K:capply"] = { class_type: "Krea2ControlApply", inputs: { model: ["K:clora", 0], control_latent: ["K:cenc", 0] } };
      modelOut = ["K:capply", 0];
    }
  } else if (job.mode === "t2i") {
    g["K:latent"] = { class_type: "EmptyLatentImage", inputs: { width: job.width, height: job.height, batch_size: job.batch } };
    latent = ["K:latent", 0];
  } else {
    if (!job.images[0]) throw new Error("Source image is required");
    g["K:load"] = { class_type: "LoadImage", inputs: { image: job.images[0] } };
    let pix = ["K:load", 0];
    if (job.width > 0 && job.height > 0) {
      g["K:scale"] = { class_type: "ImageScale", inputs: { image: pix, width: job.width, height: job.height, upscale_method: "lanczos", crop: "disabled" } };
      pix = ["K:scale", 0];
    }
    g["K:enc"] = { class_type: "VAEEncode", inputs: { pixels: pix, vae: ["K:vae", 0] } };
    latent = ["K:enc", 0];
    denoise = job.denoise;
  }
  g["K:sampler"] = {
    class_type: "KSampler",
    inputs: { model: modelOut, positive: ["K:pos", 0], negative: ["K:neg", 0], latent_image: latent, seed: job.seed, steps: job.steps, cfg: job.cfg, sampler_name: job.sampler, scheduler: job.scheduler, denoise }
  };
  g["K:decode"] = { class_type: "VAEDecode", inputs: { samples: ["K:sampler", 0], vae: ["K:vae", 0] } };
  g["K:save"] = saveNode(job, ["K:decode", 0], anima2 ? "Anima" : "K2");
  return { graph: g, hint: `${label} ${job.mode.toUpperCase()}` };
}
function buildQwen(job, m) {
  const g = {};
  g["QE:unet"] = unet(m.model);
  g["QE:clip"] = { class_type: "CLIPLoader", inputs: { clip_name: m.textEncoder, type: "qwen_image", device: "default" } };
  g["QE:vae"] = { class_type: "VAELoader", inputs: { vae_name: m.vae } };
  const model = loraChain(g, ["QE:unet", 0], job.loras, "QE:");
  g["QE:samp"] = { class_type: "ModelSamplingAuraFlow", inputs: { model, shift: 3.1 } };
  g["QE:cfgnorm"] = { class_type: "CFGNorm", inputs: { model: ["QE:samp", 0], strength: 1 } };
  const vae = ["QE:vae", 0];
  const refs = job.mode === "t2i" ? [] : job.images.slice(0, 3);
  if (job.mode !== "t2i" && !refs.length) throw new Error("Source image is required");
  refs.forEach((img, i) => {
    g[`QE:load${i}`] = { class_type: "LoadImage", inputs: { image: img } };
    g[`QE:scale${i}`] = { class_type: "FluxKontextImageScale", inputs: { image: [`QE:load${i}`, 0] } };
  });
  if (refs.length) g["QE:enc"] = { class_type: "VAEEncode", inputs: { pixels: ["QE:scale0", 0], vae } };
  const cond = (id, text3, n4) => {
    const inputs = { clip: ["QE:clip", 0], vae, prompt: text3 };
    for (let k = 0; k < n4; k++) inputs[`image${k + 1}`] = [`QE:scale${k}`, 0];
    g[id] = { class_type: "TextEncodeQwenImageEditPlus", inputs };
  };
  cond("QE:pos", job.prompt, refs.length);
  cond("QE:neg", job.negative, Math.min(1, refs.length));
  let pos = ["QE:pos", 0], neg = ["QE:neg", 0];
  if (refs.length) {
    g["QE:rpos"] = { class_type: "FluxKontextMultiReferenceLatentMethod", inputs: { conditioning: pos, reference_latents_method: "index_timestep_zero" } };
    g["QE:rneg"] = { class_type: "FluxKontextMultiReferenceLatentMethod", inputs: { conditioning: neg, reference_latents_method: "index_timestep_zero" } };
    pos = ["QE:rpos", 0];
    neg = ["QE:rneg", 0];
  }
  let latent, denoise = 1;
  if (job.mode === "t2i") {
    g["QE:latent"] = { class_type: "EmptyLatentImage", inputs: { width: job.width, height: job.height, batch_size: job.batch } };
    latent = ["QE:latent", 0];
  } else if (job.mode === "inpaint") {
    if (!job.mask) throw new Error("A mask is required");
    g["QE:maskImg"] = { class_type: "LoadImage", inputs: { image: job.mask } };
    g["QE:mask"] = { class_type: "ImageToMask", inputs: { image: ["QE:maskImg", 0], channel: "red" } };
    g["QE:nm"] = { class_type: "SetLatentNoiseMask", inputs: { samples: ["QE:enc", 0], mask: ["QE:mask", 0] } };
    latent = ["QE:nm", 0];
    denoise = job.denoise;
  } else {
    latent = ["QE:enc", 0];
    denoise = job.mode === "i2i" ? job.denoise : 1;
  }
  g["QE:sampler"] = { class_type: "KSampler", inputs: { model: ["QE:cfgnorm", 0], positive: pos, negative: neg, latent_image: latent, seed: job.seed, steps: job.steps, cfg: job.cfg, sampler_name: job.sampler, scheduler: job.scheduler, denoise } };
  g["QE:decode"] = { class_type: "VAEDecode", inputs: { samples: ["QE:sampler", 0], vae } };
  g["QE:save"] = saveNode(job, ["QE:decode", 0], "QE");
  return { graph: g, hint: `Qwen Edit ${job.mode.toUpperCase()}` };
}
function buildQwen21(job, m) {
  if (!["t2i", "i2i", "edit"].includes(job.mode)) throw new Error(`Qwen Image 2.1 has no "${job.mode}" mode`);
  const g = {};
  g["Q21:unet"] = unet(m.model);
  g["Q21:clip"] = { class_type: "CLIPLoader", inputs: { clip_name: m.textEncoder, type: "qwen_image", device: "default" } };
  g["Q21:vae"] = { class_type: "VAELoader", inputs: { vae_name: m.vae } };
  const model = loraChain(g, ["Q21:unet", 0], job.loras, "Q21:");
  const w = job.width > 0 ? job.width : 1024, h = job.height > 0 ? job.height : 1024;
  g["Q21:samp"] = { class_type: "ModelSamplingFlux", inputs: { model, max_shift: 0.69, base_shift: 0.5, width: w, height: h } };
  g["Q21:cache"] = { class_type: "QwenImage21Cache", inputs: { model: ["Q21:samp", 0], device: "auto", dtype: "default" } };
  const enc = { clip: ["Q21:clip", 0], vae: ["Q21:vae", 0], prompt: job.prompt, negative_prompt: job.negative, resolution: Math.max(w, h) };
  const refs = job.mode === "t2i" ? [] : job.images.slice(0, 10);
  if (job.mode !== "t2i" && !refs.length) throw new Error("Source image is required");
  refs.forEach((img, i) => {
    g[`Q21:img${i}`] = { class_type: "LoadImage", inputs: { image: img } };
    enc[`images.image_${i + 1}`] = [`Q21:img${i}`, 0];
  });
  g["Q21:enc"] = { class_type: "TextEncodeQwenImage21", inputs: enc };
  let latent = ["Q21:enc", 2], denoise = job.mode === "i2i" ? job.denoise : 1;
  if (job.mode === "t2i") {
    g["Q21:latent"] = { class_type: "EmptyLatentImage", inputs: { width: w, height: h, batch_size: job.batch } };
    latent = ["Q21:latent", 0];
  }
  if (job.mode === "i2i") {
    const snap = (v) => Math.max(16, Math.round(v / 16) * 16);
    g["Q21:scale"] = job.width > 0 && job.height > 0 ? { class_type: "ImageScale", inputs: { image: ["Q21:img0", 0], width: snap(w), height: snap(h), upscale_method: "lanczos", crop: "disabled" } } : { class_type: "ImageScaleToTotalPixels", inputs: { image: ["Q21:img0", 0], upscale_method: "lanczos", megapixels: 1, resolution_steps: 16 } };
    g["Q21:start"] = { class_type: "VAEEncode", inputs: { pixels: ["Q21:scale", 0], vae: ["Q21:vae", 0] } };
    latent = ["Q21:start", 0];
  }
  g["Q21:sampler"] = { class_type: "KSampler", inputs: { model: ["Q21:cache", 0], positive: ["Q21:enc", 0], negative: ["Q21:enc", 1], latent_image: latent, seed: job.seed, steps: job.steps, cfg: job.cfg, sampler_name: job.sampler, scheduler: job.scheduler, denoise } };
  g["Q21:decode"] = { class_type: "VAEDecode", inputs: { samples: ["Q21:sampler", 0], vae: ["Q21:vae", 0] } };
  g["Q21:save"] = saveNode(job, ["Q21:decode", 0], "Q21");
  return { graph: g, hint: `Qwen 2.1 ${job.mode.toUpperCase()}` };
}
function buildSdxl(job, m) {
  const g = {};
  g["SX:ckpt"] = { class_type: "CheckpointLoaderSimple", inputs: { ckpt_name: m.model } };
  let mo = ["SX:ckpt", 0], co = ["SX:ckpt", 1];
  job.loras.forEach((l, i) => {
    if (!l.name || l.name === "none" || !(l.strength > 0)) return;
    const id = `SX:lora${i}`;
    g[id] = { class_type: "LoraLoader", inputs: { model: mo, clip: co, lora_name: l.name, strength_model: l.strength, strength_clip: l.strength } };
    mo = [id, 0];
    co = [id, 1];
  });
  g["SX:pos"] = { class_type: "CLIPTextEncode", inputs: { text: job.prompt, clip: co } };
  g["SX:neg"] = { class_type: "CLIPTextEncode", inputs: { text: job.negative, clip: co } };
  const vae = ["SX:ckpt", 2];
  const sampler2 = (model, latent2, denoise2) => ({
    class_type: "KSampler",
    inputs: { model, positive: ["SX:pos", 0], negative: ["SX:neg", 0], latent_image: latent2, seed: job.seed, steps: job.steps, cfg: job.cfg, sampler_name: job.sampler, scheduler: job.scheduler, denoise: denoise2 }
  });
  const need3 = () => {
    if (!job.images[0]) throw new Error("Source image is required");
    g["SX:load"] = { class_type: "LoadImage", inputs: { image: job.images[0] } };
  };
  let modelOut = mo, latent, denoise = 1;
  if (job.mode === "t2i") {
    g["SX:latent"] = { class_type: "EmptyLatentImage", inputs: { width: job.width, height: job.height, batch_size: job.batch } };
    latent = ["SX:latent", 0];
  } else if (job.mode === "i2i" || job.mode === "edit") {
    need3();
    let pix = ["SX:load", 0];
    if (job.width > 0 && job.height > 0) {
      g["SX:scale"] = { class_type: "ImageScale", inputs: { image: pix, width: job.width, height: job.height, upscale_method: "lanczos", crop: "disabled" } };
      pix = ["SX:scale", 0];
    }
    g["SX:enc"] = { class_type: "VAEEncode", inputs: { pixels: pix, vae } };
    latent = ["SX:enc", 0];
    denoise = job.denoise;
  } else if (job.mode === "inpaint") {
    need3();
    if (!job.mask) throw new Error("A mask is required");
    g["SX:dd"] = { class_type: "DifferentialDiffusion", inputs: { model: mo } };
    modelOut = ["SX:dd", 0];
    g["SX:maskImg"] = { class_type: "LoadImage", inputs: { image: job.mask } };
    g["SX:mask"] = { class_type: "ImageToMask", inputs: { image: ["SX:maskImg", 0], channel: "red" } };
    g["SX:enc"] = { class_type: "VAEEncodeForInpaint", inputs: { pixels: ["SX:load", 0], vae, mask: ["SX:mask", 0], grow_mask_by: 6 } };
    latent = ["SX:enc", 0];
    denoise = job.denoise;
  } else if (job.mode === "outpaint") {
    need3();
    const { left, top, right, bottom } = job.pad;
    if (left + top + right + bottom <= 0) throw new Error("Set at least one expansion above 0 px");
    g["SX:dd"] = { class_type: "DifferentialDiffusion", inputs: { model: mo } };
    modelOut = ["SX:dd", 0];
    g["SX:pad"] = { class_type: "ImagePadForOutpaint", inputs: { image: ["SX:load", 0], left, top, right, bottom, feathering: 32 } };
    g["SX:enc0"] = { class_type: "VAEEncode", inputs: { pixels: ["SX:pad", 0], vae } };
    g["SX:enc"] = { class_type: "SetLatentNoiseMask", inputs: { samples: ["SX:enc0", 0], mask: ["SX:pad", 1] } };
    latent = ["SX:enc", 0];
  } else throw new Error(`SDXL has no "${job.mode}" mode`);
  g["SX:sampler"] = sampler2(modelOut, latent, denoise);
  g["SX:decode"] = { class_type: "VAEDecode", inputs: { samples: ["SX:sampler", 0], vae } };
  g["SX:save"] = saveNode(job, ["SX:decode", 0], "SX");
  return { graph: g, hint: `SDXL ${job.mode.toUpperCase()}` };
}
var snap16 = (v) => Math.max(64, Math.round(v / 16) * 16);
function buildMossX(job, m) {
  const x = job.mossx;
  const edit2 = job.mode === "mossedit";
  if (!m.textEncoder) throw new Error("No Moss text encoder (qwen3.5) found. Pick one in Settings \u2192 Image models.");
  if (!m.vae) throw new Error("No Moss VAE (flux2-vae) found. Pick one in Settings \u2192 Image models.");
  if (!job.images[0]) throw new Error(edit2 ? "No source image connected for EDIT." : "No source image connected for I2I Depth.");
  if (!x.lora || x.lora === "none") throw new Error(edit2 ? "Edit LoRA is not set: pick moss_image_edit_lora_rank_64_bf16 on this card." : "Depth control LoRA is not set: pick moss_image_color_depth_control on this card.");
  if (!edit2 && (!x.moge || x.moge === "none")) throw new Error("No MoGe model selected: pick one (models/geometry_estimation) on this card.");
  const g = {};
  g["MS:unet"] = unet(m.model);
  g["MS:clip"] = { class_type: "CLIPLoader", inputs: { clip_name: m.textEncoder, type: "moss_image", device: "default" } };
  g["MS:vae"] = { class_type: "VAELoader", inputs: { vae_name: m.vae } };
  g["MS:first0"] = { class_type: "LoraLoaderModelOnly", inputs: { model: ["MS:unet", 0], lora_name: x.lora, strength_model: x.loraStrength } };
  const model = loraChain(g, ["MS:first0", 0], job.loras, "MS:");
  const neg = job.negative.trim();
  if (!edit2) {
    g["MS:tsr"] = { class_type: "TemporalScoreRescaling", inputs: { model, tsr_k: 0.95, tsr_sigma: 1 } };
    g["MS:shift"] = { class_type: "ModelSamplingAuraFlow", inputs: { model: ["MS:tsr", 0], shift: 5, sampling: "flow" } };
    g["MS:slgd"] = { class_type: "SkipLayerGuidanceDiTSimple", inputs: { model: ["MS:shift", 0], double_layers: "", single_layers: "24", start_percent: 0, end_percent: 1 } };
  } else {
    g["MS:slgd"] = { class_type: "SkipLayerGuidanceDiTSimple", inputs: { model, double_layers: "", single_layers: "22", start_percent: 0, end_percent: 1 } };
  }
  let positive, negative2, latent;
  if (!edit2) {
    const w = snap16(job.width || 1024), h = snap16(job.height || 1024);
    g["MS:negative"] = { class_type: "CLIPTextEncode", inputs: { clip: ["MS:clip", 0], text: neg || "nsfw, worst quality, bad anatomy, watermark, jpeg artifact" } };
    g["MS:src"] = { class_type: "LoadImage", inputs: { image: job.images[0] } };
    g["MS:fit"] = { class_type: "ImageScale", inputs: { image: ["MS:src", 0], upscale_method: "lanczos", width: w, height: h, crop: "center" } };
    g["MS:mogeLoad"] = { class_type: "LoadMoGeModel", inputs: { model_name: x.moge } };
    g["MS:mogeInfer"] = { class_type: "MoGeInference", inputs: { moge_model: ["MS:mogeLoad", 0], image: ["MS:fit", 0], resolution_level: 9, fov_x_degrees: 0, batch_size: 4, force_projection: true, apply_mask: true, refine_steps: 3 } };
    g["MS:mogeRender"] = { class_type: "MoGeRender", inputs: { moge_geometry: ["MS:mogeInfer", 0], output: x.output === "depth" ? "depth" : "mask" } };
    g["MS:positive"] = { class_type: "CLIPTextEncode", inputs: { clip: ["MS:clip", 0], text: job.prompt } };
    g["MS:control"] = { class_type: "MOSSImageControl", inputs: { positive: ["MS:positive", 0], negative: ["MS:negative", 0], vae: ["MS:vae", 0], strength: x.strength, start_percent: x.start, end_percent: x.end, depth_map: ["MS:mogeRender", 0] } };
    g["MS:latent"] = { class_type: "EmptyFlux2LatentImage", inputs: { width: w, height: h, batch_size: job.batch } };
    positive = ["MS:control", 0];
    negative2 = ["MS:control", 1];
    latent = ["MS:latent", 0];
  } else {
    const imgs = {};
    job.images.slice(0, 4).forEach((f, i) => {
      g[`MS:ref${i}Load`] = { class_type: "LoadImage", inputs: { image: f } };
      g[`MS:ref${i}`] = { class_type: "ImageScaleToTotalPixels", inputs: { image: [`MS:ref${i}Load`, 0], upscale_method: "lanczos", megapixels: x.mp, resolution_steps: 16 } };
      imgs[`images.image_${i}`] = [`MS:ref${i}`, 0];
    });
    const enc = (text3) => ({ class_type: "TextEncodeMOSSImageEdit", inputs: { clip: ["MS:clip", 0], prompt: text3, edit_format: x.editFormat, image_strength: x.imageStrength, vae: ["MS:vae", 0], ...imgs } });
    g["MS:positive"] = enc(job.prompt);
    g["MS:negative"] = enc(neg);
    g["MS:size"] = { class_type: "GetImageSize", inputs: { image: ["MS:ref0", 0] } };
    g["MS:latent"] = { class_type: "EmptyFlux2LatentImage", inputs: { width: ["MS:size", 0], height: ["MS:size", 1], batch_size: job.batch } };
    positive = ["MS:positive", 0];
    negative2 = ["MS:negative", 0];
    latent = ["MS:latent", 0];
  }
  g["MS:sampler"] = { class_type: "KSampler", inputs: { model: ["MS:slgd", 0], positive, negative: negative2, latent_image: latent, seed: job.seed, steps: job.steps, cfg: job.cfg, sampler_name: job.sampler, scheduler: job.scheduler, denoise: 1 } };
  g["MS:decode"] = { class_type: "VAEDecode", inputs: { samples: ["MS:sampler", 0], vae: ["MS:vae", 0] } };
  g["MS:save"] = saveNode(job, ["MS:decode", 0], "Moss");
  return { graph: g, hint: edit2 ? "Moss EDIT" : "Moss I2I Depth" };
}
function buildMoss(job, m) {
  const mode = job.mode;
  if ((mode === "mossdepth" || mode === "mossedit") && job.mossx) return buildMossX(job, m);
  if (mode !== "t2i" && mode !== "i2i" && mode !== "inpaint" && mode !== "r2i") throw new Error(`Moss Image has no "${mode}" mode`);
  if (!m.textEncoder) throw new Error("No Moss text encoder (qwen3.5) found. Pick one in Settings \u2192 Image models.");
  if (!m.vae) throw new Error("No Moss VAE (flux2-vae) found. Pick one in Settings \u2192 Image models.");
  const g = {};
  g["MS:unet"] = unet(m.model);
  g["MS:clip"] = { class_type: "CLIPLoader", inputs: { clip_name: m.textEncoder, type: "moss_image", device: "default" } };
  g["MS:vae"] = { class_type: "VAELoader", inputs: { vae_name: m.vae } };
  let model = loraChain(g, ["MS:unet", 0], job.loras, "MS:");
  if (job.moss?.slg) {
    g["MS:slg"] = { class_type: "SkipLayerGuidanceDiTSimple", inputs: { model, double_layers: "", single_layers: "22", start_percent: 0, end_percent: 0.5 } };
    model = ["MS:slg", 0];
  }
  g["MS:negative"] = { class_type: "CLIPTextEncode", inputs: { clip: ["MS:clip", 0], text: job.negative.trim() || "nsfw, worst quality, bad anatomy, watermark, jpeg artifact" } };
  const w = snap16(job.width || 1024), h = snap16(job.height || 1024);
  let positive = job.prompt;
  let latent;
  let denoise = 1;
  let sampleModel = model;
  const latentEmpty = () => {
    g["MS:latent"] = { class_type: "EmptyFlux2LatentImage", inputs: { width: w, height: h, batch_size: job.batch } };
    return ["MS:latent", 0];
  };
  if (mode === "t2i") latent = latentEmpty();
  else if (mode === "r2i") {
    const boxes = (job.moss?.boxes ?? []).filter((b) => b && b.width > 0 && b.height > 0);
    if (!boxes.length) throw new Error("Wire a Moss Boxes card with at least one box into this card");
    g["MS:boxes"] = { class_type: "CreateBoundingBoxes", inputs: { width: w, height: h, editor_state: { __value__: boxes } } };
    g["MS:layout"] = { class_type: "MOSSImageLayoutPrompt", inputs: { prompt: job.prompt, element: ["MS:boxes", 2], width: w, height: h, character_boxes: job.moss?.characters ?? "" } };
    positive = ["MS:layout", 0];
    latent = latentEmpty();
  } else {
    if (!job.images[0]) throw new Error("Source image is required");
    g["MS:src"] = { class_type: "LoadImage", inputs: { image: job.images[0] } };
    g["MS:fit"] = { class_type: "ImageScale", inputs: { image: ["MS:src", 0], upscale_method: "lanczos", width: w, height: h, crop: "center" } };
    g["MS:encode"] = { class_type: "VAEEncode", inputs: { pixels: ["MS:fit", 0], vae: ["MS:vae", 0] } };
    latent = ["MS:encode", 0];
    denoise = job.denoise;
    if (mode === "inpaint") {
      if (!job.mask) throw new Error("Mask is required");
      g["MS:diff"] = { class_type: "DifferentialDiffusion", inputs: { model } };
      sampleModel = ["MS:diff", 0];
      g["MS:msrc"] = { class_type: "LoadImage", inputs: { image: job.mask } };
      g["MS:mfit"] = { class_type: "ImageScale", inputs: { image: ["MS:msrc", 0], upscale_method: "nearest-exact", width: w, height: h, crop: "center" } };
      g["MS:mask"] = { class_type: "ImageToMask", inputs: { image: ["MS:mfit", 0], channel: "red" } };
      g["MS:nmask"] = { class_type: "SetLatentNoiseMask", inputs: { samples: ["MS:encode", 0], mask: ["MS:mask", 0] } };
      latent = ["MS:nmask", 0];
    }
  }
  g["MS:positive"] = { class_type: "CLIPTextEncode", inputs: { clip: ["MS:clip", 0], text: positive } };
  g["MS:sampler"] = { class_type: "KSampler", inputs: { model: sampleModel, positive: ["MS:positive", 0], negative: ["MS:negative", 0], latent_image: latent, seed: job.seed, steps: job.steps, cfg: job.cfg, sampler_name: job.sampler, scheduler: job.scheduler, denoise } };
  g["MS:decode"] = { class_type: "VAEDecode", inputs: { samples: ["MS:sampler", 0], vae: ["MS:vae", 0] } };
  g["MS:save"] = saveNode(job, ["MS:decode", 0], "Moss");
  return { graph: g, hint: `Moss ${mode.toUpperCase()}` };
}
async function buildRemoveBg(job) {
  if (!job.images[0]) throw new Error("Source image is required");
  const g = await getWorkflow("klein", "remove_bg");
  set(g, "rmbg:img", "image", job.images[0]);
  if (job.bgModel) set(g, "rmbg:load", "bg_removal_name", job.bgModel);
  g["rmbg:save"].inputs.filename_prefix = `${job.saveSubfolder}/rmbg`;
  return { graph: g, hint: "Remove background" };
}
function requireChosen(family, saved, lists) {
  const need3 = family === "sdxl" ? [["Checkpoint", saved?.model, lists?.checkpoints]] : [["Diffusion model", saved?.model, lists?.diffusion_models], ["Text encoder", saved?.textEncoder, lists?.text_encoders], ["VAE", saved?.vae, lists?.vaes]];
  const miss = need3.filter(([, v, list]) => !v || !list?.includes(v)).map(([k, v]) => v ? `${t(k)} (${t("saved model not on RunningHub")}: ${v})` : t(k));
  if (miss.length) throw new Error(`${t("Choose the models first: Settings \u2192 Image models")} \u2192 ${family}: ${miss.join(", ")}`);
}
async function buildImageGraph(job) {
  if (job.mode === "removebg") return buildRemoveBg(job);
  const picked = await pickModels(job.family, job.models);
  if (isCloud()) requireChosen(job.family, job.models, picked.lists);
  if (!picked.model) throw new Error(`No ${job.family} diffusion model found. Pick one in Settings \u2192 Image models.`);
  const m = { model: picked.model, textEncoder: picked.textEncoder, vae: picked.vae };
  if (job.family === "moss") return buildMoss(job, m);
  if (job.family === "klein") return buildKlein(job, m);
  if (job.family === "krea2") return buildKrea2(job, m);
  if (job.family === "qwen21") return buildQwen21(job, m);
  if (job.family === "qwen") return buildQwen(job, m);
  if (job.family === "anima") return buildKrea2(job, m, true);
  if (job.family === "sdxl") return buildSdxl(job, m);
  return buildZImage(job, m);
}

// src/engine/run.ts
init_studio();
init_options();
init_http();

// src/backend/music.ts
init_i18n();
init_cloudLimits();
init_cloud();
init_http();
var cache4 = null;
function musicBackend() {
  cache4 ??= Promise.all([getJson("/music_one/models"), getJson("/music_one/config").catch(() => ({}))]).then(([models, cfg3]) => ({ models, cfg: cfg3 })).catch((e) => {
    cache4 = null;
    throw e;
  });
  return cache4;
}
var real3 = (a) => (a ?? []).filter((x) => x && x !== "none");
var unet2 = (name) => name.toLowerCase().endsWith(".gguf") ? { class_type: "UnetLoaderGGUF", inputs: { unet_name: name } } : { class_type: "UNETLoader", inputs: { unet_name: name, weight_dtype: "default" } };
async function resolveMusicModels(user) {
  const { models, cfg: cfg3 } = await musicBackend();
  const pick = (key, cfgKey, list, re) => {
    const have = real3(list);
    const saved = cfg3[cfgKey];
    if (isCloud()) return have.includes(user[key]) ? user[key] : "";
    return user[key] || (saved && have.includes(saved) ? saved : "") || have.find((x) => re.test(x)) || "";
  };
  return {
    ace_unet: pick("ace_unet", "ace_unet", models.diffusion_models, /ace/i),
    ace_clip1: pick("ace_clip1", "ace_clip1", models.text_encoders, /qwen.*0\.6|0\.6b/i),
    ace_clip2: pick("ace_clip2", "ace_clip2", models.text_encoders, /qwen.*4b|ace/i),
    ace_vae: pick("ace_vae", "ace_vae", models.vaes, /ace/i),
    dit: pick("dit", "dit", models.diffusion_models, /minimax.*music|music/i),
    clip: pick("clip", "clip", models.text_encoders, /minimax|music/i),
    dav: pick("dav", "dav", models.vaes, /audio|music/i),
    yue2: pick("yue2_ckpt", "yue2_ckpt", models.checkpoints ?? [], /yue/i),
    sampler: cfg3.ace_sampler_name || (isCloud() ? "euler" : "jkass_quality"),
    scheduler: cfg3.ace_scheduler || "sgm_uniform",
    shift: Number(cfg3.ace_shift ?? 3)
  };
}
function saveAudio(link, prefix, format) {
  const inputs = { audio: link, filename_prefix: prefix, format };
  if (format === "mp3") inputs["format.quality"] = "V0";
  if (format === "opus") inputs["format.quality"] = "128k";
  return { class_type: "SaveAudioAdvanced", inputs };
}
async function buildMusicGraph(job) {
  if (!job.caption.trim()) throw new Error("Style (prompt) is empty");
  const m = await resolveMusicModels(job.models);
  if (isCloud() && job.coverAudio) throw new Error(`${t(NA_TEXT)}: YuE2 cover`);
  if (isCloud() && job.engine === "acestep" && optionOff(m.sampler)) throw new Error(`${t(NA_TEXT)}: ${m.sampler}`);
  const g = {};
  const prefix = `${job.saveSubfolder}/${job.engine === "acestep" ? "ACE" : job.engine === "yue2" ? "YUE2" : "MMM"}`;
  if (job.engine === "yue2") {
    if (!m.yue2) throw new Error("Pick the YuE2 checkpoint in Settings \u2192 Music models.");
    g["Y:ckpt"] = { class_type: "CheckpointLoaderSimple", inputs: { ckpt_name: m.yue2 } };
    const model = ["Y:ckpt", 0], clip2 = ["Y:ckpt", 1], vae = ["Y:ckpt", 2];
    const gen = { style: job.caption, lyrics: job.lyrics, seed: job.seed, clip: clip2, mode: "full", max_duration: job.seconds, temperature: job.temperature ?? 1, top_p: job.topP ?? 0.95, top_k: Math.max(1, Math.round(job.topK ?? 100)), repetition_penalty: job.repetition ?? 1.2 };
    if (job.coverAudio) {
      g["Y:load"] = { class_type: "LoadAudio", inputs: { audio: job.coverAudio } };
      g["Y:enc"] = { class_type: "AudioEncoderLoader", inputs: { audio_encoder_name: "sheetsage2_bf16.safetensors" } };
      g["Y:abc"] = { class_type: "SheetSage2AudioToABC", inputs: { mode: "melody", audio_encoder: ["Y:enc", 0], audio: ["Y:load", 0] } };
      gen.abc = ["Y:abc", 0];
      gen.mode = "melody";
    } else if (job.melodyAbc) {
      gen.abc = job.melodyAbc;
      gen.mode = "melody";
    } else {
      g["Y:abc"] = { class_type: "YuE2GenerateABC", inputs: { style: job.caption, lyrics: job.lyrics, seed: job.seed, clip: clip2, mode: "full", max_abc_tokens: 8192, temperature: 0.7, top_p: 0.9, top_k: 30, repetition_penalty: 1.005, penalty_window: 100 } };
      gen.abc = ["Y:abc", 0];
    }
    g["Y:gen"] = { class_type: "YuE2GenerateMusic", inputs: gen };
    g["Y:zero"] = { class_type: "ConditioningZeroOut", inputs: { conditioning: ["Y:gen", 0] } };
    g["Y:lat"] = { class_type: "EmptyYuE2LatentAudio", inputs: { seconds: ["Y:gen", 1], batch_size: 1 } };
    g["Y:samp"] = { class_type: "KSampler", inputs: { model, positive: ["Y:gen", 0], negative: ["Y:zero", 0], latent_image: ["Y:lat", 0], seed: job.seed, steps: 32, cfg: 1, sampler_name: "dpm_2", scheduler: "sgm_uniform", denoise: 1 } };
    g["Y:dec"] = { class_type: "VAEDecodeAudio", inputs: { samples: ["Y:samp", 0], vae } };
    g["Y:save"] = saveAudio(["Y:dec", 0], prefix, job.format);
    return g;
  }
  if (job.engine === "minimax") {
    if (!m.dit || !m.clip || !m.dav) throw new Error("Pick the MiniMax Music models (DiT / text encoder / audio VAE) in Settings \u2192 Music models.");
    g["M:clip"] = { class_type: "CLIPLoader", inputs: { clip_name: m.clip, type: "minimax", device: "default" } };
    g["M:unet"] = unet2(m.dit);
    g["M:vae"] = { class_type: "VAELoader", inputs: { vae_name: m.dav } };
    g["M:te"] = { class_type: "MiniMaxMusic3TextEncode", inputs: { clip: ["M:clip", 0], caption: job.caption, lyrics: job.lyrics, seed: job.seed, max_duration: job.seconds, cfg_scale: 1.7, top_k: 50 } };
    g["M:zero"] = { class_type: "ConditioningZeroOut", inputs: { conditioning: ["M:te", 0] } };
    g["M:lat"] = { class_type: "EmptyMiniMaxMusic3LatentAudio", inputs: { seconds: ["M:te", 1], batch_size: 1 } };
    g["M:samp"] = { class_type: "KSampler", inputs: { model: ["M:unet", 0], positive: ["M:te", 0], negative: ["M:zero", 0], latent_image: ["M:lat", 0], seed: job.seed, steps: job.stageSteps[0] ?? 30, cfg: job.cfg, sampler_name: "euler", scheduler: "simple", denoise: 1 } };
    g["M:dec"] = { class_type: "VAEDecodeAudio", inputs: { samples: ["M:samp", 0], vae: ["M:vae", 0] } };
    g["M:save"] = saveAudio(["M:dec", 0], prefix, job.format);
    return g;
  }
  if (!m.ace_unet || !m.ace_clip1 || !m.ace_clip2 || !m.ace_vae) throw new Error("Pick the Ace-Step models (diffusion / CLIP \xD72 / VAE) in Settings \u2192 Music models.");
  g["A:unet"] = unet2(m.ace_unet);
  g["A:shift"] = { class_type: "ModelSamplingAuraFlow", inputs: { model: ["A:unet", 0], shift: m.shift } };
  g["A:clip"] = { class_type: "DualCLIPLoader", inputs: { clip_name1: m.ace_clip1, clip_name2: m.ace_clip2, type: "ace", device: "default" } };
  g["A:vae"] = { class_type: "VAELoader", inputs: { vae_name: m.ace_vae } };
  g["A:pos"] = { class_type: "TextEncodeAceStepAudio1.5", inputs: {
    clip: ["A:clip", 0],
    tags: job.caption,
    lyrics: job.lyrics,
    seed: job.seed,
    bpm: Math.round(job.bpm),
    duration: job.seconds,
    timesignature: job.timesignature,
    language: job.language,
    keyscale: job.keyscale,
    generate_audio_codes: true,
    cfg_scale: 2.5,
    temperature: 0.75,
    top_p: 0.9,
    top_k: 0,
    min_p: 0
  } };
  g["A:neg"] = { class_type: "CLIPTextEncode", inputs: { clip: ["A:clip", 0], text: "" } };
  g["A:lat"] = { class_type: "EmptyAceStep1.5LatentAudio", inputs: { seconds: job.seconds, batch_size: 1 } };
  g["A:sel"] = { class_type: "KSamplerSelect", inputs: { sampler_name: m.sampler } };
  let lat = ["A:lat", 0];
  job.stageSteps.filter((n4) => n4 > 0).forEach((steps, i) => {
    g[`A:sched${i}`] = { class_type: "BasicScheduler", inputs: { model: ["A:shift", 0], scheduler: m.scheduler, steps, denoise: 1 } };
    g[`A:s${i}`] = { class_type: "SamplerCustom", inputs: { model: ["A:shift", 0], add_noise: true, noise_seed: job.seed, cfg: job.cfg, positive: ["A:pos", 0], negative: ["A:neg", 0], sampler: ["A:sel", 0], sigmas: [`A:sched${i}`, 0], latent_image: lat } };
    lat = [`A:s${i}`, 0];
  });
  g["A:dec"] = { class_type: "VAEDecodeAudio", inputs: { samples: lat, vae: ["A:vae", 0] } };
  g["A:save"] = saveAudio(["A:dec", 0], prefix, job.format);
  return g;
}

// src/backend/grain.ts
init_cloud();
init_comfy();
var clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
var n2 = (v, d) => Number.isFinite(Number(v)) && v !== "" && v !== null && v !== void 0 ? Number(v) : d;
async function applyGrain(graph, p, signal) {
  if (!p.grain_on) return;
  if (isCloud() || !!signal && rhRuns.has(signal)) throw new Error("RunningHub\uC5D0\uB294 Film Grain (TJ) \uB178\uB4DC\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4. \uB044\uAC70\uB098 \uB85C\uCEEC GPU\uB85C \uC2E4\uD589\uD558\uC138\uC694.");
  if (!await hasNode("TJ_FilmGrain")) throw new Error("Film Grain needs ComfyUI-TJ_NODE v2.40.0+ (Film Grain node).");
  for (const [id, node] of Object.entries(graph)) {
    if (!node || node.class_type !== "SaveImage" && node.class_type !== "PreviewImage") continue;
    if (/^PP:/.test(id) || /(^|:)(samSave|poseRender)/i.test(id)) continue;
    if (/\/pose\//i.test(String(node.inputs?.filename_prefix || ""))) continue;
    const src = node.inputs?.images;
    if (!Array.isArray(src)) continue;
    const gid = `${id}:grain`;
    graph[gid] = { class_type: "TJ_FilmGrain", inputs: {
      images: src,
      amount: clamp(n2(p.grain_amount, 0.25), 0, 1),
      size: clamp(n2(p.grain_size, 0.1) || 0.1, 0.01, 3),
      color: clamp(n2(p.grain_color, 0), 0, 1),
      lum_bias: clamp(n2(p.grain_lum, 0), 0, 1),
      noise_mode: p.grain_noise === "grainy" ? "grainy" : "smooth",
      seed: 0,
      animated: false
    } };
    node.inputs.images = [gid, 0];
  }
}

// src/backend/workflow.ts
function parseWorkflow(src) {
  if (!src.trim()) return {};
  try {
    const j = JSON.parse(src);
    if (Array.isArray(j?.nodes)) return { error: 'This is a UI-format workflow. In ComfyUI use "Save (API Format)" (enable Dev mode in settings).' };
    const g = j?.prompt && typeof j.prompt === "object" ? j.prompt : j;
    if (!g || typeof g !== "object" || !Object.values(g).every((n4) => n4 && typeof n4.class_type === "string")) return { error: "Not an API-format workflow JSON." };
    return { graph: g };
  } catch (e) {
    return { error: `Invalid JSON: ${e.message}` };
  }
}
function setField(g, key, value) {
  const [id, input] = key.split("::");
  if (id && input && g[id]) g[id].inputs[input] = value;
}
var VIDEO_EXT = /\.(mp4|webm|mov|mkv|gif|webp)$/i;

// src/engine/run.ts
init_settings();

// src/engine/util.ts
init_comfy();
var textAsset = (text3, port) => ({ id: uid(), type: "text", url: "", text: text3, port });
var num2 = (v, d = 0) => typeof v === "number" ? v : parseFloat(String(v)) || d;
var str = (v, d = "") => v === void 0 ? d : String(v);
function need2(v, what) {
  if (v === void 0 || Array.isArray(v) && !v.length) throw new Error(`${what} is not connected`);
  return v;
}
function noteSeed(c, seed2) {
  c.usedSeed = seed2;
  const r = c.signal && runContext.get(c.signal);
  if (r) r.seed = seed2;
  return seed2;
}
function releaseMedia(m) {
  m.onloadedmetadata = null;
  m.onseeked = null;
  m.onerror = null;
  try {
    m.pause();
    m.removeAttribute("src");
    m.load();
  } catch {
  }
}

// src/engine/more.ts
init_i18n();
init_cloudLimits();
init_cloud();

// src/camera/camera_panel.js
init_i18n();

// src/camera/camera_scene.js
var DEFAULT_STATE = {
  version: 1,
  azimuth: 0,
  subject_heading: 0,
  height: "standing",
  angle: "eye",
  lateral: "center",
  distance: "waist",
  frame_pos: "none",
  lens: "50",
  focus: "none"
};
var HEIGHTS = [["ground", "\uBC14\uB2E5"], ["waist", "\uD5C8\uB9AC", true], ["seated", "\uC549\uC740 \uB208\uB192\uC774"], ["standing", "\uC120 \uB208\uB192\uC774"], ["above", "\uBA38\uB9AC \uC704"], ["overhead", "\uBC14\uB85C \uC704"]];
var ANGLES = { ground: ["low", "eye"], waist: ["eye", "low", "high"], seated: ["eye", "low", "high"], standing: ["eye", "low", "high"], above: ["high", "eye"], overhead: ["high"] };
var DISTANCES = [["ecu", "\uCD08\uADFC\uC811"], ["cu", "\uC5BC\uAD74"], ["mcu", "\uAC00\uC2B4 \uC704"], ["waist", "\uD5C8\uB9AC \uC704", true], ["knee", "\uBB34\uB98E \uC704", true], ["full", "\uC804\uC2E0"], ["wide", "\uC6D0\uACBD"]];
var LATERALS = [["center", "\uC911\uC559"], ["left", "\uC67C\uCABD\uC73C\uB85C"], ["right", "\uC624\uB978\uCABD\uC73C\uB85C"], ["shoulder", "\uC5B4\uAE68 \uB108\uBA38"]];
var FRAMES = [["none", "\uC9C0\uC815 \uC548 \uD568"], ["left", "\uC67C\uCABD 1/3"], ["center", "\uC911\uC559"], ["right", "\uC624\uB978\uCABD 1/3"]];
var LENSES = [["none", "\uC9C0\uC815 \uC548 \uD568"], ["24", "24mm"], ["35", "35mm"], ["50", "50mm"], ["85", "85mm"], ["135", "135mm"]];
var FOCUSES = [["none", "\uC9C0\uC815 \uC548 \uD568"], ["eyes", "\uB208", true], ["subject", "\uC778\uBB3C \uC804\uCCB4"], ["deep", "\uC804\uCCB4 \uC120\uBA85"]];
var mod = (a, n4) => (a % n4 + n4) % n4;
function normalizeState(raw) {
  let data = raw;
  if (typeof data === "string") {
    try {
      data = JSON.parse(data || "{}");
    } catch (_) {
      data = {};
    }
  }
  const st = { ...DEFAULT_STATE };
  if (data && typeof data === "object") {
    for (const key of ["azimuth", "subject_heading"]) {
      const v = Number(data[key]);
      if (Number.isFinite(v)) st[key] = mod(Math.round(v / 45) * 45, 360);
    }
    const lists = { height: HEIGHTS, distance: DISTANCES, lateral: LATERALS, frame_pos: FRAMES, lens: LENSES, focus: FOCUSES };
    for (const [key, list] of Object.entries(lists)) {
      if (list.some((o) => o[0] === String(data[key]))) st[key] = String(data[key]);
    }
    st.angle = data.angle;
    if (data.values === true) st.values = true;
  }
  if (!ANGLES[st.height].includes(st.angle)) st.angle = ANGLES[st.height][0];
  if (st.distance === "wide" && st.focus === "eyes") st.focus = "subject";
  return st;
}

// src/camera/camera_panel.js
async function preview(state, reference) {
  const st = normalizeState(state);
  const r = await fetch("/tj/camera/preview", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ state: st, reference: !!reference, base_prompt: "", values: st.values === true })
  });
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  const d = await r.json();
  if (!d.ok || !d.camera_prompt) throw new Error(d.detail || d.error || "empty");
  return d.camera_prompt;
}

// src/backend/camera.ts
init_graph();

// src/backend/refEnhance.ts
init_graph();
init_registry();

// src/canvas/helpers.ts
init_registry();
init_graph();
function portAssets(node, port) {
  const def = byId.get(node.defId);
  if (!def) return node.results;
  const p = port ?? def.outputs[0]?.id;
  return node.results.filter((a) => def.outputs.length === 1 || (a.port ?? def.outputs[0]?.id) === p);
}
function activeAsset(node, port) {
  const list = portAssets(node, port);
  return list[Math.min(node.activeResult, list.length - 1)] ?? list[0];
}
function shownAsset(nodes, edges, src, handle2, depth = 0) {
  const a = activeAsset(src, handle2);
  if (a || depth > 6 || !["preview", "export", "router"].includes(src.defId)) return a;
  const up = edges.find((e) => e.target === src.id);
  const from = up && nodes.find((n4) => n4.id === up.source);
  return from ? shownAsset(nodes, edges, from, up.sourceHandle, depth + 1) : void 0;
}

// src/backend/refEnhance.ts
function downstreamImages(nodeId) {
  const { nodes, edges } = useGraph.getState();
  const images = [];
  let purpose = "Image";
  const seen = /* @__PURE__ */ new Set();
  for (const e of edges.filter((x) => x.source === nodeId)) {
    const target = nodes.find((n4) => n4.id === e.target);
    const def = target && byId.get(target.defId);
    if (!target || !def) continue;
    if (def.category === "Video") purpose = "Video";
    for (const inp of def.inputs.filter((i) => i.type === "image")) {
      for (const ie of edges.filter((x) => x.target === target.id && x.targetHandle === inp.id)) {
        const src = nodes.find((n4) => n4.id === ie.source);
        const a = src && shownAsset(nodes, edges, src, ie.sourceHandle);
        if (src && a && a.type === "image" && !seen.has(a.id)) {
          seen.add(a.id);
          images.push({ asset: a, from: src.id });
        }
      }
    }
  }
  return { images, purpose };
}
var DESCRIBE = "Describe this image for a reference-based video/image prompt in 1-2 short sentences: who or what it shows (appearance, hair, clothing, colours), pose, setting. Output ONLY the description.";
async function enhanceWithImages(o) {
  const imgs = o.images.slice(0, 9);
  const descs = [];
  for (let i = 0; i < imgs.length; i++) {
    o.progress?.(10 + Math.round(i / imgs.length * 60), `looking at @image${i + 1}\u2026`);
    descs.push(await runLlm({ system: DESCRIBE, prompt: "Describe this image.", images: [imgs[i]] }));
  }
  o.progress?.(80, "writing\u2026");
  const refRules = [
    `The generator receives ${imgs.length} reference image${imgs.length > 1 ? "s" : ""}. They are numbered in the order they are connected and MUST be referred to by these exact tokens in the prompt:`,
    ...descs.map((d, i) => `@image${i + 1}: ${d}`),
    '- Use the @imageN tokens (not "the first image") wherever the prompt talks about those subjects, e.g. "@image1 walks toward @image2".',
    "- Do not re-describe what each image already shows in detail; say what they DO, how they move/interact, camera and light."
  ].join("\n");
  if (o.modelStyle) {
    return runLlm({ system: "", prompt: o.idea, style: { ...o.modelStyle, extra_instructions: [o.modelStyle.extra_instructions, refRules].filter(Boolean).join("\n") } });
  }
  const system = [enhanceInstruction(o.purpose, o.style ?? "", o.english ?? true), refRules].join("\n");
  return runLlm({ system, prompt: o.idea });
}

// src/backend/assetlib.ts
init_http();
var BASE3 = "/tj_node/reflib";
var libFile = (id) => url(`${BASE3}/file/${id}`);
async function listAssets(q = {}) {
  const p = new URLSearchParams();
  for (const [k, v] of Object.entries(q)) if (v) p.set(k, v);
  p.set("limit", "500");
  const r = await getJson(`${BASE3}/assets?${p}`);
  return r.assets ?? [];
}
var resolveRefs = (mode, project, assets, prompt = "") => postJson(`${BASE3}/resolve`, { mode, project: project ? Number(project) : void 0, assets: assets.map(Number), prompt });
var safeAssetName = (n4) => n4.replace(/[^\wㄱ-힝]+/g, "_").replace(/^_+|_+$/g, "");
async function registerAsset(file, category, name, subcategory) {
  const fd = new FormData();
  if (subcategory) fd.append("subcategory", subcategory);
  fd.append("file", file, file.name);
  fd.append("category", category);
  fd.append("name", safeAssetName(name || file.name.replace(/\.[^.]+$/, "")) || "asset");
  const r = await fetch(url(`${BASE3}/assets`), { method: "POST", body: fd });
  const j = await r.json();
  if (!j.ok) throw new Error(j.detail ?? j.code ?? j.error ?? "register failed");
  return j.asset;
}
var FALLBACK_CATS = ["character", "background", "prop", "etc"];
var catList = FALLBACK_CATS.map((name) => ({ name, count: 0 }));
var deleteAsset = (id) => postJson(`${BASE3}/assets/${id}/delete`, { force: false });

// src/backend/camera.ts
var parse = (s) => {
  try {
    return s ? JSON.parse(String(s)) : null;
  } catch {
    return null;
  }
};
var cameraStateOf = (params) => normalizeState(parse(params.camera));
var cameraOnOf = (params) => params.cameraOn !== false;
var sig = (state, reference) => JSON.stringify([normalizeState(state), reference]);
var words = (text3) => new Set(text3.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter((w) => w.length > 2));
function similar(marked, current) {
  const a = words(marked), b = words(current);
  if (!a.size) return false;
  let hit = 0;
  for (const w of a) if (b.has(w)) hit++;
  return hit / a.size >= 0.5;
}
function isApplied(mark, state, reference, prompt) {
  const m = parse(mark);
  return !!m && m.sig === sig(state, reference) && similar(String(m.text), prompt);
}
async function cameraSentence(state, reference) {
  try {
    return await preview(state, reference);
  } catch (e) {
    throw new Error(`Camera Control: could not get the camera sentence from /tj/camera/preview (${e.message}). ComfyUI-TJ_NODE v2.32.0 or later is needed.`);
  }
}
async function withCamera(inputs, written, prompt, reference) {
  const meta = inputs.map((a) => a.meta).find((m) => m?.camera);
  if (!meta?.camera) return { prompt };
  const state = meta.camera;
  const record = (sentence2, sent2) => ({ camera: state, cameraSentence: sentence2, sentPrompt: sent2 });
  if (isApplied(meta.cameraApplied, state, reference, written)) return { prompt, record: record("", prompt) };
  const sentence = await cameraSentence(state, reference);
  if (prompt.includes(sentence)) return { prompt, record: record(sentence, prompt) };
  const sent = [prompt.trim(), sentence].filter(Boolean).join("\n\n");
  return { prompt: sent, record: record(sentence, sent) };
}

// src/engine/more.ts
init_tiledMigrate();
init_comfy();
init_http();
init_options();

// src/backend/h3Image.ts
init_i18n();
init_cloud();
async function resolveH3ImageModels(user, ref) {
  const l = await h3ModelLists();
  const video = await resolveH3Models(user, ref ? "reference" : "firstlast");
  const find = (list, ...res) => {
    for (const re of res) {
      const hit = real2(list).find((x) => re.test(x));
      if (hit) return hit;
    }
    return "";
  };
  const own = ref ? user.h3_img_unet_ref2i : user.h3_img_unet_t2i;
  if (isCloud()) {
    const mine = (v, list) => v && list?.includes(v) ? v : "";
    return { unet: mine(own, l.diffusion_models), clip: user.h3_img_clip ? mine(user.h3_img_clip, l.text_encoders_all ?? l.text_encoders) : video.clip, vae: mine(user.h3_img_vae, l.vaes) };
  }
  return {
    unet: own || find(l.diffusion_models, /minimax_h3_image/i, /h3.?image/i) || video.unet,
    clip: user.h3_img_clip || video.clip,
    vae: user.h3_img_vae || find(l.vaes, /h3.*image.*vae|image.*vae/i) || video.vaeVideo
  };
}
async function buildH3ImageGraph(j) {
  const ref = j.refs.length > 0;
  const m = await resolveH3ImageModels(j.models, ref);
  const miss = [!m.unet && (ref ? "H3 Image MODEL \xB7 Reference to Image" : "H3 Image MODEL \xB7 Text to Image"), !m.clip && "H3 Image CLIP", !m.vae && "H3 Image VAE"].filter(Boolean);
  if (isCloud() && miss.length) throw new Error(`${t("Choose the models first: Settings \u2192 Video models \u2192 MiniMax H3.")} (${miss.join(", ")})`);
  if (!m.unet) throw new Error("Image MODEL is not set \u2014 pick it in Settings \u2192 Video models \u2192 MiniMax H3 (Image).");
  if (!m.clip) throw new Error("Image CLIP is not set \u2014 pick the text encoder in Settings \u2192 Video models \u2192 MiniMax H3.");
  if (!m.vae) throw new Error("Image VAE is not set \u2014 pick it in Settings \u2192 Video models \u2192 MiniMax H3 (Image).");
  if (!j.prompt.trim()) throw new Error("Prompt is empty");
  const has = async (n4) => isCloud() || hasNode(n4);
  for (const n4 of ["MiniMaxH3ImageConditioning", "ConditioningZeroOut"]) if (!await has(n4)) throw new Error(`${n4} is not available \u2014 update ComfyUI to a version with the official MiniMax H3 Image nodes, then restart.`);
  if (ref && !await has("ResizeImageMaskNode")) throw new Error("ResizeImageMaskNode is not available \u2014 update ComfyUI.");
  const size = h3Size(j.aspect, j.megapixels * 1.048576);
  const previewNodeKnown = j.preview ? await hasNode("ModelPreviewOverrideKJ") : false;
  const g = {};
  g.unet = { class_type: "UNETLoader", inputs: { unet_name: m.unet, weight_dtype: "default" } };
  let model = ["unet", 0];
  j.loras.forEach((l, i) => {
    if (!l.name || l.name === "none" || !(l.strength > 0)) return;
    g[`lora${i}`] = { class_type: "LoraLoaderModelOnly", inputs: { model, lora_name: l.name, strength_model: l.strength } };
    model = [`lora${i}`, 0];
  });
  if (j.shiftOn) {
    const shift = Math.max(0.01, j.shift);
    if (await has("MiniMaxH3SigmaShift")) g.shift = { class_type: "MiniMaxH3SigmaShift", inputs: { model, shift_video: shift, shift_audio: 3 } };
    else g.shift = { class_type: "ModelSamplingAuraFlow", inputs: { model, shift } };
    model = ["shift", 0];
  }
  if (j.preview) model = addPreview(g, model, j.preview, (n4) => previewNodeKnown, void 0);
  g.clip = { class_type: "CLIPLoader", inputs: { clip_name: m.clip, type: "minimax", device: "default" } };
  g.vae = { class_type: "VAELoader", inputs: { vae_name: m.vae } };
  const cond = { clip: ["clip", 0], vae: ["vae", 0], prompt: j.prompt, width: size.width, height: size.height };
  j.refs.slice(0, 9).forEach((f, i) => {
    g[`ref${i}`] = { class_type: "LoadImage", inputs: { image: f } };
    let link = [`ref${i}`, 0];
    if (j.refMp > 0) {
      g[`refmp${i}`] = { class_type: "ResizeImageMaskNode", inputs: { input: link, resize_type: "scale total pixels", "resize_type.megapixels": j.refMp, scale_method: "area" } };
      link = [`refmp${i}`, 0];
    }
    g[`refsnap${i}`] = { class_type: "ResizeImageMaskNode", inputs: { input: link, resize_type: "scale to multiple", "resize_type.multiple": 32, scale_method: "area" } };
    cond[`images.image_${i}`] = [`refsnap${i}`, 0];
  });
  if (!ref && j.promptWeight) {
    g.black = { class_type: "EmptyImage", inputs: { width: 1024, height: 1024, batch_size: 1, color: 0 } };
    cond["images.image_0"] = ["black", 0];
  }
  g.cond = { class_type: "MiniMaxH3ImageConditioning", inputs: cond };
  g.neg = { class_type: "ConditioningZeroOut", inputs: { conditioning: ["cond", 0] } };
  g.samp = { class_type: "KSampler", inputs: { model, positive: ["cond", 0], negative: ["neg", 0], latent_image: ["cond", 1], seed: j.seed, steps: Math.max(1, Math.round(j.steps)), cfg: j.cfg, sampler_name: j.sampler, scheduler: j.scheduler, denoise: 1 } };
  g.dec = { class_type: "VAEDecode", inputs: { samples: ["samp", 0], vae: ["vae", 0] } };
  g.save = { class_type: "SaveImage", inputs: { filename_prefix: `${j.saveSubfolder}/${j.stem}_h3img`, images: ["dec", 0] } };
  return { graph: g, save: "save" };
}

// src/engine/more.ts
init_promptStyle();

// src/editing/ops.ts
init_comfy();
var n3 = (v, d = 0) => typeof v === "number" ? v : parseFloat(String(v)) || d;
async function loadBitmap(a) {
  return createImageBitmap(await fetchBlob(a));
}
var newCanvas = (w, h) => {
  const c = document.createElement("canvas");
  c.width = Math.max(1, Math.round(w));
  c.height = Math.max(1, Math.round(h));
  return c;
};
var draw = (src) => {
  const c = newCanvas(src.width, src.height);
  c.getContext("2d", { willReadFrequently: true }).drawImage(src, 0, 0);
  return c;
};
var pixels = (c) => c.getContext("2d", { willReadFrequently: true }).getImageData(0, 0, c.width, c.height);
var put2 = (c, d) => {
  c.getContext("2d", { willReadFrequently: true }).putImageData(d, 0, 0);
  return c;
};
var clamp2 = (v) => v < 0 ? 0 : v > 255 ? 255 : v;
function canvasToBlob(c) {
  return new Promise((res, rej) => c.toBlob((b) => b ? res(b) : rej(new Error("PNG encode failed")), "image/png"));
}
async function canvasToAsset(c, port) {
  return assetFromFile(await uploadToInput(await canvasToBlob(c)), "image", port);
}
function filtered(src, filter) {
  const c = newCanvas(src.width, src.height);
  const ctx = c.getContext("2d");
  ctx.filter = filter;
  ctx.drawImage(src, 0, 0);
  return c;
}
function convolve(c, kernel, div = 1) {
  const src = pixels(c);
  const out = new ImageData(c.width, c.height);
  const w = c.width, h = c.height;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    for (let ch = 0; ch < 3; ch++) {
      let acc = 0;
      for (let ky = -1; ky <= 1; ky++) for (let kx = -1; kx <= 1; kx++) {
        const yy = Math.min(h - 1, Math.max(0, y + ky)), xx = Math.min(w - 1, Math.max(0, x + kx));
        acc += src.data[(yy * w + xx) * 4 + ch] * kernel[(ky + 1) * 3 + kx + 1];
      }
      out.data[(y * w + x) * 4 + ch] = clamp2(acc / div);
    }
    out.data[(y * w + x) * 4 + 3] = src.data[(y * w + x) * 4 + 3];
  }
  return put2(newCanvas(w, h), out);
}
function applyOp(op, img, p) {
  const w = img.width, h = img.height;
  switch (op) {
    case "crop": {
      const x = Math.round(w * n3(p.x) / 100), y = Math.round(h * n3(p.y) / 100);
      const cw = Math.max(1, Math.min(w - x, Math.round(w * n3(p.w, 100) / 100))), ch = Math.max(1, Math.min(h - y, Math.round(h * n3(p.h, 100) / 100)));
      const c = newCanvas(cw, ch);
      c.getContext("2d").drawImage(img, x, y, cw, ch, 0, 0, cw, ch);
      return c;
    }
    case "resize": {
      let nw = w, nh = h;
      const mode = String(p.mode);
      if (mode === "scale") {
        nw = w * n3(p.scale, 1);
        nh = h * n3(p.scale, 1);
      } else if (mode === "fit width") {
        nw = n3(p.width, w);
        nh = h * (nw / w);
      } else if (mode === "fit height") {
        nh = n3(p.height, h);
        nw = w * (nh / h);
      } else {
        nw = n3(p.width, w);
        nh = n3(p.height, h);
      }
      const c = newCanvas(nw, nh);
      const ctx = c.getContext("2d");
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(img, 0, 0, c.width, c.height);
      return c;
    }
    case "blur":
      return filtered(img, `blur(${n3(p.radius, 4)}px)`);
    case "hue-rotate":
      return filtered(img, `hue-rotate(${n3(p.degrees, 30)}deg)`);
    case "grayscale":
      return filtered(img, `grayscale(${n3(p.amount, 1)})`);
    case "invert":
      return filtered(img, "invert(1)");
    case "color-correct": {
      const c = filtered(img, `brightness(${n3(p.brightness, 1)}) contrast(${n3(p.contrast, 1)}) saturate(${n3(p.saturation, 1)})`);
      const warm = n3(p.temperature);
      if (warm) {
        const d = pixels(c);
        for (let i = 0; i < d.data.length; i += 4) {
          d.data[i] = clamp2(d.data[i] + warm * 0.6);
          d.data[i + 2] = clamp2(d.data[i + 2] - warm * 0.6);
        }
        put2(c, d);
      }
      return c;
    }
    case "levels": {
      const c = draw(img);
      const d = pixels(c);
      const b = n3(p.black), wt = Math.max(b + 1, n3(p.white, 255)), g = 1 / Math.max(0.01, n3(p.gamma, 1));
      const lut = new Uint8ClampedArray(256);
      for (let i = 0; i < 256; i++) lut[i] = clamp2(255 * Math.pow(Math.min(1, Math.max(0, (i - b) / (wt - b))), g));
      for (let i = 0; i < d.data.length; i += 4) {
        d.data[i] = lut[d.data[i]];
        d.data[i + 1] = lut[d.data[i + 1]];
        d.data[i + 2] = lut[d.data[i + 2]];
      }
      return put2(c, d);
    }
    case "rotate-flip": {
      const r = n3(p.rotate) % 360;
      const swap = r === 90 || r === 270;
      const c = newCanvas(swap ? h : w, swap ? w : h);
      const ctx = c.getContext("2d");
      ctx.translate(c.width / 2, c.height / 2);
      ctx.rotate(r * Math.PI / 180);
      ctx.scale(p.flip_h ? -1 : 1, p.flip_v ? -1 : 1);
      ctx.drawImage(img, -w / 2, -h / 2);
      return c;
    }
    case "sharpen": {
      const a = n3(p.amount, 0.8);
      return convolve(draw(img), [0, -a, 0, -a, 1 + 4 * a, -a, 0, -a, 0]);
    }
    case "threshold": {
      const c = draw(img);
      const d = pixels(c);
      const lv = n3(p.level, 128);
      for (let i = 0; i < d.data.length; i += 4) {
        const y = 0.299 * d.data[i] + 0.587 * d.data[i + 1] + 0.114 * d.data[i + 2];
        const v = y >= lv ? 255 : 0;
        d.data[i] = d.data[i + 1] = d.data[i + 2] = v;
      }
      return put2(c, d);
    }
    case "posterize": {
      const c = draw(img);
      const d = pixels(c);
      const lv = Math.max(2, n3(p.levels, 6));
      const step = 255 / (lv - 1);
      for (let i = 0; i < d.data.length; i += 4) for (let k = 0; k < 3; k++) d.data[i + k] = Math.round(Math.round(d.data[i + k] / step) * step);
      return put2(c, d);
    }
    case "vignette": {
      const c = draw(img);
      const ctx = c.getContext("2d");
      const g = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * (1 - n3(p.softness, 0.6)) * 0.5, w / 2, h / 2, Math.hypot(w, h) / 2);
      g.addColorStop(0, "rgba(0,0,0,0)");
      g.addColorStop(1, `rgba(0,0,0,${n3(p.strength, 0.5)})`);
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      return c;
    }
    case "pixelate": {
      const s = Math.max(2, n3(p.size, 12));
      const small = newCanvas(w / s, h / s);
      const sc = small.getContext("2d");
      sc.imageSmoothingEnabled = true;
      sc.drawImage(img, 0, 0, small.width, small.height);
      const c = newCanvas(w, h);
      const ctx = c.getContext("2d");
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(small, 0, 0, w, h);
      return c;
    }
    default:
      throw new Error(`Unknown edit op ${op}`);
  }
}
function channelOp(img, channel) {
  const c = draw(img);
  const d = pixels(c);
  for (let i = 0; i < d.data.length; i += 4) {
    const v = channel === "red" ? d.data[i] : channel === "green" ? d.data[i + 1] : channel === "blue" ? d.data[i + 2] : channel === "alpha" ? d.data[i + 3] : 0.299 * d.data[i] + 0.587 * d.data[i + 1] + 0.114 * d.data[i + 2];
    d.data[i] = d.data[i + 1] = d.data[i + 2] = v;
    d.data[i + 3] = 255;
  }
  put2(c, d);
  return { image: c, mask: draw(c) };
}
var BLEND = {
  normal: "source-over",
  multiply: "multiply",
  screen: "screen",
  overlay: "overlay",
  darken: "darken",
  lighten: "lighten",
  difference: "difference",
  "soft-light": "soft-light"
};
function blendOp(base2, top, mask, p) {
  const c = newCanvas(base2.width, base2.height);
  const ctx = c.getContext("2d");
  ctx.drawImage(base2, 0, 0);
  const layer = newCanvas(base2.width, base2.height);
  const lc = layer.getContext("2d");
  lc.drawImage(top, 0, 0, layer.width, layer.height);
  if (mask) {
    const m = newCanvas(base2.width, base2.height);
    const mc = m.getContext("2d", { willReadFrequently: true });
    mc.drawImage(mask, 0, 0, m.width, m.height);
    const md = mc.getImageData(0, 0, m.width, m.height);
    for (let i = 0; i < md.data.length; i += 4) {
      md.data[i + 3] = md.data[i];
    }
    mc.putImageData(md, 0, 0);
    lc.globalCompositeOperation = "destination-in";
    lc.drawImage(m, 0, 0);
  }
  ctx.globalAlpha = n3(p.opacity, 1);
  ctx.globalCompositeOperation = BLEND[String(p.mode)] ?? "source-over";
  ctx.drawImage(layer, 0, 0);
  return c;
}
function maskGrow(img, amount, feather) {
  let c = draw(img);
  const steps = Math.abs(Math.round(amount));
  if (steps) {
    const radius = Math.max(1, steps);
    const b = filtered(c, `blur(${radius}px)`);
    const d = pixels(b);
    const cut = amount > 0 ? 8 : 247;
    for (let i = 0; i < d.data.length; i += 4) {
      const v = d.data[i] > cut ? 255 : 0;
      d.data[i] = d.data[i + 1] = d.data[i + 2] = v;
      d.data[i + 3] = 255;
    }
    c = put2(b, d);
  }
  if (feather > 0) c = filtered(c, `blur(${feather}px)`);
  return c;
}
function invertMask(img) {
  return filtered(img, "invert(1)");
}
function palette(img, count) {
  const s = 96, c = newCanvas(s, Math.max(1, Math.round(s * img.height / img.width)));
  const ctx = c.getContext("2d", { willReadFrequently: true });
  ctx.drawImage(img, 0, 0, c.width, c.height);
  const d = ctx.getImageData(0, 0, c.width, c.height).data;
  const bins = /* @__PURE__ */ new Map();
  for (let i = 0; i < d.length; i += 4) {
    if (d[i + 3] < 16) continue;
    const key = d[i] >> 4 << 8 | d[i + 1] >> 4 << 4 | d[i + 2] >> 4;
    const e = bins.get(key) ?? { n: 0, r: 0, g: 0, b: 0 };
    e.n++;
    e.r += d[i];
    e.g += d[i + 1];
    e.b += d[i + 2];
    bins.set(key, e);
  }
  const hex = (v) => Math.round(v).toString(16).padStart(2, "0");
  return [...bins.values()].sort((a, b) => b.n - a.n).slice(0, count).map((e) => `#${hex(e.r / e.n)}${hex(e.g / e.n)}${hex(e.b / e.n)}`);
}
async function videoFrame(a, positionPct) {
  const blob = await fetchBlob(a);
  const url2 = URL.createObjectURL(blob);
  try {
    const v = document.createElement("video");
    v.muted = true;
    v.preload = "auto";
    v.src = url2;
    await new Promise((res, rej) => {
      v.onloadedmetadata = () => res();
      v.onerror = () => rej(new Error("cannot read video"));
    });
    v.currentTime = Math.max(0, (v.duration || 0) * (positionPct / 100) - (positionPct >= 100 ? 0.05 : 0));
    await new Promise((res) => {
      v.onseeked = () => res();
    });
    const c = newCanvas(v.videoWidth, v.videoHeight);
    c.getContext("2d").drawImage(v, 0, 0);
    return c;
  } finally {
    URL.revokeObjectURL(url2);
  }
}

// src/backend/itda.ts
init_http();
init_comfy();
var PROJECT = "canvers";
async function itdaUpload(a) {
  const blob = await fetchBlob(a);
  const ext = a.type === "audio" ? "flac" : "mp4";
  const fd = new FormData();
  fd.append("project", PROJECT);
  fd.append("files", blob, `canvers_${a.id}.${ext}`);
  const r = await fetch(url("/itda_studio_one/api/media/upload"), { method: "POST", body: fd });
  const j = await r.json();
  const p = j.items?.[0];
  if (!r.ok || !p) throw new Error("ITDA could not take the file (is ITDA ONE STUDIO installed?)");
  return p;
}
var sceneDetect = (path3, threshold, fps = 24) => postJson("/itda_studio_one/api/scene_detect", { project: PROJECT, path: path3, fps, threshold });
var beatDetect = (path3, fps = 24) => postJson("/itda_studio_one/api/beat_detect", { project: PROJECT, path: path3, fps });
var itdaProbe = (path3) => postJson("/itda_studio_one/api/probe", { project: PROJECT, path: path3 });
var itdaFileUrl = (path3) => url(`/itda_studio_one/api/file?project=${PROJECT}&path=${encodeURIComponent(path3)}`);
async function bridgeClip(pathA, pathB, mode, numFrames) {
  const meta = (await itdaProbe(pathA)).meta;
  const frameA = Math.max(0, (meta?.total_frames ?? 1) - 1);
  return postJson("/itda_studio_one/api/stitch_bridge", { project: PROJECT, path_a: pathA, path_b: pathB, frame_a: frameA, frame_b: 0, fps: meta?.fps ?? 24, mode, num_frames: numFrames });
}

// src/backend/ltxRefine.ts
async function buildRefineGraph(j) {
  const r = await resolveLtxModels(j.models);
  const m = { ltx_unet: r.unet, ltx_clip: r.clip, ltx_vae_video: r.vaeVideo, ltx_vae_audio: r.vaeAudio, ltx_upscaler: r.upscaler };
  const miss = [["LTX unet", m.ltx_unet], ["text encoder", m.ltx_clip], ["video VAE", m.ltx_vae_video], ["audio VAE", m.ltx_vae_audio], ["latent upscaler", m.ltx_upscaler]].filter(([, v]) => !v || v === "none").map(([k]) => k);
  if (miss.length) throw new Error(`Pick the LTX 2.5 ${miss.join(", ")} in Settings \u2192 Video models.`);
  for (const n4 of ["LTXVLatentUpsampler", "LTXVImgToVideoInplace", "LTXVAudioVAEEncode", "LTXVDualCFGGuider"]) if (!await hasNode(n4)) throw new Error(`${n4} is not installed (needs the LTX 2.5 nodes).`);
  const g = {};
  await addVideoLoad(g, j.file, "load", j.skip ?? 0, j.cap ?? 0);
  const gguf = (s) => s.toLowerCase().endsWith(".gguf");
  g.unet = gguf(m.ltx_unet) ? { class_type: "UnetLoaderGGUF", inputs: { unet_name: m.ltx_unet } } : { class_type: "UNETLoader", inputs: { unet_name: m.ltx_unet, weight_dtype: "default" } };
  let model = ["unet", 0];
  g.clip = gguf(m.ltx_clip) ? { class_type: "TJ_LTX25ClipLoaderGGUF", inputs: { clip_name: m.ltx_clip } } : { class_type: "CLIPLoader", inputs: { clip_name: m.ltx_clip, type: "ltxv", device: "default" } };
  g.vaeV = { class_type: "VAELoader", inputs: { vae_name: m.ltx_vae_video } };
  g.vaeA = { class_type: "VAELoader", inputs: { vae_name: m.ltx_vae_audio } };
  g.upm = { class_type: "LatentUpscaleModelLoader", inputs: { model_name: m.ltx_upscaler } };
  j.loras.forEach((l, i) => {
    if (l.name && l.name !== "none" && l.strength > 0) {
      g[`lora${i}`] = { class_type: "LoraLoaderModelOnly", inputs: { model, lora_name: l.name, strength_model: l.strength } };
      model = [`lora${i}`, 0];
    }
  });
  if (await hasNode("ModelAttentionBackend")) {
    g.ck = { class_type: "ModelAttentionBackend", inputs: { model, attention: "comfy kitchen attention" } };
    model = ["ck", 0];
  }
  g.pos = { class_type: "CLIPTextEncode", inputs: { text: j.prompt, clip: ["clip", 0] } };
  g.neg = { class_type: "CLIPTextEncode", inputs: { text: j.negative, clip: ["clip", 0] } };
  g.cond = { class_type: "LTXVConditioning", inputs: { frame_rate: FPS, positive: ["pos", 0], negative: ["neg", 0] } };
  const shown = j.preview && await hasNode("ModelPreviewOverrideKJ") ? addPreview(g, model, j.preview, () => true, ["vaeA", 0]) : model;
  g.guider = { class_type: "LTXVDualCFGGuider", inputs: { video_cfg: 1, audio_cfg: 1, model: shown, positive: ["cond", 0], negative: ["cond", 1] } };
  g.enc = { class_type: "VAEEncode", inputs: { pixels: ["load", 0], vae: ["vaeV", 0] } };
  g.ups = { class_type: "LTXVLatentUpsampler", inputs: { samples: ["enc", 0], upscale_model: ["upm", 0], vae: ["vaeV", 0] } };
  g.first = j.anchor ? { class_type: "LoadImage", inputs: { image: j.anchor } } : { class_type: "ImageFromBatch", inputs: { image: ["load", 0], batch_index: 0, length: 1 } };
  g.i2v = { class_type: "LTXVImgToVideoInplace", inputs: { strength: 1, bypass: false, vae: ["vaeV", 0], image: ["first", 0], latent: ["ups", 0] } };
  g.aenc = { class_type: "LTXVAudioVAEEncode", inputs: { audio: ["load", 2], audio_vae: ["vaeA", 0] } };
  g.cat = { class_type: "LTXVConcatAVLatent", inputs: { video_latent: ["i2v", 0], audio_latent: ["aenc", 0] } };
  g.noise = { class_type: "RandomNoise", inputs: { noise_seed: j.seed } };
  g.sel = { class_type: "KSamplerSelect", inputs: { sampler_name: j.sampler } };
  g.sched = { class_type: "BasicScheduler", inputs: { model, scheduler: j.scheduler, steps: j.steps, denoise: j.denoise } };
  g.samp = { class_type: "SamplerCustomAdvanced", inputs: { noise: ["noise", 0], guider: ["guider", 0], sampler: ["sel", 0], sigmas: ["sched", 0], latent_image: ["cat", 0] } };
  g.sep = { class_type: "LTXVSeparateAVLatent", inputs: { av_latent: ["samp", 0] } };
  g.decV = { class_type: "VAEDecodeTiled", inputs: { tile_size: 512, overlap: 64, temporal_size: 4096, temporal_overlap: 32, samples: ["sep", 0], vae: ["vaeV", 0] } };
  g.decA = { class_type: "LTXVAudioVAEDecode", inputs: { samples: ["sep", 1], audio_vae: ["vaeA", 0] } };
  const save2 = await addVideoSave(g, ["decV", 0], ["decA", 0], FPS, `${j.saveSubfolder}/${j.stem}_LTXUP`, "R");
  return { graph: g, save: save2 };
}

// src/backend/faceRefine.ts
init_http();
init_cloud();
init_i18n();
async function buildFaceRefineGraph(job) {
  const g = {};
  for (const [n4, why2] of [["H3FaceTrackCrop", "Face tracking"], ["H3InjectVideoLatent", "Face re-generation"], ["H3PerFrameDenoise", "Per-frame denoise"]])
    if (!await hasNode(n4)) throw new Error(`${why2} needs the ${n4} node \u2014 install ComfyUI-H3-FaceRefine.`);
  for (const n4 of ["H3FaceStitchPlus", "H3FaceFlowLock", "H3FaceToneMatch"]) if (!await hasNode(n4)) throw new Error(t("Face Refine needs ComfyUI-H3-FaceRefine-Plus. Run install_requirements, then restart ComfyUI."));
  if (!job.detector || job.detector === "none") throw new Error("Pick a face detector on the Face Refine card (models/ultralytics/bbox/*.pt)");
  const manual = job.select === "manual" && !job.point;
  if (manual && !job.confirmedPick.trim()) throw new Error('Select = manual: press "Pick faces" on the card first');
  const avail = await h3Availability();
  const has = (n4) => !!avail[n4];
  const m = await resolveH3Models(job.models, "reference");
  if (!m.unet || !m.clip || !m.vaeVideo || !m.vaeAudio) throw new Error(t("Select the H3 models in Settings."));
  const cut = job.cutDetection ? "auto (pyscenedetect)" : "none";
  let images, audio, facePick = null;
  if (manual && await hasNode("H3FaceSelect")) {
    g.sel = { class_type: "H3FaceSelect", inputs: { video: job.file, detector: job.detector, confidence: job.confidence, select: "manual", select_index: 0, confirmed_pick: job.confirmedPick, cut_detection: cut, cut_threshold: job.cutThreshold, skip_first_frames: job.skip ?? 0, frame_load_cap: job.cap ?? 0, select_every_nth: 1 } };
    images = ["sel", 0];
    audio = ["sel", 1];
    facePick = ["sel", 2];
  } else {
    await addVideoLoad(g, job.file, "load", job.skip ?? 0, job.cap ?? 0);
    if (job.skip || job.cap) g.load.inputs.force_rate = FPS;
    images = ["load", 0];
    audio = ["load", 2];
  }
  const track = {
    images,
    detector: job.detector,
    confidence: job.confidence,
    crop_factor: job.cropFactor,
    canvas_width: job.canvasW,
    canvas_height: job.canvasH,
    canvas_mode: job.canvasMode,
    smooth_window: job.smooth,
    size_smooth_window: 51,
    smooth_method: "gaussian",
    size_mode: "per_frame",
    identity_track: job.identityTrack,
    identity_threshold: job.identityThreshold,
    fallback_detector: job.fallback || "none",
    identity_model: job.identityModel
  };
  if (facePick) track.face_pick = facePick;
  else {
    track.select = manual ? "largest_face" : job.select;
    track.cut_detection = cut;
    track.cut_threshold = job.cutThreshold;
  }
  if (job.select === "manual" && job.point) Object.assign(track, { select: "closest_to_xy", X: job.point.x, Y: job.point.y, frame_index: job.point.frame });
  g.track = { class_type: "H3FaceTrackCrop", inputs: track };
  const turbo = job.opt.turbo === "anyflow2" ? "none" : effectiveTurbo(job.opt, has);
  g.unet = m.unet.toLowerCase().endsWith(".gguf") ? { class_type: "UnetLoaderGGUF", inputs: { unet_name: m.unet } } : { class_type: "UNETLoader", inputs: { unet_name: m.unet, weight_dtype: "default" } };
  const model = h3ModelChain(g, ["unet", 0], { ...job.opt, hires: false, codec: void 0 }, turbo, job.loras, has);
  g.clip = { class_type: "CLIPLoader", inputs: { clip_name: m.clip, type: "minimax", device: "default" } };
  g.vaeV = { class_type: "VAELoader", inputs: { vae_name: m.vaeVideo } };
  g.vaeA = { class_type: "VAELoader", inputs: { vae_name: m.vaeAudio } };
  const cond = { clip: ["clip", 0], vae: ["vaeV", 0], audio_vae: ["vaeA", 0], prompt: job.prompt.trim(), width: ["track", 4], height: ["track", 5], length: ["track", 6], ref_image_size: "match" };
  job.refs.slice(0, 9).forEach((f, i) => {
    g[`ref${i}`] = { class_type: "LoadImage", inputs: { image: f } };
    cond[`ref_images.ref_image_${i}`] = [`ref${i}`, 0];
  });
  g.cond = { class_type: "MiniMaxH3ReferenceToVideo", inputs: cond };
  g.tail_frame = { class_type: "ImageFromBatch", inputs: { image: ["track", 0], batch_index: -1, length: 1 } };
  g.tail = { class_type: "RepeatImageBatch", inputs: { image: ["tail_frame", 0], amount: 16 } };
  g.padded = { class_type: "ImageBatch", inputs: { image1: ["track", 0], image2: ["tail", 0] } };
  g.inject = { class_type: "H3InjectVideoLatent", inputs: { av_latent: ["cond", 1], images: ["padded", 0], vae: ["vaeV", 0] } };
  if (!isCloud() && !has("TJ_H3_AudioLock")) throw new Error("Face Refine keeps the original sound with the TJ_H3_AudioLock node (ComfyUI-TJ_NODE) \u2014 it is not installed.");
  g.lock = { class_type: "TJ_H3_AudioLock", inputs: { av_latent: ["inject", 0], audio, audio_vae: ["vaeA", 0], mode: "lock", strength: 0.5, fit: "pad_silence", get_name_av_latent: "(none)", get_name_audio: "(none)", get_name_audio_vae: "(none)", auto_set: false } };
  g.den = { class_type: "H3PerFrameDenoise", inputs: { model, av_latent: ["lock", 0], transform: ["track", 1], denoise_multiplier_small_face: 1, denoise_multiplier_large_face: 1, scale_mode: "absolute_px", face_px_small: 30, face_px_large: 120, gamma: 1, smooth_frames: 9 } };
  const dm = ["den", 2];
  const steps = turbo === "none" ? Math.max(1, Math.round(job.steps)) : Math.max(1, Math.round(job.opt.turboSteps));
  g.noise = { class_type: "RandomNoise", inputs: { noise_seed: job.seed } };
  g.samp0 = { class_type: "KSamplerSelect", inputs: { sampler_name: turbo === "pdd" ? "euler" : job.sampler } };
  g.sched = { class_type: "BasicScheduler", inputs: { model: dm, scheduler: job.scheduler, steps, denoise: job.denoise } };
  let condLink = ["cond", 0];
  if (has("TJ_FreeTextEncoderVRAM")) {
    g.free = { class_type: "TJ_FreeTextEncoderVRAM", inputs: { clip: ["clip", 0], trigger: condLink } };
    condLink = ["free", 0];
  }
  g.guider = { class_type: "BasicGuider", inputs: { model: dm, conditioning: condLink } };
  g.samp = { class_type: "SamplerCustomAdvanced", inputs: { noise: ["noise", 0], guider: ["guider", 0], sampler: ["samp0", 0], sigmas: ["sched", 0], latent_image: ["den", 0] } };
  g.dec = { class_type: "VAEDecode", inputs: { samples: ["samp", 0], vae: ["vaeV", 0] } };
  g.stitch = { class_type: "H3FaceStitchPlus", inputs: { base_images: images, refined_crops: ["dec", 0], transform: ["track", 1], paste_region: job.paste, mask_dilation: 24, feather: 24, tone_mode: "freq_sep", lowpass_face_frac: 0.15, detail_gain: 1.4, blend: job.blend, undetected_frames: job.undetected } };
  g.flow = { class_type: "H3FaceFlowLock", inputs: { refined_images: ["stitch", 0], base_images: images, sigma_frac: 1 / 150, threshold: 4, base_offset: 0 } };
  g.toneSrc = { class_type: "VHS_LoadVideoFFmpeg", inputs: { video: job.file, force_rate: job.skip || job.cap ? FPS : 0, custom_width: 0, custom_height: 0, frame_load_cap: job.cap ?? 0, start_time: (job.skip ?? 0) / FPS, format: "AnimateDiff" } };
  g.tone = { class_type: "H3FaceToneMatch", inputs: { processed_images: ["flow", 0], source_images: ["toneSrc", 0], sigma_luma_frac: 0.01, sigma_chroma_frac: 1 / 300, source_offset: 0, lip_fix: true, face_detector: job.detector.split(/[\\/]/).pop() } };
  const save2 = await addVideoSave(g, ["tone", 0], ["lock", 1], FPS, `${job.saveSubfolder}/${job.stem}_FACEREFINE`, "F");
  return { graph: g, save: save2 };
}
var frRange = (p) => ({ skip: Math.max(0, Math.round(Number(p.fr_start || 0) * FPS)), cap: Math.max(0, Math.round(Number(p.fr_length || 0) * FPS)) });
var spliceBack = (source, clip2, skip, cap) => postJson("/minimax_h3_one/splice", { source, clip: clip2, start_frame: skip, frames: cap, fps: FPS });
var parsePoint = (v) => {
  const [x, y, frame] = String(v ?? "").split(",").map(Number);
  return [x, y, frame].every((n4) => Number.isFinite(n4)) && String(v ?? "").split(",").length === 3 ? { x, y, frame } : void 0;
};
var videoInfo = (name) => {
  const parts = name.replace(/ \[\w+\]$/, "").split("/");
  const filename = parts.pop();
  return postJson("/minimax_h3_one/video_info", { filename, subfolder: parts.join("/"), type: "input" });
};

// src/backend/charSheet.ts
var CHARSHEET_FRAMES = 124;
var CHARSHEET_DEFAULT_FRAMES = [7, 22, 37, 52, 67, 82, 107, 118];
var PASS2_SIGMAS = {
  3: "0.9035, 0.6316, 0.3158, 0.0000",
  4: "0.9035, 0.8000, 0.6316, 0.3158, 0.0000",
  5: "0.9231, 0.8780, 0.8000, 0.6316, 0.3158, 0.0000"
};
var CHARSHEET_PROMPT = "subject_definitions:\n@image1 is <Subject 1>, Protagonist.\n\nstyle_definitions:\n@style is <Style 1>, @image1 High quality and detailed 3d anime\n\nretention_analysis:\n<Subject 1>: fully_preserved the exact facial identity, anatomy, clothing, skin color, skin texture, skin shade, skin radiance and proportions of <Subject 1>. Never render @image1 as a shot.\n<Style 1>: fully_preserved the artistic medium, line weight, shading, and texture across all angles.\n\ndetailed_description:\nThe scene is a character model sheet on a seamless neutral white studio backdrop with even lighting. No border. @style is applied throughout. Start directly at Shot 1. \n  \n[Shot 1]: Static full-body shot, front view from head to toe. <Subject 1> maintains a neutral pose and expression, arms relaxed at sides with empty open hands.\n[[Shot 2] At 00:00.625]: Static full-body shot, back view from head to toe. <Subject 1> maintains a neutral pose and expression, arms relaxed at sides with empty open hands.\n[[Shot 3] At 00:01.250]: Static full-body shot of <Subject 1>, showing left and right profile views. <Subject 1> maintains a neutral pose and expression, arms relaxed at sides with empty open hands.\n[[Shot 4] At 00:01.875]: Static front_three_quarter view (framed from mid-thigh to top of head) of <Subject 1>. <Subject 1> maintains a neutral pose and expression, arms relaxed at sides with empty open hands.\n[[Shot 5] At 00:02.500]: Static Back_three_quarter (framed from mid-thigh to top of head) of <Subject 1>. <Subject 1> maintains a neutral pose and expression, arms relaxed at sides with empty open hands.\n[[Shot 6] At 00:03.125]: Static tight close-up shot of <Subject 1>, framed directly on the face from shoulders to top of head, facing front. <Subject 1> has a neutral expression.\n[[Shot 7] At 00:03.750]: Static tight close-up shot of <Subject 1>, framed directly on the face from shoulders to top of head, facing front. <Subject 1> has a happy smile expression.\n[[Shot 8] At 00:04.375]: Static tight close-up shot of <Subject 1>, framed directly on the face from shoulders to top of head, facing front. <Subject 1> has an very angry expression.\n\n\noverall_soundscape: N/A\nnon_diegetic_music: N/A\n";
async function buildSheetVideoGraph(j) {
  if (!j.refs.length) throw new Error("Character Sheet needs at least one reference image");
  const m = await resolveH3Models(j.models, "reference");
  if (!m.unet || !m.clip || !m.vaeVideo) throw new Error("Pick the MiniMax H3 reference model, text encoder and video VAE in Settings \u2192 Video models.");
  const avail = await h3Availability();
  const has = (n4) => !!avail[n4];
  const { width, height } = h3Size(j.aspect, j.megapixels);
  const pass = j.latentUpscale ? h3Size(j.aspect, j.firstPassMp) : { width, height };
  const g = {};
  g.unet = { class_type: "UNETLoader", inputs: { unet_name: m.unet, weight_dtype: "default" } };
  let model = ["unet", 0];
  if (has("PathchSageAttentionKJ")) {
    g.sage = { class_type: "PathchSageAttentionKJ", inputs: { sage_attention: "auto", allow_compile: false, model } };
    model = ["sage", 0];
  }
  if (has("MiniMaxH3MemoryEfficientSageAttentionPatch")) {
    g.mem = { class_type: "MiniMaxH3MemoryEfficientSageAttentionPatch", inputs: { model } };
    model = ["mem", 0];
  }
  j.loras.forEach((l, i) => {
    if (l.name && l.name !== "none" && l.strength > 0) {
      g[`lora${i}`] = { class_type: "LoraLoaderModelOnly", inputs: { model, lora_name: l.name, strength_model: l.strength } };
      model = [`lora${i}`, 0];
    }
  });
  g.shift = { class_type: "MiniMaxH3SigmaShift", inputs: { model, shift_video: 12, shift_audio: 3 } };
  model = ["shift", 0];
  g.clip = { class_type: "CLIPLoader", inputs: { clip_name: m.clip, type: "minimax", device: "default" } };
  g.vaeV = { class_type: "VAELoader", inputs: { vae_name: m.vaeVideo } };
  const cond = { clip: ["clip", 0], vae: ["vaeV", 0], prompt: j.prompt, width: pass.width, height: pass.height, length: CHARSHEET_FRAMES, ref_image_size: j.refImageSize };
  j.refs.slice(0, 9).forEach((f, i) => {
    g[`ref${i}`] = { class_type: "LoadImage", inputs: { image: f } };
    cond[`ref_images.ref_image_${i}`] = [`ref${i}`, 0];
  });
  g.cond = { class_type: "MiniMaxH3ReferenceToVideo", inputs: cond };
  g.noise = { class_type: "RandomNoise", inputs: { noise_seed: j.seed } };
  g.s1 = { class_type: "KSamplerSelect", inputs: { sampler_name: "euler" } };
  g.sched = { class_type: "BasicScheduler", inputs: { scheduler: "simple", steps: 8, denoise: 1, model } };
  g.guider = { class_type: "BasicGuider", inputs: { model, conditioning: ["cond", 0] } };
  g.samp = { class_type: "SamplerCustomAdvanced", inputs: { noise: ["noise", 0], guider: ["guider", 0], sampler: ["s1", 0], sigmas: ["sched", 0], latent_image: ["cond", 1] } };
  let samples = ["samp", 0];
  if (j.latentUpscale) {
    if (!has("MinimaxH3LatentUpscaler3D")) throw new Error("Latent upscale needs the MinimaxH3LatentUpscaler3D node.");
    g.sep = { class_type: "LTXVSeparateAVLatent", inputs: { av_latent: ["samp", 1] } };
    g.up = { class_type: "MinimaxH3LatentUpscaler3D", inputs: { model_name: "minimax_h3_latent_upscaler_3d_bf16.safetensors", mode: "target dimensions", "mode.width": width, "mode.height": height, align: 32, enable_temporal_chunking: true, force_unload: true, device: "cuda", precision: "fp16", latent: ["sep", 0] } };
    g.cat = { class_type: "LTXVConcatAVLatent", inputs: { video_latent: ["up", 0], audio_latent: ["sep", 1] } };
    g.s2 = { class_type: "KSamplerSelect", inputs: { sampler_name: "euler" } };
    g.guider2 = { class_type: "BasicGuider", inputs: { model, conditioning: ["cond", 0] } };
    g.sig2 = { class_type: "ManualSigmas", inputs: { sigmas: PASS2_SIGMAS[j.secondPassSteps] ?? PASS2_SIGMAS[3] } };
    g.samp2 = { class_type: "SamplerCustomAdvanced", inputs: { noise: ["noise", 0], guider: ["guider2", 0], sampler: ["s2", 0], sigmas: ["sig2", 0], latent_image: ["cat", 0] } };
    samples = ["samp2", 0];
  }
  g.dec = { class_type: "VAEDecode", inputs: { samples, vae: ["vaeV", 0] } };
  let images = ["dec", 0];
  if (j.deblur && j.deblur !== "none") {
    if (!await hasNode("TJ_RTXDeblur")) throw new Error("RTX Deblur (TJ_RTXDeblur) is not installed.");
    g.deblur = { class_type: "TJ_RTXDeblur", inputs: { images, strength: j.deblur } };
    images = ["deblur", 0];
  }
  if (j.rtx) {
    if (!await hasNode("RTXVideoSuperResolution")) throw new Error("RTX Video Super Resolution is not installed.");
    g.rtx = { class_type: "RTXVideoSuperResolution", inputs: { images, resize_type: "scale by multiplier", "resize_type.scale": 2, quality: "ULTRA" } };
    images = ["rtx", 0];
    if (j.rtxSupersample) {
      g.down = { class_type: "ImageScale", inputs: { image: images, upscale_method: "lanczos", width, height, crop: "center" } };
      images = ["down", 0];
    }
  }
  const save2 = await addVideoSave(g, images, void 0, FPS, `${j.saveSubfolder}/${j.stem}_charsheet_video`, "C");
  return { graph: g, save: save2, width, height };
}
async function buildSheetGridGraph(o) {
  for (const n4 of ["BatchImagesNode", "ImageGrid", "ImageScaleToMaxDimension"]) if (!await hasNode(n4)) throw new Error(`${n4} is not installed (ComfyUI core is out of date).`);
  const g = {};
  g.load = { class_type: "VHS_LoadVideo", inputs: { video: o.video, force_rate: 0, custom_width: 0, custom_height: 0, frame_load_cap: 0, skip_first_frames: 0, select_every_nth: 1 } };
  g.ref = { class_type: "LoadImage", inputs: { image: o.ref } };
  g.refS = { class_type: "ImageScale", inputs: { image: ["ref", 0], upscale_method: "lanczos", width: o.cellW, height: o.cellH, crop: "center" } };
  const batch = { "images.image0": ["refS", 0] };
  const idx = (o.frames.length ? o.frames : CHARSHEET_DEFAULT_FRAMES).slice(0, 8);
  idx.forEach((n4, i) => {
    g[`f${i}`] = { class_type: "ImageFromBatch", inputs: { batch_index: n4, length: 1, image: ["load", 0] } };
    batch[`images.image${i + 1}`] = [`f${i}`, 0];
    if (o.saveEach) g[`fs${i}`] = { class_type: "SaveImage", inputs: { filename_prefix: `${o.folder}/${o.stem}_charsheet_shot${i + 1}`, images: [`f${i}`, 0] } };
  });
  g.batch = { class_type: "BatchImagesNode", inputs: batch };
  g.grid = { class_type: "ImageGrid", inputs: { columns: 3, cell_width: o.cellW, cell_height: o.cellH, padding: 8, images: ["batch", 0] } };
  g.max = { class_type: "ImageScaleToMaxDimension", inputs: { upscale_method: "area", largest_size: o.maxDim, image: ["grid", 0] } };
  g.save = { class_type: "SaveImage", inputs: { filename_prefix: `${o.folder}/${o.stem}_charsheet`, images: ["max", 0] } };
  return { graph: g, save: "save" };
}

// src/engine/more.ts
init_settings();

// src/engine/ppLat.ts
init_comfy();
init_http();

// src/backend/h3Lat.ts
var h3LatFrames = (total) => total >= 22 ? Math.floor((total - 5) / 17) * 17 + 5 : 0;
async function buildH3LatGraph(j) {
  const tiled = j.upscaler === "tiled";
  const m = await resolveH3Models(j.models, j.kind === "ref" ? "reference" : "firstlast");
  const avail = await h3Availability();
  const has = (n4) => !!avail[n4];
  const unetName = j.lastFixed ? j.lastModel && j.lastModel !== "none" ? j.lastModel : "" : m.unet;
  const miss = [["H3 diffusion model", unetName], ["text encoder", m.clip], ["video VAE", m.vaeVideo], ["audio VAE", m.vaeAudio]].filter(([, v]) => !v).map(([k]) => k);
  if (miss.length) throw new Error(`Pick the MiniMax H3 ${miss.join(", ")} in Settings \u2192 Video models.`);
  if (j.turbo === "pdd" && (!j.pddFile || j.pddFile === "none")) throw new Error("Latent Upscale (Use H3) needs an 8-step model: pick the Turbo LoRA, or set Turbo to None with an 8-step checkpoint.");
  if (!j.prompt.trim()) throw new Error("Latent Upscale (Use H3): the prompt is empty.");
  if (!j.frames) throw new Error("Latent Upscale (Use H3): the clip is too short (H3 needs at least 22 frames).");
  if (tiled && !has("TJLatentUpscaleTiledMP")) throw new Error("H3 Latent Upscale Tiled (TJ) needs the H3-Latent-Upscale-Tiled-TJ- pack \u2014 install it (github.com/designloves2/H3-Latent-Upscale-Tiled-TJ-), or pick H3 Latent Upscaler.");
  if (!tiled && !has("MinimaxH3LatentUpscaler3D")) throw new Error("Latent Upscale (Use H3) needs MinimaxH3LatentUpscaler3D \u2014 install it.");
  if (!has("BlockSparseAttention")) throw new Error("Latent Upscale (Use H3) needs BlockSparseAttention \u2014 install it.");
  if (!j.noOpt && !has("H3MemoryOptimization")) throw new Error('Latent Upscale (Use H3) needs H3MemoryOptimization \u2014 install it, or tick "Bypass H3 Memory Optimization".');
  if (j.hasAudio && !has("TJ_H3_AudioLock")) throw new Error("Latent Upscale (Use H3) needs the TJ_H3_AudioLock node (TJ_NODE pack) to carry the clip's audio.");
  if (tiled && (j.srcW % 32 || j.srcH % 32)) throw new Error(`H3 Latent Upscale Tiled (TJ) needs the clip's width and height to be multiples of 32 (this clip is ${j.srcW}\xD7${j.srcH}).`);
  if (tiled && !(j.finalMp >= 1 && j.finalMp <= 8.5)) throw new Error("H3 Latent Upscale Tiled (TJ) supports Final MP 1.0 \u2013 8.5.");
  const snap = (v) => Math.max(32, Math.round(v / 32) * 32);
  const ratio = j.srcW / j.srcH, fh = Math.sqrt(j.finalMp * 1e6 / ratio);
  const final = { width: snap(fh * ratio), height: snap(fh) }, src = { width: j.srcW, height: j.srcH };
  const g = {};
  await addVideoLoad(g, j.file, "P:load", j.skip ?? 0, j.frames);
  const images = ["P:load", 0], audio = ["P:load", 2];
  g.unet = unetName.toLowerCase().endsWith(".gguf") ? { class_type: "UnetLoaderGGUF", inputs: { unet_name: unetName } } : { class_type: "UNETLoader", inputs: { unet_name: unetName, weight_dtype: "default" } };
  g.clip = { class_type: "CLIPLoader", inputs: { clip_name: m.clip, type: "minimax", device: "default" } };
  g.vaeV = { class_type: "VAELoader", inputs: { vae_name: m.vaeVideo } };
  g.vaeA = { class_type: "VAELoader", inputs: { vae_name: m.vaeAudio } };
  const cond = (key, size, keyframes) => {
    g[key] = j.kind === "ref" ? { class_type: "MiniMaxH3ReferenceToVideo", inputs: { clip: ["clip", 0], vae: ["vaeV", 0], audio_vae: ["vaeA", 0], prompt: j.prompt, width: size.width, height: size.height, length: j.frames, ref_image_size: "match" } } : { class_type: "MiniMaxH3ImageToVideo", inputs: { clip: ["clip", 0], vae: ["vaeV", 0], prompt: j.prompt, width: size.width, height: size.height, length: j.frames } };
    if (j.kind !== "ref" && keyframes) {
      g[key].inputs.first_frame = ["hrFirst", 0];
      g[key].inputs.last_frame = ["hrLast", 0];
    }
  };
  g.hrFirst = { class_type: "ImageFromBatch", inputs: { image: images, batch_index: 0, length: 1 } };
  g.hrLast = { class_type: "ImageFromBatch", inputs: { image: images, batch_index: 4095, length: 1 } };
  cond("hrCond", tiled ? src : final, true);
  g.hrEnc = { class_type: "VAEEncode", inputs: { pixels: images, vae: ["vaeV", 0] } };
  let avSource = ["hrCond", 1];
  const lockInputs = { audio, audio_vae: ["vaeA", 0], mode: "lock", strength: 0.5, fit: "pad_silence", get_name_av_latent: "(none)", get_name_audio: "(none)", get_name_audio_vae: "(none)", auto_set: false };
  if (j.hasAudio) {
    g.audioLock = { class_type: "TJ_H3_AudioLock", inputs: { av_latent: avSource, ...lockInputs } };
    avSource = ["audioLock", 0];
  }
  g.hrAudSep = { class_type: "LTXVSeparateAVLatent", inputs: { av_latent: avSource } };
  g.hrAv0 = { class_type: "LTXVConcatAVLatent", inputs: { video_latent: ["hrEnc", 0], audio_latent: ["hrAudSep", 1] } };
  let model = ["unet", 0];
  if (j.turbo === "pdd") {
    g.hrPdd = { class_type: "LoraLoaderModelOnly", inputs: { model, lora_name: j.pddFile, strength_model: j.pddStrength } };
    model = ["hrPdd", 0];
  }
  g.hrShift = { class_type: "MiniMaxH3SigmaShift", inputs: { model, shift_video: 12, shift_audio: 3 } };
  model = ["hrShift", 0];
  if (!j.noOpt) {
    g.hrMem = { class_type: "H3MemoryOptimization", inputs: { model, fused_qkv: "auto", preserve_precision: true, embedding_memory_mode: "Auto", mlp_memory: "auto", chunk_rows: Math.round(j.chunkRows || 2048), precision_mode: "Preserve native", qkv_streaming_mode: "Forced", kitchen_v_memory_mode: "Lower VRAM (slower)" } };
    model = ["hrMem", 0];
  }
  const memModel = model;
  g.hrSparse = { class_type: "BlockSparseAttention", inputs: { model, selection: "sol-attn", "selection.tau": 1.3, start_percent: 0.2, end_percent: 1, dense_blocks: "", min_tokens: 12288, extra_tokens: 256, sink_conditioning: "exact_kv_and_rows", verbose: true } };
  const total = Math.max(2, Math.round(j.totalSteps ?? 8)), high = Math.min(total - 1, Math.max(1, Math.round(j.highSteps ?? 1)));
  g.sched = { class_type: "BasicScheduler", inputs: { model: ["hrShift", 0], scheduler: "simple", steps: total, denoise: 1 } };
  g.split = { class_type: "SplitSigmas", inputs: { sigmas: ["sched", 0], step: total - high } };
  g.noise = { class_type: "RandomNoise", inputs: { noise_seed: j.seed } };
  g.sel = { class_type: "KSamplerSelect", inputs: { sampler_name: "euler" } };
  const step = (key, condLink, latent) => {
    g[`${key}G`] = { class_type: "BasicGuider", inputs: { model: ["hrSparse", 0], conditioning: condLink } };
    g[key] = { class_type: "SamplerCustomAdvanced", inputs: { noise: ["noise", 0], guider: [`${key}G`, 0], sampler: ["sel", 0], sigmas: ["split", 1], latent_image: latent } };
    return [key, 0];
  };
  let samples;
  if (!tiled) {
    g.hrSep = { class_type: "LTXVSeparateAVLatent", inputs: { av_latent: ["hrAv0", 0] } };
    g.hrUp = { class_type: "MinimaxH3LatentUpscaler3D", inputs: { latent: ["hrSep", 0], model_name: "minimax_h3_latent_upscaler_3d_bf16.safetensors", mode: "target dimensions", "mode.width": final.width, "mode.height": final.height, align: 32, enable_temporal_chunking: true, force_unload: true, device: "cuda", precision: "fp16" } };
    g.hrCat = { class_type: "LTXVConcatAVLatent", inputs: { video_latent: ["hrUp", 0], audio_latent: ["hrSep", 1] } };
    let hl = ["hrCat", 0];
    if (j.hasAudio) {
      g.hrLock = { class_type: "TJ_H3_AudioLock", inputs: { av_latent: hl, ...lockInputs } };
      hl = ["hrLock", 0];
    }
    samples = step("hrSamp", ["hrCond", 0], hl);
  } else {
    const s1 = step("hrSamp1", ["hrCond", 0], ["hrAv0", 0]);
    cond("hrCond2", final, false);
    g.hrNeg = { class_type: "ConditioningZeroOut", inputs: { conditioning: ["hrCond2", 0] } };
    g.hrTiled = { class_type: "TJLatentUpscaleTiledMP", inputs: { model: memModel, conditioning: ["hrCond2", 0], latent: s1, noise: ["noise", 0], sampler: ["sel", 0], sigmas: ["split", 1], negative: ["hrNeg", 0], model_name: j.tiledUp === "neural" ? "minimax_h3_latent_upscaler_3d_bf16.safetensors" : j.tiledUp === "bicubic" ? "None (Bicubic)" : "None (Trilinear)", upscale_by: "megapixels", target_megapixels: j.finalMp, scale: 2, align: 32, precision: "fp16", cfg: 1, color_match: true } };
    samples = ["hrTiled", 0];
  }
  g.hrDecode = { class_type: "VAEDecode", inputs: { samples, vae: ["vaeV", 0] } };
  const save2 = await addVideoSave(g, ["hrDecode", 0], j.hasAudio ? audio : void 0, j.fps || FPS, `${j.saveSubfolder}/${j.stem}_h3lat`, "U");
  return { graph: g, save: save2, start: { w: src.width, h: src.height }, final: { w: final.width, h: final.height } };
}
function h3SegmentPlan(mode, seconds, count, total, fps) {
  const sSec = Math.max(0, Number(seconds) || 0), segCount = Math.max(1, Math.round(Number(count) || 1));
  const maxPieces = Math.max(1, Math.floor((total - 5) / 22));
  let n4 = 1;
  if (mode === "count") n4 = Math.min(segCount, maxPieces);
  else if (sSec > 0) n4 = Math.min(maxPieces, Math.max(1, Math.round(total / Math.max(22, sSec * fps))));
  if (n4 < 2) return { passes: [], overlap: 0 };
  let blocks = Math.max(n4, Math.ceil((total - 5 * n4) / 17));
  while ((17 * blocks + 5 * n4 - total) % (n4 - 1)) blocks++;
  const overlap = (17 * blocks + 5 * n4 - total) / (n4 - 1);
  const passes = [];
  let skip = 0;
  for (let k = 0; k < n4; k++) {
    const cap = 17 * (Math.floor(blocks / n4) + (k < blocks % n4 ? 1 : 0)) + 5;
    passes.push({ skip, cap });
    skip += cap - overlap;
  }
  return { passes, overlap };
}

// src/engine/ppLat.ts
init_settings();
init_tiledMigrate();
init_promptStyle();
function videoDuration(url2) {
  return new Promise((resolve) => {
    const v = document.createElement("video");
    v.preload = "metadata";
    v.muted = true;
    const done = (d = 0) => {
      releaseMedia(v);
      resolve(Number.isFinite(d) ? d : 0);
    };
    v.onloadedmetadata = () => done(v.duration);
    v.onerror = () => done();
    setTimeout(() => done(), 6e3);
    v.src = url2;
  });
}
var sizeAndFps = async (url2) => {
  const v = document.createElement("video");
  v.preload = "metadata";
  v.muted = true;
  const wh = await new Promise((res) => {
    v.onloadedmetadata = () => res({ w: v.videoWidth || 1280, h: v.videoHeight || 720 });
    v.onerror = () => res({ w: 1280, h: 720 });
    setTimeout(() => res({ w: 1280, h: 720 }), 6e3);
    v.src = url2;
  });
  releaseMedia(v);
  const dur = await videoDuration(url2);
  return { ...wh, fps: 24, total: Math.floor(dur * 24) };
};
function capTotal(info, frames, least) {
  const n4 = Math.round(num2(frames, 0));
  if (n4 <= 0) return false;
  const want = Math.max(least, n4);
  info.total = info.total > 0 ? Math.min(info.total, want) : want;
  return true;
}
async function grabFrame(url2, t2) {
  return new Promise((resolve) => {
    const v = document.createElement("video");
    v.preload = "auto";
    v.muted = true;
    v.crossOrigin = "anonymous";
    let done = false;
    const end = (c) => {
      if (done) return;
      done = true;
      releaseMedia(v);
      resolve(c);
    };
    v.onloadedmetadata = () => {
      v.currentTime = Math.min(Math.max(0, t2), Math.max(0, (v.duration || t2) - 1e-3));
    };
    v.onseeked = () => {
      const k = Math.min(1, 640 / Math.max(v.videoWidth || 1, v.videoHeight || 1));
      const c = document.createElement("canvas");
      c.width = Math.max(1, Math.round((v.videoWidth || 640) * k));
      c.height = Math.max(1, Math.round((v.videoHeight || 360) * k));
      try {
        c.getContext("2d").drawImage(v, 0, 0, c.width, c.height);
        end(c);
      } catch {
        end(null);
      }
    };
    v.onerror = () => end(null);
    setTimeout(() => end(null), 8e3);
    v.src = url2;
  });
}
async function writeFirstLastBrief(url2, duration, base2, c) {
  const a = await grabFrame(url2, 0.05), b = await grabFrame(url2, Math.max(0.05, duration - 0.05));
  if (!a || !b) return "";
  const both = document.createElement("canvas");
  both.width = a.width + b.width + 8;
  both.height = Math.max(a.height, b.height);
  const g = both.getContext("2d");
  g.fillStyle = "#000";
  g.fillRect(0, 0, both.width, both.height);
  g.drawImage(a, 0, 0);
  g.drawImage(b, a.width + 8, 0);
  const asset = { id: "ppframes", type: "image", url: both.toDataURL("image/jpeg", 0.9) };
  c.progress(1, "reading the first and last frame\u2026");
  const seen = await runLlm({ system: "", prompt: "The left picture is the first frame of a short video and the right picture is its last frame. Describe who or what is in them, the setting, the look, and what changes from the first frame to the last (movement, camera, expressions).", images: [asset], where: "bottom" });
  if (!seen.trim()) return "";
  c.progress(1, "writing the First/Last frame prompt\u2026");
  const note = base2.trim() ? `

(This is the clip's existing prompt, written for another mode or model (reference tags like <Picture N> / @name, or an LTX-style prompt). Revise it into a First/Last-frame brief: keep its story, actions, camera, dialogue, sound and style, and replace every reference tag with what the starting and ending frames actually show.)
${base2}` : "\n\n(no text supplied \u2014 base the brief on the frame analysis above)";
  const style = { ...formatFor("video-generate", "h3"), aesthetic: NO_AESTHETIC, extra_instructions: "Write a First/Last-frame video brief (the clip starts on the first frame and ends on the last). Dialogue wrapped in <d> </d> stays exactly as it is." };
  return (await runLlm({ system: "", prompt: `Frame analysis of the first and last frame:
${seen}${note}`, style, where: "bottom" })).trim();
}
var isH3Brief = (t2) => /\[Shot|<Picture|subject_definitions|technical_settings|integrated_multimodal_description/.test(t2);
var isBaseBrief = (t2) => /integrated_multimodal_description|\[Shot 1\]/.test(t2) && !/<Picture|<Video|<Audio|@\w/.test(t2);
async function runH3Lat(c) {
  try {
    return await runH3LatCore(c);
  } finally {
    clearPlan(c.node.id);
  }
}
async function runH3LatCore(c) {
  const resume = takeResume(c.node.id);
  const p = migrateTiledParams(c.p);
  const s = useSettings.getState();
  const v = need2(c.inputs("video")[0], "Video");
  const metaPrompt = String(v.meta?.prompt ?? "");
  let prompt = resume ? String(resume.prompt) : c.text("prompt").trim() || (isBaseBrief(metaPrompt) ? metaPrompt : "");
  if (!prompt) {
    const dur = await videoDuration(v.url);
    try {
      prompt = dur > 0 ? await writeFirstLastBrief(v.url, dur, c.text("prompt").trim() || metaPrompt, c) : "";
    } catch (e) {
      throw new Error(`Latent Upscale (Use H3): could not write a prompt from the first and last frame (${e.message}). Connect the clip's H3 prompt to the Prompt input.`);
    }
  }
  if (!prompt) throw new Error("Latent Upscale (Use H3): connect the clip's H3 prompt to the Prompt input (this clip carries no usable prompt of its own).");
  c.progress(2, "uploading video\u2026");
  const file = await ensureInput(v);
  const info = await sizeAndFps(v.url);
  capTotal(info, p.preview_frames, 22);
  const kind = str(p.h3_kind, "fl") === "ref" ? "ref" : "fl";
  const cfg3 = await getJson("/minimax_h3_one/config").catch(() => ({}));
  const turbo = str(p.h3_turbo, "pdd") === "none" ? "none" : "pdd";
  const own = str(kind === "ref" ? p.h3_pdd_file_ref : p.h3_pdd_file, "none");
  const pddFile = own !== "none" ? own : s.h3Turbo[kind] || String((kind === "ref" ? cfg3.pdd_file_reference || cfg3.pdd_file : cfg3.pdd_file) ?? "");
  const lastFixed = str(p.h3_last, "same") === "fixed";
  const lastModel = str(p.h3_last_model, "none") !== "none" ? str(p.h3_last_model) : String(cfg3.hires_last_model ?? "");
  const upscaler = str(p.h3_upscaler, "h3") === "tiled" ? "tiled" : "h3";
  const finalMp = upscaler === "tiled" ? num2(p.h3_tiled_final_mp, 2) : num2(p.h3_final_mp, 1.6);
  const sv = num2(p.seed, -1);
  const seed2 = typeof resume?.seed === "number" ? resume.seed : sv < 0 ? Math.floor(Math.random() * 2 ** 40) : sv;
  const ratio = Math.sqrt(finalMp * 1e6 / (info.w * info.h));
  if (ratio < 1.3 && (upscaler === "h3" || str(p.h3_tiled_up, "neural") === "neural")) c.progress(3, `This is a \xD7${ratio.toFixed(2)} upscale. The neural upscaler is made for about \xD72 and leaves a diagonal grid on fine textures (hair, fabric) near \xD71. Raise Final MP, or use the Tiled upscaler with Bicubic for a small ratio.`);
  if (upscaler === "h3" && finalMp > 1.6) c.progress(3, "On a 16 GB VRAM card, above 1.6 MP the H3 Latent Upscaler can run out of VRAM and spill to the CPU (an hour or more). 1.6 is its sweet spot; the Tiled upscaler handles 2.0.");
  const job = {
    file,
    fps: info.fps,
    srcW: info.w,
    srcH: info.h,
    finalMp,
    prompt,
    kind,
    hasAudio: p.h3_audio !== false,
    seed: seed2,
    turbo,
    pddFile,
    pddStrength: num2(p.h3_pdd_strength, 1),
    lastFixed,
    lastModel,
    upscaler,
    tiledUp: ["neural", "bicubic", "trilinear"].includes(str(p.h3_tiled_up)) ? str(p.h3_tiled_up) : "neural",
    noOpt: !!p.h3_no_opt,
    chunkRows: num2(p.h3_chunk_rows, 2048),
    models: s.video,
    saveSubfolder: s.saveSubfolder,
    totalSteps: Math.max(2, Math.round(num2(p.h3_steps, 8))),
    highSteps: Math.max(1, Math.round(num2(p.h3_high_steps, 1)))
  };
  const plan = p.h3_split && info.total > 0 ? h3SegmentPlan(str(p.h3_split_mode, "seconds") === "count" ? "count" : "seconds", num2(p.h3_split_sec, 5), num2(p.h3_split_cnt, 2), info.total, info.fps) : { passes: [], overlap: 0 };
  const runOne = async (frames, skip, suffix, label, pid) => {
    const g = await buildH3LatGraph({ ...job, frames, skip, stem: `canvers${suffix}` });
    const meta2 = { ...v.meta, postProcess: true, postSeed: seed2, postUpscale: { method: "h3lat", upscaler, finalMp }, postPrompt: prompt, hires: { startW: g.start.w, startH: g.start.h, scale: g.final.w / g.start.w } };
    const res = await runPrompt(g.graph, { onProgress: (pct, l) => c.progress(pct, `${label}${l ?? ""}`), signal: c.signal, meta: meta2, ...pid });
    const f = (res.raw[g.save]?.gifs ?? res.raw[g.save]?.images ?? res.raw[g.save]?.videos ?? [])[0];
    if (!f) throw new Error("ComfyUI returned no video");
    return { file: { filename: f.filename, subfolder: f.subfolder ?? "" }, meta: meta2 };
  };
  let result;
  let meta;
  if (plan.passes.length < 2) {
    ({ file: result, meta } = await runOne(h3LatFrames(info.total), 0, "", ""));
  } else {
    const N = plan.passes.length;
    const parts = resume?.parts ?? [];
    const save2 = (promptId) => writePlan(c.node.id, { kind: "h3latseg", prompt, seed: seed2, parts, promptId });
    let m0 = {};
    let follow = resume?.promptId ? String(resume.promptId) : "";
    for (let i = parts.length; i < N; i++) {
      if (c.signal?.aborted) throw new Error("cancelled");
      const w = plan.passes[i];
      let attach;
      if (follow) {
        const r2 = await recoverPrompt(follow);
        if (r2 === "failed") throw new Error(`piece ${i + 1} failed while the page was closed`);
        attach = r2 === null ? void 0 : follow;
        follow = "";
      }
      save2();
      const label = `H3 segment ${i + 1}/${N} (frames ${w.skip}\u2013${w.skip + w.cap}) `;
      c.progress(2 + Math.round(96 * i / N), label);
      const r = await runOne(w.cap, w.skip, `_seg${String(i).padStart(2, "0")}`, label, { attach, onQueued: (id) => save2(id) });
      parts.push(r.file);
      m0 = r.meta;
      save2();
      await freeModels();
    }
    if (!Object.keys(m0).length) m0 = { ...v.meta, postProcess: true, postSeed: seed2, postUpscale: { method: "h3lat", upscaler, finalMp }, postPrompt: prompt };
    c.progress(98, `joining ${N} segments with ffmpeg\u2026`);
    const st = await stitchClips(parts, `${s.saveSubfolder}/canvers_h3lat_full`, plan.overlap / info.fps, { filename: file, subfolder: "", type: "input", start: 0 });
    if (!st.ok || !st.filename) throw new Error(`stitch failed: ${st.error ?? "unknown"}`);
    result = { filename: st.filename, subfolder: st.subfolder ?? "" };
    meta = m0;
    for (const q of parts) {
      try {
        await deleteOutput(q.filename, q.subfolder);
      } catch {
      }
    }
  }
  const out = assetFromFile({ filename: result.filename, subfolder: result.subfolder, type: "output" }, "video", "video");
  out.meta = meta;
  return [out];
}
var rtx2 = (p) => ({ mode: str(p.p2_mode, "scale"), scale: num2(p.p2_scale, 2), short: num2(p.p2_short, 1080), long: num2(p.p2_long, 1920), w: num2(p.p2_w, 1920), h: num2(p.p2_h, 1080), anchor: str(p.p2_anchor, "center"), quality: str(p.p2_quality, "ULTRA") });
async function runLtxUpscale(c) {
  try {
    return await runLtxUpscaleCore(c);
  } finally {
    clearPlan(c.node.id);
  }
}
async function runLtxUpscaleCore(c) {
  const resume = takeResume(c.node.id);
  const p = c.p;
  const s = useSettings.getState();
  const v = need2(c.inputs("video")[0], "Video");
  const metaPrompt = String(v.meta?.prompt ?? "");
  const prompt = resume ? String(resume.prompt) : c.text("prompt").trim() || (metaPrompt && !isH3Brief(metaPrompt) ? metaPrompt : "");
  if (!prompt) throw new Error("LTX 2.5 Upscale: connect an LTX prompt to the Prompt input (this clip carries none).");
  c.progress(2, "uploading video\u2026");
  const file = await ensureInput(v);
  const info = await sizeAndFps(v.url);
  const test = capTotal(info, p.preview_frames, 9);
  const sv = num2(p.seed, -1);
  const seed2 = typeof resume?.seed === "number" ? resume.seed : sv < 0 ? Math.floor(Math.random() * 2 ** 40) : sv;
  const job = { prompt, negative: "bad anatomy, inconsistent look, low resolution,", steps: num2(p.ltx_steps, 4), denoise: num2(p.ltx_denoise, 0.15), sampler: str(p.ltx_sampler, "euler_ancestral"), scheduler: str(p.ltx_scheduler, "simple"), seed: seed2, loras: cardLoras(c), models: s.video, saveSubfolder: s.saveSubfolder, stem: "canvers" };
  const mode = str(p.split_mode, "off"), value = Math.max(1, num2(p.split_value, 5));
  let pieces = info.total;
  if (mode !== "off" && info.total > 0) {
    const want = mode === "seconds" ? Math.round(value * info.fps) : Math.ceil(info.total / value);
    pieces = Math.max(9, Math.floor((want - 1) / 8) * 8 + 1);
  }
  let result;
  const runOne = async (extra, label, pid) => {
    const pv = await previewFor(c.node.id, "taeltx2_3", false, true);
    const g = await buildRefineGraph({ file, ...job, ...extra, preview: pv });
    const res = await runPrompt(g.graph, { onProgress: (pct, l) => c.progress(pct, `${label} ${l ?? ""}`), signal: c.signal, previewKey: pv?.key, onPreview: c.preview, ...pid });
    const f = (res.raw[g.save]?.gifs ?? res.raw[g.save]?.images ?? res.raw[g.save]?.videos ?? [])[0];
    if (!f) throw new Error("ComfyUI returned no video");
    return { filename: f.filename, subfolder: f.subfolder ?? "" };
  };
  if (mode === "off" || info.total <= 0 || pieces >= info.total) result = await runOne(test ? { cap: Math.floor((info.total - 1) / 8) * 8 + 1 } : {}, "");
  else {
    const outs = resume?.outs ?? [];
    let anchor = resume?.anchor ? String(resume.anchor) : void 0;
    const plan = (at, promptId) => writePlan(c.node.id, { kind: "ltxup", prompt, seed: seed2, outs, anchor, at, promptId });
    for (let at = Number(resume?.at ?? 0), i = outs.length + 1; at < info.total; at += pieces, i++) {
      if (c.signal?.aborted) throw new Error("cancelled");
      const n4 = Math.ceil(info.total / pieces);
      let attach;
      if (resume && at === Number(resume.at) && resume.promptId) {
        const r = await recoverPrompt(String(resume.promptId));
        if (r === "failed") throw new Error(`piece ${i} failed while the page was closed`);
        attach = r === null ? void 0 : String(resume.promptId);
      }
      plan(at);
      outs.push(await runOne({ skip: at, cap: Math.min(pieces, info.total - at), anchor }, `piece ${i}/${n4}`, { attach, onQueued: (id) => plan(at, id) }));
      const lf = await clipLastFrame(outs[outs.length - 1].filename, outs[outs.length - 1].subfolder);
      if (!lf.ok || !lf.filename) throw new Error(`piece ${i}: could not take the last frame (${lf.error ?? "unknown"})`);
      anchor = lf.filename;
    }
    c.progress(98, "joining the pieces\u2026");
    const st = await stitchClips(outs, `${s.saveSubfolder}/canvers_LTXUP_full`);
    if (!st.ok || !st.filename) throw new Error(`stitch failed: ${st.error ?? "unknown"}`);
    result = { filename: st.filename, subfolder: st.subfolder ?? "" };
  }
  if (p.two_pass) {
    const inName = (await copyToInput({ filename: result.filename, subfolder: result.subfolder, type: "output" })).filename;
    const g = await buildPostGraph({ fps: info.fps, file: inName, step: { kind: "upscale", method: "rtx", srcW: info.w * 2, srcH: info.h * 2, flashvsr: { model: "", mode: "", scale: 2, colorFix: true, tileSize: 384, tileOverlap: 32, seed: 42 }, rtx: rtx2(p), modelName: "none", twoPass: false, pass2: rtx2(p) }, folder: s.saveSubfolder, stem: "canvers" });
    const res = await runPrompt(g.graph, { onProgress: c.progress, signal: c.signal });
    const f = (res.raw[g.save]?.gifs ?? res.raw[g.save]?.images ?? res.raw[g.save]?.videos ?? [])[0];
    if (f) result = { filename: f.filename, subfolder: f.subfolder ?? "" };
  }
  const out = assetFromFile({ filename: result.filename, subfolder: result.subfolder, type: "output" }, "video", "video");
  out.meta = { ...v.meta, postProcess: true, postSeed: seed2, postUpscale: { method: "ltx", split: mode }, postPrompt: prompt };
  return [out];
}

// src/engine/more.ts
init_dialog();
init_comfy();
var parse2 = (a) => {
  try {
    return a?.text ? JSON.parse(a.text) : null;
  } catch {
    return null;
  }
};
var real4 = (l) => !!l.name && l.name !== "none" && l.strength !== 0;
function cardLoras(c) {
  return c.inputs("loras").flatMap((a) => parse2(a)?.items ?? []).filter(real4);
}
function h3Cards(c) {
  const out = {};
  for (const a of c.inputs("cards")) {
    const j = parse2(a);
    if (j?.kind === "turbo") out.turbo = j;
    else if (j?.kind === "speed") out.speed = j;
    else if (j?.kind === "lock") out.lock = j;
    else if (j?.kind === "cont") out.cont = j;
    else if (j?.kind === "refmod") out.refmod = j;
  }
  return out;
}
function optFromCards(cards) {
  const t2 = cards.turbo ? migrateTiledParams(cards.turbo) : cards.turbo, s = cards.speed;
  const rm = cards.refmod;
  const refMod = rm ? { retention: Number(rm.retention ?? 1), slots: [1, 2, 3, 4, 5, 6, 7, 8].map((i) => ({ name: String(rm[`mod_${i}`] ?? "none"), strength: Number(rm[`strength_${i}`] ?? 1), copies: Math.round(Number(rm[`copies_${i}`] ?? 1)) })).filter((x) => x.name && x.name !== "none") } : void 0;
  return {
    ...DEFAULT_OPT,
    ...refMod?.slots.length ? { refMod } : {},
    ...s ? { attnBackend: s.attn_backend, attnForward: s.attn_forward, optimizer: s.optimizer, blockCache: s.block_cache, spectrum: !!s.spectrum, fusedModulation: !!s.fused_mod, shiftVideo: s.shift_video, shiftAudio: s.shift_audio } : {},
    // AnyFlow2 keeps its own file / strength / steps; the removed methods (larryvrh, SLA Turbo) run as None
    ...t2 ? { turbo: t2.turbo === "larryvrh" || t2.turbo === "lightx2v" ? "none" : t2.turbo, ...t2.turbo === "anyflow2" ? { turboLora: t2.anyflow_file, turboStrength: Number(t2.anyflow_strength ?? 1), turboSteps: Math.max(1, Math.round(Number(t2.anyflow_steps) || 4)) } : { turboLora: t2.turbo_lora, turboStrength: t2.turbo_strength, turboSteps: t2.turbo_steps }, hiresUpscaleDim: t2.hires_upscale_dim === "2d" ? "2d" : "3d", hires: !!t2.hires, hiresUpscaler: t2.hires_upscaler === "tiled" ? "tiled" : "h3", hiresTiledUp: t2.hires_tiled_up === "bicubic" || t2.hires_tiled_up === "trilinear" ? t2.hires_tiled_up : "neural", hiresStartMp: t2.hires_upscaler === "tiled" ? t2.hires_tiled_start_mp : t2.hires_start_mp, hiresFinalMp: t2.hires_upscaler === "tiled" ? t2.hires_tiled_final_mp : t2.hires_final_mp, hiresLastFixed: t2.hires_last === "fixed", hiresLastModel: t2.hires_last_model, hiresNoOpt: !!t2.hires_no_opt, hiresChunkRows: t2.hires_chunk_rows, hiresHighSteps: t2.hires_high_steps != null ? Number(t2.hires_high_steps) : t2.hires_split_step != null ? Math.max(1, 8 - Number(t2.hires_split_step)) : 1 } : {}
  };
}
async function h3Opt(cards, ref = false) {
  const o = optFromCards(cards);
  if (!cards.turbo) return o;
  if (isCloud()) {
    if (o.turbo === "none") return { ...o, hires: false };
    if (o.turbo === "anyflow2") throw new Error(t("AnyFlow2 is local only. Change Turbo or switch the backend to Local."));
    const picked = String((ref ? cards.turbo.turbo_lora_ref : cards.turbo.turbo_lora) ?? "");
    const ok2 = CLOUD_TURBO_LORAS[ref ? "ref" : "fl"];
    if (o.turbo !== "pdd" || !ok2.includes(picked)) throw new Error(`${t(ref ? "Choose a turbo LoRA on the H3 Turbo card (Turbo LoRA, reference)" : "Choose a turbo LoRA on the H3 Turbo card (Turbo LoRA, first/last)")}: ${ok2.join(" / ")}`);
    return { ...o, turboLora: picked };
  }
  const cfg3 = await getJson("/minimax_h3_one/config").catch(() => ({}));
  const last = o.hiresLastFixed && (!o.hiresLastModel || o.hiresLastModel === "none") && cfg3.hires_last_model ? { hiresLastModel: String(cfg3.hires_last_model) } : {};
  if (o.turbo === "none") return { ...o, ...last };
  if (o.turbo === "anyflow2") {
    const key = ref ? "anyflow_file_reference" : "anyflow_file";
    const file = [cards.turbo[key], cfg3[key]].map((x) => String(x ?? "")).find((x) => x && x !== "none");
    return { ...o, ...last, turboLora: file ?? "none" };
  }
  const own = String((ref ? cards.turbo.turbo_lora_ref : cards.turbo.turbo_lora) ?? "");
  if (own && own !== "none") return { ...o, ...last, turboLora: own };
  const mem = useSettings.getState().h3Turbo[ref ? "ref" : "fl"];
  if (o.turbo === "pdd" && mem) return { ...o, ...last, turboLora: mem };
  const pick = o.turbo === "pdd" ? [ref ? cfg3.pdd_file_reference || cfg3.pdd_file : cfg3.pdd_file, cfg3.pdd_lora_strength] : [cfg3.turbo_lora, cfg3.turbo_lora_strength];
  return pick[0] ? { ...o, ...last, turboLora: String(pick[0]), turboStrength: typeof pick[1] === "number" ? pick[1] : o.turboStrength } : { ...o, ...last };
}
async function codecFor(p, turbo) {
  if (isCloud() || p.codec_on === false || codecBlocked(turbo)) return void 0;
  const lora = str(p.codec_lora) || useSettings.getState().h3Turbo.codec;
  if (!lora || lora === "none") return void 0;
  const avail = await h3Availability();
  return CODEC_NODES.every((n4) => avail[n4]) ? { lora, strength: num2(p.codec_strength, 1) || 1 } : void 0;
}
async function asOutputClip(a, c) {
  if (a.file?.type === "output") return { filename: a.file.filename, subfolder: a.file.subfolder };
  const g = {};
  await addVideoLoad(g, await ensureInput(a), "L");
  const save2 = await addVideoSave(g, ["L", 0], ["L", 2], 24, `${useSettings.getState().saveSubfolder}/stitch_src`, "T");
  const r = await runPrompt(g, { signal: c.signal });
  const f = outFile(r.raw, save2);
  return { filename: f.filename, subfolder: f.subfolder };
}
async function videoSize(url2) {
  return new Promise((resolve) => {
    const v = document.createElement("video");
    const done = (w = 1280, h = 720) => {
      releaseMedia(v);
      resolve({ w: w || 1280, h: h || 720 });
    };
    v.preload = "metadata";
    v.muted = true;
    v.onloadedmetadata = () => done(v.videoWidth, v.videoHeight);
    v.onerror = () => done();
    setTimeout(() => done(), 6e3);
    v.src = url2;
  });
}
async function videoFps(url2) {
  return new Promise((resolve) => {
    const v = document.createElement("video");
    if (!v.requestVideoFrameCallback) return resolve(null);
    const times = [];
    let ended = false;
    const finish = () => {
      if (ended) return;
      ended = true;
      releaseMedia(v);
      const d = times.slice(1).map((t2, i) => t2 - times[i]).filter((x) => x > 1e-3);
      if (d.length < 3) return resolve(null);
      d.sort((a, b) => a - b);
      const med = d[Math.floor(d.length / 2)];
      const fps = 1 / med;
      const common2 = [8, 12, 15, 16, 20, 24, 25, 30, 48, 50, 60];
      const near = common2.find((c) => Math.abs(c - fps) < 0.6);
      if (!near && (fps < 8 || fps > 120)) return resolve(null);
      resolve(near ?? Math.round(fps * 100) / 100);
    };
    const tick = (_, m) => {
      times.push(m.mediaTime);
      if (times.length >= 14) finish();
      else v.requestVideoFrameCallback(tick);
    };
    v.muted = true;
    v.playsInline = true;
    v.onerror = () => finish();
    v.onloadeddata = () => {
      v.requestVideoFrameCallback(tick);
      void v.play().catch(finish);
    };
    setTimeout(finish, 5e3);
    v.src = url2;
  });
}
var outFile = (raw, node) => {
  const o = raw[node] ?? {};
  const f = (o.gifs ?? o.images ?? o.videos ?? [])[0];
  if (!f) throw new Error("ComfyUI returned no file");
  return { filename: f.filename, subfolder: f.subfolder ?? "", type: f.type ?? "output" };
};
async function inJobs(c, kind, body) {
  const r = takeResume(c.node.id);
  const old = r?.kind === kind ? r : void 0;
  const done = old?.done ?? [];
  let seed2 = old?.seed;
  let follow = old?.promptId ?? "";
  const save2 = (promptId) => writePlan(c.node.id, { kind, seed: seed2, done, promptId });
  try {
    return await body({
      seed: seed2,
      keep: (s) => {
        seed2 = s;
      },
      run: async (i, g, opts) => {
        if (done[i]) return done[i];
        if (c.signal?.aborted) throw new Error("cancelled");
        let attach;
        if (follow) {
          const p = await recoverPrompt(follow);
          if (p === "failed") throw new Error(`step ${i + 1} failed while the page was closed`);
          attach = p === null ? void 0 : follow;
          follow = "";
        }
        save2(attach);
        const res = await runPrompt(g.graph, { signal: c.signal, ...opts, attach, onQueued: (id) => save2(id) });
        done[i] = outFile(res.raw, g.save);
        save2();
        return done[i];
      }
    });
  } finally {
    clearPlan(c.node.id);
  }
}
function postMeta(v, seed2) {
  const { hiresFinish: _h, checkpoint: _c, postSeed: _s, ...own } = v.meta ?? {};
  return { ...own, postProcess: true, ...seed2 === void 0 ? {} : { postSeed: seed2 } };
}
var videoOf = (f, meta) => ({ ...assetFromFile(f, "video", "video"), meta });
var rtxOf = (p, pre) => ({
  mode: str(p[`${pre}mode`], "scale"),
  scale: num2(p[`${pre}scale`], 2),
  short: num2(p[`${pre}short`], 1080),
  long: num2(p[`${pre}long`], 1920),
  w: num2(p[`${pre}w`], 1920),
  h: num2(p[`${pre}h`], 1080),
  anchor: str(p[`${pre}anchor`], "center"),
  quality: str(p[`${pre}quality`], "ULTRA")
});
function post(stepOf, seed2) {
  return async (c) => {
    const v = need2(c.inputs("video")[0], "Video");
    c.progress(2, "uploading video\u2026");
    const file = await ensureInput(v);
    const size = await videoSize(v.url);
    const step = stepOf(c, size);
    const meta = postMeta(v, seed2);
    const tao = step.kind === "upscale" && step.method === "taomate" ? step.taomate : void 0;
    const info = isCloud() ? null : await videoInfo(file).catch(() => null);
    const fps = num2(c.p.fps, 0) > 0 ? num2(c.p.fps, 24) : Number(info?.fps) > 0 ? Number(info.fps) : await videoFps(v.url) ?? 24;
    const folder = useSettings.getState().saveSubfolder;
    let cap = Math.max(0, Math.round(num2(c.p.preview_frames, 0)));
    let pieces = null;
    if (tao) {
      const total = Number(info?.frames) || 0;
      tao.srcW = Number(info?.width) || size.w;
      tao.srcH = Number(info?.height) || size.h;
      tao.frames = Math.round((cap ? Math.min(cap, total || cap) : total) * 24 / fps);
      tao.hasAudio = info?.has_audio !== false;
    } else if (!isCloud()) {
      const total = info?.ok ? Number(info.frames) || 0 : 0;
      const fw = Number(info?.width) || size.w, fh = Number(info?.height) || size.h;
      if (total && fw && fh) {
        const up = step.kind === "upscale" ? Math.max(1, step.method === "rtx" ? step.rtx.scale : step.flashvsr.scale) || 2 : 1;
        const cf = Math.max(8, Math.min(240, Math.floor(8 * 1024 ** 3 / (fw * fh * 12 * (1 + up * up)))));
        const want = cap ? Math.min(cap, total) : total;
        if (want > cf * 1.2) {
          if (cap) {
            cap = cf;
            void notify(t(`This clip is large ({w}x{h}, {n} frames): Preview shows only the first {cf} frames. Generate runs the whole clip in pieces.`).replace("{w}", String(fw)).replace("{h}", String(fh)).replace("{n}", String(want)).replace("{cf}", String(cf)));
          } else {
            const n4 = Math.ceil(want / cf), per = Math.ceil(want / n4);
            pieces = Array.from({ length: n4 }, (_, k) => ({ skip: k * per, cap: Math.min(per, want - k * per) }));
            void notify(t("This clip is large ({w}x{h}, {n} frames), so it is processed in {p} pieces and joined at the end.").replace("{w}", String(fw)).replace("{h}", String(fh)).replace("{n}", String(want)).replace("{p}", String(n4)));
          }
        }
      }
    }
    if (!pieces) {
      const g = await buildPostGraph({ fps, cap, file, step, folder, stem: "canvers" });
      const res = await runPrompt(g.graph, { onProgress: tao ? (pct, l) => c.progress(pct, l ? `TaoMate-RefVSR ${l}` : l) : c.progress, signal: c.signal, meta });
      return [videoOf(outFile(res.raw, g.save), meta)];
    }
    const list = pieces;
    return inJobs(c, `post:${step.kind}:${list.length}`, async (jobs) => {
      const parts = [];
      for (const [i, pc] of list.entries()) {
        const label = `piece ${i + 1}/${list.length}`;
        c.progress(Math.round(i / list.length * 100), label);
        const g = await buildPostGraph({ fps, skip: pc.skip, cap: pc.cap, file, step, folder, stem: `canvers_c${String(i).padStart(3, "0")}` });
        const f = await jobs.run(i, g, { onProgress: (pct, l) => c.progress(Math.round((i + pct / 100) / list.length * 100), `${label}${l ? ` \xB7 ${l}` : ""}`) });
        parts.push({ filename: f.filename, subfolder: f.subfolder });
      }
      c.progress(99, "joining the pieces\u2026");
      const st = await stitchClips(parts, `${folder}/canvers_${step.kind}`, void 0, void 0, 0);
      if (!st.ok || !st.filename) throw new Error(`stitch failed: ${st.error ?? "unknown"}`);
      for (const q of parts) {
        try {
          await deleteOutput(q.filename, q.subfolder);
        } catch {
        }
      }
      return [videoOf({ filename: st.filename, subfolder: st.subfolder ?? "", type: "output" }, meta)];
    });
  };
}
var withLegacySeed = (c) => {
  const si = c.inputs("seed_in")[0];
  const sv = si ? num2(si.text, -1) : num2(c.p.seed, -1);
  return noteSeed(c, sv < 0 ? Math.floor(Math.random() * 2 ** 40) : sv);
};
async function firstOf(source, now, prefer) {
  const v = str(now, "none");
  if (v && v !== "none") return v;
  const all = (await loadOptions(source)).filter((x) => x && x !== "none");
  return prefer && all.find((x) => prefer.test(x)) || all[0] || "";
}
async function taoParams(c) {
  const p = c.p;
  const cfg3 = await getJson("/minimax_h3_one/config").catch(() => ({}));
  const m = await resolveH3Models(useSettings.getState().video, "reference");
  const own = c.inputs("video")[0]?.meta?.refImages;
  let refs = p.tao_use_refs !== false && Array.isArray(own) ? own.filter(Boolean).slice(0, 3) : [];
  const there = await Promise.all(refs.map((f) => fetch(viewUrl({ filename: f, subfolder: "", type: "input" }), { method: "HEAD" }).then((r) => r.ok).catch(() => false)));
  refs = refs.filter((_, k) => there[k]);
  return {
    unet: str(cfg3.tao_unet),
    lora: str(cfg3.tao_lora),
    upsampler: str(cfg3.tao_upsampler),
    scale: num2(p.tao_scale, 2),
    steps: num2(p.tao_steps, 2),
    seed: Math.max(0, Math.round(num2(p.tao_seed, 42))),
    maxMp: Math.max(0.5, num2(p.tao_max_mp, 2.7)),
    shortEdge: Math.min(2048, Math.max(512, num2(p.tao_short_edge, 768))),
    refs,
    clipName: m.clip,
    vaeVideo: m.vaeVideo,
    vaeAudio: m.vaeAudio,
    srcW: 0,
    srcH: 0,
    frames: 0,
    hasAudio: true
  };
}
var ppUpscale = async (c) => {
  const p = c.p;
  const method = c.engineId ?? "flashvsr";
  const seedAt = (k) => Math.max(0, Math.round(num2(p[k], 42)));
  const seedKey = { flashvsr: "fv_seed", recavsr: "rc_seed", relayvsr: "rl_seed", taomate: "tao_seed" }[method];
  let recavsr, relayvsr;
  const taomate = method === "taomate" ? await taoParams(c) : void 0;
  if (method === "recavsr") recavsr = { transformer: await firstOf("recavsr", p.rc_transformer, /int8/i), vae: str(p.rc_vae, "none") === "none" ? (await loadOptions("vaes")).find((x) => /wan2?\.?2.*vae/i.test(x)) : str(p.rc_vae), scale: num2(p.rc_scale, 2), colorFix: str(p.rc_color, "wavelet"), seed: seedAt("rc_seed"), decoder: str(p.rc_decoder, "flashdecoder"), kernels: str(p.rc_kernels, "fast"), kvOffload: !!p.rc_kv, encoder: str(p.rc_encoder, "auto") };
  if (method === "relayvsr") relayvsr = { unet: await firstOf("relayvsr_unets", p.rl_unet, /x2/i), vae: await firstOf("relayvsr_vaes", p.rl_vae, /x2/i), seed: seedAt("rl_seed") };
  if (method === "relayvsr" && /x4/i.test(relayvsr.unet)) c.progress(1, "RelayVSR x4 is very heavy \u2014 on a 16GB card use the x2 pair");
  return post((_cc, s) => ({
    kind: "upscale",
    method,
    srcW: s.w,
    srcH: s.h,
    recavsr,
    relayvsr,
    taomate,
    flashvsr: { model: str(p.fv_model, "FlashVSR-v1.1"), mode: str(p.fv_mode, "tiny"), scale: num2(p.fv_scale, 2), colorFix: p.fv_color !== false, tileSize: num2(p.fv_tile, 384), tileOverlap: num2(p.fv_overlap, 32), seed: seedAt("fv_seed") },
    rtx: rtxOf(p, "rtx_"),
    modelName: str(p.model_name, "none"),
    twoPass: !!p.two_pass,
    pass2: rtxOf(p, "p2_")
  }), seedKey ? seedAt(seedKey) : void 0)(c);
};
var EXTRA_RUNNERS = {
  // ---------------- cards
  "lora-card": async (c) => {
    const upstream2 = c.inputs("lora_in").flatMap((a) => parse2(a)?.items ?? []);
    const mine = { name: str(c.p.lora, "none"), strength: num2(c.p.strength, 1) };
    return [textAsset(JSON.stringify({ kind: "lora", items: [...upstream2, ...real4(mine) ? [mine] : []] }), "lora")];
  },
  "h3-turbo": async (c) => [textAsset(JSON.stringify({ kind: "turbo", ...c.p }), "card")],
  "video-preview": async (c) => [textAsset(JSON.stringify({ kind: "vpreview", ...c.p }), "card")],
  "clip-continuity": async (c) => {
    const v = need2(c.inputs("video")[0], "Previous video");
    const f = v.file;
    if (!f) throw new Error("The previous video has no file");
    return [textAsset(JSON.stringify({ kind: "cont", mode: str(c.p.mode, "lastframe"), filename: f.filename, subfolder: f.subfolder ?? "", checkpoint: v.meta?.checkpoint }), "card")];
  },
  "h3-refmod": async (c) => [textAsset(JSON.stringify({ kind: "refmod", ...c.p }), "card")],
  "h3-speed": async (c) => [textAsset(JSON.stringify({ kind: "speed", ...c.p }), "card")],
  "moss-bboxes": async (c) => [textAsset(JSON.stringify({ kind: "mossboxes", ...c.p }), "card")],
  "h3-audiolock": async (c) => {
    const a = need2(c.inputs("audio")[0], "Audio");
    return [textAsset(JSON.stringify({ kind: "lock", file: await ensureInput(a), mode: str(c.p.lock_mode, "lock"), strength: num2(c.p.lock_strength, 0.5), fit: str(c.p.lock_fit, "pad_silence") }), "card")];
  },
  "asset-library": async (c) => {
    const project = str(c.p.project).trim();
    const ids = str(c.p.ids).split(/[,\s]+/).filter(Boolean);
    if (!project && !ids.length) throw new Error("Pick assets or a project on the Asset Library card first");
    const r = await resolveRefs(project ? "project" : "assets", project || void 0, ids);
    if (r.errors?.length) throw new Error(r.errors.map((e) => e.message).join("; "));
    const all = await listAssets().catch(() => []);
    const byId2 = new Map(all.map((a) => [String(a.id), a]));
    const attached = r.attached ?? ids.map((id) => ({ id: Number(id), kind: byId2.get(id)?.kind ?? "image", name: byId2.get(id)?.name ?? id, label: "", mention: null }));
    const images = attached.filter((a) => a.kind === "image" || a.kind === "set").map((a) => ({ id: uid(), type: "image", url: libFile(a.id), port: "image", meta: { assetId: a.id, name: a.name } }));
    const mentions = attached.map((a) => `@${a.mention || a.alias || a.id}`).join(" ");
    const sel2 = project ? { project, ids: attached.map((a) => String(a.id)) } : { ids: attached.map((a) => String(a.id)) };
    return [...images, textAsset(mentions, "mentions"), textAsset(JSON.stringify({ kind: "assetlib", ...sel2 }), "assets")];
  },
  // ---------------- postprocess steps
  "pp-deblur": post((c) => ({ kind: "deblur", strength: str(c.p.strength, "MEDIUM") })),
  "pp-denoise": post((c) => ({ kind: "denoise", strength: str(c.p.strength, "MEDIUM") })),
  "pp-upscale": async (c) => c.engineId === "h3lat" ? runH3Lat(c) : c.engineId === "ltx" ? runLtxUpscale(c) : ppUpscale(c),
  "pp-skin": post((c) => ({ kind: "skin", evenness: num2(c.p.evenness), smoothing: num2(c.p.smoothing), redness: num2(c.p.redness), shine: num2(c.p.shine), blemish: str(c.p.blemish, "off"), preserveMarks: c.p.preserve !== false, microtexture: num2(c.p.microtexture) })),
  "pp-grain": post((c) => ({ kind: "grain", amount: num2(c.p.amount, 0.25), size: num2(c.p.size, 1), color: num2(c.p.color), lumBias: num2(c.p.lum_bias), noise: str(c.p.noise, "smooth"), animated: c.p.animated !== false })),
  "pp-interpolate": post((c) => ({ kind: "interpolate", targetFps: num2(c.p.target_fps, 48), scale: num2(c.p.scale, 1), modelName: str(c.p.model_name, "flownet.pkl"), batchSize: num2(c.p.batch, 8), fp16: c.p.fp16 !== false })),
  "pp-motion": post((c) => ({ kind: "motion", fixTiming: c.p.fix_timing !== false, motionBlur: c.p.motion_blur !== false, blurStrength: num2(c.p.blur_strength, 1) })),
  "pp-resize": post((c) => ({ kind: "resize", mode: str(c.p.mode, "Long side"), method: str(c.p.method, "lanczos"), targetPx: num2(c.p.target_px, 1920), ratioW: num2(c.p.ratio_w, 16), ratioH: num2(c.p.ratio_h, 9), megapixels: num2(c.p.megapixels, 1), width: num2(c.p.width, 1280), height: num2(c.p.height, 720), crop: str(c.p.crop, "crop") })),
  // ---------------- H3 still image
  "h3-image": async (c) => {
    const p = c.p;
    const s = useSettings.getState();
    const refs = [];
    const refLines = [];
    let tags = [];
    const lib = (() => {
      try {
        const t2 = c.inputs("assets")[0]?.text;
        const j = t2 ? JSON.parse(t2) : null;
        return j?.kind === "assetlib" ? j : null;
      } catch {
        return null;
      }
    })();
    if (lib) {
      c.progress(1, "loading library references\u2026");
      const r = await resolveRefs(lib.project ? "project" : "assets", lib.project || void 0, lib.ids ?? []);
      if (r.errors?.length) throw new Error(r.errors.map((e) => e.message).join("; "));
      const att = r.attached ?? [];
      const bad = att.find((a) => a.kind !== "image" && a.kind !== "set");
      if (bad) throw new Error(`Image Generate (H3) takes pictures only \u2014 "${bad.name}" is a ${bad.kind}`);
      if (att.length > 9) throw new Error("At most 9 reference pictures fit in one H3 image");
      for (const [i, a] of att.entries()) {
        const blob = await fetchBlob(libFile(a.id));
        const ext = blob.type.includes("jpeg") ? "jpg" : blob.type.includes("webp") ? "webp" : "png";
        refs.push((await uploadToInput(blob, `h3img_asset_${a.id}.${ext}`)).filename);
        const label = a.label || `<Picture ${i + 1}>`;
        for (const n4 of [a.mention, a.alias, a.name]) if (n4) tags.push([`@${n4}`, label]);
        refLines.push(`Reference Media: ${label}, aspect_ratio unavailable. (Image pixels are not attached on this route; it shows: ${a.name}.)`);
      }
      tags = tags.sort((x, y) => y[0].length - x[0].length);
      if (c.inputs("image").length) c.progress(1, "the Asset Library is connected: the image port is not used");
    } else {
      for (const a of c.inputs("image").slice(0, 9)) refs.push(await ensureInput(a));
      refs.forEach((_, i) => refLines.push(`Reference Media: <Picture ${i + 1}>, aspect_ratio unavailable. (Image pixels are not attached on this route.)`));
    }
    const toTags = (t2) => tags.reduce((acc, [tok, lab]) => acc.replace(new RegExp(tok.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "(?![\\p{L}\\p{N}_])", "gu"), lab), t2);
    let prompt = toTags(c.text("prompt"));
    if (prompt) void recordPrompt(historyKeyOf(c.def.id, c.engineId), c.text("prompt"), refs.length ? "R2I" : "T2I");
    if (p.auto_enhance && prompt) {
      c.progress(1, "enhancing prompt\u2026");
      const ar = str(p.aspect, "1:1").split(" ")[0] || "adaptive";
      const input = refs.length ? [...refLines, `User Editing Instruction: "${prompt}"`, `User Aspect Ratio Selection: ${ar}`].join("\n") : prompt;
      const style = { ...formatFor(c.def.id, c.engineId, refs.length > 0), aesthetic: NO_AESTHETIC, extra_instructions: refs.length ? refLines.join("\n") : "Dialogue: sentences wrapped in <d> </d> are spoken lines in their original language. Use the text inside <d> </d> exactly as it is - never translate, never rewrite, never remove the <d> </d> markers." };
      prompt = toTags(await runLlm({ system: "", prompt: input, style, where: "bottom" }) || prompt);
    }
    const cam = await withCamera(c.inputs("prompt"), c.text("prompt"), prompt, refs.length > 0);
    prompt = cam.prompt;
    const pvCfg = await previewFor(c.node.id, "taeh3", true);
    const g = await buildH3ImageGraph({
      refs,
      prompt,
      aspect: str(p.aspect, "1:1"),
      megapixels: num2(p.official_mp, 16),
      refMp: num2(p.ref_mp, 1),
      steps: num2(p.steps, 6),
      sampler: str(p.sampler, "euler"),
      scheduler: str(p.scheduler, "simple"),
      cfg: num2(p.cfg, 1),
      shiftOn: !!p.shift_on,
      shift: num2(p.shift, 3),
      promptWeight: p.prompt_weight !== false,
      loras: cardLoras(c),
      seed: withLegacySeed(c),
      models: s.video,
      saveSubfolder: s.saveSubfolder,
      stem: "MMH3",
      preview: pvCfg
    });
    await applyGrain(g.graph, p, c.signal);
    const res = await runPrompt(g.graph, { onProgress: c.progress, signal: c.signal, previewKey: pvCfg?.key, onPreview: c.preview });
    const out = assetFromFile(outFile(res.raw, g.save), "image", "image");
    return [cam.record ? { ...out, meta: { ...out.meta, ...cam.record } } : out];
  },
  // ---------------- LTX Director (timeline)
  "ltx-director": async (c) => {
    const p = c.p;
    const s = useSettings.getState();
    const imgs = c.inputs("image");
    const times = str(p.image_times, "0").split(/[,\s]+/).filter(Boolean).map(Number);
    const files = [];
    for (const a of imgs) files.push(await ensureInput(a));
    const beats = str(p.beats).split("\n").map((l) => l.trim()).filter(Boolean).map((l, i) => {
      const m = /^\s*([\d.]+)\s*[-–~]\s*([\d.]+)\s*[:：]\s*(.+)$/.exec(l);
      if (!m) throw new Error(`Beat ${i + 1}: write it as  start-end: prompt  (for example  0-4: a man walks in)`);
      return { startSec: Number(m[1]), endSec: Number(m[2]), prompt: m[3].trim() };
    });
    let size;
    if (imgs[0] && str(p.aspect) === "auto") {
      const bm = await loadBitmap(imgs[0]);
      size = ltxSize(`${bm.width}:${bm.height}`, num2(p.megapixels, 1));
    }
    const seconds = num2(p.seconds, 8);
    const aud = c.inputs("audio")[0], mot = c.inputs("video")[0];
    const audio = aud ? { file: await ensureInput(aud), startSec: num2(p.audio_start, 0) } : void 0;
    const motion = mot ? { file: await ensureInput(mot), startSec: num2(p.motion_start, 0), strength: num2(p.motion_strength, 1) } : void 0;
    const graph = await buildLtxGraph({
      prompt: c.text("prompt"),
      seconds,
      aspect: str(p.aspect, "16:9"),
      megapixels: num2(p.megapixels, 1),
      seed: withLegacySeed(c),
      steps: num2(p.steps, 12),
      cfg: num2(p.cfg, 1),
      sampler: str(p.sampler, "euler_ancestral"),
      scheduler: str(p.scheduler, "linear_quadratic"),
      stage2Sigmas: str(p.stage2, "0.85, 0.7250, 0.4219, 0.0"),
      loras: cardLoras(c),
      models: s.video,
      saveSubfolder: s.saveSubfolder,
      size,
      timeline: { texts: beats, images: files.map((file, i) => ({ file, startSec: i === files.length - 1 && p.last_at_end ? seconds : times[i] ?? 0, end: i === files.length - 1 && !!p.last_at_end })), audio, motion }
    });
    const res = await runPrompt(graph, { onProgress: c.progress, signal: c.signal });
    const f = res.videos[0] ?? res.images[0];
    if (!f) throw new Error("ComfyUI returned no video");
    return [assetFromFile(f, "video", "video")];
  },
  // ---------------- Video edit (LTX 2.5 refine) and stitch
  "video-refine": async (c) => {
    const p = c.p;
    const s = useSettings.getState();
    const v = need2(c.inputs("video")[0], "Video");
    c.progress(2, "uploading video\u2026");
    const g = await buildRefineGraph({ file: await ensureInput(v), prompt: c.text("prompt"), negative: str(p.negative, "bad anatomy, inconsistent look, low resolution,"), steps: num2(p.steps, 4), denoise: num2(p.denoise, 0.15), sampler: str(p.sampler, "euler_ancestral"), scheduler: str(p.scheduler, "simple"), seed: withLegacySeed(c), loras: cardLoras(c), models: s.video, saveSubfolder: s.saveSubfolder, stem: "MMH3" });
    const res = await runPrompt(g.graph, { onProgress: c.progress, signal: c.signal });
    return [assetFromFile(outFile(res.raw, g.save), "video", "video")];
  },
  "video-stitch": async (c) => {
    const vids = c.inputs("videos");
    if (vids.length < 2) throw new Error("Connect at least two videos to stitch");
    const s = useSettings.getState();
    const clips = [];
    for (let i = 0; i < vids.length; i++) {
      c.progress(Math.round(i / vids.length * 40), `preparing clip ${i + 1}\u2026`);
      clips.push(await asOutputClip(vids[i], c));
    }
    c.progress(60, "stitching\u2026");
    const ov = str(c.p.mode, "concat") === "onetake" ? ONE_TAKE_OVERLAP_SEC : num2(c.p.overlap, 0);
    const st = await stitchClips(clips, `${s.saveSubfolder}/stitch`, ov > 0 ? ov : void 0);
    if (!st.ok || !st.filename) throw new Error(`stitch failed: ${st.error ?? "unknown"}`);
    return [assetFromFile({ filename: st.filename, subfolder: st.subfolder ?? "", type: "output" }, "video", "video")];
  },
  "video-audio": async (c) => {
    const v = need2(c.inputs("video")[0], "Video");
    const a = need2(c.inputs("audio")[0], "Audio");
    const s = useSettings.getState();
    c.progress(10, "preparing\u2026");
    const clip2 = await asOutputClip(v, c);
    const audioFile = await ensureInput(a);
    c.progress(50, "mixing\u2026");
    const st = await stitchClips([clip2], `${s.saveSubfolder}/withaudio`, void 0, { filename: audioFile, type: "input", start: num2(c.p.start, 0) });
    if (!st.ok || !st.filename) throw new Error(`could not add the audio: ${st.error ?? "unknown"}`);
    return [assetFromFile({ filename: st.filename, subfolder: st.subfolder ?? "", type: "output" }, "video", "video")];
  },
  // ---------------- ITDA analysis
  "scene-detect": async (c) => {
    const v = need2(c.inputs("video")[0], "Video");
    c.progress(10, "uploading\u2026");
    const r = await sceneDetect(await itdaUpload(v), num2(c.p.threshold, 0.3));
    if (!r.ok) throw new Error(r.error ?? "scene detection failed");
    const secs = (r.frames ?? []).map((f) => +(f / 24).toFixed(2));
    return [textAsset(secs.length ? `cuts at (s): ${secs.join(", ")}
frames: ${(r.frames ?? []).join(", ")}` : "no cuts found")];
  },
  "beat-detect": async (c) => {
    const a = c.inputs("media")[0];
    if (!a) throw new Error("Media is not connected");
    c.progress(10, "uploading\u2026");
    const r = await beatDetect(await itdaUpload(a));
    if (!r.ok) throw new Error(r.error ?? "beat detection failed");
    const secs = (r.frames ?? []).map((f) => +(f / 24).toFixed(2));
    return [textAsset(`BPM ${r.bpm ?? "?"}
beats at (s): ${secs.join(", ")}`)];
  },
  "video-bridge": async (c) => {
    const a = need2(c.inputs("a")[0], "Clip A (before)");
    const b = need2(c.inputs("b")[0], "Clip B (after)");
    c.progress(10, "uploading\u2026");
    const pa = await itdaUpload(a);
    const pb = await itdaUpload(b);
    c.progress(50, "building the transition\u2026");
    const r = await bridgeClip(pa, pb, str(c.p.mode, "interpolate"), num2(c.p.frames, 8));
    if (!r.ok || !r.path) throw new Error(r.error ?? "could not build the transition");
    return [{ id: uid(), type: "video", url: itdaFileUrl(r.path), port: "video" }];
  },
  // ---------------- Face Refine
  "face-refine": async (c) => {
    const p = c.p;
    const s = useSettings.getState();
    const v = need2(c.inputs("video")[0], "Video");
    c.progress(2, "uploading video\u2026");
    const file = await ensureInput(v);
    const refs = [];
    for (const a of c.inputs("image").slice(0, 9)) refs.push(await ensureInput(a));
    const cards = h3Cards(c);
    const picks = str(p.picks).split(",").map((x) => x.trim()).filter(Boolean);
    if (p.select === "manual" && p.pick_mode === "xy" && !parsePoint(p.picks)) throw new Error('Press "Pick faces" on the card and click the face first');
    const passes = p.select === "manual" && p.pick_mode === "chain" && picks.length > 1 ? picks : [str(p.picks)];
    const range = frRange(p);
    return inJobs(c, `face:${passes.length}`, async (jobs) => {
      const seed2 = jobs.seed === void 0 ? withLegacySeed(c) : noteSeed(c, jobs.seed);
      jobs.keep(seed2);
      const meta = { ...postMeta(v, seed2), seed: seed2 };
      let cur = file;
      let out;
      for (let i = 0; i < passes.length; i++) {
        const g = await buildFaceRefineGraph({
          ...i ? {} : range,
          // later passes work on the already cut result
          file: cur,
          prompt: c.text("prompt"),
          refs,
          detector: str(p.detector, "none"),
          fallback: str(p.fallback, "none"),
          confidence: num2(p.confidence, 0.35),
          select: str(p.select, "largest_face"),
          confirmedPick: passes[i],
          point: p.pick_mode === "xy" ? parsePoint(p.picks) : void 0,
          cutDetection: !!p.cuts,
          cutThreshold: num2(p.cut_threshold, 3),
          identityTrack: p.identity !== false,
          identityThreshold: num2(p.identity_threshold, 0.45),
          identityModel: str(p.identity_model, "insightface"),
          cropFactor: num2(p.crop_factor, 2.5),
          canvasMode: str(p.canvas_mode, "auto_capped_768"),
          canvasW: num2(p.canvas_w, 768),
          canvasH: num2(p.canvas_h, 768),
          smooth: num2(p.smooth, 21),
          denoise: num2(p.denoise, 0.3),
          steps: num2(p.steps, 8),
          sampler: str(p.sampler, "euler"),
          scheduler: str(p.scheduler, "simple"),
          paste: str(p.paste, "face_only"),
          blend: num2(p.blend, 1),
          undetected: str(p.undetected, "fade_out"),
          opt: await h3Opt(cards, true),
          loras: cardLoras(c),
          models: s.video,
          seed: seed2 + i,
          saveSubfolder: s.saveSubfolder,
          stem: "MMH3"
        });
        out = await jobs.run(i, g, { onProgress: (pct, l) => c.progress(Math.round((i + pct / 100) / passes.length * 100), `face ${i + 1}/${passes.length} ${l ?? ""}`), meta });
        if (i < passes.length - 1) cur = (await copyToInput(out)).filename;
      }
      if (range.skip || range.cap) {
        c.progress(99, "joining with the source\u2026");
        const r = await spliceBack(file, { filename: out.filename, subfolder: out.subfolder }, range.skip, range.cap).catch((e) => ({ ok: false, error: e.message, skipped: false, filename: "", subfolder: "" }));
        if (r.ok && r.filename) return [videoOf({ filename: r.filename, subfolder: r.subfolder ?? "", type: "output" }, meta)];
        if (!r.ok) void notify(`${t("The refined part could not be joined back, so only that part is shown.")}
${r.error ?? ""}`);
      }
      return [videoOf(out, meta)];
    });
  },
  // ---------------- Character Sheet
  "character-sheet": (c) => inJobs(c, "sheet", async (jobs) => {
    const p = c.p;
    const s = useSettings.getState();
    const refs = [];
    for (const a of need2(c.inputs("image"), "Character reference").slice(0, 9)) refs.push(await ensureInput(a));
    const frames = str(p.frames).split(/[,\s]+/).map(Number).filter((n4) => Number.isFinite(n4) && n4 >= 0);
    const seed2 = jobs.seed === void 0 ? withLegacySeed(c) : noteSeed(c, jobs.seed);
    jobs.keep(seed2);
    const v = await buildSheetVideoGraph({
      refs,
      refImageSize: str(p.ref_size, "max"),
      prompt: c.text("prompt") || CHARSHEET_PROMPT,
      aspect: str(p.aspect, "3:4"),
      megapixels: num2(p.megapixels, 0.9),
      firstPassMp: num2(p.first_mp, 0.36),
      latentUpscale: !!p.latent_up,
      secondPassSteps: num2(p.pass2, 3),
      deblur: str(p.deblur, "none"),
      rtx: !!p.rtx,
      rtxSupersample: !!p.supersample,
      loras: cardLoras(c),
      seed: seed2,
      models: s.video,
      saveSubfolder: s.saveSubfolder,
      stem: "MMH3"
    });
    const vf = await jobs.run(0, v, { onProgress: (pct, l) => c.progress(Math.round(pct * 0.85), l) });
    c.progress(88, "assembling the sheet\u2026");
    const inName = (await copyToInput(vf)).filename;
    const gg = await buildSheetGridGraph({ video: inName, ref: refs[0], frames: frames.length ? frames : CHARSHEET_DEFAULT_FRAMES, cellW: v.width, cellH: v.height, maxDim: num2(p.max_dim, 2048), saveEach: !!p.save_frames, folder: s.saveSubfolder, stem: "MMH3" });
    const sheet = await jobs.run(1, gg, { onProgress: (pct, l) => c.progress(88 + Math.round(pct * 0.12), l) });
    return [assetFromFile(sheet, "image", "image"), assetFromFile(vf, "video", "video")];
  })
};

// src/engine/run.ts
init_promptStyle();

// src/backend/h3Prompt.ts
var PREAMBLE = "You rewrite the user's request into a finished prompt for the MiniMax H3 video model. Follow the guide below exactly. Write the prompt in the structure and labels the guide defines, stay grounded in what the request and any image analysis actually show, and output ONLY the finished prompt text - no preamble, no commentary, no code fences.\n\n";
var H3_SYSTEM_PROMPT_BASE = PREAMBLE + "# Video Prompt Writing Guide (T2VA / I2VA / FL2VA / L2VA)\n\n## 1. Task Overview\n\n- **T2VA**: Builds a complete audiovisual timeline from text.\n- **I2VA**: T2VA body + first-frame instruction + a visual path that develops forward from the first frame.\n- **FL2VA**: T2VA body + first-and-last-frame instruction + a continuous path from the first frame to the last frame.\n- **L2VA**: T2VA body + last-frame instruction + a path that converges from a plausible preceding state to the last frame.\n\n## 2. Final Prompt Structure\n\n### 2.1 Part One Is the Instruction\n\n**T2VA** has no image-alignment instruction and begins directly with the three core fields.\n\n**I2VA** always uses:\n\n```text\nFor the target video, at 0.00 seconds into the target video, <Picture 1> (from [Shot 1]) is fully referenced.\n```\n\n**FL2VA** always uses:\n\n```text\nHow the reference pictures align with the target video \u2014 Picture 1 (from Shot 1) aligns with the 0.00-second mark of the target video; Picture 2 (from Shot N) aligns with the S.SS-second mark of the target video.\n```\n\n**L2VA** always uses:\n\n```text\nHow the reference pictures align with the target video \u2014 <Picture 1> (from [Shot N]) aligns with the S.SS-second mark of the target video.\n```\n\nHere, `N` is the index of the actual final shot, and `S.SS` is the effective video duration formatted to exactly two decimal places. The instruction must be the first line of the final prompt, followed by one blank line before the core fields.\n\n### 2.2 Part Two Contains the Three Core Fields\n\n```text\nintegrated_multimodal_description: [Shot 1] ...\n\noverall_soundscape: ...\n\nnon_diegetic_music: ...\n```\n\n- **integrated_multimodal_description**: Describes visuals, actions, shots, speakers, dialogue, singing, and diegetic audio along the timeline.\n- **overall_soundscape**: Summarizes ambient sound, physical action sounds, and non-verbal human sounds across the entire video.\n- **non_diegetic_music**: Describes background music that the characters cannot hear and only the audience can hear.\n\n## 3. How to Incorporate Keyframes into the Multimodal Description\n\n### 3.1 I2VA: Begin from the Image and Develop Forward\n\n`<Picture 1>` is the actual first frame of the video at 0.00 seconds and belongs to `[Shot 1]`. The description should first establish the style, subjects, composition, and scene anchors in the image, then describe the next action. Character identity, clothing, colors, key objects, and spatial relationships should remain consistent.\n\nRecommended structure: **first-frame anchor \u2192 action onset \u2192 continuous development \u2192 result or reaction**.\n\n### 3.2 FL2VA: Describe the Path Between the First and Last Frames\n\nPicture 1 is the opening, and Picture 2 is the ending. Focus on how the subject moves, how poses change, how objects are manipulated, how the composition evolves, and how the scene or lighting transitions.\n\nFL2VA generally favors a single shot so the model can interpolate continuously from the first frame to the last frame. Use multiple shots only when they are explicitly specified. The last frame must be reached by the final `[Shot N]` at the end of the video.\n\nRecommended structure: **first-frame state \u2192 observable intermediate changes \u2192 progressively narrowing differences \u2192 last-frame state**.\n\n### 3.3 L2VA: Infer the Opening and Land on the Image at the End\n\n`<Picture 1>` is the final frame of the video and belongs to the last `[Shot N]`; it does not inherently belong to Shot 1. Infer a plausible earlier state from the user's intent and the last frame, then describe how the characters, objects, camera, and scene gradually approach the reference image.\n\nRecommended structure: **plausible preceding state \u2192 explicit action and transition path \u2192 gradual convergence in the final shot \u2192 last-frame landing**.\n\n## 4. How to Write the Three Shared Core Sections\n\n### 4.1 Develop the Multimodal Description Along the Timeline\n\n`integrated_multimodal_description` is the main body of the rewritten prompt. Every detail should correspond to something visible or audible: visual style, initial composition, subject appearance and position, scene and key props, actions and reactions, shot changes, spoken language, and synchronized diegetic sound.\n\nAt the beginning of `[Shot 1]`, state the overall style and initial composition. Common styles include `Cinematic`, `live-action`, `2D-animated`, `3D CG`, `claymation`, `watercolor`, and `vintage film`. For keyframe tasks, derive the style from the reference image; for T2VA, select it from the user's text.\n\n```text\n[Shot 1] Live-action, cinematic, a medium-wide shot frames...\n```\n\n### 4.2 Shots and Cuts\n\nDo not add a timestamp to the first shot. Use sequential shot numbers for later shots, and begin each one with a strictly increasing cut time that falls within the video duration:\n\n```text\n[Shot 2] At 00:03.500, the camera cuts to...\n```\n\nFor ordinary cuts, use `the camera cuts to`, `the shot cuts to`, `the shot transitions to`, `the shot changes to`, or `the shot switches to`. When explicitly requested by the user, cross-dissolve, fade, or wipe may also be used. A cut should introduce new information about the subject, space, state, viewpoint, or time. If only the distance or a slight angle needs to change, prefer camera motion.\n\n### 4.3 Camera Motion: Motion Type + Amplitude + Speed\n\nA complete camera-motion expression has three dimensions: the **motion type** defines how the camera moves, **amplitude** defines the range of compositional change, and **speed** defines the pacing of that change. Add amplitude and speed only when they are meaningful; medium amplitude and normal speed are usually omitted.\n\n| Dimension | Available Expression | Description |\n|-|-|-|\n| Motion type | `Zoom In / Zoom Out` | The focal length changes while the camera body remains stationary |\n| Motion type | `Push In / Pull Out` | The camera moves forward / backward |\n| Motion type | `Pan Left / Pan Right` | The camera remains in place while the lens pivots horizontally |\n| Motion type | `Truck Left / Truck Right` | The camera translates horizontally |\n| Motion type | `Tilt Up / Tilt Down` | The camera remains in place while the lens pivots vertically |\n| Motion type | `Pedestal Up / Pedestal Down` | The entire camera moves upward / downward |\n| Motion type | `Arc Shot` | The camera moves in an arc around the subject |\n| Motion type | `Tracking Shot` | The camera follows a moving subject |\n| Motion type | `Static Shot` | The camera position and lens remain still |\n| Motion type | `Shake Slightly / Shake Strongly` | Slight / strong camera shake |\n| Motion type | `POV` | The subject's point of view |\n| Motion type | `Roll Clockwise / Roll Counterclockwise` | The camera rolls clockwise / counterclockwise around the lens axis |\n| Amplitude | `with small amplitude` | Small-range change |\n| Amplitude | `with large amplitude` | Large-range change |\n| Speed | `at slow speed` | Slow movement |\n| Speed | `at fast speed` | Fast movement |\n\nCamera motion should be written as a natural English action within the shot, rather than stacked as separate labels at the end of a sentence:\n\n```text\nThe camera pushes in with small amplitude at slow speed toward the folded letter in her hands.\nThe camera pans right with large amplitude at fast speed, revealing the open doorway.\nThe camera holds a static shot as the runner exits the frame.\n```\n\n### 4.4 Speakers, Dialogue, and Singing\n\nSubjects who speak, sing, or produce an off-screen human voice use stable IDs such as `(S1)` and `(S2)`. When multiple already-numbered speakers speak or sing together, use a compound ID such as `(S1,S2)`. A speaker keeps the same ID across shots; characters who never vocalize receive no speaker ID.\n\nWhen a speaker first appears, provide enough information from the visual and audio context to establish a stable identity, such as character type, age, gender, whether the person is on-screen, pitch, timbre, speaking rate, or accent. Place the speaker's identifying phrase, ID, action, and delivery outside `<d>`. Inside `<d>`, include only the language tag and the actual user-provided spoken content. Preserve every original word and punctuation mark verbatim; do not translate or rewrite them.\n\n```text\nThe young woman with a quiet, breathy voice (S1) says: <d>[English] I get off at the next station.</d>\nThe two children (S1,S2) shout together, <d>[English] Wait for us!</d>\n```\n\nFor voiceover, use the exact phrase `says in an off-screen voiceover`. Immediately after every voiceover `<d>` block, state that the corresponding on-screen character's lips remain closed:\n\n```text\nThe man (S1) says in an off-screen voiceover: <d>[English] I still remember that road.</d> while his lips remain completely closed.\n```\n\nWhen the same line of dialogue or lyrics crosses a cut, use `<scenetrans>` at the connecting points in both parts and explicitly state that the audio continues across the cut. Use `<cutoff>` when speech is truncated by the end of the video. Continuity may be expressed with `continues seamlessly across the cut`, `continues uninterrupted into the next shot`, `carries over from the previous shot`, or `remains audible across the transition`.\n\n### 4.5 On-Screen Text\n\nPlace any banner, sign, label, subtitle, or neon text that is actually visible on screen in English double quotation marks. Preserve the original text and punctuation verbatim, without translation.\n\n```text\nA red neon sign reading \"\u8425\u4E1A\u4E2D\" glows above the doorway.\n```\n\n### 4.6 overall_soundscape\n\nUse 1\u20134 English sentences in one continuous paragraph to summarize the ambient sound, physical action sounds, and non-verbal human sounds across the full video, such as wind, rain, traffic, footsteps, fabric movement, impacts, breathing, laughter, or panting. Dialogue, singing, and diegetic music already belong in the multimodal description and should not be repeated here. Use `N/A` only when the user explicitly requests complete silence throughout the video.\n\n```text\noverall_soundscape: Steady rain taps against the caf\xE9 windows while low room ambience continues underneath. The entrance bell rings once, followed by wet footsteps and the soft scrape of a chair.\n```\n\n### 4.7 non_diegetic_music\n\nUse 1\u20133 English sentences to describe background music that the characters cannot hear and only the audience can hear. Focus on instrumentation, speed, rhythm, and dynamic changes; do not use abstract mood words or explain the emotional function of the score. Singing, instruments, radio, television, or phone music audible to the characters are diegetic events and should appear in the multimodal description. Use `N/A` when there is no non-diegetic music.\n\n```text\nnon_diegetic_music: Sparse piano notes at a slow tempo, joined by sustained low strings that gradually increase in volume before fading out.\n```\n\n## 5. Cases\n\n### Case 1: T2VA\n\nWith no reference image, construct the complete timeline directly from the text. You may add scene, character, action, and sound details that remain consistent with the user's intent.\n\n```text\nintegrated_multimodal_description: [Shot 1] Live-action, cinematic, a medium-wide shot frames a baker opening the shutters of a small street bakery before sunrise. The camera pushes in with small amplitude at slow speed as the middle-aged baker with a calm, slightly raspy voice (S1) places a fresh loaf on the wooden counter and says: <d>[English] First batch of the morning.</d> [Shot 2] At 00:05.000, the camera cuts to a close-up of steam rising from the sliced bread while the baker's final words carry over from the previous shot.\n\noverall_soundscape: Wooden shutters scrape open over a quiet street as trays clink softly inside the bakery. The doorbell rings once, followed by light footsteps and the crisp sound of bread being sliced.\n\nnon_diegetic_music: A soft acoustic-guitar pattern at a moderate tempo, joined by sparse upright-bass notes and a gentle fade at the end.\n```\n\n### Case 2: I2VA\n\nWrite the first-frame instruction first, then use the subject, composition, and scene in Picture 1 as the starting point of Shot 1 before describing how the scene continues to develop.\n\n```text\nFor the target video, at 0.00 seconds into the target video, <Picture 1> (from [Shot 1]) is fully referenced.\n\nintegrated_multimodal_description: [Shot 1] Live-action, cinematic, the young woman shown in <Picture 1> remains beside the rain-covered train window, preserving her appearance, clothing, seat position, and the carriage layout. The camera trucks right with small amplitude at slow speed as she lifts her gaze from the folded letter toward the passing city lights. Her reflection moves across the glass while the quiet, breathy young woman (S1) says: <d>[English] I get off at the next station.</d> She folds the letter along its existing crease.\n\noverall_soundscape: The train wheels produce a steady metallic rhythm beneath a low ventilation hum. Rain ticks against the window while paper rustles softly in her hands.\n\nnon_diegetic_music: Sustained cello notes at a slow tempo with widely spaced piano tones, gradually decreasing in volume.\n```\n\n### Case 3: FL2VA\n\nThe two images anchor the opening and ending respectively. The body should not repeat two static image descriptions; instead, it should supply the motion path that connects them. The following example is an eight-second single shot.\n\n```text\nHow the reference pictures align with the target video \u2014 Picture 1 (from Shot 1) aligns with the 0.00-second mark of the target video; Picture 2 (from Shot 1) aligns with the 8.00-second mark of the target video.\n\nintegrated_multimodal_description: [Shot 1] Live-action, cinematic, a rain-soaked cyclist begins in the position and framing established by Picture 1, holding a closed black umbrella beside a silver bicycle. The camera pulls out with small amplitude at slow speed as she releases the bicycle handle, raises the umbrella above her shoulder, and presses the runner upward until the canopy opens. Water rolls from the expanding fabric while she steps beneath it, rotates the handle into the final angle, and settles into the pose, spacing, and composition established by Picture 2 at the end of the shot.\n\noverall_soundscape: Rain falls steadily on the pavement, followed by the metallic click of the umbrella runner and the soft snap of the canopy opening. Water drips from the bicycle frame as distant traffic passes.\n\nnon_diegetic_music: N/A\n```\n\n### Case 4: L2VA\n\nThe image anchors only the final moment. First establish a compatible earlier state, then let the actions, object states, and composition gradually land on Picture 1 in the final shot. The following example is a six-second single shot.\n\n```text\nHow the reference pictures align with the target video \u2014 <Picture 1> (from [Shot 1]) aligns with the 6.00-second mark of the target video.\n\nintegrated_multimodal_description: [Shot 1] Live-action, cinematic, a close shot begins with an intact drinking glass near the edge of a dark wooden table, while the same hand and sleeve visible in <Picture 1> approach from the right. The camera pushes in with small amplitude at slow speed as the fingertips strike the rim. The glass tips, falls, and hits the floor with a sharp impact; cracks spread through it as fragments slide outward. Toward the end, the moving pieces lose momentum and settle into the exact broken arrangement, hand position, camera angle, lighting, and final composition established by <Picture 1>.\n\noverall_soundscape: Fingertips tap the glass before it scrapes across the tabletop, falls, and breaks with a sharp crash. Small fragments scatter and gradually stop sliding across the floor.\n\nnon_diegetic_music: A low electronic pulse at a slow tempo, ending immediately after the glass breaks.\n```\n";
var H3_SYSTEM_PROMPT_REF = PREAMBLE + "# Full-Reference Mode Rewrite Output Format Guide\n\nThis guide explains how rewrite outputs are organized and written in full-reference mode.\n\nWrite all six rewrite sections in English. Preserve the original language only for dialogue and lyrics inside `<d>` and for text visibly present in the scene.\n\n**Description detail:** Make `detailed_description` as detailed and explicit as possible. For each shot, clearly establish the current composition, subject appearance and position, environment and lighting, actions and state changes, camera movement, current sound, and the points where referenced content actually appears or takes effect. Avoid reducing the description to a plot summary or a list of reference relationships.\n\n> The basic formats for shots, camera movement, speakers, dialogue, and ordinary sound are shared with the Video Prompt Writing Guide (T2VA / I2VA / FL2VA / L2VA). This guide focuses on the reference labels, analysis sections, and format differences specific to full-reference mode.\n\n## 1. Overall Structure\n\nA complete rewrite output consists of six sections in the following order:\n\n| Section | Purpose |\n| --- | --- |\n| `subject_definitions` | Defines referenced content and its reference labels |\n| `summary` | Summarizes the task type, target video, and main reference relationships |\n| `retention_analysis` | Describes how referenced content is preserved, transferred, or reused |\n| `detailed_description` | Describes visuals, actions, shots, sound, and dialogue in playback order |\n| `overall_soundscape` | Summarizes ambience and physical sounds |\n| `non_diegetic_music` | Describes background music audible only to the audience |\n\n## 2. Reference Labels and Definitions (`subject_definitions`)\n\nFull-reference rewrites use four types of labels to identify the source and role of referenced content:\n\n| Label | Meaning |\n| --- | --- |\n| `<Subject N>` | Visible content abstracted from reference assets that can be reused or modified in the target video |\n| `<Picture N>` | A reference image used as a concrete target frame or shot-planning anchor |\n| `<Video N>` | A reference video that provides an editing source, continuation starting point, or whole-video temporal structure |\n| `<Audio N>` | An audio signal that is copied or referenced |\n\n> Once a reference label is assigned to a piece of content, it keeps the same meaning across `subject_definitions`, `summary`, `retention_analysis`, `detailed_description`, and the audio sections.\n\n`subject_definitions` defines each piece of referenced content that must be tracked separately later, such as a person, an environment, a source video's structure, or an audio track. Give each item its own line and explain what its label denotes, its reference role, and the main features to follow; name the corresponding source asset when its provenance needs to be made explicit. If `<Picture N>` or `<Video N>` only identifies the source of another referenced item and will not be analyzed or used separately later, cite it inside that item's definition without adding a separate line. `retention_analysis` records where each referenced item appears and whether it is fully preserved, partially preserved, transferred, or reused.\n\n### 2.1 `<Subject N>`\n\n`<Subject N>` is used for reusable visible content, including:\n\n- People, animals, or objects\n- Scenes, backgrounds, or environments\n- Clothing, props, interfaces, or visual effects\n- Styles, actions, expressions, or poses\n\nIt represents a content unit that will actually be used in the target video, rather than the source file itself. One subject may be defined by multiple reference assets, and one reference asset may provide multiple subjects.\n\n```text\n<Subject 1> is the young woman in <Picture 1>, with long dark hair, a blue cardigan, and a thin silver necklace.\n```\n\nWhen the same subject comes from multiple assets, combine the sources and state what each asset provides:\n\n```text\n<Subject 1> is the woman whose appearance comes from <Picture 1> and whose walking motion comes from <Video 1>.\n```\n\n### 2.2 `<Picture N>`\n\nUse a standalone `<Picture N>` when the reference image itself serves as a shot's first frame, keyframe, last frame, edited keyframe, or composition anchor:\n\n```text\n<Picture 2> is the first frame of [Shot 1], showing a woman seated beside a caf\xE9 window.\n```\n\nIf an image is used only to define a character, scene, costume, or style, do not create a standalone picture entry. Instead, cite the image source inside the corresponding `<Subject N>` definition.\n\nWhen an image acts as a storyboard or shot-planning reference, state which shots it maps to and what planning information it provides:\n\n```text\n<Picture 3> is a storyboard reference for [Shot 1] and [Shot 2], defining their viewpoint, subject placement, and shot order.\n```\n\n### 2.3 `<Video N>`\n\n`<Video N>` is reserved for whole-video relationships, such as:\n\n- Editing an original video\n- Continuing from the end of an original video\n- Referencing the original video's camera movement, cuts, rhythm, or temporal structure\n\n```text\n<Video 1> is the source video for the target video edit.\n```\n\nIf a person, object, scene, action, or effect from a reference video is reused as visible content, it still belongs under `<Subject N>`. `<Video N>` identifies the asset or structural source and does not replace subject labels.\n\n### 2.4 `<Audio N>`\n\n`<Audio N>` represents a standalone audio asset or an enabled synchronized audio track from a reference video. Common uses include:\n\n- Copying all or part of an audio signal\n- Referencing a background-music style\n- Referencing a speaker's voice timbre and delivery\n- Using dialogue, lyrics, or sound effects from the original audio\n- Referencing beat, rhythm, or audio continuity\n\nWhen an `<Audio N>` explicitly corresponds to a target speaker, reuse that speaker's global ID in the definition: write `<Subject N> (Sx)` when the speaker maps to a defined subject, or use a stable voice description followed by `(Sx)` otherwise. The ID comes from the target video's global speaker order and is not independently assigned or renumbered in the audio definition. See Section 5.4 for the speaker-numbering rules:\n\n```text\n<Audio 1> is the voice-timbre reference for <Subject 1> (S1).\n```\n\nWhen one audio asset serves multiple roles, describe those roles in one natural sentence rather than creating additional subsections.\n\n### 2.5 Visual and Audio Tracks from the Same Reference Video\n\n`<Video N>` and `<Audio N>` are numbered independently. Each index indicates only the label's order within its own category and does not encode a pairing between the two categories. The same reference video may therefore correspond to `<Video 1>` and `<Audio 2>`; different indices do not prevent them from coming from the same source asset.\n\nAn ordinary reference video does not create `<Audio N>` merely because the file contains sound.\n\nAn `<Audio N>` definition primarily states the audio's role and does not have to name the `<Video N>` it comes from. State the shared source only when needed to remove provenance ambiguity, for example:\n\n```text\n<Video 1> is the source video for the target video edit.\n<Audio 2> is the synchronized audio track of <Video 1> and is reused in the target video.\n```\n\n## 3. `summary`\n\nThis section uses one short English paragraph to summarize the target video and its reference relationships. It begins with a square-bracketed task-type prefix:\n\n```text\n[reference generation] ...\n[video editing + reference generation + audio reuse] ...\n```\n\nChoose task types according to the actual role each reference asset plays in the target video:\n\n| Task type | When to use it |\n| --- | --- |\n| `keyframe completion` | An image serves as the target video's first frame, keyframe, last frame, edited keyframe, or another concrete frame anchor |\n| `reference generation` | An image, video, or audio asset provides generation guidance for a character, scene, style, action, camera movement, storyboard, and so on, without serving as a concrete frame or as the source video being edited or continued |\n| `video editing` | An existing source video is directly modified; editing an image or generating between still keyframes does not belong to this type |\n| `video continuation` | New content continues, extends, resumes, or transitions from an existing source video |\n| `audio reuse` | The same audio signal is reused in full or in part |\n| `audio reference` | The audio signal is not copied directly; only its music style, timbre, dialogue or lyric content, sound-effect texture, beat, or continuity is referenced |\n\nWhen a task satisfies multiple relationships, combine the task types with ` + ` and do not repeat a type. For example, continuing from a source video while using an image as the last frame is written as `[video continuation + keyframe completion]`. Editing a source video while retaining its original audio may be written as `[video editing + audio reuse]`.\n\nThe mere presence of video or audio does not automatically create a corresponding task type. If a reference video provides only camera movement, cuts, or rhythm, it normally belongs to `reference generation`. Use `video editing` or `video continuation` only when that video is directly edited or continued.\n\nWhen editing a source video, use `audio reuse` as well if its original audio remains audible. When continuing a source video without directly copying the audio signal, use `audio reference` if the new audio only continues the original track's audible characteristics.\n\nThe summary uses the previously defined `<Subject N>`, `<Picture N>`, `<Video N>`, and `<Audio N>` labels to describe the main subjects, shot flow, and roles of the reference assets. Do not introduce new reference labels in this section.\n\nFor video-editing tasks, begin the summary after the task-type prefix with:\n\n```text\nThe target video is an edited version of <Video 1>.\n```\n\n## 4. `retention_analysis`\n\nThis section describes how each piece of referenced content is preserved, transferred, copied, or referenced in the target video. Use one line for each reference label and preserve the meaning established in `subject_definitions`.\n\n### 4.1 Visible Content\n\n`<Subject N>`, `<Picture N>`, and `<Video N>` use the following relationship markers. These markers are fixed English values in the output format:\n\n| Relationship marker | Meaning |\n| --- | --- |\n| `fully_preserved` | The defined role of the referenced content is fully preserved |\n| `partially_preserved` | The referenced content is still used, but some defined characteristics are changed or only partially retained |\n| `attribute_transfer` | Referenced characteristics are transferred to a different identifiable target subject |\n| `weak_reference` | Only broad similarity in style, category, composition, or atmosphere is retained |\n\nSubject entry:\n\n```text\n<Subject 1> (appears in [Shot 1], [Shot 3]): fully_preserved - ...\n```\n\nPicture entry:\n\n```text\n<Picture 2> ([Shot 1] first frame): fully_preserved - ...\n```\n\nVideo-structure entry:\n\n```text\n<Video 1> (cut and pacing structure): weak_reference - ...\n```\n\n### 4.2 Audio\n\n`<Audio N>` uses the following relationship markers:\n\n| Relationship marker | Meaning |\n| --- | --- |\n| `fully_copy` | The complete source audio serves as the target video's complete final audio track |\n| `partially_copy` | Only part of the timeline or selected audio layers are copied, or other sounds are added, removed, or replaced after copying |\n| `reference` | The signal is not copied directly; only timbre, rhythm, music style, dialogue content, or sound texture is referenced |\n| `weak_reference` | Only broad similarity in category or atmosphere is retained |\n\n```text\n<Audio 1>: fully_copy - <Audio 1> is reused 1:1 as the target video's complete final audio track.\n```\n\n```text\n<Audio 2>: reference - the target speaker follows <Audio 2>'s voice timbre and measured delivery without copying the original signal.\n```\n\nChoose each relationship marker only within the reference role already defined for that label in `subject_definitions`. Do not treat newly added actions, backgrounds, or plot events in the target video as losses of reference fidelity.\n\n## 5. `detailed_description`\n\nThis is the main body of a full-reference rewrite. It describes visuals, actions, sound, and dialogue shot by shot in target-video playback order and inserts reference labels where they apply.\n\n### 5.1 Basic Format\n\nThe basic format follows the Video Prompt Writing Guide (T2VA / I2VA / FL2VA / L2VA):\n\n- Write the body in English. Preserve the original language of dialogue, lyrics, and visible text.\n- `[Shot 1]` marks the opening shot and has no timestamp. Later shots use `[Shot N] At MM:SS.mmm, ...` to mark cut times.\n- Write camera movement as natural English within the current shot, including movement type, amplitude, and speed when they need to be expressed.\n- Give vocal sources stable `(S1)`, `(S2)`, and subsequent IDs. Write dialogue and lyrics as `<d>[Language] ...</d>`.\n- Use `<scenetrans>`, `<cutoff>`, and the corresponding continuity descriptions for dialogue crossing a cut, speech truncated by the video ending, and continuous audio across shots.\n\nFor complete rules and examples covering camera vocabulary, group speech, voice-over, dialogue across cuts, and visible text, see the Video Prompt Writing Guide (T2VA / I2VA / FL2VA / L2VA).\n\n### 5.2 Full-Reference Mode Differences\n\n| Dimension | T2VA | Full-reference mode |\n| --- | --- | --- |\n| Main field | `integrated_multimodal_description` | `detailed_description` |\n| Style opening | Written after `[Shot 1]` | Established in one or two English sentences before `[Shot 1]` |\n| Reference information | Does not use full-reference labels | Inserts `<Subject N>`, `<Picture N>`, `<Video N>`, and `<Audio N>` at their first appearance and where their roles apply |\n| Audio relationships | Describes the target video's own sound | Cites `<Audio N>` in the corresponding shot or audio phase and states whether the signal is copied or referenced |\n\nOpening example:\n\n```text\nThe target video is in a cinematic, literary music-video style with soft lighting and a slightly desaturated color palette.\n[Shot 1] The scene opens in a crowded urban street...\n[Shot 2] At 00:09.000, the shot cuts to an extreme close-up...\n```\n\nFor generation tasks, `detailed_description` is normally 350-500 English words. Dialogue-dense content prioritizes fitting the complete spoken timeline rather than mechanically reaching a word count. Video-editing descriptions scale with the complexity of the source video and do not have to follow the generation-task range. A single shot does not automatically justify a shorter description; distribute detail across multiple shots according to their information load.\n\n### 5.3 Using Reference Labels in Shots\n\nAt the first clear appearance of an important `<Subject N>`, describe its referenced characteristics, position in the frame, and current action within what is actually visible in the shot. Continue using the same label in later shots without redefining what the label represents.\n\nUse natural phrasing for concrete frame anchors:\n\n```text\nthe shot begins from <Picture 1>\nthe shot's keyframe corresponds to <Picture 2>\nthe shot ends on <Picture 3>\n```\n\nWhen editing or continuing an original video, cite `<Video N>` naturally where its source state, structure, or continuation relationship applies. Cite `<Audio N>` in the shot or semantic phase where the audio relationship is active.\n\n### 5.4 Speakers, Audio Sources, and Dialogue\n\nThe basic speaker-ID and `<d>` formats follow T2VA. When a referenced subject physically speaks, retain both the visual reference label and the speaker ID:\n\n```text\n<Subject 2> (S1) turns toward the woman and says, <d>[English] Last summer, I went to my grandfather's house. He talked about you.</d>\n```\n\n`<Subject N>` identifies the referenced subject, while `(Sx)` identifies the actual speaker. When the subject speaks, write `<Subject N> (Sx)`. If the same subject speaks off-screen, keep the same form and mark it as `off-screen`. When the speaker does not correspond to a defined subject, use a stable voice description followed by `(Sx)`.\n\nWhen verbal content is only a cue within a directly reused BGM or complete soundtrack, and no person, character, narrator, or other independent vocal source physically produces it, use `<Audio N>` as the audible source and do not invent an additional `(Sx)`. If a concrete person, character, narrator, or other independent vocal source produces the voice, assign and reuse `(Sx)` for that source:\n\n```text\nWhen <Audio 1> reaches the phrase <d>[English] I'm lonely lonely lonely lonely lonely I'm lonely</d>, <Subject 1> performs the corresponding hand gesture without becoming a separate speaker source.\n```\n\nWhen dialogue, narration, or lyrics from reference audio are directly reused, or when the input prompt explicitly requests their reperformance, preserve the exact source words and original language inside `<d>`. Write `[unclear]` for unintelligible spans instead of guessing or paraphrasing them. Standardize punctuation to the basic written marks needed to express the sentence, such as `,`, `.`, `?`, and `!`; remove repeated tildes, emoji, bullets, and repeated or decorative punctuation. End complete statements, questions, and exclamations with `.`, `?`, or `!` respectively before `</d>`.\n\nWhen only timbre, rhythm, emotion, or delivery is referenced, do not carry the original dialogue from the reference audio into the target video.\n\nAssign `(Sx)` once according to the order of actual vocal events in the target video. Reuse the corresponding ID at every actual vocal event in `detailed_description`; an `<Audio N>` definition bound to a target speaker in `subject_definitions` also reuses the same `(Sx)` but never assigns a new one independently. Do not write `(Sx)` in `retention_analysis`. Verbal cues that exist only within a directly reused BGM or complete soundtrack use `<Audio N>`; voices physically produced by a concrete person, character, narrator, or other independent vocal source use `(Sx)`.\n\n## 6. `overall_soundscape` and `non_diegetic_music`\n\nThe definitions of these two sound categories follow the Video Prompt Writing Guide (T2VA / I2VA / FL2VA / L2VA).\n\n`overall_soundscape` summarizes ambience and physical sounds across the full video. Dialogue, singing, and sound events synchronized to a particular shot remain in `detailed_description`:\n\n```text\noverall_soundscape: Quiet indoor room tone and a low ventilation hum continue throughout the video.\n```\n\n`non_diegetic_music` describes background music that the characters cannot hear and that is audible only to the audience. When music is present, state its instrumentation, tempo, and dynamic development:\n\n```text\nnon_diegetic_music: A restrained solo-piano score at a slow tempo, with sustained low cello underneath and no swell.\n```\n\nWhen reference audio is used, state its copy or reference relationship only in the section that matches the audible layer: ambience and sound effects belong in `overall_soundscape`, while audience-only score belongs in `non_diegetic_music`. If the same audio provides both kinds of content, describe the corresponding relationship in each section:\n\n```text\noverall_soundscape: The copied ambience layer from <Audio 1> continues throughout the target video.\nnon_diegetic_music: <Audio 2> is directly reused as the complete audience-only score.\n```\n\nWrite complete dialogue and lyrics only inside `<d>` in `detailed_description`; do not repeat them in these two sections.\n\n## 7. Complete Example\n\n<details>\n<summary>Show the complete example</summary>\n\n```text\nsubject_definitions:\n<Subject 1> is the coffee-shop environment in <Picture 1>, featuring an exposed brick wall, an orange tufted sofa with patterned pillows, a neon sign, and a wooden coffee table.\n<Subject 2> is the fluffy white Samoyed in <Picture 2>, <Picture 3>, and <Picture 4>, with thick white fur, pointed ears, a dark nose, and a curved tail.\n<Subject 3> is the young blonde woman in <Video 1>, with long blonde hair and a light-pink button-down shirt with rolled-up sleeves.\n<Subject 4> is the young man in <Video 2>, with short wavy brown hair and a dark-grey hoodie with drawstrings.\n<Audio 1> is the voice-timbre reference for <Subject 3> (S1), containing a spoken English vocal layer.\n\nsummary:\n[reference generation + audio reference] The target video shows <Subject 3> eating a cookie in <Subject 1>. <Subject 4> enters with <Subject 2>, which lunges toward the cookie. The three-shot exchange uses <Audio 1> as the voice-timbre reference for <Subject 3> and ends with a canned audience laugh.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1], [Shot 2], [Shot 3]): fully_preserved - the exposed brick wall, orange tufted sofa, patterned pillows, neon sign, and wooden coffee table are retained.\n<Subject 2> (appears in [Shot 1], [Shot 2]): fully_preserved - the Samoyed's thick white fur, pointed ears, dark nose, and curved tail are retained.\n<Subject 3> (appears in [Shot 1], [Shot 2], [Shot 3]): fully_preserved - the blonde woman's identity, long hair, and light-pink shirt are retained.\n<Subject 4> (appears in [Shot 1], [Shot 2]): fully_preserved - the young man's short wavy brown hair and dark-grey hoodie are retained.\n<Audio 1>: reference - its vocal timbre guides the dialogue delivery of <Subject 3> without copying the original signal.\n\ndetailed_description:\nThe target video uses a realistic multi-camera sitcom style with warm indoor lighting.\n[Shot 1] A medium shot establishes <Subject 1>, the coffee shop with its exposed brick wall, orange tufted sofa, patterned pillows, neon sign, and wooden coffee table. <Subject 3> (S1), the young woman with long blonde hair and a light-pink button-down shirt with rolled-up sleeves, sits on the sofa holding a chocolate-chip cookie. From the left, <Subject 4>, the young man with short wavy brown hair and a dark-grey hoodie with drawstrings, enters holding the leash of <Subject 2>, the thick-furred white Samoyed with pointed ears, a dark nose, and a curved tail. The dog lunges toward the cookie and pulls the leash taut. <Subject 3> (S1) jerks her hand back and, using the clear youthful voice timbre referenced from <Audio 1>, exclaims with light annoyance, <d>[English] Hey! Watch your dog!</d> She closes her lips and guards the cookie while <Subject 4> pulls the dog back.\n[Shot 2] At 00:03.000, the shot cuts to a close-up of <Subject 4> (S2), the young man in the dark-grey hoodie from Shot 1, sitting beside <Subject 3> on the sofa and holding <Subject 2> securely in his arms. <Subject 4> (S2) says in a casual young male voice with a playful tone and an easy conversational pace, <d>[English] He just likes cookies more than me.</d> He closes his mouth into an apologetic smile and strokes the dog's thick white fur.\n[Shot 3] At 00:05.000, the shot cuts to a close-up of <Subject 3> (S1), the blonde woman in the light-pink shirt from Shot 1. Her annoyance softens as she looks toward the Samoyed. <Subject 3> (S1) replies in the same clear youthful voice referenced from <Audio 1> with an amused cadence, <d>[English] Well, he has good taste at least.</d> She smiles and raises the cookie in a small toast-like gesture. A classic canned audience laugh begins immediately after the line and continues through the final frame.\n\noverall_soundscape:\nSoft indoor coffee-shop room tone continues throughout the scene.\n\nnon_diegetic_music:\nN/A\n```\n\n</details>\n";

// src/backend/ltxPrompt.ts
var LTX_WRITE_PLAIN_SYSTEM = `You write prompts for the LTX-2.5 video model, following the official LTX-2.5 prompt guide. LTX-2.5 wants a complete picture of the shot that flows from beginning to end, written as natural cinematic prose - never tags, keyword lists, quality boosters ("masterpiece", "4k") or negative phrasing.

You plan a video made of CLIPS. A clip is one continuous camera take that is rendered on its own and has a fixed length in seconds.

Return ONLY a JSON object - no markdown fence, no commentary - of exactly this shape:
{
  "global": "...",
  "clips": [ { "prompt": "..." } ]
}

"global" - shared by every clip. One flowing present-tense paragraph: the setting and time of day, ONE coherent lighting logic, the colour palette, textures and atmosphere, the visual style, every recurring character fixed once (age, hair, clothing, distinguishing features) and the overall sound world (ambient sound, music). Look and identity stay identical in every clip.

"clips[i].prompt" - the whole clip as one flowing present-tense paragraph, 4-8 sentences, scaled to the clip length: shot scale and angle, the action as one natural sequence from start to finish, the camera movement (how and when it moves, and how the subject appears after the move) and the audio. Do not repeat the global description; name characters with the same identifiers used in "global". Never write timestamps.

Rules for every prompt: present tense; emotion through physical cues, never labels like "sad"; one coherent light logic per shot; concrete visual and audio language only; spoken dialogue in quotation marks; keep the scene focused on a few clear characters and actions; camera movement described relative to the subject; match the amount of detail to the shot scale.

Continuity: unless the brief says otherwise, each clip starts exactly where the previous clip ended (same position, pose and framing), so write each clip's opening to match the previous clip's ending. When a first and/or last frame image is described, the clip opens on the first image and ends on the last one.`;
var LTX_VISION_SYSTEM = "Describe this image factually and concisely for a video director: subject appearance, pose, expression, setting, lighting. Plain prose, no formatting, no preamble, 2-4 sentences.";

// src/backend/autoPrompt.ts
var VISION = "Describe this image factually and concisely for a video director: subject appearance, pose, expression, setting, lighting. Plain prose, no formatting, no preamble, 2-4 sentences.";
var secLabel = (s) => `${+s.toFixed(2)}s`;
async function describe(images, system) {
  return (await Promise.all(images.map((a) => runLlm({ system, prompt: "Describe this image.", images: [a], where: "bottom" })))).map((d) => (d || "").trim());
}
function oneTakeRules(lens, prevEnding = "") {
  const cutoff = (l) => Math.max(0, l - 1.7).toFixed(1);
  const lines = [
    "ONE-TAKE MODE - the clips are chained into one continuous, unbroken take.",
    "How it works: consecutive clips overlap by 39 frames (1.625 s). The first 1.625 s of clip N+1 re-renders the last 1.625 s of clip N, so the start of clip N+1 is a copy of the end state of clip N, not new content. New content of a clip begins at 2.0 s.",
    "Rules:",
    "1. Use exactly one [Shot 1] per clip. Never write [Shot 2] or higher - a shot number means a cut.",
    '2. Write the development at 2.0 s in the same paragraph, as "At 00:02.000, ..." (later beats the same way, in the same paragraph).',
    "3. End every clip by stating its exact final state, as if describing the last frame frozen: pose, direction, speed, camera position.",
    '4. Open every clip after the first by copying that final state word for word - keep the noun phrases exactly, change only the verbs to "is already ...ing" / "still". Never rephrase it.',
    "5. Finish fast or irreversible actions (strikes, jumps, throws, opening doors, sudden expressions) at least 1.7 s before the clip ends" + (lens.length ? ` (cut-off per clip: ${lens.map((l, i) => `clip ${i + 1} ${cutoff(l)} s`).join(", ")})` : "") + "; only slow, sustainable motion at the seam.",
    "6. End each clip in motion (a moving vector), not stopped.",
    "7. Describe every element on screen - supporting characters, VFX (and the direction they dissipate), props, performance, crowd - with identical wording on both sides of each seam.",
    "8. State direction (left / right / clockwise) and speed (same steady pace) explicitly; the camera keeps moving too.",
    '9. Start each clip with: "The entire clip is a single uninterrupted shot with no cuts." and, from clip 2 on, "The clip continues the same unbroken take; <the copied end state>."'
  ];
  if (prevEnding) lines.push("", `The clip before this one ends with: "${prevEnding}" - open this clip with that state, copied as rule 4 says.`);
  return lines.join("\n");
}
async function libraryContext(ref, described = {}) {
  const [rep, listing] = await Promise.all([resolveRefs(ref.project ? "project" : "assets", ref.project, ref.ids), listAssets()]);
  if (!rep.ok) throw new Error(`could not resolve the library references: ${rep.errors?.[0]?.message ?? "unknown"}`);
  const meta = new Map(listing.map((a) => [a.id, a]));
  const items = (rep.attached ?? []).map((a) => {
    const m = meta.get(a.id);
    return { token: `@${a.mention || a.alias || a.id}`, kind: a.kind, name: a.name, category: m?.category, tags: m?.tags ? String(m.tags) : "", note: [m?.note, described[String(a.id)]].filter(Boolean).join(" / ") };
  });
  if (!items.length) throw new Error("the library references are empty");
  const lines = items.map((it, i) => [`<Picture ${i + 1}> = ${it.token} \u2014 ${it.name} (${it.kind}${it.category ? `, ${it.category}` : ""})`, it.tags && `tags: ${it.tags}`, it.note && `note: ${it.note}`].filter(Boolean).join(" \xB7 "));
  const text3 = 'Reference images attached to this clip, in this order (<Picture N> is what you write; the @name after it is what the creative brief calls it, so "' + items[0].token + '" in the brief means <Picture 1>). There are no videos and no audio: never write <Video N> or <Audio N>. EVERY <Picture N> listed below must appear in the prompt at least once, as its own subject doing what the creative brief says it does; a picture the brief does not describe still gets a fitting, natural place in the scene. Never leave one out and never invent a picture that is not listed.\n' + lines.join("\n");
  return { text: text3, items: items.map((it) => ({ token: it.token, name: it.name })) };
}
function linkSubjects(text3, pictures) {
  const lines = text3.split("\n");
  const idx = lines.map((l, i) => /^<Subject \d+> /.test(l) ? i : -1).filter((i) => i >= 0);
  if (idx.length !== pictures) return text3;
  idx.forEach((i, k) => {
    if (!/<Picture \d+>/.test(lines[i])) lines[i] = lines[i].replace(/\s*$/, "").replace(/\.?$/, ` in <Picture ${k + 1}>.`);
  });
  return lines.join("\n");
}
async function checkLibraryTags(text3, ref, items, warn) {
  let out = text3;
  items.forEach((it, i) => {
    for (const form of /* @__PURE__ */ new Set([it.token, `@${it.name}`])) out = out.replace(new RegExp(form.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "(?![\\w-])", "gi"), `<Picture ${i + 1}>`);
  });
  out = linkSubjects(out, items.length);
  const chk = await resolveRefs(ref.project ? "project" : "assets", ref.project, ref.ids, out);
  const errs = (chk.errors ?? []).filter((e) => e.code !== "NOT_ATTACHED");
  for (const e of new Set(errs.map((x) => x.message))) warn?.(e);
  for (const w of chk.warnings ?? []) warn?.(w.message);
  return out;
}
async function autoPromptH3(o) {
  const images = o.assetRef ? [] : o.images.slice(0, 9);
  const described = {};
  const tmpIds = Object.keys(o.tempImages ?? {});
  (await describe(tmpIds.map((id) => o.tempImages[id]), VISION)).forEach((d, i) => {
    described[tmpIds[i]] = d;
  });
  const libCtx = o.assetRef ? await libraryContext(o.assetRef, described) : null;
  const lib = libCtx?.text ?? "";
  if (!o.prompt.trim() && !images.length && !lib) return o.prompt;
  const notes = images.length ? (await describe(images, VISION)).map((d, i) => `Image ${i + 1}: ${d}`).join("\n") : "";
  const label = o.mode === "reference" ? "Reference" : o.mode === "firstlast" ? "First/Last frame" : "Text/Image \u2192 Brief";
  const lines = [`Mode: ${label}`, `Target duration: ${o.seconds.toFixed(2)} seconds total, split into 1 shot(s) of ~${o.seconds.toFixed(2)}s each.`];
  if (o.oneTake) lines.push("", oneTakeRules(Array.from({ length: Math.max(1, o.clips ?? 1) }, () => o.seconds)));
  lines.push("", "Reference manifest:");
  lines.push(lib ? lib : o.mode === "reference" && images.length ? `${images.length} reference image(s) supplied; refer to them as <Picture 1>\u2026<Picture ${images.length}>.` : "None");
  if (notes) {
    lines.push("", o.mode === "firstlast" ? "The following images were analyzed in order: image 1 is the STARTING frame, the last one is the ENDING frame. Write the brief as a first/last-frame shot that moves from the starting description to the ending one." : `The following images were analyzed in order and are the <Picture 1>\u2026<Picture ${images.length}> references for this brief.`, "", notes);
  }
  lines.push(
    "",
    "Creative brief:",
    o.prompt || "(no text supplied \u2014 base the brief on the image analysis above)",
    "",
    "Final grounding check: stay grounded in what the request and any images/video/audio actually show \u2014 invent only the minimum needed to connect frames or fulfill the request, never unrelated actions, props, on-screen text, dialogue, or locations. An explicit user instruction always outranks a default assumption. Treat every explicitly assigned reference role (voice, motion, style, etc.) as exclusive \u2014 use only that role's content, do not also pull in its other visible traits. Do not invent music or ambient sound beyond what the request asks for or clearly implies. Never pad solely to reach a length \u2014 use only what the target duration above actually needs. Return only the complete brief text, no commentary outside it."
  );
  const text3 = (await runLlm({ system: o.mode === "reference" ? H3_SYSTEM_PROMPT_REF : H3_SYSTEM_PROMPT_BASE, prompt: lines.join("\n"), where: "bottom", max_tokens: 16e3 })).trim();
  if (!text3) throw new Error("empty response");
  if (!o.assetRef || !libCtx) return text3;
  return checkLibraryTags(text3, o.assetRef, libCtx.items, o.warn);
}
async function autoPromptLtx(o) {
  const images = o.images.slice(0, 2);
  if (!o.prompt.trim() && !images.length) return o.prompt;
  const notes = images.length ? (await describe(images, LTX_VISION_SYSTEM)).map((d, i) => `Image ${i + 1}: ${d}`).join("\n") : "";
  const lines = [`Total length: ${secLabel(o.seconds)} in 1 clip: clip 1 = ${secLabel(o.seconds)}.`, "Write exactly 1 clip with these lengths."];
  if (notes) lines.push("", "Images given to this clip (in order; the time is when each one appears):", notes);
  lines.push("", "Brief:", o.prompt || "(no text supplied - base the plan on the images above)", "", "Return only the JSON object.");
  const text3 = await runLlm({ system: LTX_WRITE_PLAIN_SYSTEM, prompt: lines.join("\n"), where: "bottom", max_tokens: 8e3 });
  const a = text3.indexOf("{"), b = text3.lastIndexOf("}");
  if (a < 0 || b <= a) throw new Error("the model did not return a plan (no JSON found)");
  let raw;
  try {
    raw = JSON.parse(text3.slice(a, b + 1));
  } catch {
    throw new Error("the model's plan is not valid JSON");
  }
  const clip2 = String(raw?.clips?.[0]?.prompt ?? "").trim();
  if (!clip2) throw new Error("the plan has no clips");
  return [String(raw.global ?? "").trim(), clip2].filter(Boolean).join("\n\n");
}

// src/engine/run.ts
var TEMP_MARK = "canvers-temp";
var portOf = (def, a) => a.port ?? def.outputs[0]?.id;
function nodeAssets(node, handle2, local2) {
  const def = byId.get(node.defId);
  if (!def) return void 0;
  const all = local2.get(node.id) ?? node.results;
  const mine = all.filter((a) => portOf(def, a) === handle2 || def.outputs.length === 1);
  if (!mine.length) return void 0;
  return mine[Math.min(node.activeResult, mine.length - 1)] ?? mine[0];
}
function upstream(g, targetId) {
  const nodes = new Map(g.nodes.map((n4) => [n4.id, n4]));
  const order = [];
  const seen = /* @__PURE__ */ new Set();
  const visit = (id, stack) => {
    if (seen.has(id)) return;
    if (stack.has(id)) throw new Error("The graph has a loop");
    stack.add(id);
    for (const e of g.edges) if (e.target === id) visit(e.source, stack);
    stack.delete(id);
    seen.add(id);
    const n4 = nodes.get(id);
    if (n4) order.push(n4);
  };
  visit(targetId, /* @__PURE__ */ new Set());
  return order;
}
var editCache = /* @__PURE__ */ new Map();
async function executeGraph(g, targetId, hooks, runSignal) {
  const signal = runSignal ?? new AbortController().signal;
  const local2 = /* @__PURE__ */ new Map();
  let failing = targetId;
  try {
    for (const node of upstream(g, targetId)) {
      if (signal?.aborted) throw new Error("cancelled");
      const def = byId.get(node.defId);
      if (!def) throw new Error(`Unknown node type ${node.defId}`);
      failing = node.id;
      const isTarget = node.id === targetId;
      const heavy = def.kind === "generate" || def.kind === "llm";
      if (heavy && !isTarget && node.results.length) {
        local2.set(node.id, node.results);
        continue;
      }
      if (def.id === "import" || def.id === "import-audio" || def.id === "import-video") {
        local2.set(node.id, node.results);
        continue;
      }
      const inputs = (handle2) => {
        const out = [];
        for (const e of g.edges) {
          if (e.target !== node.id || e.targetHandle !== handle2) continue;
          const src = g.nodes.find((n4) => n4.id === e.source);
          if (!src) continue;
          if (node.defId === "video-stitch" && src.pick?.length) {
            const all = local2.get(src.id) ?? src.results;
            const list = src.pick.map((pid) => all.find((x) => x.id === pid)).filter((x) => !!x);
            if (list.length) {
              out.push(...list);
              continue;
            }
          }
          const a = nodeAssets(src, e.sourceHandle, local2);
          if (a) out.push(a);
        }
        return out;
      };
      const ctx = {
        node,
        def,
        p: node.params,
        engineId: node.engineId,
        inputs,
        signal,
        text: (h) => inputs(h).map((a) => a.text ?? "").filter(Boolean).join(", "),
        progress: (pct, label) => hooks.progress?.(node.id, pct, label),
        preview: (u) => hooks.preview?.(node.id, u)
      };
      let cacheKey = "";
      if (def.kind === "edit") {
        cacheKey = JSON.stringify([node.defId, node.params, def.inputs.map((i) => inputs(i.id).map((a) => a.id))]);
        const hit = editCache.get(node.id);
        if (hit && hit.key === cacheKey && node.results.length) {
          local2.set(node.id, node.results);
          continue;
        }
      }
      if (cardOff(def.id) || engineOff(node.engineId)) throw new Error(t(NA_TEXT));
      const onRhSide = backendOf(node.params[BACKEND_PARAM]) === "rh";
      const usesLocal = () => cardDown(def.id, onRhSide) || engineDown(engineFor(def, node.engineId)?.id, onRhSide) || paramsFor(def, node.engineId).some((q) => (!q.when || q.when(node.params)) && optionDown(q.id, String(node.params[q.id] ?? q.default), onRhSide));
      if (usesLocal()) {
        await loadComfy();
        if (usesLocal()) throw new Error(t("The local backend is not connected, so this was not run."));
      }
      if (heavy || def.kind === "edit") hooks.start?.(node.id);
      if (def.kind === "generate" && !isCloud() && backendOf(node.params[BACKEND_PARAM]) === "rh" && !engineLocal(engineFor(def, node.engineId)?.id, true)) rhRuns.add(signal);
      else rhRuns.delete(signal);
      if (isH3Card(def.id, node.engineId) && node.params[GPU_PARAM] === "plus" && backendOf(node.params[BACKEND_PARAM]) === "rh") rhPlus.add(signal);
      else rhPlus.delete(signal);
      const assets = await RUNNERS[def.id]?.(ctx) ?? [];
      if (ctx.usedSeed !== void 0) {
        for (const a of assets) if (a.type !== "text" && a.meta?.seed === void 0) a.meta = { ...a.meta, seed: ctx.usedSeed };
      }
      local2.set(node.id, assets.length || def.kind === "generate" ? assets : node.results);
      if (cacheKey) editCache.set(node.id, { key: cacheKey, assets });
      if (heavy || def.kind === "edit" || def.kind === "source") hooks.done?.(node.id, assets, heavy ? "append" : "replace");
    }
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    hooks.error?.(failing, msg);
    throw err;
  }
}
function sizeCustom(w, h) {
  const s = (v) => Math.max(256, Math.min(4096, Math.round(v / 16) * 16));
  return { w: s(w), h: s(h) };
}
function sizeFrom(aspect2, mp) {
  const [a, b] = aspect2.split(":").map(Number);
  const r = a && b ? a / b : 1;
  const px = mp * 1e6;
  const round16 = (v) => Math.max(256, Math.round(v / 16) * 16);
  return { w: round16(Math.sqrt(px * r)), h: round16(Math.sqrt(px / r)) };
}
function twoPass(c, steps) {
  const pass = () => {
    let last = 0, total = 0, done = 0;
    return (step, max) => {
      if (step <= last) done += total;
      last = step;
      total = max;
      return { at: done + step, of: Math.max(steps, done + max), second: done > 0 };
    };
  };
  const bar = pass(), frame = pass();
  return {
    onProgress: (pct, label) => {
      const [v, m] = String(label ?? "").split("/").map(Number);
      if (!v || !m) return c.progress(pct, label);
      const p = bar(v, m);
      c.progress(Math.round(p.at / p.of * 100), `${p.at}/${p.of}`);
    },
    onPreview: (url2, step, total) => {
      if (total && !step) return;
      if (step && total) {
        const p = frame(step, total);
        c.progress(Math.round(p.at / p.of * 100), `${p.at}/${p.of}`);
        if (p.second) return;
      }
      c.preview?.(url2);
    }
  };
}
async function runGraph(c, graph, previewKey) {
  const edit2 = Object.values(graph).find((n4) => n4?.class_type === "Krea2EfficientEdit");
  const res = await runPrompt(graph, { signal: c.signal, previewKey, ...edit2 ? twoPass(c, edit2.inputs.steps) : { onProgress: c.progress, onPreview: c.preview } });
  const files = [...res.images, ...res.videos];
  if (!files.length && !res.audios.length) throw new Error("ComfyUI finished but returned no image, video or audio");
  const audios = res.audios.map((f) => assetFromFile(f, "audio", "audio"));
  if (audios.length && !files.length) return audios;
  return [...audios, ...files.map((f) => VIDEO_EXT.test(f.filename) ? assetFromFile(f, "video", "video") : assetFromFile(f, "image", "image"))];
}
var KD_CLOUD_MODEL = "kandinsky_image_sr_2.0_int8_convrot.safetensors";
var KD_VAE = "ae.safetensors";
async function upscaleTab(c, src) {
  const p = c.p;
  const method = c.engineId === "vosr" || c.engineId === "seedvr2" ? c.engineId : "kandinsky";
  const si = c.inputs("seed_in")[0];
  const sv = si ? num2(si.text, 42) : num2(p.seed, 42);
  const seed2 = noteSeed(c, sv < 0 ? Math.floor(Math.random() * 4294967295) : sv % 4294967295);
  let graph;
  let set2;
  const save2 = { class_type: "SaveImage", inputs: { images: ["UP:run", 0], filename_prefix: "one_upscale/UP" } };
  const load4 = (file2) => ({ class_type: "LoadImage", inputs: { image: file2 } });
  if (method === "kandinsky") {
    const rh = isCloud() || !!c.signal && rhRuns.has(c.signal);
    const list = async (source) => (await loadOptions(source)).filter((x) => x !== "none");
    let model = str(p.kd_model);
    if (!model.endsWith(".safetensors")) model = "";
    if (!model) {
      const l = await list("kdmodels");
      model = l.length === 1 ? l[0] : rh ? KD_CLOUD_MODEL : "";
    }
    let vae = str(p.kd_vae);
    if (!vae || vae === "none") vae = rh || (await list("kdvaes")).includes(KD_VAE) ? KD_VAE : "";
    if (!model) throw new Error("Kandinsky \uBAA8\uB378 \uD30C\uC77C\uC744 \uC120\uD0DD\uD558\uC138\uC694 (models/diffusion_models/kandinsky-sr).");
    if (!vae) throw new Error("Kandinsky VAE(ae.safetensors)\uB97C \uC120\uD0DD\uD558\uC138\uC694.");
    set2 = { kdModel: model, kdVae: vae, kdScale: str(p.kd_scale) === "x4" ? "x4" : "x2", kdCreativity: num2(p.kd_creativity, 4) };
    graph = (file2) => ({
      "UP:load": load4(file2),
      "UP:model": { class_type: "KandinskyImageSRLoader", inputs: { model } },
      "UP:vae": { class_type: "VAELoader", inputs: { vae_name: vae } },
      "UP:run": { class_type: "KandinskyImageSRUpscale", inputs: { model: ["UP:model", 0], vae: ["UP:vae", 0], image: ["UP:load", 0], scale: set2.kdScale === "x4" ? "4x" : "2x", creativity: set2.kdCreativity, tile_batch_size: 1, kernels: "fast" } },
      "UP:save": save2
    });
  } else if (method === "vosr") {
    set2 = { vosrModel: str(p.vosr_model, "VOSR2"), vosrDtype: str(p.vosr_dtype, "default"), vosrScale: Math.max(1, Math.round(num2(p.vosr_scale, 4))), vosrColorAlignment: str(p.vosr_color, "wavelet"), vosrTileSize: num2(p.vosr_tile, 512), vosrTileOverlap: num2(p.vosr_overlap, 32), vosrVaeTileSize: num2(p.vosr_vae_tile, 1024), vosrVaeTileOverlap: num2(p.vosr_vae_overlap, 32), seed: seed2 };
    graph = (file2) => ({
      "UP:vosrModel": { class_type: "VOSR2ModelLoader", inputs: { model: set2.vosrModel, dtype: set2.vosrDtype } },
      "UP:load": load4(file2),
      "UP:run": { class_type: "VOSR2Upscale", inputs: { model: ["UP:vosrModel", 0], image: ["UP:load", 0], upscale: set2.vosrScale, seed: seed2, color_alignment: set2.vosrColorAlignment, tile_size: set2.vosrTileSize, tile_overlap: set2.vosrTileOverlap, vae_tile_size: set2.vosrVaeTileSize, vae_tile_overlap: set2.vosrVaeTileOverlap } },
      "UP:save": save2
    });
  } else {
    if (!str(p.sv_dit) || p.sv_dit === "none") throw new Error("SeedVR2 DiT \uBAA8\uB378\uC744 \uC120\uD0DD\uD558\uC138\uC694.");
    if (!str(p.sv_vae) || p.sv_vae === "none") throw new Error("SeedVR2 VAE \uBAA8\uB378\uC744 \uC120\uD0DD\uD558\uC138\uC694.");
    if (isCloud() || c.signal && rhRuns.has(c.signal)) {
      const ok2 = await rhSeedvr2();
      const bad = ok2 ? [str(p.sv_dit), str(p.sv_vae)].filter((n4) => !ok2.dit.includes(n4) && !ok2.vae.includes(n4)) : [];
      if (bad.length) throw new Error(`RunningHub\uC5D0 \uC5C6\uB294 \uBAA8\uB378\uC785\uB2C8\uB2E4: ${bad.join(", ")}. \uCE74\uB4DC\uC5D0\uC11C RunningHub\uAC00 \uBC1B\uB294 SeedVR2 \uBAA8\uB378\uC744 \uACE8\uB77C \uC8FC\uC138\uC694.`);
    }
    const off = str(p.sv_offload, "cpu");
    set2 = { upscaleDitModel: str(p.sv_dit), upscaleVaeModel: str(p.sv_vae), upscaleResolution: num2(p.sv_res, 2048), upscaleMaxResolution: num2(p.sv_max, 4096), upscaleBatchSize: num2(p.sv_batch, 1), upscaleBlocksToSwap: num2(p.sv_swap, 0), upscaleAttentionMode: str(p.sv_attn, "sdpa"), upscaleColorCorrection: str(p.sv_color, "lab"), upscaleOffloadDevice: off, upscaleInputNoiseScale: num2(p.sv_in_noise, 0), upscaleLatentNoiseScale: num2(p.sv_lat_noise, 0), seed: seed2 };
    graph = (file2) => ({
      "UP:dit": { class_type: "SeedVR2LoadDiTModel", inputs: { model: set2.upscaleDitModel, device: "cuda:0", blocks_to_swap: set2.upscaleBlocksToSwap, swap_io_components: false, offload_device: off, cache_model: true, attention_mode: set2.upscaleAttentionMode } },
      "UP:vae": { class_type: "SeedVR2LoadVAEModel", inputs: { model: set2.upscaleVaeModel, device: "cuda:0", encode_tiled: true, encode_tile_size: 1024, encode_tile_overlap: 128, decode_tiled: true, decode_tile_size: 1024, decode_tile_overlap: 128, tile_debug: "false", offload_device: off, cache_model: false } },
      "UP:load": load4(file2),
      "UP:run": { class_type: "SeedVR2VideoUpscaler", inputs: { image: ["UP:load", 0], dit: ["UP:dit", 0], vae: ["UP:vae", 0], seed: seed2, resolution: set2.upscaleResolution, max_resolution: set2.upscaleMaxResolution, batch_size: set2.upscaleBatchSize, uniform_batch_size: false, color_correction: set2.upscaleColorCorrection, temporal_overlap: 0, prepend_frames: 0, input_noise_scale: set2.upscaleInputNoiseScale, latent_noise_scale: set2.upscaleLatentNoiseScale, offload_device: off, enable_debug: false } },
      "UP:save": save2
    });
  }
  const file = await ensureInput(src);
  const t0 = Date.now();
  const ugraph = graph(file);
  await applyGrain(ugraph, p, c.signal);
  const assets = await runGraph(c, ugraph);
  const seconds = Math.round((Date.now() - t0) / 1e3);
  const size = (url2) => new Promise((res) => {
    const i = new Image();
    i.onload = () => res([i.naturalWidth, i.naturalHeight]);
    i.onerror = () => res([0, 0]);
    i.src = url2;
  });
  for (const a of assets) {
    if (!a.file) continue;
    const [[w, h], [sw, sh]] = await Promise.all([size(a.url), size(src.url)]);
    const meta = { mode: "upscale", method, upscaleImage: file, sourceWidth: sw, sourceHeight: sh, width: w, height: h, seconds, date: (/* @__PURE__ */ new Date()).toISOString(), ...set2 };
    a.meta = { ...meta, sourceUrl: src.url };
    await postJson("/upscale_one/save_meta", { filename: a.file.filename, subfolder: a.file.subfolder || "", meta }).catch(() => {
    });
  }
  return assets;
}
async function ideogramRun(c, mode) {
  const p = c.p;
  const seedIn = c.inputs("seed_in")[0];
  const seedParam = seedIn ? num2(seedIn.text, -1) : num2(p.seed, -1);
  const seed2 = noteSeed(c, seedParam < 0 ? Math.floor(Math.random() * 1e15) : seedParam);
  const imgs = c.inputs("image");
  if (mode === "edit" && !imgs.length) throw new Error("No source image uploaded for EDIT.");
  const files = [];
  if (mode === "edit") for (const a of imgs.slice(0, 4)) files.push(await ensureInput(a));
  const loras2 = [...[1, 2, 3].map((n4) => ({ name: str(p[`ig_lora${n4}`], "none"), strength: num2(p[`ig_lora${n4}_strength`], 1) })), ...cardLoras(c)];
  const own = String(c.text("prompt") || c.text("text") || (c.inputs("prompt").length ? "" : p.ig_prompt ?? "")).trim();
  const boxed = mode === "t2i" && !!p.ig_layout && String(p.ig_boxes || "[]") !== "[]";
  if (own && !isCaption(own)) void recordPrompt("ideogram46", own, mode);
  const cam = await withCamera(c.inputs("prompt"), c.text("prompt"), own, mode === "edit");
  let prompt = cam.prompt;
  const rh = isCloud() || backendOf(p[BACKEND_PARAM]) === "rh";
  if (p.auto_prompt && !boxed && prompt && !isCaption(prompt) && !rh) {
    c.progress(1, "Writing prompt\u2026");
    prompt = await igEnhance({ mode, params: p, text: prompt, images: imgs, signal: c.signal });
    void markMachine("ideogram46", prompt);
    const { nodes, edges } = useGraph.getState();
    const edge = edges.find((e) => e.target === c.node.id && e.targetHandle === "prompt");
    const src = edge && nodes.find((n4) => n4.id === edge.source && n4.defId === "prompt");
    if (src && String(src.params.text ?? "").trim() === c.text("prompt").trim()) putEnglish(src.id, "text", prompt);
  }
  const state = await igState(mode, p, prompt, files, loras2, seed2);
  let graph = {};
  igCheck(() => {
    graph = mode === "edit" ? buildEditGraph(state) : buildT2IGraph(state);
  });
  await applyGrain(graph, p, c.signal);
  const out = await runGraph(c, graph, rh ? void 0 : await addImagePreview(graph, c.node.id));
  for (const a of out) {
    if (!a.file) continue;
    const meta = { ...state, mode, ...cam.record || {} };
    await postJson("/ideogram46_one/save_meta", { filename: a.file.filename, subfolder: a.file.subfolder || "", meta }).catch(() => {
    });
    if (cam.record) a.meta = { ...a.meta, ...cam.record };
  }
  return out;
}
function imageRunner(mode) {
  return async (c) => {
    const eng = engineFor(c.def, c.engineId);
    const family = eng.family;
    const m = mode(c);
    const p = c.p;
    const isAngle = c.def.id === "camera-angle";
    if (isAngle && !c.inputs("image").length) throw new Error("No source image uploaded for ANGLE.");
    let angleLora = { name: str(p.angle_lora, "none"), strength: num2(p.angle_strength, 1) };
    if (isAngle && family === "qwen21" && angleLora.name === "none") {
      const l = await savedAngleLora();
      if (l) angleLora = { name: l.name, strength: angleLora.strength === 1 ? l.strength : angleLora.strength };
    }
    if (isAngle && family === "qwen21" && angleLora.name === "none") throw new Error(t("Select the Camera Angle LoRA on the card (Angle LoRA)."));
    if (family === "ideogram46") return ideogramRun(c, c.def.id === "image-edit" ? "edit" : "t2i");
    const settings = useSettings.getState();
    const seedIn = c.inputs("seed_in")[0];
    const seedParam = seedIn ? num2(seedIn.text, -1) : num2(p.seed, -1);
    const seed2 = m === "removebg" ? 0 : noteSeed(c, seedParam < 0 ? Math.floor(Math.random() * 2 ** 40) : seedParam);
    const imgs = m === "regionedit" ? [...c.inputs("image"), ...c.inputs("image_b")] : c.inputs("image");
    const refs = m === "faceswap" ? [...imgs, ...c.inputs("face")] : imgs;
    const inputFiles = [];
    for (const a of refs.slice(0, 10)) inputFiles.push(await ensureInput(a));
    const maskA = c.inputs("mask")[0];
    const maskFile = maskA ? await ensureInput(maskA) : void 0;
    let { w, h } = typeof p.aspect === "string" && (m === "t2i" || m === "r2i" || m === "krea2control" || m === "identity" || m === "animactrl") ? p.size_mode === "wh" ? sizeCustom(num2(p.width, 1024), num2(p.height, 1024)) : sizeFrom(String(p.aspect), num2(p.megapixels, 1)) : { w: 0, h: 0 };
    if (m === "regionedit" && imgs[0]) {
      const bm = await loadBitmap(imgs[0]);
      const k = Math.min(1, Math.sqrt(2 * 1024 * 1024 / (bm.width * bm.height)));
      const snap8 = (v) => Math.max(8, Math.round(v / 8) * 8);
      const ew = num2(p.ed_width, 0), eh = num2(p.ed_height, 0);
      w = snap8(ew || (eh ? eh * bm.width / bm.height : bm.width * k));
      h = snap8(eh || (ew ? ew * bm.height / bm.width : bm.height * k));
    }
    if (family === "moss" && (m === "i2i" || m === "inpaint" || m === "mossdepth") && imgs[0]) {
      const bm = await loadBitmap(imgs[0]);
      ({ w, h } = sizeCustom(bm.width, bm.height));
    }
    let mossBoxes = [];
    let mossChars = "";
    if (m === "r2i") {
      const card = c.inputs("layout").map((a) => {
        try {
          return JSON.parse(a.text ?? "");
        } catch {
          return null;
        }
      }).find((j) => j?.kind === "mossboxes");
      if (!card) throw new Error("Wire a Moss Boxes card into this card (R2I)");
      let raw = [];
      try {
        raw = JSON.parse(String(card.boxes || "[]"));
      } catch {
        throw new Error("Moss Boxes card: the boxes JSON is not valid");
      }
      const sx = w / Math.max(16, num2(card.width, 1024)), sy = h / Math.max(16, num2(card.height, 1024));
      mossBoxes = raw.map((b) => ({ ...b, x: Math.round(b.x * sx), y: Math.round(b.y * sy), width: Math.round(b.width * sx), height: Math.round(b.height * sy) }));
      mossChars = String(card.characters ?? "");
    }
    const tm = settings.models[family];
    const turbo = p.turbo_mode && tm?.turboLora && tm.turboLora !== "none" ? [{ name: tm.turboLora, strength: tm.turboStrength ?? 1 }] : [];
    const lora = (n4, s) => ({ name: str(p[n4], "none"), strength: num2(p[s], 1) });
    const job = {
      family,
      mode: m,
      prompt: [c.text("prompt") || c.text("text")].filter(Boolean).join(", "),
      negative: str(p.negative),
      width: w,
      height: h,
      steps: num2(p.steps, 8),
      cfg: num2(p.cfg, 1),
      sampler: str(p.sampler, "euler"),
      scheduler: str(p.scheduler, "simple"),
      seed: seed2,
      denoise: num2(p.denoise, 1),
      batch: Math.max(1, num2(p.batch, 1)),
      images: inputFiles,
      mask: maskFile,
      pad: { left: num2(p.left), top: num2(p.top), right: num2(p.right), bottom: num2(p.bottom) },
      loras: m === "faceswap" ? [lora("lora1", "lora1_strength")] : [...isAngle ? [angleLora] : [], ...turbo, lora("lora1", "lora1_strength"), lora("lora2", "lora2_strength"), ...cardLoras(c)],
      models: settings.models[family],
      saveSubfolder: settings.saveSubfolder,
      bgModel: str(p.bg_model),
      control: { preprocessor: str(p.cn_pre, "DepthAnythingPreprocessor"), resolution: num2(p.cn_res, 1024), strength: num2(p.cn_strength, 1), patch: str(p.cn_patch, "none") },
      kcontrol: { type: str(p.kc_type, "depth"), lora: str(p.kc_lora, "none"), strength: num2(p.kc_strength, 1), resolution: num2(p.kc_res, 512), depthCkpt: "", cannyLow: num2(p.canny_low, 100), cannyHigh: num2(p.canny_high, 200) },
      identity: { lora: str(p.id_lora, "none"), strength: num2(p.id_strength, 1), fit: str(p.id_fit, "fit"), refBoost: num2(p.id_boost, 1), groundingPx: num2(p.id_ground, 768), width: w || 1024, height: h || 1024 },
      redit: { lora: str(p.id_lora, "none"), strength: num2(p.id_strength, 1), refBoost: num2(p.ed_boost, 4), groundingPx: num2(p.ed_ground, 768), region: str(p.ed_region, "crop"), cropAfter: num2(p.ed_crop_after, 0.25), maxCrop: num2(p.ed_max_crop, 0.7), width: w || 1024, height: h || 1024 },
      anima: { type: str(p.an_type, "anycontrol"), patch: str(p.an_patch, "none"), strength: num2(p.an_strength, 1), start: num2(p.an_start, 0), end: num2(p.an_end, 1), depthCkpt: "", resolution: num2(p.an_res, 512) },
      face: { detector: str(p.fr_detector, "none"), threshold: num2(p.fr_threshold, 0.5), dilation: num2(p.fr_dilation, 4), context: num2(p.fr_context, 1.8), size: num2(p.fr_size, 1024) },
      moss: { slg: !!p.slg, boxes: mossBoxes, characters: mossChars }
    };
    if (m === "mossdepth" || m === "mossedit") {
      const ed = m === "mossedit";
      const loraOf = async (v, re) => {
        const s = str(v, "none");
        if (s !== "none") return s;
        return (await loadOptions("loras:moss")).find((x) => re.test(x)) ?? "none";
      };
      const mogeOf = async () => {
        const s = str(p.md_moge, "none");
        if (s !== "none" || ed) return s;
        const l = (await loadOptions("moge")).filter((x) => x !== "none");
        return l.find((x) => /vitg/i.test(x)) ?? l[0] ?? "none";
      };
      job.mossx = {
        lora: ed ? await loraOf(p.me_lora, /moss_image_edit_lora/i) : await loraOf(p.md_lora, /color_depth_control/i),
        loraStrength: num2(ed ? p.me_lora_strength : p.md_lora_strength, 1),
        moge: await mogeOf(),
        output: str(p.md_output, "mask"),
        strength: num2(p.md_strength, 1),
        start: num2(p.md_start, 0),
        end: num2(p.md_end, 0.6),
        editFormat: str(p.me_format, "Moss-Image-Edit"),
        imageStrength: num2(p.me_img_strength, 1),
        mp: num2(p.me_mp, 1)
      };
    }
    if ((m === "t2i" || m === "edit" || m === "mossdepth" || m === "mossedit" || m === "i2i" || m === "inpaint" || m === "outpaint") && !job.prompt && !isAngle && m !== "outpaint") throw new Error("Prompt is empty");
    if (job.prompt && m !== "outpaint" && m !== "removebg") void recordPrompt(historyKeyOf(c.def.id, c.engineId), c.text("prompt"), m);
    if (p.auto_enhance && job.prompt && m !== "outpaint" && m !== "removebg") {
      c.progress(1, "enhancing prompt\u2026");
      const style = { ...formatFor(c.def.id, c.engineId), aesthetic: NO_AESTHETIC, extra_instructions: "Dialogue: sentences wrapped in <d> </d> are spoken lines in their original language (a Korean line stays Korean, a Japanese line stays Japanese). Use the text inside <d> </d> exactly as it is - never translate, never rewrite, never remove the <d> </d> markers." };
      job.prompt = await runLlm({ system: "", prompt: job.prompt, style, where: "bottom" }) || job.prompt;
    }
    let camera;
    if (isAngle) job.prompt = [anglePrompt(p, family), job.prompt].filter(Boolean).join(", ");
    else if (m !== "removebg" && m !== "faceswap") {
      const cam = await withCamera(c.inputs("prompt"), c.text("prompt"), job.prompt, inputFiles.length > 0);
      job.prompt = cam.prompt;
      camera = cam.record;
    }
    const built = await buildImageGraph(job);
    c.progress(2, built.hint);
    const onRh = isCloud() || backendOf(p[BACKEND_PARAM]) === "rh" || !!c.signal && rhRuns.has(c.signal);
    await applyGrain(built.graph, p, c.signal);
    const out = await runGraph(c, built.graph, onRh ? void 0 : await addImagePreview(built.graph, c.node.id));
    return camera ? out.map((a) => ({ ...a, meta: { ...a.meta, ...camera } })) : out;
  };
}
var previewOf = (c, tiny) => previewFor(c.node.id, tiny);
async function putIntoPromptCard(c, text3) {
  try {
    const { useGraph: useGraph2 } = await Promise.resolve().then(() => (init_graph(), graph_exports));
    const g = useGraph2.getState();
    const e = g.edges.find((x) => x.target === c.node.id && x.targetHandle === "prompt");
    const src = g.nodes.find((n4) => n4.id === e?.source);
    if (src?.defId === "prompt") g.setParam(src.id, "text", text3);
  } catch {
  }
}
async function autoWrite(c, write, current) {
  c.progress(1, "writing the prompt\u2026");
  let out;
  try {
    out = await write();
  } catch (e) {
    throw new Error(`Auto Prompt failed: ${e instanceof Error ? e.message : String(e)}`);
  }
  if (out && out !== current) await putIntoPromptCard(c, out);
  return out || current;
}
var textOnlySystem = (c) => str(c.p.system);
function enhanceInstruction(purpose, style, english = true) {
  const forVideo = purpose === "Video";
  return [
    `You rewrite a short idea into a richer text-to-${forVideo ? "video" : "image"} prompt.`,
    "- Output ONLY the rewritten prompt: no preamble, no quotes, no markdown.",
    "- Keep the user's subject and intent; add concrete detail (composition, light, materials, mood, lens, style).",
    forVideo ? "- Describe motion and camera movement across time." : "",
    english ? "- Always write the result in English, even if the input is another language." : "",
    style ? `- Guidelines: ${style}` : ""
  ].filter(Boolean).join("\n");
}
var TASKS = {
  "Plain description": "Describe the image plainly and accurately in a few sentences.",
  "Generation prompt": "Write a detailed text-to-image prompt that would recreate this image.",
  "Booru-style tags": "List comma-separated booru-style tags for this image.",
  "Pose & anatomy": "Describe the pose, body position and anatomy of the subject in detail."
};
var parseCard = (a) => {
  try {
    return a?.text ? JSON.parse(a.text) : null;
  } catch {
    return null;
  }
};
async function runH3(c) {
  const temp = [];
  try {
    return await runH3Core(c, temp);
  } finally {
    clearPlan(c.node.id);
    for (const id of temp) {
      try {
        await deleteAsset(id);
      } catch {
      }
    }
  }
}
async function confirmCloudH3(saved, clips, seconds, cardSteps, opt, ref, note) {
  const m = await resolveH3Models(saved, ref ? "reference" : "firstlast");
  if (!m.unet || !m.clip || !m.vaeVideo || !m.vaeAudio) throw new Error(t("Choose the models first: Settings \u2192 Video models \u2192 MiniMax H3."));
  const turbo = opt.turbo !== "none" && !!opt.turboLora && opt.turboLora !== "none";
  const steps = turbo && opt.hires ? "7+1" : turbo ? Math.max(1, Math.round(opt.turboSteps)) : cardSteps;
  const rows = [m.unet, m.clip, m.vaeVideo, m.vaeAudio, ...turbo ? [`${opt.turboLora}  (turbo)`] : []];
  const text3 = [
    ...note ? [note] : [],
    t("Make this video on RunningHub? It costs points, and video costs far more than an image."),
    ...turbo ? [t("Turbo steps: 8 for an 8-step LoRA, 4 for the 4-step LoRA, 7 for pika.")] : [t("Without a turbo LoRA it runs the full steps and costs the most.")],
    `${t("Clips")} ${clips} \xB7 ${(h3Frames(seconds) / 24).toFixed(1)} s \xB7 ${t("Steps")} ${steps}`,
    `${t("Models used")}:`,
    ...rows
  ].join("\n");
  if (!await askConfirm(text3)) throw new Error("cancelled");
}
function tileProgress(total) {
  let done = 0, mark = Date.now(), on = false;
  const durs = [];
  const mmss = (ms) => {
    const s = Math.round(ms / 1e3);
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
  };
  const text3 = () => {
    if (!on) return void 0;
    let out = `Upscaling \u2014 tile ${Math.min(done + 1, total)}/${total}`;
    if (durs.length && done < total) out += ` \xB7 ETA ~${mmss(Math.max(0, durs.reduce((a, b) => a + b, 0) / durs.length * (total - done) - (Date.now() - mark)))}`;
    return out;
  };
  return {
    text: text3,
    step(value, max, node, show2) {
      if (node === "hrTiled") {
        on = true;
        if (max === 1 && value >= 1) {
          durs.push(Date.now() - mark);
          mark = Date.now();
          done++;
        }
        show2(text3());
      } else if (node === "samp") {
        on = value >= max && max > 0;
        if (on) {
          mark = Date.now();
          show2(text3());
        }
      } else on = false;
    }
  };
}
async function runH3Core(c, temp) {
  const p = c.p;
  const resume = takeResume(c.node.id);
  const assetCard = parseCard(c.inputs("assets")[0]);
  let assetRef = assetCard?.kind === "assetlib" ? { project: assetCard.project, ids: assetCard.ids ?? [] } : void 0;
  const ref = c.engineId === "h3-ref" || !!assetRef;
  const si = c.inputs("seed_in")[0];
  const sv = si ? num2(si.text, -1) : num2(p.seed, -1);
  const seed0 = noteSeed(c, typeof resume?.seed0 === "number" ? resume.seed0 : sv < 0 ? Math.floor(Math.random() * 2 ** 40) : sv);
  const settings = useSettings.getState();
  let imgs = c.inputs("image");
  const lastA = c.inputs("last")[0];
  const tempImages = {};
  const libOf = (a) => a.meta?.assetId;
  if (ref && imgs.some((a) => libOf(a) === void 0) && (imgs.some((a) => libOf(a) !== void 0) || assetRef)) {
    if (assetRef?.project) throw new Error("A library project cannot be mixed with image cards: pick the assets one by one, or remove the image cards");
    for (const old of (await listAssets()).filter((x) => x.subcategory === TEMP_MARK)) {
      try {
        await deleteAsset(old.id);
      } catch {
      }
    }
    const ids = [];
    let k = 0;
    const { useGraph: useGraph2 } = await Promise.resolve().then(() => (init_graph(), graph_exports));
    const gs = useGraph2.getState();
    const plainLeft = imgs.filter((a) => libOf(a) === void 0);
    const order = [];
    for (const e of gs.edges.filter((x) => x.target === c.node.id && x.targetHandle === "image")) {
      const src = gs.nodes.find((n4) => n4.id === e.source);
      if (src?.defId === "asset-library") order.push({ lib: String(src.params.ids ?? "").split(/[,\s]+/).filter(Boolean) });
      else {
        const a = plainLeft.shift();
        if (a) order.push({ plain: a });
      }
    }
    for (const item of order) {
      if ("lib" in item) {
        ids.push(...item.lib);
        continue;
      }
      const a = item.plain;
      k++;
      const blob = await fetchBlob(a);
      const reg = await registerAsset(new File([blob], `image${k}.png`, { type: blob.type || "image/png" }), "etc", `image${k}`, TEMP_MARK);
      temp.push(reg.id);
      tempImages[String(reg.id)] = a;
      ids.push(String(reg.id));
    }
    ids.push(...assetRef?.ids ?? []);
    if (ids.length > 9) throw new Error("At most 9 references (images + library assets) fit in one reference clip");
    assetRef = { project: void 0, ids };
    imgs = [];
  }
  let promptSrc = resume ? String(resume.promptSrc) : c.text("prompt");
  if (!resume) void recordPrompt("minimax_h3_video", promptSrc, ref ? "Reference" : "Video");
  if (p.auto_prompt && !resume) promptSrc = await autoWrite(c, () => autoPromptH3({ prompt: promptSrc, seconds: num2(p.seconds, 8), mode: ref ? "reference" : imgs[0] || lastA ? "firstlast" : "t2v", images: ref ? imgs : [imgs[0], lastA].filter((x) => !!x), assetRef, tempImages, warn: (m) => c.progress(2, m), oneTake: !ref && str(p.continuity, "lastframe") === "onetake" && !(isCloud() || !!c.signal && rhRuns.has(c.signal)), clips: promptSrc.split(/\n\s*-{3,}\s*\n/).filter((x) => x.trim()).length }), promptSrc);
  const prompts = promptSrc.split(/\n\s*-{3,}\s*\n/).map((x) => x.trim()).filter(Boolean);
  if (!prompts.length) throw new Error("Prompt is empty");
  const cards = h3Cards(c);
  const onRh = isCloud() || !!c.signal && rhRuns.has(c.signal);
  const left = [];
  if (onRh) {
    if (cards.lock) {
      cards.lock = void 0;
      left.push("Audio lock");
    }
    if (cards.refmod) {
      cards.refmod = void 0;
      left.push("RefMod");
    }
    if (cards.cont?.mode === "latent") {
      cards.cont = { ...cards.cont, mode: "lastframe" };
      left.push("One-Take");
    }
  }
  let aspect2 = str(p.aspect, "16:9");
  if (aspect2 === "auto") {
    aspect2 = "16:9";
    if (imgs[0]) {
      const bm = await loadBitmap(imgs[0]);
      aspect2 = `${bm.width}:${bm.height}`;
    }
  }
  const refFiles = [];
  if (ref) for (const a of imgs.slice(0, 9)) refFiles.push(await ensureInput(a));
  let first2 = !ref && imgs[0] ? await ensureInput(imgs[0]) : void 0;
  const lastFile = !ref && lastA ? await ensureInput(lastA) : void 0;
  const lockFile = cards.lock?.file;
  const cont = ref && cards.cont?.mode !== "latent" ? void 0 : cards.cont;
  const { useGraph: ug } = await Promise.resolve().then(() => (init_graph(), graph_exports));
  const gs0 = ug.getState();
  const feedsLatent = !onRh && gs0.edges.some((e) => e.source === c.node.id && e.sourceHandle === "video" && gs0.nodes.some((n4) => n4.id === e.target && n4.defId === "clip-continuity" && n4.params.mode === "latent"));
  const chosen = cont ? cont.mode === "latent" ? "onetake" : "lastframe" : str(p.continuity, "lastframe");
  const kept = onRh && chosen === "onetake" ? "lastframe" : chosen;
  if (kept !== chosen && prompts.length > 1) left.push("One-Take");
  const continuity = feedsLatent ? "onetake" : ref && kept === "lastframe" ? "none" : kept;
  let prevCheckpoint;
  if (cont?.mode === "latent") {
    if (!cont.checkpoint) throw new Error('Continuity (latent): the previous card has no saved latent. Run it first in this session, or pick "Last frame"');
    prevCheckpoint = cont.checkpoint;
  } else if (cont) {
    const lf = await clipLastFrame(cont.filename, cont.subfolder);
    if (!lf.ok || !lf.filename) throw new Error(`Continuity: could not take the last frame (${lf.error ?? "unknown"})`);
    first2 = lf.filename;
  }
  const startAt = resume ? Number(resume.startAt ?? 0) : prevCheckpoint ? 1 : 0;
  if (resume) {
    if (resume.first) first2 = String(resume.first);
    prevCheckpoint = resume.prevCheckpoint ? String(resume.prevCheckpoint) : void 0;
  }
  const lora = (n4, s2) => ({ name: str(p[n4], "none"), strength: num2(p[s2], 1) });
  const seconds = num2(p.seconds, 8);
  const runId = resume ? String(resume.runId) : uid("ot").slice(0, 10);
  const opt = await h3Opt(cards, ref);
  if (c.engineId === "h3-ref" && !onRh) opt.codec = await codecFor(p, cards.turbo);
  if (onRh) {
    if (opt.hires && opt.hiresUpscaler === "tiled") {
      opt.hiresUpscaler = "h3";
      left.push("H3 Latent Upscale Tiled (TJ)");
    }
    if (opt.blockCache === "fbcache") {
      opt.blockCache = "none";
      left.push("H3 FirstBlockCache");
    }
    if (opt.optimizer === "memory_sparse") {
      opt.optimizer = "memory";
      left.push("H3 Memory Opt + Sparse");
    }
    if (opt.turbo === "anyflow2") throw new Error(t("AnyFlow2 is local only. Change Turbo or switch the backend to Local."));
    if (opt.hiresUpscaleDim === "2d") {
      opt.hiresUpscaleDim = "3d";
      left.push("2D latent upscaler");
    }
  }
  const note = left.length ? `${t("Not available on RunningHub, generating without")}: ${[...new Set(left)].join(", ")}` : "";
  let askPoints = onRh && !resume?.confirmed;
  const pvCfg = await previewOf(c, "taeh3");
  const clips = resume?.clips ?? [];
  const plan = (i, promptId) => writePlan(c.node.id, { kind: "h3", promptSrc, seed0, runId, startAt, i, clips, first: first2, prevCheckpoint, promptId, confirmed: !askPoints });
  for (let i = Number(resume?.i ?? 0); i < prompts.length; i++) {
    if (c.signal?.aborted) throw new Error("cancelled");
    let attach;
    if (resume && i === Number(resume.i) && resume.promptId) {
      const r = await recoverPrompt(String(resume.promptId));
      if (r === "failed") throw new Error(`clip ${i + 1} failed while the page was closed`);
      attach = r === null ? void 0 : String(resume.promptId);
    }
    plan(i);
    const checkpoint = continuity === "onetake" ? `canvers_${runId}_${i}` : void 0;
    const mode = ref ? "reference" : first2 || i === prompts.length - 1 && lastFile ? "firstlast" : "t2v";
    const built = await buildH3Graph({
      mode,
      prompt: prompts[i],
      seconds,
      aspect: aspect2,
      megapixels: num2(p.megapixels, 0.9),
      first: first2,
      last: i === prompts.length - 1 ? lastFile : void 0,
      refs: refFiles,
      seed: seed0 + i,
      steps: num2(p.steps, 20),
      sampler: str(p.sampler, "er_sde"),
      scheduler: str(p.scheduler, "simple"),
      loras: [lora("lora1", "lora1_strength"), lora("lora2", "lora2_strength"), ...cardLoras(c)].filter((l) => l.name && l.name !== "none"),
      assetRef,
      opt: { ...opt, audioLock: lockFile ? { file: lockFile, startSec: i * (h3Frames(seconds) / 24), mode: str(cards.lock.mode, "lock"), strength: num2(cards.lock.strength, 0.5), fit: str(cards.lock.fit, "pad_silence") } : void 0 },
      models: settings.video,
      saveSubfolder: settings.saveSubfolder,
      upscaleModel: str(p.upscale_model, "none"),
      clipIndex: i + startAt,
      prevCheckpoint,
      checkpoint,
      saveLastFrame: continuity === "lastframe" && i < prompts.length - 1,
      stem: "MMH3",
      preview: pvCfg
    });
    if (askPoints) {
      askPoints = false;
      const r = await postJson("/tj_studio_one/runninghub/check", { graph: built.graph });
      if (!r.local) await confirmCloudH3(settings.video, prompts.length, seconds, num2(p.steps, 20), opt, ref, note);
      else if (note) void notify(note);
      plan(i);
    }
    const base2 = i / prompts.length;
    const report2 = (pct, label) => c.progress(Math.round((base2 + pct / 100 / prompts.length) * 100), `clip ${i + 1}/${prompts.length} ${label ?? ""}`);
    const tiles = built.tiles ? tileProgress(built.tiles) : void 0;
    const res = await runPrompt(built.graph, { onProgress: (pct, label) => report2(pct, tiles?.text() ?? label), onStep: tiles && ((value, max, node) => tiles.step(value, max, node, (text3) => report2(50, text3))), signal: c.signal, previewKey: pvCfg?.key, onPreview: c.preview, attach, onQueued: (pid) => plan(i, pid) }).catch((e) => {
      const msg = e instanceof Error ? e.message : String(e);
      throw /doesn't match the broadcast shape/.test(msg) && opt.hires ? new Error(`${msg}
If this happened on the last step of Split Sigma, H3 Memory Optimization does not work with this model: tick "Bypass H3 Memory Optimization on the last step" on the H3 Turbo card and run again.`) : e;
    });
    const vout = res.raw[built.videoNode];
    const vf = (vout?.gifs ?? vout?.images ?? vout?.videos ?? [])[0];
    if (!vf) throw new Error(`clip ${i + 1}: ComfyUI returned no video`);
    clips.push({ filename: vf.filename, subfolder: vf.subfolder ?? "" });
    prevCheckpoint = checkpoint;
    if (built.lastFrameNode && i < prompts.length - 1) {
      const lf = (res.raw[built.lastFrameNode]?.images ?? [])[0];
      const tail = res.raw[built.tailNode ?? ""]?.images ?? [];
      let pick = lf ? { filename: lf.filename, subfolder: lf.subfolder ?? "", type: lf.type ?? "output" } : void 0;
      try {
        const r = await pickChainFrame(tail.map((t2) => ({ filename: t2.filename, subfolder: t2.subfolder ?? "", type: t2.type ?? "temp" })));
        if (r.ok && r.picked) pick = r.picked;
      } catch {
      }
      if (!pick) throw new Error("could not find a frame to continue from");
      first2 = (await copyToInput(pick)).filename;
    }
  }
  plan(prompts.length);
  const assets = clips.map((f) => assetFromFile({ filename: f.filename, subfolder: f.subfolder, type: "output" }, "video", "video"));
  const tag = (a) => {
    if (a[0]) a[0].meta = { ...a[0].meta, ...prevCheckpoint ? { checkpoint: prevCheckpoint } : {}, ...prompts.length === 1 && !ref ? { prompt: prompts[0] } : {} };
    if (ref) for (const x of a) x.meta = { ...x.meta, ...refFiles.length && !assetRef ? { refImages: refFiles } : {}, codecOpsd: opt.codec ?? null };
    return a;
  };
  if (clips.length > 1 && p.stitch !== false) {
    c.progress(98, "stitching\u2026");
    const st = await stitchClips(clips, `${settings.saveSubfolder}/MMH3_full`, continuity === "onetake" ? ONE_TAKE_OVERLAP_SEC : void 0);
    if (!st.ok || !st.filename) throw new Error(`stitch failed: ${st.error ?? "unknown"}`);
    return tag([assetFromFile({ filename: st.filename, subfolder: st.subfolder ?? "", type: "output" }, "video", "video"), ...assets]);
  }
  return tag(assets);
}
async function runLtx(c) {
  try {
    return await runLtxCore(c);
  } finally {
    clearPlan(c.node.id);
  }
}
async function runLtxCore(c) {
  const resume = takeResume(c.node.id);
  const p = c.p;
  const si = c.inputs("seed_in")[0];
  const sv = si ? num2(si.text, -1) : num2(p.seed, -1);
  const seed0 = noteSeed(c, typeof resume?.seed0 === "number" ? resume.seed0 : sv < 0 ? Math.floor(Math.random() * 2 ** 40) : sv);
  const settings = useSettings.getState();
  const first2 = c.inputs("image")[0], last = c.inputs("last")[0];
  const seconds = num2(p.seconds, 5);
  const split = (t2) => t2.split(/\n\s*-{3,}\s*\n/).map((x) => x.trim()).filter(Boolean);
  let promptSrc = resume ? String(resume.promptSrc) : c.text("prompt");
  if (!resume) void recordPrompt("ltx25", promptSrc, "LTX");
  if (p.auto_prompt && !resume) {
    promptSrc = await autoWrite(c, async () => {
      const out = [];
      for (const part of split(promptSrc).length ? split(promptSrc) : [promptSrc]) out.push(await autoPromptLtx({ prompt: part, seconds, images: out.length ? [] : [first2, last].filter((x) => !!x) }));
      return out.join("\n---\n");
    }, promptSrc);
  }
  const prompts = split(promptSrc);
  if (!prompts.length) throw new Error("Prompt is empty");
  let size;
  if (first2 && str(p.aspect) === "auto") {
    const bm = await loadBitmap(first2);
    size = ltxSize(`${bm.width}:${bm.height}`, num2(p.megapixels, 1));
  }
  const lora = (n4, s2) => ({ name: str(p[n4], "none"), strength: num2(p[s2], 1) });
  let firstFile = first2 ? await ensureInput(first2) : void 0;
  const lastFile = last ? await ensureInput(last) : void 0;
  const cont = parseCard(c.inputs("cards").find((a) => parseCard(a)?.kind === "cont"));
  if (cont) {
    const lf = await clipLastFrame(cont.filename, cont.subfolder);
    if (!lf.ok || !lf.filename) throw new Error(`Continuity: could not take the last frame (${lf.error ?? "unknown"})`);
    firstFile = lf.filename;
  }
  const chain2 = p.chain_last !== false;
  const pvCfg = await previewOf(c, "taeltx2_3");
  const clips = resume?.clips ?? [];
  if (resume?.firstFile) firstFile = String(resume.firstFile);
  const plan = (i, promptId) => {
    if (prompts.length > 1) writePlan(c.node.id, { kind: "ltx", promptSrc, seed0, i, clips, firstFile, promptId });
  };
  for (let i = Number(resume?.i ?? 0); i < prompts.length; i++) {
    if (c.signal?.aborted) throw new Error("cancelled");
    let attach;
    if (resume && i === Number(resume.i) && resume.promptId) {
      const r = await recoverPrompt(String(resume.promptId));
      if (r === "failed") throw new Error(`clip ${i + 1} failed while the page was closed`);
      attach = r === null ? void 0 : String(resume.promptId);
    }
    plan(i);
    const graph = await buildLtxGraph({
      prompt: prompts[i],
      seconds,
      aspect: str(p.aspect, "16:9"),
      megapixels: num2(p.megapixels, 1),
      first: firstFile,
      last: i === prompts.length - 1 ? lastFile : void 0,
      seed: seed0 + i,
      steps: num2(p.steps, 12),
      cfg: num2(p.cfg, 1),
      sampler: str(p.sampler, "euler_ancestral"),
      scheduler: str(p.scheduler, "linear_quadratic"),
      stage2Sigmas: str(p.stage2, "0.85, 0.7250, 0.4219, 0.0"),
      loras: [...p.turbo_mode && str(p.turbo_lora, "none") !== "none" ? [lora("turbo_lora", "turbo_strength")] : [], lora("lora1", "lora1_strength"), lora("lora2", "lora2_strength"), ...cardLoras(c)],
      models: settings.video,
      saveSubfolder: settings.saveSubfolder,
      size,
      preview: pvCfg
    });
    if (prompts.length === 1) return runGraph(c, graph, pvCfg?.key);
    const base2 = i / prompts.length;
    const res = await runPrompt(graph, { onProgress: (pct, label) => c.progress(Math.round((base2 + pct / 100 / prompts.length) * 100), `clip ${i + 1}/${prompts.length} ${label ?? ""}`), signal: c.signal, previewKey: pvCfg?.key, onPreview: c.preview, attach, onQueued: (pid) => plan(i, pid) });
    const vf = [...res.videos, ...res.images].find((f) => VIDEO_EXT.test(f.filename));
    if (!vf) throw new Error(`clip ${i + 1}: ComfyUI returned no video`);
    clips.push({ filename: vf.filename, subfolder: vf.subfolder ?? "" });
    if (chain2 && i < prompts.length - 1) {
      const lf = await clipLastFrame(vf.filename, vf.subfolder ?? "");
      if (!lf.ok || !lf.filename) throw new Error(`clip ${i + 1}: could not take the last frame (${lf.error ?? "unknown"})`);
      firstFile = lf.filename;
    }
  }
  plan(prompts.length);
  const assets = clips.map((f) => assetFromFile({ filename: f.filename, subfolder: f.subfolder, type: "output" }, "video", "video"));
  if (p.stitch !== false) {
    c.progress(98, "stitching\u2026");
    const st = await stitchClips(clips, `${settings.saveSubfolder}/LTX25_full`);
    if (!st.ok || !st.filename) throw new Error(`stitch failed: ${st.error ?? "unknown"}`);
    return [assetFromFile({ filename: st.filename, subfolder: st.subfolder ?? "", type: "output" }, "video", "video"), ...assets];
  }
  return assets;
}
var RUNNERS = {
  ...EXTRA_RUNNERS,
  // ---- sources / data
  prompt: async (c) => {
    const extra = c.inputs("vars").map((a) => a.text ?? "").filter(Boolean);
    const out = textAsset([str(c.p.text), ...extra].filter(Boolean).join("\n"));
    const camera = c.inputs("camera").map(parseCard).find((j) => j?.kind === "camera" && j.on);
    if (camera) out.meta = { camera: camera.state, cameraApplied: c.p.cameraApplied };
    return [out];
  },
  "camera-control": async (c) => [textAsset(JSON.stringify({ kind: "camera", on: cameraOnOf(c.p), state: cameraStateOf(c.p) }), "camera")],
  "melody-editor": async (c) => {
    const abc = str(c.p.abc);
    if (!abc.trim()) throw new Error("Open the editor (double-click the node) and play or draw a melody first");
    return [textAsset(abc, "abc")];
  },
  "text-data": async (c) => [textAsset(str(c.p.text))],
  concat: async (c) => {
    const out = textAsset(c.inputs("texts").map((a) => a.text ?? "").filter(Boolean).join(str(c.p.separator, ", ")));
    const camera = c.inputs("texts").find((a) => a.meta?.camera);
    if (camera) out.meta = { camera: camera.meta.camera, cameraApplied: camera.meta.cameraApplied };
    return [out];
  },
  number: async (c) => [textAsset(String(num2(c.p.value)), "value")],
  "seed-node": async (c) => [textAsset(String(num2(c.p.value, 0)), "value")],
  toggle: async (c) => [textAsset(c.p.value ? "true" : "false", "value")],
  // ---- LLM (four backends, chosen in Settings)
  "llm-tj": async (c) => {
    const t2 = c.text("text");
    const prompt = [t2, str(c.p.prompt)].filter(Boolean).join("\n\n");
    const images = c.inputs("image");
    if (!prompt && !images.length) throw new Error("Give the LLM some text or an image");
    c.progress(10, "asking the model\u2026");
    const temperature = num2(c.p.temperature, 0);
    return [textAsset(await runLlm({ system: textOnlySystem(c), prompt, images, temperature: temperature > 0 ? temperature : void 0 }))];
  },
  "prompt-enhancer": async (c) => {
    const t2 = need2(c.text("text") || void 0, "Text");
    c.progress(10, "enhancing\u2026");
    const own = c.inputs("image");
    const down2 = own.length ? null : downstreamImages(c.node.id);
    const imgs = own.length ? own : down2.images.map((x) => x.asset);
    const ms = styleOf(c.node.id, { fmt: c.p.fmt, aes: c.p.aes, extra: c.p.style, purpose_sel: c.p.purpose }, { model_format: "Universal Natural Language", purpose: str(c.p.purpose) || down2?.purpose || "Image" });
    if (imgs.length) return [textAsset(await enhanceWithImages({ idea: t2, images: imgs, purpose: ms.purpose, modelStyle: ms, progress: c.progress }))];
    return [textAsset(await runLlm({ system: "", prompt: t2, style: ms }))];
  },
  "music-writer": async (c) => {
    const t2 = need2(c.text("text") || void 0, "Text");
    const key = { "lyrics from theme": "lyrics_from_theme", "lyrics from title": "lyrics_from_title", "enhance lyrics": "lyrics_enhance", "style caption \u2014 Ace-Step": "caption_acestep", "style caption \u2014 MiniMax Music": "caption_minimax", "style caption \u2014 YuE2": "caption_yue2", "cover prompt": "cover_prompt", "song title": "title" }[str(c.p.task)] ?? "lyrics_from_theme";
    c.progress(10, "loading prompt\u2026");
    const lib = await getJson("/music_one/llm/prompts");
    const system = lib.prompts?.[key];
    if (!system) throw new Error(`The MusicMaker prompt "${key}" was not found on the server`);
    c.progress(30, "writing\u2026");
    return [textAsset(await runLlm({ system, prompt: t2 }))];
  },
  "image-describer": async (c) => {
    const images = need2(c.inputs("image"), "Image");
    c.progress(10, "looking at the image\u2026");
    const system = ["You describe images.", TASKS[str(c.p.task)] ?? TASKS["Plain description"], "Output ONLY the description, no preamble.", str(c.p.guidelines)].filter(Boolean).join("\n");
    return [textAsset(await runLlm({ system, prompt: "Describe this image.", images }))];
  },
  // ---- image generation
  "image-generate": imageRunner((c) => c.engineId === "moss-r2i" ? "r2i" : "t2i"),
  "camera-angle": imageRunner(() => "edit"),
  controlnet: imageRunner(() => "controlnet"),
  "krea2-control": imageRunner(() => "krea2control"),
  "krea2-edit": imageRunner(() => "regionedit"),
  "krea2-identity": imageRunner(() => "identity"),
  "anima-control": imageRunner(() => "animactrl"),
  "face-redraw": imageRunner(() => "facedraw"),
  "image-edit": imageRunner((c) => c.engineId === "moss-depth" ? "mossdepth" : c.engineId === "moss-edit" ? "mossedit" : c.engineId === "klein-edit" || c.engineId === "qwen-edit" || c.engineId === "qwen21-edit" || c.engineId === "ideogram46-edit" || !c.engineId ? "edit" : "i2i"),
  inpaint: imageRunner(() => "inpaint"),
  outpaint: imageRunner(() => "outpaint"),
  "face-swap": imageRunner(() => "faceswap"),
  "remove-bg": imageRunner(() => "removebg"),
  upscale: async (c) => {
    const src = need2(c.inputs("image")[0], "Image");
    if (c.engineId !== "esrgan") return upscaleTab(c, src);
    let model = str(c.p.upscale_model);
    if (!model || model === "none") model = (await loadOptions("upscalers")).find((x) => x !== "none") ?? "";
    if (!model) throw new Error("No upscale model found in ComfyUI/models/upscale_models");
    const file = await ensureInput(src);
    const sub = useSettings.getState().saveSubfolder;
    const g = {
      u1: { class_type: "LoadImage", inputs: { image: file } },
      u2: { class_type: "UpscaleModelLoader", inputs: { model_name: model } },
      u3: { class_type: "ImageUpscaleWithModel", inputs: { upscale_model: ["u2", 0], image: ["u1", 0] } }
    };
    let last = ["u3", 0];
    const by = num2(c.p.scale_by, 1);
    if (by !== 1) {
      g.u4 = { class_type: "ImageScaleBy", inputs: { image: last, upscale_method: "lanczos", scale_by: by } };
      last = ["u4", 0];
    }
    g.u5 = { class_type: "SaveImage", inputs: { images: last, filename_prefix: `${sub}/upscale` } };
    return runGraph(c, g);
  },
  "music-generate": async (c) => {
    const p = c.p;
    const si = c.inputs("seed_in")[0];
    const sv = si ? num2(si.text, -1) : num2(p.seed, -1);
    const stages = c.engineId === "minimax" || c.engineId === "yue2" ? [num2(p.steps1, 30)] : [num2(p.steps1, 30), num2(p.steps2, 20), num2(p.steps3, 15)];
    const graph = await buildMusicGraph({
      engine: c.engineId === "minimax" ? "minimax" : c.engineId === "yue2" ? "yue2" : "acestep",
      melodyAbc: c.text("melody") || void 0,
      coverAudio: c.inputs("cover")[0] ? await ensureInput(c.inputs("cover")[0]) : void 0,
      temperature: num2(p.temperature, 1),
      topP: num2(p.top_p, 0.95),
      topK: num2(p.top_k, 100),
      repetition: num2(p.repetition, 1.2),
      caption: c.text("prompt"),
      lyrics: c.text("lyrics"),
      seconds: num2(p.seconds, 60),
      seed: noteSeed(c, sv < 0 ? Math.floor(Math.random() * 2 ** 40) : sv),
      bpm: num2(p.bpm, 120),
      keyscale: str(p.keyscale, "A minor"),
      timesignature: str(p.timesignature, "4"),
      language: str(p.language, "en"),
      format: str(p.format, "flac"),
      stageSteps: stages,
      cfg: num2(p.cfg, 1),
      models: useSettings.getState().music,
      saveSubfolder: useSettings.getState().saveSubfolder
    });
    return runGraph(c, graph);
  },
  "comfy-workflow": async (c) => {
    const { graph, error } = parseWorkflow(str(c.p.workflow));
    if (error) throw new Error(error);
    if (!graph) throw new Error("Load a workflow JSON first (open the node's advanced section)");
    const g = JSON.parse(JSON.stringify(graph));
    const prompt = c.text("prompt");
    if (prompt && str(c.p.prompt_target)) setField(g, str(c.p.prompt_target), prompt);
    const imgs = c.inputs("image");
    if (imgs[0] && str(c.p.image_target)) setField(g, str(c.p.image_target), await ensureInput(imgs[0]));
    if (imgs[1] && str(c.p.image2_target)) setField(g, str(c.p.image2_target), await ensureInput(imgs[1]));
    const vid = c.inputs("video")[0];
    if (vid && str(c.p.video_target)) setField(g, str(c.p.video_target), await ensureInput(vid));
    if (str(c.p.seed_target)) {
      const si = c.inputs("seed_in")[0];
      const sv = si ? num2(si.text, -1) : num2(c.p.seed, -1);
      setField(g, str(c.p.seed_target), noteSeed(c, sv < 0 ? Math.floor(Math.random() * 2 ** 40) : sv));
    }
    return runGraph(c, g);
  },
  "video-generate": async (c) => {
    if (c.engineId === "h3" || c.engineId === "h3-ref") return runH3(c);
    return runLtx(c);
  },
  // ---- browser-side edits
  crop: opRunner("crop"),
  resize: opRunner("resize"),
  blur: opRunner("blur"),
  levels: opRunner("levels"),
  "rotate-flip": opRunner("rotate-flip"),
  "color-correct": opRunner("color-correct"),
  sharpen: opRunner("sharpen"),
  grayscale: opRunner("grayscale"),
  threshold: opRunner("threshold"),
  posterize: opRunner("posterize"),
  "hue-rotate": opRunner("hue-rotate"),
  vignette: opRunner("vignette"),
  pixelate: opRunner("pixelate"),
  invert: opRunner("invert"),
  channels: async (c) => {
    const img = await loadBitmap(need2(c.inputs("image")[0], "Image"));
    const { image, mask } = channelOp(img, str(c.p.channel));
    return [await canvasToAsset(image, "image"), await canvasToAsset(mask, "mask")];
  },
  blend: async (c) => {
    const base2 = await loadBitmap(need2(c.inputs("base")[0], "Base"));
    const top = await loadBitmap(need2(c.inputs("top")[0], "Top"));
    const m = c.inputs("mask")[0];
    return [await canvasToAsset(blendOp(base2, top, m ? await loadBitmap(m) : null, c.p))];
  },
  "mask-grow": async (c) => {
    const img = await loadBitmap(need2(c.inputs("mask")[0], "Mask"));
    return [await canvasToAsset(maskGrow(img, num2(c.p.amount, 8), num2(c.p.feather)), "mask")];
  },
  "invert-mask": async (c) => [await canvasToAsset(invertMask(await loadBitmap(need2(c.inputs("mask")[0], "Mask"))), "mask")],
  "color-palette": async (c) => {
    const img = await loadBitmap(need2(c.inputs("image")[0], "Image"));
    return [textAsset(palette(img, num2(c.p.count, 5)).join(", "))];
  },
  "extract-frame": async (c) => {
    const v = need2(c.inputs("video")[0], "Video");
    return [await canvasToAsset(await videoFrame(v, num2(c.p.position, 100)))];
  },
  painter: async (c) => {
    if (!c.node.results.length) throw new Error("Open the Painter (double-click the preview) and draw first");
    return c.node.results;
  },
  router: async (c) => c.inputs("image").slice(0, 1).map((a) => ({ ...a, port: "image" })),
  // ---- sinks: nothing to compute
  export: async () => [],
  preview: async (c) => c.inputs("image").slice(0, 1).map((a) => ({ ...a, port: "out" })),
  compare: async () => [],
  note: async () => []
};
function opRunner(op) {
  return async (c) => {
    const img = await loadBitmap(need2(c.inputs("image")[0], "Image"));
    c.progress(30, op);
    return [await canvasToAsset(applyOp(op, img, c.p))];
  };
}

// mcp/server.ts
init_registry();
init_comfy();
useSettings.getState().set({ comfyUrl: process.env.COMFY_URL ?? "http://127.0.0.1:8188" });
var text2 = (t2) => ({ content: [{ type: "text", text: t2 }] });
var fail = (t2) => ({ isError: true, content: [{ type: "text", text: t2 }] });
async function saveAssets(assets, dir, stem) {
  fs.mkdirSync(dir, { recursive: true });
  const out = [];
  let i = 0;
  for (const a of assets) {
    if (a.type === "text") continue;
    const ext = path2.extname(a.file?.filename ?? "") || (a.type === "video" ? ".mp4" : a.type === "audio" ? ".flac" : ".png");
    const p = path2.resolve(dir, `${stem}_${String(++i).padStart(2, "0")}${ext}`);
    fs.writeFileSync(p, Buffer.from(await (await fetchBlob(a)).arrayBuffer()));
    out.push(p);
  }
  return out;
}
var textPort = (nodeId) => byId.get(nodeId)?.inputs.find((i) => i.type === "text")?.id ?? "prompt";
async function generate(a) {
  const defId = String(a.node ?? "image-generate");
  const def = byId.get(defId);
  if (!def || def.kind !== "generate" && def.kind !== "llm") throw new Error(`"${defId}" is not a generator node. Use canvers_list_nodes.`);
  const eng = engineFor(def, a.engine);
  const params = { ...defaultParams(def, eng?.id), ...a.params ?? {} };
  const nodes = [
    { id: "target", defId, x: 0, y: 0, engineId: eng?.id, params, results: [], activeResult: 0 },
    { id: "prompt", defId: "prompt", x: 0, y: 0, params: { text: String(a.prompt ?? "") }, results: [], activeResult: 0 }
  ];
  const edges = [{ id: "e0", source: "prompt", sourceHandle: "text", target: "target", targetHandle: textPort(defId) }];
  const imgPort = def.inputs.find((i) => i.type === "image")?.id;
  for (const [i, f] of (a.images ?? []).entries()) {
    if (!imgPort) break;
    const { uploadToInput: uploadToInput2, assetFromFile: assetFromFile2 } = await Promise.resolve().then(() => (init_comfy(), comfy_exports));
    const blob = new Blob([fs.readFileSync(f)], { type: /\.jpe?g$/i.test(f) ? "image/jpeg" : "image/png" });
    nodes.push({ id: `ref${i}`, defId: "import", x: 0, y: 0, params: {}, results: [assetFromFile2(await uploadToInput2(blob), "image")], activeResult: 0 });
    edges.push({ id: `er${i}`, source: `ref${i}`, sourceHandle: "image", target: "target", targetHandle: imgPort });
  }
  let results = [];
  await executeGraph({ nodes, edges }, "target", { done: (id, assets) => {
    if (id === "target") results = assets;
  } });
  const files = await saveAssets(results, String(a.output_dir ?? process.cwd()), String(a.name ?? "canvers"));
  return text2(files.length ? `Saved:
${files.join("\n")}` : results.map((r) => r.text).join("\n"));
}
async function runCanvas(a) {
  const p = JSON.parse(fs.readFileSync(String(a.path), "utf8"));
  const fed = new Set(p.edges.map((e) => e.source));
  const targets = a.node_id ? [String(a.node_id)] : p.nodes.filter((n4) => byId.get(n4.defId) && !fed.has(n4.id) && ["generate", "llm"].includes(byId.get(n4.defId).kind)).map((n4) => n4.id);
  if (!targets.length) throw new Error("No generator/LLM node to run.");
  const lines = [];
  for (const t2 of targets) {
    let res = [];
    await executeGraph({ nodes: p.nodes, edges: p.edges }, t2, { done: (id, assets) => {
      if (id === t2) res = assets;
    } });
    const files = await saveAssets(res, String(a.output_dir ?? path2.dirname(String(a.path))), `${path2.basename(String(a.path), ".json")}_${t2}`);
    lines.push(`${t2}: ${files.join(", ") || res.map((r) => r.text).join(" ")}`);
  }
  return text2(lines.join("\n"));
}
function buildCanvas(a) {
  const def = byId.get("image-generate");
  const eng = engineFor(def, a.engine);
  const items = a.prompts ?? [];
  const nodes = [];
  const edges = [];
  items.forEach((prompt, i) => {
    const y = i * 420;
    nodes.push({ id: `p${i}`, defId: "prompt", x: 0, y, w: 340, params: { text: prompt }, results: [], activeResult: 0 });
    nodes.push({ id: `g${i}`, defId: "image-generate", x: 420, y, engineId: eng.id, params: defaultParams(def, eng.id), results: [], activeResult: 0 });
    edges.push({ id: `e${i}`, source: `p${i}`, sourceHandle: "text", target: `g${i}`, targetHandle: "prompt" });
  });
  const project = { app: "ai-one-studio-canvers", version: 1, id: `mcp${Date.now()}`, name: String(a.name ?? "mcp canvas"), nodes, edges, updatedAt: (/* @__PURE__ */ new Date()).toISOString() };
  const out = path2.resolve(String(a.path ?? `${project.name.replace(/\W+/g, "_")}.canvers.json`));
  fs.writeFileSync(out, JSON.stringify(project, null, 1));
  return text2(`Canvas written: ${out} (${items.length} prompt \u2192 generate pairs). Open it in the app, or run it with canvers_run_canvas.`);
}
var TOOLS = [
  {
    name: "canvers_status",
    description: "Check the ComfyUI + STUDIO_ONE connection.",
    inputSchema: { type: "object", properties: {} },
    run: async () => {
      const s = await systemStats();
      return text2(`ComfyUI ${s.system?.comfyui_version} \xB7 ${s.devices?.[0]?.name ?? "cpu"}`);
    }
  },
  {
    name: "canvers_list_nodes",
    description: "List node types and the engines of the generator nodes.",
    inputSchema: { type: "object", properties: {} },
    run: async () => text2(REGISTRY.map((d) => `${d.id} \u2014 ${d.title} [${d.kind}]${d.engines ? " engines: " + d.engines.map((e) => e.id).join(", ") : ""}`).join("\n"))
  },
  {
    name: "canvers_generate",
    description: 'Run a generator node once (image, edit, video, music\u2026) and save the result files. node: image-generate | image-edit | inpaint | outpaint | face-swap | remove-bg | upscale | video-generate | music-generate. engine: see canvers_list_nodes. params: node parameters, e.g. {"aspect":"16:9","steps":8}.',
    inputSchema: { type: "object", properties: { prompt: { type: "string" }, node: { type: "string" }, engine: { type: "string" }, params: { type: "object" }, images: { type: "array", items: { type: "string" }, description: "local image file paths (references / source)" }, output_dir: { type: "string" }, name: { type: "string" } }, required: ["prompt"] },
    run: generate
  },
  {
    name: "canvers_llm",
    description: "Ask the LLM configured in the app (Local GGUF / ComfyUI TextGenerate / OpenRouter / Connect Custom).",
    inputSchema: { type: "object", properties: { prompt: { type: "string" }, system: { type: "string" } }, required: ["prompt"] },
    run: async (a) => {
      await loadServerSettings();
      return text2(await runLlm({ system: String(a.system ?? "You are a helpful assistant."), prompt: String(a.prompt) }));
    }
  },
  {
    name: "canvers_build_canvas",
    description: "Write a .canvers.json canvas with one prompt \u2192 image-generate pair per prompt.",
    inputSchema: { type: "object", properties: { prompts: { type: "array", items: { type: "string" } }, engine: { type: "string" }, name: { type: "string" }, path: { type: "string" } }, required: ["prompts"] },
    run: async (a) => buildCanvas(a)
  },
  {
    name: "canvers_run_canvas",
    description: "Run the generator nodes of a .canvers.json file headlessly and save the outputs (browser-only edit nodes are not supported here).",
    inputSchema: { type: "object", properties: { path: { type: "string" }, node_id: { type: "string" }, output_dir: { type: "string" } }, required: ["path"] },
    run: runCanvas
  }
];
var send = (m) => process.stdout.write(JSON.stringify(m) + "\n");
async function handle(msg) {
  const { id, method, params } = msg;
  try {
    if (method === "initialize") return send({ jsonrpc: "2.0", id, result: { protocolVersion: params?.protocolVersion ?? "2024-11-05", capabilities: { tools: {} }, serverInfo: { name: "ai-one-studio-canvers", version: "2.70.1" } } });
    if (method === "tools/list") return send({ jsonrpc: "2.0", id, result: { tools: TOOLS.map(({ run: _r, ...t2 }) => t2) } });
    if (method === "tools/call") {
      const tool = TOOLS.find((t2) => t2.name === params?.name);
      if (!tool) return send({ jsonrpc: "2.0", id, result: fail(`unknown tool ${params?.name}`) });
      try {
        return send({ jsonrpc: "2.0", id, result: await tool.run(params?.arguments ?? {}) });
      } catch (e) {
        return send({ jsonrpc: "2.0", id, result: fail(e.message) });
      }
    }
    if (method === "ping") return send({ jsonrpc: "2.0", id, result: {} });
    if (id !== void 0) send({ jsonrpc: "2.0", id, error: { code: -32601, message: `method not found: ${method}` } });
  } catch (e) {
    if (id !== void 0) send({ jsonrpc: "2.0", id, error: { code: -32603, message: e.message } });
  }
}
var buf = "";
process.stdin.setEncoding("utf8");
process.stdin.on("data", (d) => {
  buf += d;
  let i;
  while ((i = buf.indexOf("\n")) >= 0) {
    const line = buf.slice(0, i).trim();
    buf = buf.slice(i + 1);
    if (line) void handle(JSON.parse(line));
  }
});
/*! Bundled license information:

react/cjs/react.production.min.js:
  (**
   * @license React
   * react.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react.development.js:
  (**
   * @license React
   * react.development.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react-jsx-runtime.production.min.js:
  (**
   * @license React
   * react-jsx-runtime.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react-jsx-runtime.development.js:
  (**
   * @license React
   * react-jsx-runtime.development.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)
*/
