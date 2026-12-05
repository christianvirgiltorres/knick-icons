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
    h("defs", null, h("linearGradient", {"id": id + "-knick-zoom-in-metal", "gradientUnits": "userSpaceOnUse", "x1": "7", "y1": "3", "x2": "15", "y2": "21"}, h("stop", {"stopColor": "#b6b6bc"}), h("stop", {"offset": ".48", "stopColor": "#85858e"}), h("stop", {"offset": "1", "stopColor": "#56565e"})), h("linearGradient", {"id": id + "-knick-zoom-in-mist", "gradientUnits": "userSpaceOnUse", "x1": "7", "y1": "3", "x2": "15", "y2": "21"}, h("stop", {"stopColor": "#c9c9d0"}), h("stop", {"offset": ".48", "stopColor": "#aba9b3"}), h("stop", {"offset": "1", "stopColor": "#777782"})), h("path", {"id": id + "-knick-zoom-in-window", "d": "M2.6 10.1C2.6 5.85 6.05 2.4 10.3 2.4C14.55 2.4 18 5.85 18 10.1C18 14.35 14.55 17.8 10.3 17.8C6.05 17.8 2.6 14.35 2.6 10.1ZM4.35 10.1C4.35 13.39 7.01 16.05 10.3 16.05C13.59 16.05 16.25 13.39 16.25 10.1C16.25 6.81 13.59 4.15 10.3 4.15C7.01 4.15 4.35 6.81 4.35 10.1Z"}), h("g", {"id": id + "-knick-zoom-in-rear"}, h("path", {"d": "M15.93 14.27 16.94 15.28Q16.97 15.27 17 15.27Q17.34 15.27 17.66 15.41Q17.98 15.54 18.22 15.78L22.12 19.68Q22.36 19.92 22.49 20.24Q22.62 20.56 22.62 20.9Q22.62 21.24 22.49 21.56Q22.36 21.88 22.12 22.12Q21.88 22.36 21.56 22.49Q21.24 22.62 20.9 22.62Q20.56 22.62 20.24 22.49Q19.92 22.36 19.68 22.12L15.78 18.22Q15.54 17.98 15.41 17.66Q15.27 17.34 15.27 17Q15.27 16.97 15.28 16.94L14.27 15.93Q13.92 15.59 13.92 15.1Q13.92 14.61 14.27 14.27Q14.61 13.92 15.1 13.92Q15.59 13.92 15.93 14.27Z", "fill": "url(#" + id + "-knick-zoom-in-metal)", "stroke": "#f2f2f5", "strokeOpacity": ".48", "strokeWidth": "0.22", "strokeLinejoin": "round"}))),
    h("use", {"href": "#" + id + "-knick-zoom-in-rear"}),
    h("use", {"href": "#" + id + "-knick-zoom-in-window", "fill": "url(#" + id + "-knick-zoom-in-mist)", "stroke": "#f2f2f5", "strokeOpacity": ".48", "strokeWidth": "0.22", "strokeLinejoin": "round"}),
    h("path", {"d": "M4.07 8.34Q4.96 5.12 7.92 4.04Q8.14 3.96 8.22 4.18Q8.26 4.29 8.23 4.37Q8.19 4.44 8.08 4.48Q5.34 5.48 4.53 8.46Q4.46 8.69 4.24 8.63Q4.12 8.6 4.08 8.52Q4.04 8.45 4.07 8.34Z", "fill": "#e5e5e9"}),
    h("path", {"d": "M7.8 9.24H9.49V7.55Q9.49 7.19 9.74 6.94Q9.99 6.69 10.35 6.69Q10.71 6.69 10.96 6.94Q11.21 7.19 11.21 7.55V9.24H12.9Q13.26 9.24 13.51 9.49Q13.76 9.74 13.76 10.1Q13.76 10.46 13.51 10.71Q13.26 10.96 12.9 10.96H11.21V12.65Q11.21 13.01 10.96 13.26Q10.71 13.51 10.35 13.51Q9.99 13.51 9.74 13.26Q9.49 13.01 9.49 12.65V10.96H7.8Q7.44 10.96 7.19 10.71Q6.94 10.46 6.94 10.1Q6.94 9.74 7.19 9.49Q7.44 9.24 7.8 9.24Z", "fill": "url(#" + id + "-knick-zoom-in-metal)", "stroke": "#f2f2f5", "strokeOpacity": ".48", "strokeWidth": "0.13", "strokeLinejoin": "round"})
  );
}
