// Generated from icons/variable.svg
import { createElement as h, useId } from "react";

export function Variable({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-variable-smoke", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#a9a9b4"}), h("stop", {"offset": ".5", "stopColor": "#777784"}), h("stop", {"offset": "1", "stopColor": "#4e4e58"})), h("linearGradient", {"id": id + "-knick-variable-metal", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#c4c4cb"}), h("stop", {"offset": ".5", "stopColor": "#8f8f9a"}), h("stop", {"offset": "1", "stopColor": "#585863"})), h("path", {"id": id + "-knick-variable-window", "d": "M7.13 4.83Q2.89 12 7.13 19.17Q7.31 19.47 7.22 19.81Q7.14 20.15 6.83 20.33Q6.53 20.51 6.19 20.42Q5.85 20.34 5.67 20.03Q0.91 12 5.67 3.97Q5.85 3.66 6.19 3.58Q6.53 3.49 6.83 3.67Q7.14 3.85 7.22 4.19Q7.31 4.53 7.13 4.83ZM18.33 3.97Q23.09 12 18.33 20.03Q18.15 20.34 17.81 20.42Q17.47 20.51 17.17 20.33Q16.86 20.15 16.78 19.81Q16.69 19.47 16.87 19.17Q21.11 12 16.87 4.83Q16.69 4.53 16.78 4.19Q16.86 3.85 17.17 3.67Q17.47 3.49 17.81 3.58Q18.15 3.66 18.33 3.97Z"}), h("g", {"id": id + "-knick-variable-rear"}, h("path", {"d": "M7.13 4.83Q2.89 12 7.13 19.17Q7.31 19.47 7.22 19.81Q7.14 20.15 6.83 20.33Q6.53 20.51 6.19 20.42Q5.85 20.34 5.67 20.03Q0.91 12 5.67 3.97Q5.85 3.66 6.19 3.58Q6.53 3.49 6.83 3.67Q7.14 3.85 7.22 4.19Q7.31 4.53 7.13 4.83ZM18.33 3.97Q23.09 12 18.33 20.03Q18.15 20.34 17.81 20.42Q17.47 20.51 17.17 20.33Q16.86 20.15 16.78 19.81Q16.69 19.47 16.87 19.17Q21.11 12 16.87 4.83Q16.69 4.53 16.78 4.19Q16.86 3.85 17.17 3.67Q17.47 3.49 17.81 3.58Q18.15 3.66 18.33 3.97Z", "fill": "url(#" + id + "-knick-variable-smoke)"}), h("path", {"d": "M8.07 14.53 10.52 12.02 8.64 9.63Q8.38 9.3 8.43 8.88Q8.48 8.46 8.82 8.19Q9.15 7.93 9.57 7.98Q9.99 8.03 10.26 8.37L11.96 10.54L14.42 8.03Q14.71 7.73 15.14 7.73Q15.56 7.72 15.87 8.02Q16.17 8.31 16.17 8.74Q16.18 9.16 15.88 9.47L13.24 12.17L15.16 14.62Q15.42 14.95 15.37 15.37Q15.32 15.79 14.98 16.06Q14.65 16.32 14.23 16.27Q13.81 16.22 13.54 15.88L11.79 13.65L9.53 15.97Q9.24 16.27 8.81 16.27Q8.39 16.28 8.08 15.98Q7.78 15.69 7.78 15.26Q7.77 14.84 8.07 14.53Z", "fill": "url(#" + id + "-knick-variable-metal)"}))),
    h("use", {"href": "#" + id + "-knick-variable-rear"})
  );
}
