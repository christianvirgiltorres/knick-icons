// Generated from icons/window-stack.svg
import { createElement as h, useId } from "react";

export function WindowStack({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-window-stack-smoke", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#a9a9b4"}), h("stop", {"offset": ".5", "stopColor": "#777784"}), h("stop", {"offset": "1", "stopColor": "#4e4e58"})), h("linearGradient", {"id": id + "-knick-window-stack-metal", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#c4c4cb"}), h("stop", {"offset": ".5", "stopColor": "#8f8f9a"}), h("stop", {"offset": "1", "stopColor": "#585863"})), h("path", {"id": id + "-knick-window-stack-window", "d": "M5.01 7.3H15.99Q18.15 7.3 18.15 9.46V18.39Q18.15 20.55 15.99 20.55H5.01Q2.85 20.55 2.85 18.39V9.46Q2.85 7.3 5.01 7.3Z"}), h("g", {"id": id + "-knick-window-stack-rear"}, h("path", {"d": "M7.4 3.16H18.9Q21.99 3.16 21.99 6.25V16.65Q21.99 17 21.74 17.24Q21.5 17.49 21.15 17.49Q20.8 17.49 20.56 17.24Q20.31 17 20.31 16.65V6.25Q20.31 4.84 18.9 4.84H7.4Q7.05 4.84 6.81 4.59Q6.56 4.35 6.56 4Q6.56 3.65 6.81 3.41Q7.05 3.16 7.4 3.16Z", "fill": "url(#" + id + "-knick-window-stack-smoke)"}), h("path", {"d": "M5.01 7.3H15.99Q18.15 7.3 18.15 9.46V18.39Q18.15 20.55 15.99 20.55H5.01Q2.85 20.55 2.85 18.39V9.46Q2.85 7.3 5.01 7.3ZM5.01 8.98Q4.53 8.98 4.53 9.46V18.39Q4.53 18.87 5.01 18.87H15.99Q16.47 18.87 16.47 18.39V9.46Q16.47 8.98 15.99 8.98Z", "fill": "url(#" + id + "-knick-window-stack-metal)"}))),
    h("use", {"href": "#" + id + "-knick-window-stack-rear"})
  );
}
