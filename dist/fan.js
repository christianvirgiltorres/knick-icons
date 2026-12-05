// Generated from icons/fan.svg
import { createElement as h, useId } from "react";

export function Fan({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-fan-mist", "gradientUnits": "userSpaceOnUse", "x1": "7", "y1": "3", "x2": "15", "y2": "21"}, h("stop", {"stopColor": "#c9c9d0"}), h("stop", {"offset": ".48", "stopColor": "#aba9b3"}), h("stop", {"offset": "1", "stopColor": "#777782"})), h("linearGradient", {"id": id + "-knick-fan-smoke", "gradientUnits": "userSpaceOnUse", "x1": "7", "y1": "3", "x2": "15", "y2": "21"}, h("stop", {"stopColor": "#95959e"}), h("stop", {"offset": ".48", "stopColor": "#707079"}), h("stop", {"offset": "1", "stopColor": "#484851"})), h("path", {"id": id + "-knick-fan-window", "d": "M11.56 12.89C11.56 15.78 10.08 17.47 7.51 17.94C5.2 18.35 2.96 16.77 1.59 13.93C1.14 12.98 1.56 12.52 2.54 12.71C4.67 13.13 6.63 12.14 7.7 11.43C9.16 10.43 10.55 10.68 11.5 11.66ZM11.45 11.17C8.95 9.73 8.22 7.6 9.1 5.14C9.9 2.93 12.39 1.79 15.53 2.02C16.58 2.1 16.77 2.7 16.12 3.45C14.69 5.09 14.56 7.28 14.65 8.56C14.78 10.32 13.87 11.41 12.54 11.74ZM12.99 11.94C15.49 10.49 17.7 10.93 19.39 12.92C20.9 14.72 20.65 17.44 18.88 20.05C18.28 20.92 17.67 20.78 17.34 19.84C16.64 17.78 14.81 16.58 13.65 16.01C12.06 15.25 11.58 13.91 11.96 12.6Z"}), h("g", {"id": id + "-knick-fan-rear"}, h("use", {"href": "#" + id + "-knick-fan-window", "fill": "url(#" + id + "-knick-fan-mist)", "stroke": "#f2f2f5", "strokeOpacity": ".48", "strokeWidth": "0.22", "strokeLinejoin": "round"}))),
    h("use", {"href": "#" + id + "-knick-fan-rear"}),
    h("path", {"d": "M10.17 12C10.17 13.01 10.99 13.83 12 13.83C13.01 13.83 13.83 13.01 13.83 12C13.83 10.99 13.01 10.17 12 10.17C10.99 10.17 10.17 10.99 10.17 12Z", "fill": "url(#" + id + "-knick-fan-smoke)", "stroke": "#f2f2f5", "strokeOpacity": ".48", "strokeWidth": "0.22", "strokeLinejoin": "round"})
  );
}
