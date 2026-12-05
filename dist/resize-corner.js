// Generated from icons/resize-corner.svg
import { createElement as h, useId } from "react";

export function ResizeCorner({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-resize-corner-metal", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#c4c4cb"}), h("stop", {"offset": ".5", "stopColor": "#8f8f9a"}), h("stop", {"offset": "1", "stopColor": "#585863"})), h("path", {"id": id + "-knick-resize-corner-window", "d": "M4.91 17.81 17.81 4.91Q18.1 4.62 18.5 4.62Q18.9 4.62 19.19 4.91Q19.47 5.2 19.47 5.6Q19.47 6 19.19 6.29L6.29 19.19Q6 19.47 5.6 19.47Q5.2 19.47 4.91 19.19Q4.62 18.9 4.62 18.5Q4.62 18.1 4.91 17.81ZM11.21 17.91 17.81 11.31Q18.1 11.02 18.5 11.02Q18.9 11.02 19.19 11.31Q19.47 11.6 19.47 12Q19.47 12.4 19.19 12.69L12.59 19.29Q12.3 19.57 11.9 19.57Q11.5 19.57 11.21 19.29Q10.92 19 10.92 18.6Q10.92 18.2 11.21 17.91ZM17.66 17.96 17.91 17.71Q18.2 17.42 18.6 17.42Q19 17.42 19.29 17.71Q19.57 18 19.57 18.4Q19.57 18.8 19.29 19.09L19.04 19.34Q18.75 19.62 18.35 19.62Q17.95 19.62 17.66 19.34Q17.38 19.05 17.38 18.65Q17.38 18.25 17.66 17.96Z"}), h("g", {"id": id + "-knick-resize-corner-rear"}, h("path", {"d": "M4.91 17.81 17.81 4.91Q18.1 4.62 18.5 4.62Q18.9 4.62 19.19 4.91Q19.47 5.2 19.47 5.6Q19.47 6 19.19 6.29L6.29 19.19Q6 19.47 5.6 19.47Q5.2 19.47 4.91 19.19Q4.62 18.9 4.62 18.5Q4.62 18.1 4.91 17.81ZM11.21 17.91 17.81 11.31Q18.1 11.02 18.5 11.02Q18.9 11.02 19.19 11.31Q19.47 11.6 19.47 12Q19.47 12.4 19.19 12.69L12.59 19.29Q12.3 19.57 11.9 19.57Q11.5 19.57 11.21 19.29Q10.92 19 10.92 18.6Q10.92 18.2 11.21 17.91ZM17.66 17.96 17.91 17.71Q18.2 17.42 18.6 17.42Q19 17.42 19.29 17.71Q19.57 18 19.57 18.4Q19.57 18.8 19.29 19.09L19.04 19.34Q18.75 19.62 18.35 19.62Q17.95 19.62 17.66 19.34Q17.38 19.05 17.38 18.65Q17.38 18.25 17.66 17.96Z", "fill": "url(#" + id + "-knick-resize-corner-metal)"}))),
    h("use", {"href": "#" + id + "-knick-resize-corner-rear"})
  );
}
