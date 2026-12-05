// Generated from icons/panel-top.svg
import { createElement as h, useId } from "react";

export function PanelTop({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-panel-top-metal", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#c4c4cb"}), h("stop", {"offset": ".5", "stopColor": "#8f8f9a"}), h("stop", {"offset": "1", "stopColor": "#585863"})), h("linearGradient", {"id": id + "-knick-panel-top-frost", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#e1e1e7"}), h("stop", {"offset": ".5", "stopColor": "#adaeb8"}), h("stop", {"offset": "1", "stopColor": "#757683"})), h("path", {"id": id + "-knick-panel-top-window", "d": "M5.2 4H18.8Q21.4 4 21.4 6.6V17.4Q21.4 20 18.8 20H5.2Q2.6 20 2.6 17.4V6.6Q2.6 4 5.2 4ZM5.2 5.75Q4.35 5.75 4.35 6.6V17.4Q4.35 18.25 5.2 18.25H18.8Q19.65 18.25 19.65 17.4V6.6Q19.65 5.75 18.8 5.75Z"}), h("g", {"id": id + "-knick-panel-top-rear"}, h("path", {"d": "M5.2 4H18.8Q21.4 4 21.4 6.6V17.4Q21.4 20 18.8 20H5.2Q2.6 20 2.6 17.4V6.6Q2.6 4 5.2 4ZM5.2 5.75Q4.35 5.75 4.35 6.6V17.4Q4.35 18.25 5.2 18.25H18.8Q19.65 18.25 19.65 17.4V6.6Q19.65 5.75 18.8 5.75Z", "fill": "url(#" + id + "-knick-panel-top-metal)"}), h("path", {"d": "M4.99 5.75H19.01Q19.65 5.75 19.65 6.39V8.67Q19.65 9.31 19.01 9.31H4.99Q4.35 9.31 4.35 8.67V6.39Q4.35 5.75 4.99 5.75Z", "fill": "url(#" + id + "-knick-panel-top-frost)"}))),
    h("use", {"href": "#" + id + "-knick-panel-top-rear"})
  );
}
