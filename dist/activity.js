// Generated from icons/activity.svg
import { createElement as h, useId } from "react";

export function Activity({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-activity-metal", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#c4c4cb"}), h("stop", {"offset": ".5", "stopColor": "#8f8f9a"}), h("stop", {"offset": "1", "stopColor": "#585863"})), h("path", {"id": id + "-knick-activity-window", "d": "M2.6 11.02H6.69L8.79 5.69Q8.94 5.32 9.31 5.16Q9.68 4.99 10.06 5.14Q10.5 5.32 10.63 5.77L13.58 15.44L15.31 11.6Q15.57 11.02 16.2 11.02H21.4Q21.8 11.02 22.09 11.31Q22.38 11.6 22.38 12Q22.38 12.4 22.09 12.69Q21.8 12.97 21.4 12.98H16.83L14.29 18.6Q14.11 19 13.68 19.13Q13.3 19.25 12.94 19.06Q12.58 18.87 12.47 18.48L9.58 9.01L8.26 12.36Q8.01 12.98 7.35 12.98H2.6Q2.2 12.97 1.91 12.69Q1.62 12.4 1.62 12Q1.62 11.6 1.91 11.31Q2.2 11.02 2.6 11.02Z"}), h("g", {"id": id + "-knick-activity-rear"}, h("path", {"d": "M2.6 11.02H6.69L8.79 5.69Q8.94 5.32 9.31 5.16Q9.68 4.99 10.06 5.14Q10.5 5.32 10.63 5.77L13.58 15.44L15.31 11.6Q15.57 11.02 16.2 11.02H21.4Q21.8 11.02 22.09 11.31Q22.38 11.6 22.38 12Q22.38 12.4 22.09 12.69Q21.8 12.97 21.4 12.98H16.83L14.29 18.6Q14.11 19 13.68 19.13Q13.3 19.25 12.94 19.06Q12.58 18.87 12.47 18.48L9.58 9.01L8.26 12.36Q8.01 12.98 7.35 12.98H2.6Q2.2 12.97 1.91 12.69Q1.62 12.4 1.62 12Q1.62 11.6 1.91 11.31Q2.2 11.02 2.6 11.02Z", "fill": "url(#" + id + "-knick-activity-metal)"}))),
    h("use", {"href": "#" + id + "-knick-activity-rear"})
  );
}
