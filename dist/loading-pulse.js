// Generated from icons/loading-pulse.svg
import { createElement as h, useId } from "react";

export function LoadingPulse({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("style", {"data-knick-motion": ""}, "@media (prefers-reduced-motion: no-preference) {\n      svg > .knick-loading-pulse-motion:not(:target) { transform-origin: center; transform-box: view-box; animation: knick-loading-pulse-cycle 1450ms ease-in-out infinite; }\n      @keyframes knick-loading-pulse-cycle {\n        0%, 100% { transform: scale(1); }\n        50% { transform: scale(.74, 1.18); }\n      }\n      @supports (d: path(\"M0 0H1\")) {\n        svg:not(:has(> g:target)) > defs > .knick-loading-pulse-ink { animation: knick-loading-pulse-fuse 1450ms ease-in-out infinite; }\n        @keyframes knick-loading-pulse-fuse {\n          0%, 100% { d: path(\"M2.4 12 C2.4 9.3 5.6 8 7.5 10.2 C8.4 11.3 8.9 11.3 9.8 10.1 C11 8.4 13 8.4 14.2 10.1 C15.1 11.3 15.6 11.3 16.5 10.2 C18.4 8 21.6 9.3 21.6 12 C21.6 14.7 18.4 16 16.5 13.8 C15.6 12.7 15.1 12.7 14.2 13.9 C13 15.6 11 15.6 9.8 13.9 C8.9 12.7 8.4 12.7 7.5 13.8 C5.6 16 2.4 14.7 2.4 12Z\"); }\n          50% { d: path(\"M4 12 C4 10.5 5.2 9.4 7.5 9.4 C8.4 9.4 8.9 9.4 9.8 9.4 C11 9.4 13 9.4 14.2 9.4 C15.1 9.4 15.6 9.4 16.5 9.4 C18.8 9.4 20 10.5 20 12 C20 13.5 18.8 14.6 16.5 14.6 C15.6 14.6 15.1 14.6 14.2 14.6 C13 14.6 11 14.6 9.8 14.6 C8.9 14.6 8.4 14.6 7.5 14.6 C5.2 14.6 4 13.5 4 12Z\"); }\n        }\n      }\n    }"),
    h("defs", null, h("linearGradient", {"id": id + "-knick-loading-pulse-metal", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"stopColor": "#bcbcc5"}), h("stop", {"offset": ".54", "stopColor": "#91919b"}), h("stop", {"offset": "1", "stopColor": "#61616c"})), h("path", {"id": id + "-knick-loading-pulse-window", "className": "knick-loading-pulse-ink", "d": "M2.4 12C2.4 9.3 5.6 8 7.5 10.2C8.4 11.3 8.9 11.3 9.8 10.1C11 8.4 13 8.4 14.2 10.1C15.1 11.3 15.6 11.3 16.5 10.2C18.4 8 21.6 9.3 21.6 12C21.6 14.7 18.4 16 16.5 13.8C15.6 12.7 15.1 12.7 14.2 13.9C13 15.6 11 15.6 9.8 13.9C8.9 12.7 8.4 12.7 7.5 13.8C5.6 16 2.4 14.7 2.4 12Z"}), h("g", {"id": id + "-knick-loading-pulse-rear"}, h("use", {"href": "#" + id + "-knick-loading-pulse-window", "fill": "url(#" + id + "-knick-loading-pulse-metal)"}))),
    h("g", {"id": id + "-knick-loading-pulse-still", "className": "knick-loading-pulse-motion"}, h("use", {"href": "#" + id + "-knick-loading-pulse-rear"}))
  );
}
