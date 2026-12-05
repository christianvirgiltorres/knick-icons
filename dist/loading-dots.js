// Generated from icons/loading-dots.svg
import { createElement as h, useId } from "react";

export function LoadingDots({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("style", {"data-knick-motion": ""}, "@media (prefers-reduced-motion: no-preference) {\n      svg > .knick-loading-dots-motion:not(:target) { transform-origin: center; transform-box: view-box; animation: knick-loading-dots-cycle 960ms steps(8, end) infinite; }\n      @keyframes knick-loading-dots-cycle { to { transform: rotate(1turn); } }\n    }"),
    h("defs", null, h("linearGradient", {"id": id + "-knick-loading-dots-metal", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"stopColor": "#bcbcc5"}), h("stop", {"offset": ".54", "stopColor": "#91919b"}), h("stop", {"offset": "1", "stopColor": "#61616c"})), h("path", {"id": id + "-knick-loading-dots-window", "d": "M9.78 4.1a2.22 2.22 0 1 0 4.44 0a2.22 2.22 0 1 0 -4.44 0ZM16.74 6.41a0.85 0.85 0 1 0 1.7 0a0.85 0.85 0 1 0 -1.7 0ZM18.84 12a1.06 1.06 0 1 0 2.12 0a1.06 1.06 0 1 0 -2.12 0ZM16.36 17.59a1.23 1.23 0 1 0 2.46 0a1.23 1.23 0 1 0 -2.46 0ZM10.59 19.9a1.41 1.41 0 1 0 2.82 0a1.41 1.41 0 1 0 -2.82 0ZM4.82 17.59a1.59 1.59 0 1 0 3.18 0a1.59 1.59 0 1 0 -3.18 0ZM2.3 12a1.8 1.8 0 1 0 3.6 0a1.8 1.8 0 1 0 -3.6 0ZM4.41 6.41a2 2 0 1 0 4 0a2 2 0 1 0 -4 0Z"}), h("g", {"id": id + "-knick-loading-dots-rear"}, h("use", {"href": "#" + id + "-knick-loading-dots-window", "fill": "url(#" + id + "-knick-loading-dots-metal)"}))),
    h("g", {"id": id + "-knick-loading-dots-still", "className": "knick-loading-dots-motion"}, h("use", {"href": "#" + id + "-knick-loading-dots-rear"}))
  );
}
