// Generated from icons/paperclip.svg
import { createElement as h, useId } from "react";

export function Paperclip({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("path", {"id": id + "-knick-paperclip-window", "d": "M6.83 13.13 13.73 6.23Q14.59 5.36 15.81 5.36Q17.04 5.36 17.9 6.23Q18.77 7.09 18.77 8.31Q18.77 9.54 17.9 10.4L9.4 18.9Q9.39 18.91 9.38 18.92Q8.03 20.21 6.16 20.18Q4.29 20.15 2.97 18.83Q1.65 17.51 1.62 15.64Q1.59 13.77 2.88 12.42Q2.89 12.41 2.9 12.4L12.1 3.2Q12.11 3.19 12.12 3.18Q13.92 1.48 16.39 1.52Q18.87 1.56 20.62 3.3Q22.36 5.05 22.4 7.53Q22.44 10 20.74 11.8Q20.73 11.81 20.72 11.82L12.47 20.07Q12.19 20.35 11.8 20.35Q11.41 20.35 11.13 20.07Q10.85 19.79 10.85 19.4Q10.85 19.01 11.13 18.73L19.37 10.49Q22.15 7.53 19.27 4.65Q16.39 1.77 13.43 4.55L4.25 13.73Q2.46 15.64 4.31 17.49Q6.16 19.34 8.07 17.55L16.56 9.06Q17.3 8.32 16.56 7.57Q15.82 6.83 15.07 7.57L8.17 14.47Q7.89 14.75 7.5 14.75Q7.11 14.75 6.83 14.47Q6.55 14.19 6.55 13.8Q6.55 13.41 6.83 13.13Z"}), h("linearGradient", {"id": id + "-knick-paperclip-face", "gradientUnits": "userSpaceOnUse", "x1": "7", "y1": "4", "x2": "15", "y2": "21"}, h("stop", {"stopColor": "#b4b4bb"}), h("stop", {"offset": ".34", "stopColor": "#909097"}), h("stop", {"offset": ".66", "stopColor": "#74747c"}), h("stop", {"offset": "1", "stopColor": "#626269"})), h("linearGradient", {"id": id + "-knick-paperclip-rim", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "5", "x2": "16", "y2": "20"}, h("stop", {"stopColor": "#f6f6f8", "stopOpacity": ".90"}), h("stop", {"offset": ".52", "stopColor": "#e6e6ea", "stopOpacity": ".46"}), h("stop", {"offset": "1", "stopColor": "#94949c", "stopOpacity": ".18"}))),
    h("use", {"id": id + "-knick-paperclip-rear", "href": "#" + id + "-knick-paperclip-window", "transform": "translate(0 .65)", "fill": "#494950"}),
    h("use", {"href": "#" + id + "-knick-paperclip-window", "fill": "url(#" + id + "-knick-paperclip-face)", "stroke": "url(#" + id + "-knick-paperclip-rim)", "strokeWidth": ".34"})
  );
}
