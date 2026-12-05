// Generated from icons/slash.svg
import { createElement as h, useId } from "react";

export function Slash({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-slash-metal", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#c4c4cb"}), h("stop", {"offset": ".5", "stopColor": "#8f8f9a"}), h("stop", {"offset": "1", "stopColor": "#585863"})), h("path", {"id": id + "-knick-slash-window", "d": "M5.2 19.23 17 3.43Q17.28 3.05 17.74 2.99Q18.2 2.92 18.57 3.2Q18.95 3.48 19.01 3.94Q19.08 4.4 18.8 4.77L7 20.57Q6.72 20.95 6.26 21.01Q5.8 21.08 5.43 20.8Q5.05 20.52 4.99 20.06Q4.92 19.6 5.2 19.23Z"}), h("g", {"id": id + "-knick-slash-rear"}, h("path", {"d": "M5.2 19.23 17 3.43Q17.28 3.05 17.74 2.99Q18.2 2.92 18.57 3.2Q18.95 3.48 19.01 3.94Q19.08 4.4 18.8 4.77L7 20.57Q6.72 20.95 6.26 21.01Q5.8 21.08 5.43 20.8Q5.05 20.52 4.99 20.06Q4.92 19.6 5.2 19.23Z", "fill": "url(#" + id + "-knick-slash-metal)"}))),
    h("use", {"href": "#" + id + "-knick-slash-rear"})
  );
}
