// Generated from icons/backslash.svg
import { createElement as h, useId } from "react";

export function Backslash({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-backslash-metal", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#c4c4cb"}), h("stop", {"offset": ".5", "stopColor": "#8f8f9a"}), h("stop", {"offset": "1", "stopColor": "#585863"})), h("path", {"id": id + "-knick-backslash-window", "d": "M7 3.43 18.8 19.23Q19.08 19.6 19.01 20.06Q18.95 20.52 18.57 20.8Q18.2 21.08 17.74 21.01Q17.28 20.95 17 20.57L5.2 4.77Q4.92 4.4 4.99 3.94Q5.05 3.48 5.43 3.2Q5.8 2.92 6.26 2.99Q6.72 3.05 7 3.43Z"}), h("g", {"id": id + "-knick-backslash-rear"}, h("path", {"d": "M7 3.43 18.8 19.23Q19.08 19.6 19.01 20.06Q18.95 20.52 18.57 20.8Q18.2 21.08 17.74 21.01Q17.28 20.95 17 20.57L5.2 4.77Q4.92 4.4 4.99 3.94Q5.05 3.48 5.43 3.2Q5.8 2.92 6.26 2.99Q6.72 3.05 7 3.43Z", "fill": "url(#" + id + "-knick-backslash-metal)"}))),
    h("use", {"href": "#" + id + "-knick-backslash-rear"})
  );
}
