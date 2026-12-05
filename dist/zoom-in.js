// Generated from icons/zoom-in.svg
import { createElement as h, useId } from "react";

export function ZoomIn({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-zoom-in-metal", "gradientUnits": "userSpaceOnUse", "x1": "7", "y1": "3", "x2": "15", "y2": "21"}, h("stop", {"stopColor": "#b6b6bc"}), h("stop", {"offset": ".48", "stopColor": "#85858e"}), h("stop", {"offset": "1", "stopColor": "#56565e"})), h("linearGradient", {"id": id + "-knick-zoom-in-mist", "gradientUnits": "userSpaceOnUse", "x1": "7", "y1": "3", "x2": "15", "y2": "21"}, h("stop", {"stopColor": "#c9c9d0"}), h("stop", {"offset": ".48", "stopColor": "#aba9b3"}), h("stop", {"offset": "1", "stopColor": "#53535e"})), h("path", {"id": id + "-knick-zoom-in-window", "d": "M10.3 2.4C14.55 2.4 18 5.85 18 10.1C18 11.85 17.49 13.28 16.58 14.58Q16.19 15.19 16.82 15.71L21.93 19.84C23.48 21.09 21.26 23.45 19.93 21.96L15.47 16.94Q14.96 16.34 14.35 16.7C13.06 17.46 11.77 17.8 10.3 17.8C6.05 17.8 2.6 14.35 2.6 10.1C2.6 5.85 6.05 2.4 10.3 2.4ZM10.3 4.15C7.01 4.15 4.35 6.81 4.35 10.1C4.35 13.39 7.01 16.05 10.3 16.05C13.59 16.05 16.25 13.39 16.25 10.1C16.25 6.81 13.59 4.15 10.3 4.15Z"}), h("g", {"id": id + "-knick-zoom-in-rear"}, h("use", {"href": "#" + id + "-knick-zoom-in-window", "fill": "url(#" + id + "-knick-zoom-in-mist)", "stroke": "#f2f2f5", "strokeOpacity": ".48", "strokeWidth": ".22"}))),
    h("use", {"href": "#" + id + "-knick-zoom-in-rear"}),
    h("path", {"d": "M4.07 8.34Q4.96 5.12 7.92 4.04Q8.14 3.96 8.22 4.18Q8.26 4.29 8.23 4.37Q8.19 4.44 8.08 4.48Q5.34 5.48 4.53 8.46Q4.46 8.69 4.24 8.63Q4.12 8.6 4.08 8.52Q4.04 8.45 4.07 8.34Z", "fill": "#e5e5e9"}),
    h("path", {"d": "M7.8 9.24H9.49V7.55Q9.49 7.19 9.74 6.94Q9.99 6.69 10.35 6.69Q10.71 6.69 10.96 6.94Q11.21 7.19 11.21 7.55V9.24H12.9Q13.26 9.24 13.51 9.49Q13.76 9.74 13.76 10.1Q13.76 10.46 13.51 10.71Q13.26 10.96 12.9 10.96H11.21V12.65Q11.21 13.01 10.96 13.26Q10.71 13.51 10.35 13.51Q9.99 13.51 9.74 13.26Q9.49 13.01 9.49 12.65V10.96H7.8Q7.44 10.96 7.19 10.71Q6.94 10.46 6.94 10.1Q6.94 9.74 7.19 9.49Q7.44 9.24 7.8 9.24Z", "fill": "url(#" + id + "-knick-zoom-in-metal)", "stroke": "#f2f2f5", "strokeOpacity": ".48", "strokeWidth": "0.13", "strokeLinejoin": "round"})
  );
}
