// Generated from icons/lasso.svg
import { createElement as h, useId } from "react";

export function Lasso({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-lasso-metal", "gradientUnits": "userSpaceOnUse", "x1": "7", "y1": "3", "x2": "15", "y2": "21"}, h("stop", {"stopColor": "#b6b6bc"}), h("stop", {"offset": ".48", "stopColor": "#85858e"}), h("stop", {"offset": "1", "stopColor": "#56565e"})), h("linearGradient", {"id": id + "-knick-lasso-mist", "gradientUnits": "userSpaceOnUse", "x1": "7", "y1": "3", "x2": "15", "y2": "21"}, h("stop", {"stopColor": "#c9c9d0"}), h("stop", {"offset": ".48", "stopColor": "#aba9b3"}), h("stop", {"offset": "1", "stopColor": "#777782"})), h("path", {"id": id + "-knick-lasso-window", "d": "M7.94 16.02Q4.76 15.81 3.43 13.49Q2.13 11.23 3.39 8.43Q4.79 5.33 8.74 3.61Q12.66 1.9 16.27 2.76Q19.49 3.53 20.9 6.11Q22.36 8.77 20.89 11.42Q19.29 14.21 15.85 15.63Q13.14 16.75 10.41 16.59C10.31 17.34 9.8 18.08 9.12 18.69C8.08 19.65 7.92 20.33 8.98 20.56C10.48 20.84 12.23 20.44 13.65 19.61C15.35 18.69 16.63 18.4 18.25 18.71C16.71 18.89 15.63 19.42 14.23 20.38C12.47 21.58 10.1 22.83 7.84 22.21C5.41 21.54 5.52 19.4 7.3 17.58C7.92 16.95 8.2 16.49 8.09 16.02Q8.01 16.03 7.94 16.02ZM8.86 14.75Q9.15 14.57 9.49 14.63Q12.32 15.08 15.14 13.92Q18 12.74 19.27 10.52Q20.25 8.77 19.28 7Q18.26 5.14 15.85 4.56Q12.83 3.84 9.48 5.3Q6.18 6.74 5.07 9.19Q4.21 11.13 5.03 12.57Q5.87 14.03 8.06 14.18Q8.44 14.2 8.7 14.49Q8.8 14.61 8.86 14.75Z"}), h("g", {"id": id + "-knick-lasso-rear"}, h("use", {"href": "#" + id + "-knick-lasso-window", "fill": "url(#" + id + "-knick-lasso-metal)", "stroke": "#f2f2f5", "strokeOpacity": ".48", "strokeWidth": "0.22", "strokeLinejoin": "round"}))),
    h("use", {"href": "#" + id + "-knick-lasso-rear"}),
    h("path", {"d": "M8.97 14.01 10.34 16.09Q10.53 16.39 10.46 16.73Q10.39 17.08 10.1 17.27Q9.8 17.46 9.46 17.39Q9.11 17.32 8.92 17.03L7.55 14.95Q7.36 14.65 7.43 14.31Q7.5 13.96 7.79 13.77Q8.09 13.58 8.43 13.65Q8.78 13.72 8.97 14.01Z", "fill": "url(#" + id + "-knick-lasso-mist)", "stroke": "#f2f2f5", "strokeOpacity": ".48", "strokeWidth": "0.22", "strokeLinejoin": "round"})
  );
}
