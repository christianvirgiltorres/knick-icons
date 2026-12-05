// Generated from icons/diff.svg
import { createElement as h, useId } from "react";

export function Diff({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-diff-smoke", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#a9a9b4"}), h("stop", {"offset": ".5", "stopColor": "#777784"}), h("stop", {"offset": "1", "stopColor": "#4e4e58"})), h("linearGradient", {"id": id + "-knick-diff-metal", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#c4c4cb"}), h("stop", {"offset": ".5", "stopColor": "#8f8f9a"}), h("stop", {"offset": "1", "stopColor": "#585863"})), h("path", {"id": id + "-knick-diff-window", "d": "M5.4 3.3H18.6Q21 3.3 21 5.7V18.3Q21 20.7 18.6 20.7H5.4Q3 20.7 3 18.3V5.7Q3 3.3 5.4 3.3ZM5.4 5Q4.7 5 4.7 5.7V18.3Q4.7 19 5.4 19H18.6Q19.3 19 19.3 18.3V5.7Q19.3 5 18.6 5Z"}), h("g", {"id": id + "-knick-diff-rear"}, h("path", {"d": "M5.4 3.3H18.6Q21 3.3 21 5.7V18.3Q21 20.7 18.6 20.7H5.4Q3 20.7 3 18.3V5.7Q3 3.3 5.4 3.3ZM5.4 5Q4.7 5 4.7 5.7V18.3Q4.7 19 5.4 19H18.6Q19.3 19 19.3 18.3V5.7Q19.3 5 18.6 5Z", "fill": "url(#" + id + "-knick-diff-smoke)"}), h("path", {"d": "M6.6 7.97H8.2V6.4Q8.2 6.1 8.42 5.89Q8.63 5.68 8.93 5.68Q9.23 5.68 9.44 5.89Q9.65 6.1 9.66 6.4V7.97H11.25Q11.55 7.97 11.76 8.19Q11.98 8.4 11.98 8.7Q11.98 9 11.76 9.21Q11.55 9.42 11.25 9.43H9.66V11Q9.65 11.3 9.44 11.51Q9.23 11.72 8.93 11.72Q8.63 11.72 8.42 11.51Q8.2 11.3 8.2 11V9.43H6.6Q6.3 9.42 6.09 9.21Q5.88 9 5.88 8.7Q5.88 8.4 6.09 8.19Q6.3 7.97 6.6 7.97ZM6.6 14.97H11.25Q11.55 14.97 11.76 15.19Q11.98 15.4 11.98 15.7Q11.98 16 11.76 16.21Q11.55 16.42 11.25 16.42H6.6Q6.3 16.42 6.09 16.21Q5.88 16 5.88 15.7Q5.88 15.4 6.09 15.19Q6.3 14.97 6.6 14.97ZM14.25 7.97H17.45Q17.75 7.97 17.96 8.19Q18.17 8.4 18.17 8.7Q18.17 9 17.96 9.21Q17.75 9.42 17.45 9.43H14.25Q13.95 9.42 13.74 9.21Q13.52 9 13.52 8.7Q13.52 8.4 13.74 8.19Q13.95 7.97 14.25 7.97ZM14.25 14.97H17.45Q17.75 14.97 17.96 15.19Q18.17 15.4 18.17 15.7Q18.17 16 17.96 16.21Q17.75 16.42 17.45 16.42H14.25Q13.95 16.42 13.74 16.21Q13.52 16 13.52 15.7Q13.52 15.4 13.74 15.19Q13.95 14.97 14.25 14.97Z", "fill": "url(#" + id + "-knick-diff-metal)"}))),
    h("use", {"href": "#" + id + "-knick-diff-rear"})
  );
}
