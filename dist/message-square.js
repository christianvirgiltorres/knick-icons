// Generated from icons/message-square.svg
import { createElement as h, useId } from "react";

export function MessageSquare({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-message-square-metal", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#c4c4cb"}), h("stop", {"offset": ".5", "stopColor": "#8f8f9a"}), h("stop", {"offset": "1", "stopColor": "#585863"})), h("path", {"id": id + "-knick-message-square-window", "d": "M5.4 3.75H18.6Q20.95 3.75 20.95 6.1V17.1Q20.95 19.45 18.6 19.45H10.65L5.5 21.2V19.45H5.4Q3.05 19.45 3.05 17.1V6.1Q3.05 3.75 5.4 3.75ZM5.9 5.55Q4.85 5.55 4.85 6.6V16.6Q4.85 17.65 5.9 17.65H18.1Q19.15 17.65 19.15 16.6V6.6Q19.15 5.55 18.1 5.55Z"}), h("g", {"id": id + "-knick-message-square-rear"}, h("path", {"d": "M5.4 3.75H18.6Q20.95 3.75 20.95 6.1V17.1Q20.95 19.45 18.6 19.45H10.65L5.5 21.2V19.45H5.4Q3.05 19.45 3.05 17.1V6.1Q3.05 3.75 5.4 3.75ZM5.9 5.55Q4.85 5.55 4.85 6.6V16.6Q4.85 17.65 5.9 17.65H18.1Q19.15 17.65 19.15 16.6V6.6Q19.15 5.55 18.1 5.55Z", "fill": "url(#" + id + "-knick-message-square-metal)"}))),
    h("use", {"href": "#" + id + "-knick-message-square-rear"})
  );
}
