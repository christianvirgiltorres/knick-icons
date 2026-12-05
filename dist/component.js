// Generated from icons/component.svg
import { createElement as h, useId } from "react";

export function Component({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-component-metal", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#c4c4cb"}), h("stop", {"offset": ".5", "stopColor": "#8f8f9a"}), h("stop", {"offset": "1", "stopColor": "#585863"})), h("path", {"id": id + "-knick-component-window", "d": "M12 2.45 15.25 5.7 12 8.95 8.75 5.7ZM5.7 8.75 8.95 12 5.7 15.25 2.45 12ZM18.3 8.75 21.55 12 18.3 15.25 15.05 12ZM12 15.05 15.25 18.3 12 21.55 8.75 18.3Z"}), h("g", {"id": id + "-knick-component-rear"}, h("path", {"d": "M12 2.45 15.25 5.7 12 8.95 8.75 5.7ZM5.7 8.75 8.95 12 5.7 15.25 2.45 12ZM18.3 8.75 21.55 12 18.3 15.25 15.05 12ZM12 15.05 15.25 18.3 12 21.55 8.75 18.3Z", "fill": "url(#" + id + "-knick-component-metal)"}))),
    h("use", {"href": "#" + id + "-knick-component-rear"})
  );
}
