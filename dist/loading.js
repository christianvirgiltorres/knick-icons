// Generated from icons/loading.svg
import { createElement as h, useId } from "react";

export function Loading({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("style", {"data-knick-motion": ""}, "@media (prefers-reduced-motion: no-preference) {\n      svg > .knick-loading-motion { transform-origin: center; transform-box: view-box; animation: knick-loading-cycle 950ms linear infinite; }\n      @keyframes knick-loading-cycle { to { transform: rotate(1turn); } }\n    }"),
    h("defs", null, h("linearGradient", {"id": id + "-knick-loading-metal", "x1": ".22", "y1": "0", "x2": ".70", "y2": "1"}, h("stop", {"offset": "0", "stopColor": "#d4d4da"}), h("stop", {"offset": "0.27", "stopColor": "#aaaab4"}), h("stop", {"offset": "0.66", "stopColor": "#82828e"}), h("stop", {"offset": "1", "stopColor": "#555561"})), h("path", {"id": id + "-knick-loading-window", "d": "M18.15 5.45C21.88 8.19 22.61 13.77 19.95 17.62C17.05 21.89 10.95 23.05 6.63 19.82C2.69 16.87 1.91 11.64 4.14 7.81C5.75 5.06 8.49 3.27 11.78 3.1C12.1 3.08 12.15 3.49 11.85 3.56C8.97 4.2 6.89 6.06 5.86 8.63C4.58 11.83 5.6 15.5 8.31 17.42C11.34 19.57 15.69 18.82 17.72 15.78C19.47 13.15 18.88 9.76 16.19 7.9C14.56 6.77 16.3 4.09 18.15 5.45Z"}), h("g", {"id": id + "-knick-loading-rear"}, h("use", {"href": "#" + id + "-knick-loading-window", "transform": "translate(0.07 0.29)", "fill": "#55555f"}), h("use", {"href": "#" + id + "-knick-loading-window", "fill": "url(#" + id + "-knick-loading-metal)", "stroke": "url(#" + id + "-knick-loading-bevel)", "strokeWidth": "0.21", "strokeLinejoin": "round"})), h("linearGradient", {"id": id + "-knick-loading-bevel", "x1": ".15", "y1": "0", "x2": ".7", "y2": "1"}, h("stop", {"offset": "0", "stopColor": "#fafafd", "stopOpacity": "0.93"}), h("stop", {"offset": "0.31", "stopColor": "#e5e5ec", "stopOpacity": "0.64"}), h("stop", {"offset": "0.7", "stopColor": "#898995", "stopOpacity": "0.55"}), h("stop", {"offset": "1", "stopColor": "#575763", "stopOpacity": "0.82"})), h("filter", {"id": id + "-knick-loading-cast", "filterUnits": "userSpaceOnUse", "x": "-1", "y": "-1", "width": "26", "height": "26", "colorInterpolationFilters": "sRGB"}, h("feOffset", {"in": "SourceAlpha", "dx": "0.11", "dy": "0.39"}), h("feGaussianBlur", {"stdDeviation": "0.28"}), h("feComponentTransfer", null, h("feFuncA", {"type": "linear", "slope": "0.29"})), h("feMerge", null, h("feMergeNode", null), h("feMergeNode", {"in": "SourceGraphic"})))),
    h("g", {"className": "knick-loading-motion"}, h("g", {"filter": "url(#" + id + "-knick-loading-cast)"}, h("use", {"href": "#" + id + "-knick-loading-rear"})))
  );
}
