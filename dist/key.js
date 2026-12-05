// Generated from icons/key.svg
import { createElement as h, useId } from "react";

export function Key({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("path", {"id": id + "-knick-key-window", "d": "M2.4 8.1C2.4 5.01 4.91 2.5 8 2.5C11.09 2.5 13.6 5.01 13.6 8.1C13.6 9.11 13.33 10.06 12.86 10.88L15.12 13.14L16.21 12.06Q16.64 11.62 17.25 11.62Q17.86 11.62 18.29 12.06Q18.72 12.49 18.72 13.1Q18.72 13.71 18.29 14.14L17.21 15.23L18.79 16.8L20.2 15.37Q20.62 14.93 21.24 14.93Q21.85 14.92 22.28 15.35Q22.72 15.77 22.72 16.39Q22.73 17 22.3 17.43L20.88 18.89Q21.27 19.31 21.27 19.9Q21.27 20.51 20.84 20.94Q20.41 21.37 19.8 21.37Q19.19 21.37 18.76 20.94L17.75 19.94L14.48 16.67Q14.22 16.56 14.01 16.34Q13.79 16.13 13.68 15.87L10.78 12.96C9.96 13.43 9.01 13.7 8 13.7C4.91 13.7 2.4 11.19 2.4 8.1ZM5.45 8C5.45 9.3 6.5 10.35 7.8 10.35C9.1 10.35 10.15 9.3 10.15 8C10.15 6.7 9.1 5.65 7.8 5.65C6.5 5.65 5.45 6.7 5.45 8Z"}), h("linearGradient", {"id": id + "-knick-key-face", "gradientUnits": "userSpaceOnUse", "x1": "7", "y1": "4", "x2": "15", "y2": "21"}, h("stop", {"stopColor": "#b4b4bb"}), h("stop", {"offset": ".34", "stopColor": "#909097"}), h("stop", {"offset": ".66", "stopColor": "#74747c"}), h("stop", {"offset": "1", "stopColor": "#626269"})), h("linearGradient", {"id": id + "-knick-key-rim", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "5", "x2": "16", "y2": "20"}, h("stop", {"stopColor": "#f6f6f8", "stopOpacity": ".90"}), h("stop", {"offset": ".52", "stopColor": "#e6e6ea", "stopOpacity": ".46"}), h("stop", {"offset": "1", "stopColor": "#94949c", "stopOpacity": ".18"}))),
    h("use", {"id": id + "-knick-key-rear", "href": "#" + id + "-knick-key-window", "transform": "translate(0 .65)", "fill": "#494950"}),
    h("use", {"href": "#" + id + "-knick-key-window", "fill": "url(#" + id + "-knick-key-face)", "stroke": "url(#" + id + "-knick-key-rim)", "strokeWidth": ".34"})
  );
}
