(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([
  "object" == typeof document ? document.currentScript : void 0,
  61080,
  (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", { value: !0 }),
      Object.defineProperty(r, "default", {
        enumerable: !0,
        get: function () {
          return l;
        },
      });
    let i = e.r(73576),
      n = "u" < typeof window,
      o = n ? () => {} : i.useLayoutEffect,
      a = n ? () => {} : i.useEffect;
    function l(e) {
      let { headManager: t, reduceComponentsToState: r } = e;
      function l() {
        if (t && t.mountedInstances) {
          let e = i.Children.toArray(
            Array.from(t.mountedInstances).filter(Boolean)
          );
          t.updateHead(r(e));
        }
      }
      return (
        n && (t?.mountedInstances?.add(e.children), l()),
        o(
          () => (
            t?.mountedInstances?.add(e.children),
            () => {
              t?.mountedInstances?.delete(e.children);
            }
          )
        ),
        o(
          () => (
            t && (t._pendingUpdate = l),
            () => {
              t && (t._pendingUpdate = l);
            }
          )
        ),
        a(
          () => (
            t &&
              t._pendingUpdate &&
              (t._pendingUpdate(), (t._pendingUpdate = null)),
            () => {
              t &&
                t._pendingUpdate &&
                (t._pendingUpdate(), (t._pendingUpdate = null));
            }
          )
        ),
        null
      );
    }
  },
  52991,
  (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", { value: !0 });
    var i = {
      default: function () {
        return g;
      },
      defaultHead: function () {
        return c;
      },
    };
    for (var n in i) Object.defineProperty(r, n, { enumerable: !0, get: i[n] });
    let o = e.r(81258),
      a = e.r(44066),
      l = e.r(76350),
      s = a._(e.r(73576)),
      u = o._(e.r(61080)),
      d = e.r(37090);
    function c() {
      return [
        (0, l.jsx)("meta", { charSet: "utf-8" }, "charset"),
        (0, l.jsx)(
          "meta",
          { name: "viewport", content: "width=device-width" },
          "viewport"
        ),
      ];
    }
    function f(e, t) {
      return "string" == typeof t || "number" == typeof t
        ? e
        : t.type === s.default.Fragment
        ? e.concat(
            s.default.Children.toArray(t.props.children).reduce(
              (e, t) =>
                "string" == typeof t || "number" == typeof t ? e : e.concat(t),
              []
            )
          )
        : e.concat(t);
    }
    e.r(72489);
    let m = ["name", "httpEquiv", "charSet", "itemProp"];
    function p(e) {
      let t, r, i, n;
      return e
        .reduce(f, [])
        .reverse()
        .concat(c().reverse())
        .filter(
          ((t = new Set()),
          (r = new Set()),
          (i = new Set()),
          (n = {}),
          (e) => {
            let o = !0,
              a = !1;
            if (e.key && "number" != typeof e.key && e.key.indexOf("$") > 0) {
              a = !0;
              let r = e.key.slice(e.key.indexOf("$") + 1);
              t.has(r) ? (o = !1) : t.add(r);
            }
            switch (e.type) {
              case "title":
              case "base":
                r.has(e.type) ? (o = !1) : r.add(e.type);
                break;
              case "meta":
                for (let t = 0, r = m.length; t < r; t++) {
                  let r = m[t];
                  if (e.props.hasOwnProperty(r))
                    if ("charSet" === r) i.has(r) ? (o = !1) : i.add(r);
                    else {
                      let t = e.props[r],
                        i = n[r] || new Set();
                      ("name" !== r || !a) && i.has(t)
                        ? (o = !1)
                        : (i.add(t), (n[r] = i));
                    }
                }
            }
            return o;
          })
        )
        .reverse()
        .map((e, t) => {
          let r = e.key || t;
          return s.default.cloneElement(e, { key: r });
        });
    }
    let g = function ({ children: e }) {
      let t = (0, s.useContext)(d.HeadManagerContext);
      return (0, l.jsx)(u.default, {
        reduceComponentsToState: p,
        headManager: t,
        children: e,
      });
    };
    ("function" == typeof r.default ||
      ("object" == typeof r.default && null !== r.default)) &&
      void 0 === r.default.__esModule &&
      (Object.defineProperty(r.default, "__esModule", { value: !0 }),
      Object.assign(r.default, r),
      (t.exports = r.default));
  },
  37848,
  (e, t, r) => {
    "use strict";
    function i({
      widthInt: e,
      heightInt: t,
      blurWidth: r,
      blurHeight: n,
      blurDataURL: o,
      objectFit: a,
    }) {
      let l = r ? 40 * r : e,
        s = n ? 40 * n : t,
        u = l && s ? `viewBox='0 0 ${l} ${s}'` : "";
      return `%3Csvg xmlns='http://www.w3.org/2000/svg' ${u}%3E%3Cfilter id='b' color-interpolation-filters='sRGB'%3E%3CfeGaussianBlur stdDeviation='20'/%3E%3CfeColorMatrix values='1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 100 -1' result='s'/%3E%3CfeFlood x='0' y='0' width='100%25' height='100%25'/%3E%3CfeComposite operator='out' in='s'/%3E%3CfeComposite in2='SourceGraphic'/%3E%3CfeGaussianBlur stdDeviation='20'/%3E%3C/filter%3E%3Cimage width='100%25' height='100%25' x='0' y='0' preserveAspectRatio='${
        u
          ? "none"
          : "contain" === a
          ? "xMidYMid"
          : "cover" === a
          ? "xMidYMid slice"
          : "none"
      }' style='filter: url(%23b);' href='${o}'/%3E%3C/svg%3E`;
    }
    Object.defineProperty(r, "__esModule", { value: !0 }),
      Object.defineProperty(r, "getImageBlurSvg", {
        enumerable: !0,
        get: function () {
          return i;
        },
      });
  },
  1183,
  (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", { value: !0 });
    var i = {
      VALID_LOADERS: function () {
        return o;
      },
      imageConfigDefault: function () {
        return a;
      },
    };
    for (var n in i) Object.defineProperty(r, n, { enumerable: !0, get: i[n] });
    let o = ["default", "imgix", "cloudinary", "akamai", "custom"],
      a = {
        deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
        imageSizes: [32, 48, 64, 96, 128, 256, 384],
        path: "/_next/image",
        loader: "default",
        loaderFile: "",
        domains: [],
        disableStaticImages: !1,
        minimumCacheTTL: 14400,
        formats: ["image/webp"],
        maximumDiskCacheSize: void 0,
        maximumRedirects: 3,
        maximumResponseBody: 5e7,
        dangerouslyAllowLocalIP: !1,
        dangerouslyAllowSVG: !1,
        contentSecurityPolicy: "script-src 'none'; frame-src 'none'; sandbox;",
        contentDispositionType: "attachment",
        localPatterns: void 0,
        remotePatterns: [],
        qualities: [75],
        unoptimized: !1,
        customCacheHandler: !1,
      };
  },
  4879,
  (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", { value: !0 }),
      Object.defineProperty(r, "getImgProps", {
        enumerable: !0,
        get: function () {
          return u;
        },
      }),
      e.r(72489);
    let i = e.r(42736),
      n = e.r(37848),
      o = e.r(1183),
      a = ["-moz-initial", "fill", "none", "scale-down", void 0];
    function l(e) {
      return void 0 !== e.default;
    }
    function s(e) {
      return void 0 === e
        ? e
        : "number" == typeof e
        ? Number.isFinite(e)
          ? e
          : NaN
        : "string" == typeof e && /^[0-9]+$/.test(e)
        ? parseInt(e, 10)
        : NaN;
    }
    function u(
      {
        src: e,
        sizes: t,
        unoptimized: r = !1,
        priority: d = !1,
        preload: c = !1,
        loading: f,
        className: m,
        quality: p,
        width: g,
        height: h,
        fill: y = !1,
        style: b,
        overrideSrc: x,
        onLoad: w,
        onLoadingComplete: v,
        placeholder: _ = "empty",
        blurDataURL: j,
        fetchPriority: C,
        decoding: P = "async",
        layout: S,
        objectFit: O,
        objectPosition: E,
        lazyBoundary: R,
        lazyRoot: M,
        ...k
      },
      z
    ) {
      var N;
      let I,
        D,
        $,
        { imgConf: A, showAltText: T, blurComplete: L, defaultLoader: U } = z,
        W = A || o.imageConfigDefault;
      if ("allSizes" in W) I = W;
      else {
        let e = [...W.deviceSizes, ...W.imageSizes].sort((e, t) => e - t),
          t = W.deviceSizes.sort((e, t) => e - t),
          r = W.qualities?.sort((e, t) => e - t);
        I = { ...W, allSizes: e, deviceSizes: t, qualities: r };
      }
      if (void 0 === U)
        throw Object.defineProperty(
          Error(
            "images.loaderFile detected but the file is missing default export.\nRead more: https://nextjs.org/docs/messages/invalid-images-config"
          ),
          "__NEXT_ERROR_CODE",
          { value: "E163", enumerable: !1, configurable: !0 }
        );
      let F = k.loader || U;
      delete k.loader, delete k.srcSet;
      let B = "__next_img_default" in F;
      if (B) {
        if ("custom" === I.loader)
          throw Object.defineProperty(
            Error(`Image with src "${e}" is missing "loader" prop.
Read more: https://nextjs.org/docs/messages/next-image-missing-loader`),
            "__NEXT_ERROR_CODE",
            { value: "E252", enumerable: !1, configurable: !0 }
          );
      } else {
        let e = F;
        F = (t) => {
          let { config: r, ...i } = t;
          return e(i);
        };
      }
      if (S) {
        "fill" === S && (y = !0);
        let e = {
          intrinsic: { maxWidth: "100%", height: "auto" },
          responsive: { width: "100%", height: "auto" },
        }[S];
        e && (b = { ...b, ...e });
        let r = { responsive: "100vw", fill: "100vw" }[S];
        r && !t && (t = r);
      }
      let q = "",
        G = s(g),
        H = s(h);
      if ((N = e) && "object" == typeof N && (l(N) || void 0 !== N.src)) {
        let t = l(e) ? e.default : e;
        if (!t.src)
          throw Object.defineProperty(
            Error(
              `An object should only be passed to the image component src parameter if it comes from a static image import. It must include src. Received ${JSON.stringify(
                t
              )}`
            ),
            "__NEXT_ERROR_CODE",
            { value: "E460", enumerable: !1, configurable: !0 }
          );
        if (!t.height || !t.width)
          throw Object.defineProperty(
            Error(
              `An object should only be passed to the image component src parameter if it comes from a static image import. It must include height and width. Received ${JSON.stringify(
                t
              )}`
            ),
            "__NEXT_ERROR_CODE",
            { value: "E48", enumerable: !1, configurable: !0 }
          );
        if (
          ((D = t.blurWidth),
          ($ = t.blurHeight),
          (j = j || t.blurDataURL),
          (q = t.src),
          !y)
        )
          if (G || H) {
            if (G && !H) {
              let e = G / t.width;
              H = Math.round(t.height * e);
            } else if (!G && H) {
              let e = H / t.height;
              G = Math.round(t.width * e);
            }
          } else (G = t.width), (H = t.height);
      }
      let X = !d && !c && ("lazy" === f || void 0 === f);
      (!(e = "string" == typeof e ? e : q) ||
        e.startsWith("data:") ||
        e.startsWith("blob:")) &&
        ((r = !0), (X = !1)),
        I.unoptimized && (r = !0),
        B &&
          !I.dangerouslyAllowSVG &&
          e.split("?", 1)[0].endsWith(".svg") &&
          (r = !0);
      let V = s(p),
        Y = Object.assign(
          y
            ? {
                position: "absolute",
                height: "100%",
                width: "100%",
                left: 0,
                top: 0,
                right: 0,
                bottom: 0,
                objectFit: O,
                objectPosition: E,
              }
            : {},
          T ? {} : { color: "transparent" },
          b
        ),
        Z =
          L || "empty" === _
            ? null
            : "blur" === _
            ? `url("data:image/svg+xml;charset=utf-8,${(0, n.getImageBlurSvg)({
                widthInt: G,
                heightInt: H,
                blurWidth: D,
                blurHeight: $,
                blurDataURL: j || "",
                objectFit: Y.objectFit,
              })}")`
            : `url("${_}")`,
        J = a.includes(Y.objectFit)
          ? "fill" === Y.objectFit
            ? "100% 100%"
            : "cover"
          : Y.objectFit,
        K = Z
          ? {
              backgroundSize: J,
              backgroundPosition: Y.objectPosition || "50% 50%",
              backgroundRepeat: "no-repeat",
              backgroundImage: Z,
            }
          : {},
        Q = (function ({
          config: e,
          src: t,
          unoptimized: r,
          width: n,
          quality: o,
          sizes: a,
          loader: l,
        }) {
          if (r) {
            if (t.startsWith("/") && !t.startsWith("//")) {
              let e = (0, i.getDeploymentId)();
              if (e) {
                let r = t.indexOf("?");
                if (-1 !== r) {
                  let i = new URLSearchParams(t.slice(r + 1));
                  i.get("dpl") ||
                    (i.append("dpl", e),
                    (t = t.slice(0, r) + "?" + i.toString()));
                } else t += `?dpl=${e}`;
              }
            }
            return { src: t, srcSet: void 0, sizes: void 0 };
          }
          let { widths: s, kind: u } = (function (
              { deviceSizes: e, allSizes: t },
              r,
              i
            ) {
              if (i) {
                let r = /(^|\s)(1?\d?\d)vw/g,
                  n = [];
                for (let e; (e = r.exec(i)); ) n.push(parseInt(e[2]));
                if (n.length) {
                  let r = 0.01 * Math.min(...n);
                  return { widths: t.filter((t) => t >= e[0] * r), kind: "w" };
                }
                return { widths: t, kind: "w" };
              }
              return "number" != typeof r
                ? { widths: e, kind: "w" }
                : {
                    widths: [
                      ...new Set(
                        [r, 2 * r].map(
                          (e) => t.find((t) => t >= e) || t[t.length - 1]
                        )
                      ),
                    ],
                    kind: "x",
                  };
            })(e, n, a),
            d = s.length - 1;
          return {
            sizes: a || "w" !== u ? a : "100vw",
            srcSet: s
              .map(
                (r, i) =>
                  `${l({ config: e, src: t, quality: o, width: r })} ${
                    "w" === u ? r : i + 1
                  }${u}`
              )
              .join(", "),
            src: l({ config: e, src: t, quality: o, width: s[d] }),
          };
        })({
          config: I,
          src: e,
          unoptimized: r,
          width: G,
          quality: V,
          sizes: t,
          loader: F,
        }),
        ee = X ? "lazy" : f;
      return {
        props: {
          ...k,
          loading: ee,
          fetchPriority: C,
          width: G,
          height: H,
          decoding: P,
          className: m,
          style: { ...Y, ...K },
          sizes: Q.sizes,
          srcSet: Q.srcSet,
          src: x || Q.src,
        },
        meta: { unoptimized: r, preload: c || d, placeholder: _, fill: y },
      };
    }
  },
  4044,
  (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", { value: !0 }),
      Object.defineProperty(r, "ImageConfigContext", {
        enumerable: !0,
        get: function () {
          return o;
        },
      });
    let i = e.r(81258)._(e.r(73576)),
      n = e.r(1183),
      o = i.default.createContext(n.imageConfigDefault);
  },
  34233,
  (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", { value: !0 }),
      Object.defineProperty(r, "RouterContext", {
        enumerable: !0,
        get: function () {
          return i;
        },
      });
    let i = e.r(81258)._(e.r(73576)).default.createContext(null);
  },
  2692,
  (e, t, r) => {
    "use strict";
    function i(e, t) {
      let r = e || 75;
      return t?.qualities?.length
        ? t.qualities.reduce(
            (e, t) => (Math.abs(t - r) < Math.abs(e - r) ? t : e),
            t.qualities[0]
          )
        : r;
    }
    Object.defineProperty(r, "__esModule", { value: !0 }),
      Object.defineProperty(r, "findClosestQuality", {
        enumerable: !0,
        get: function () {
          return i;
        },
      });
  },
  80934,
  (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", { value: !0 }),
      Object.defineProperty(r, "default", {
        enumerable: !0,
        get: function () {
          return a;
        },
      });
    let i = e.r(2692),
      n = e.r(42736);
    function o({ config: e, src: t, width: r, quality: a }) {
      let l = (0, n.getDeploymentId)();
      if (t.startsWith("/") && !t.startsWith("//")) {
        let e = t.indexOf("?");
        if (-1 !== e) {
          let r = new URLSearchParams(t.slice(e + 1)),
            i = r.get("dpl");
          if (i) {
            (l = i), r.delete("dpl");
            let n = r.toString();
            t = t.slice(0, e) + (n ? "?" + n : "");
          }
        }
      }
      if (
        t.startsWith("/") &&
        t.includes("?") &&
        e.localPatterns?.length === 1 &&
        "**" === e.localPatterns[0].pathname &&
        "" === e.localPatterns[0].search
      )
        throw Object.defineProperty(
          Error(`Image with src "${t}" is using a query string which is not configured in images.localPatterns.
Read more: https://nextjs.org/docs/messages/next-image-unconfigured-localpatterns`),
          "__NEXT_ERROR_CODE",
          { value: "E871", enumerable: !1, configurable: !0 }
        );
      let s = (0, i.findClosestQuality)(a, e);
      return `${e.path}?url=${encodeURIComponent(t)}&w=${r}&q=${s}${
        t.startsWith("/") && l ? `&dpl=${l}` : ""
      }`;
    }
    o.__next_img_default = !0;
    let a = o;
  },
  86032,
  (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", { value: !0 }),
      Object.defineProperty(r, "useMergedRef", {
        enumerable: !0,
        get: function () {
          return n;
        },
      });
    let i = e.r(73576);
    function n(e, t) {
      let r = (0, i.useRef)(null),
        n = (0, i.useRef)(null);
      return (0, i.useCallback)(
        (i) => {
          if (null === i) {
            let e = r.current;
            e && ((r.current = null), e());
            let t = n.current;
            t && ((n.current = null), t());
          } else e && (r.current = o(e, i)), t && (n.current = o(t, i));
        },
        [e, t]
      );
    }
    function o(e, t) {
      if ("function" != typeof e)
        return (
          (e.current = t),
          () => {
            e.current = null;
          }
        );
      {
        let r = e(t);
        return "function" == typeof r ? r : () => e(null);
      }
    }
    ("function" == typeof r.default ||
      ("object" == typeof r.default && null !== r.default)) &&
      void 0 === r.default.__esModule &&
      (Object.defineProperty(r.default, "__esModule", { value: !0 }),
      Object.assign(r.default, r),
      (t.exports = r.default));
  },
  83540,
  (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", { value: !0 }),
      Object.defineProperty(r, "Image", {
        enumerable: !0,
        get: function () {
          return w;
        },
      });
    let i = e.r(81258),
      n = e.r(44066),
      o = e.r(76350),
      a = n._(e.r(73576)),
      l = i._(e.r(55284)),
      s = i._(e.r(52991)),
      u = e.r(4879),
      d = e.r(1183),
      c = e.r(4044);
    e.r(72489);
    let f = e.r(34233),
      m = i._(e.r(80934)),
      p = e.r(86032),
      g = {
        deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
        imageSizes: [32, 48, 64, 96, 128, 256, 384],
        qualities: [75],
        path: "/_next/image",
        loader: "default",
        dangerouslyAllowSVG: !1,
        unoptimized: !0,
      };
    function h(e, t, r, i, n, o, a) {
      let l = e?.src;
      e &&
        e["data-loaded-src"] !== l &&
        ((e["data-loaded-src"] = l),
        ("decode" in e ? e.decode() : Promise.resolve())
          .catch(() => {})
          .then(() => {
            if (e.parentElement && e.isConnected) {
              if (("empty" !== t && n(!0), r?.current)) {
                let t = new Event("load");
                Object.defineProperty(t, "target", { writable: !1, value: e });
                let i = !1,
                  n = !1;
                r.current({
                  ...t,
                  nativeEvent: t,
                  currentTarget: e,
                  target: e,
                  isDefaultPrevented: () => i,
                  isPropagationStopped: () => n,
                  persist: () => {},
                  preventDefault: () => {
                    (i = !0), t.preventDefault();
                  },
                  stopPropagation: () => {
                    (n = !0), t.stopPropagation();
                  },
                });
              }
              i?.current && i.current(e);
            }
          }));
    }
    function y(e) {
      return a.use ? { fetchPriority: e } : { fetchpriority: e };
    }
    "u" < typeof window && (globalThis.__NEXT_IMAGE_IMPORTED = !0);
    let b = (0, a.forwardRef)(
      (
        {
          src: e,
          srcSet: t,
          sizes: r,
          height: i,
          width: n,
          decoding: l,
          className: s,
          style: u,
          fetchPriority: d,
          placeholder: c,
          loading: f,
          unoptimized: m,
          fill: g,
          onLoadRef: b,
          onLoadingCompleteRef: x,
          setBlurComplete: w,
          setShowAltText: v,
          sizesInput: _,
          onLoad: j,
          onError: C,
          ...P
        },
        S
      ) => {
        let O = (0, a.useCallback)(
            (e) => {
              e && (C && (e.src = e.src), e.complete && h(e, c, b, x, w, m, _));
            },
            [e, c, b, x, w, C, m, _]
          ),
          E = (0, p.useMergedRef)(S, O);
        return (0, o.jsx)("img", {
          ...P,
          ...y(d),
          loading: f,
          width: n,
          height: i,
          decoding: l,
          "data-nimg": g ? "fill" : "1",
          className: s,
          style: u,
          sizes: r,
          srcSet: t,
          src: e,
          ref: E,
          onLoad: (e) => {
            h(e.currentTarget, c, b, x, w, m, _);
          },
          onError: (e) => {
            v(!0), "empty" !== c && w(!0), C && C(e);
          },
        });
      }
    );
    function x({ isAppRouter: e, imgAttributes: t }) {
      let r = {
        as: "image",
        imageSrcSet: t.srcSet,
        imageSizes: t.sizes,
        crossOrigin: t.crossOrigin,
        referrerPolicy: t.referrerPolicy,
        ...y(t.fetchPriority),
      };
      return e && l.default.preload
        ? (l.default.preload(t.src, r), null)
        : (0, o.jsx)(s.default, {
            children: (0, o.jsx)(
              "link",
              { rel: "preload", href: t.srcSet ? void 0 : t.src, ...r },
              "__nimg-" + t.src + t.srcSet + t.sizes
            ),
          });
    }
    let w = (0, a.forwardRef)((e, t) => {
      let r = (0, a.useContext)(f.RouterContext),
        i = (0, a.useContext)(c.ImageConfigContext),
        n = (0, a.useMemo)(() => {
          let e = g || i || d.imageConfigDefault,
            t = [...e.deviceSizes, ...e.imageSizes].sort((e, t) => e - t),
            r = e.deviceSizes.sort((e, t) => e - t),
            n = e.qualities?.sort((e, t) => e - t);
          return {
            ...e,
            allSizes: t,
            deviceSizes: r,
            qualities: n,
            localPatterns:
              "u" < typeof window ? i?.localPatterns : e.localPatterns,
          };
        }, [i]),
        { onLoad: l, onLoadingComplete: s } = e,
        p = (0, a.useRef)(l);
      (0, a.useEffect)(() => {
        p.current = l;
      }, [l]);
      let h = (0, a.useRef)(s);
      (0, a.useEffect)(() => {
        h.current = s;
      }, [s]);
      let [y, w] = (0, a.useState)(!1),
        [v, _] = (0, a.useState)(!1),
        { props: j, meta: C } = (0, u.getImgProps)(e, {
          defaultLoader: m.default,
          imgConf: n,
          blurComplete: y,
          showAltText: v,
        });
      return (0, o.jsxs)(o.Fragment, {
        children: [
          (0, o.jsx)(b, {
            ...j,
            unoptimized: C.unoptimized,
            placeholder: C.placeholder,
            fill: C.fill,
            onLoadRef: p,
            onLoadingCompleteRef: h,
            setBlurComplete: w,
            setShowAltText: _,
            sizesInput: e.sizes,
            ref: t,
          }),
          C.preload
            ? (0, o.jsx)(x, { isAppRouter: !r, imgAttributes: j })
            : null,
        ],
      });
    });
    ("function" == typeof r.default ||
      ("object" == typeof r.default && null !== r.default)) &&
      void 0 === r.default.__esModule &&
      (Object.defineProperty(r.default, "__esModule", { value: !0 }),
      Object.assign(r.default, r),
      (t.exports = r.default));
  },
  3348,
  (e) => {
    "use strict";
    var t = e.i(76350),
      r = e.i(73576);
    let i = (...e) =>
        e
          .filter((e, t, r) => !!e && "" !== e.trim() && r.indexOf(e) === t)
          .join(" ")
          .trim(),
      n = (e) => {
        let t = e.replace(/^([A-Z])|[\s-_]+(\w)/g, (e, t, r) =>
          r ? r.toUpperCase() : t.toLowerCase()
        );
        return t.charAt(0).toUpperCase() + t.slice(1);
      };
    var o = {
      xmlns: "http://www.w3.org/2000/svg",
      width: 24,
      height: 24,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 2,
      strokeLinecap: "round",
      strokeLinejoin: "round",
    };
    let a = (0, r.createContext)({}),
      l = (0, r.forwardRef)(
        (
          {
            color: e,
            size: t,
            strokeWidth: n,
            absoluteStrokeWidth: l,
            className: s = "",
            children: u,
            iconNode: d,
            ...c
          },
          f
        ) => {
          let {
              size: m = 24,
              strokeWidth: p = 2,
              absoluteStrokeWidth: g = !1,
              color: h = "currentColor",
              className: y = "",
            } = (0, r.useContext)(a) ?? {},
            b = l ?? g ? (24 * Number(n ?? p)) / Number(t ?? m) : n ?? p;
          return (0, r.createElement)(
            "svg",
            {
              ref: f,
              ...o,
              width: t ?? m ?? o.width,
              height: t ?? m ?? o.height,
              stroke: e ?? h,
              strokeWidth: b,
              className: i("lucide", y, s),
              ...(!u &&
                !((e) => {
                  for (let t in e)
                    if (t.startsWith("aria-") || "role" === t || "title" === t)
                      return !0;
                  return !1;
                })(c) && { "aria-hidden": "true" }),
              ...c,
            },
            [
              ...d.map(([e, t]) => (0, r.createElement)(e, t)),
              ...(Array.isArray(u) ? u : [u]),
            ]
          );
        }
      ),
      s = (e, t) => {
        let o = (0, r.forwardRef)(({ className: o, ...a }, s) =>
          (0, r.createElement)(l, {
            ref: s,
            iconNode: t,
            className: i(
              `lucide-${n(e)
                .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
                .toLowerCase()}`,
              `lucide-${e}`,
              o
            ),
            ...a,
          })
        );
        return (o.displayName = n(e)), o;
      },
      u = s("check", [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]),
      d = s("copy", [
        [
          "rect",
          {
            width: "14",
            height: "14",
            x: "8",
            y: "8",
            rx: "2",
            ry: "2",
            key: "17jyea",
          },
        ],
        [
          "path",
          {
            d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",
            key: "zix9uf",
          },
        ],
      ]);
    e.s(
      [
        "CopyButton",
        0,
        function ({ value: e }) {
          let [i, n] = (0, r.useState)(!1);
          return (0, t.jsx)("button", {
            onClick: function () {
              navigator.clipboard.writeText(e),
                n(!0),
                setTimeout(() => n(!1), 1500);
            },
            className:
              "flex w-full shrink-0 items-center justify-center gap-2 rounded-lg border border-border bg-secondary px-4 py-3 text-sm font-semibold text-secondary-foreground transition-colors hover:bg-muted sm:w-auto",
            children: i
              ? (0, t.jsxs)(t.Fragment, {
                  children: [
                    (0, t.jsx)(u, { className: "h-4 w-4 text-primary" }),
                    "Copied",
                  ],
                })
              : (0, t.jsxs)(t.Fragment, {
                  children: [
                    (0, t.jsx)(d, { className: "h-4 w-4" }),
                    "Copy CA",
                  ],
                }),
          });
        },
      ],
      3348
    );
  },
  5057,
  (e) => {
    "use strict";
    var t = e.i(76350),
      r = e.i(73576);
    let i = [
      { label: "Hours", key: "hours" },
      { label: "Minutes", key: "minutes" },
      { label: "Seconds", key: "seconds" },
    ];
    function n() {
      let e = new Date(),
        t = new Intl.DateTimeFormat("en-US", {
          timeZone: "America/New_York",
          hour12: !1,
          year: "numeric",
          month: "2-digit",
          day: "2-digit",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        }).formatToParts(e),
        r = (e) => Number(t.find((t) => t.type === e)?.value),
        i = 34200 - (3600 * r("hour") + 60 * r("minute") + r("second"));
      return i <= 0 && (i += 86400), e.getTime() + 1e3 * i;
    }
    e.s([
      "Countdown",
      0,
      function () {
        let e,
          [o, a] = (0, r.useState)(null),
          [l, s] = (0, r.useState)(0);
        (0, r.useEffect)(() => {
          let e = n();
          a(e), s(e - Date.now());
          let t = setInterval(() => {
            let t = e - Date.now();
            if (t <= 0) {
              let e = n();
              a(e), s(e - Date.now());
            } else s(t);
          }, 1e3);
          return () => clearInterval(t);
        }, []);
        let u = {
          hours: Math.floor((e = Math.max(0, Math.floor(l / 1e3))) / 3600),
          minutes: Math.floor((e % 3600) / 60),
          seconds: e % 60,
        };
        return (0, t.jsx)("section", {
          className: "border-y border-border bg-card px-6 py-12",
          children: (0, t.jsxs)("div", {
            className:
              "mx-auto flex max-w-3xl flex-col items-center text-center",
            children: [
              (0, t.jsx)("p", {
                className:
                  "text-xs font-medium uppercase tracking-[0.3em] text-primary",
                children: "Liquidation event begins in",
              }),
              (0, t.jsx)("p", {
                className: "mt-2 text-pretty text-sm text-muted-foreground",
                children: "Counting down to market open — 9:30 AM EST",
              }),
              (0, t.jsx)("div", {
                className:
                  "mt-8 flex items-start justify-center gap-4 sm:gap-8",
                children: i.map((e) =>
                  (0, t.jsxs)(
                    "div",
                    {
                      className: "flex flex-col items-center",
                      children: [
                        (0, t.jsx)("span", {
                          className:
                            "font-mono text-5xl font-bold tabular-nums text-foreground sm:text-7xl",
                          suppressHydrationWarning: !0,
                          children:
                            null === o
                              ? "--"
                              : String(u[e.key]).padStart(2, "0"),
                        }),
                        (0, t.jsx)("span", {
                          className:
                            "mt-2 text-xs font-medium uppercase tracking-widest text-muted-foreground",
                          children: e.label,
                        }),
                      ],
                    },
                    e.key
                  )
                ),
              }),
            ],
          }),
        });
      },
    ]);
  },
]);
