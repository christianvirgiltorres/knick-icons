// Generated from icons/split-vertical.svg
import { createElement as h, useId } from "react";

export function SplitVertical({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-split-vertical-smoke", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#a9a9b4"}), h("stop", {"offset": ".5", "stopColor": "#777784"}), h("stop", {"offset": "1", "stopColor": "#4e4e58"})), h("linearGradient", {"id": id + "-knick-split-vertical-metal", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#c4c4cb"}), h("stop", {"offset": ".5", "stopColor": "#8f8f9a"}), h("stop", {"offset": "1", "stopColor": "#585863"})), h("path", {"id": id + "-knick-split-vertical-window", "d": "M5.1 3.6H18.9Q21.55 3.6 21.55 6.25V17.75Q21.55 20.4 18.9 20.4H5.1Q2.45 20.4 2.45 17.75V6.25Q2.45 3.6 5.1 3.6ZM5.1 5.35Q4.2 5.35 4.2 6.25V17.75Q4.2 18.65 5.1 18.65H18.9Q19.8 18.65 19.8 17.75V6.25Q19.8 5.35 18.9 5.35Z"}), h("g", {"id": id + "-knick-split-vertical-rear"}, h("path", {"d": "M5.1 3.6H18.9Q21.55 3.6 21.55 6.25V17.75Q21.55 20.4 18.9 20.4H5.1Q2.45 20.4 2.45 17.75V6.25Q2.45 3.6 5.1 3.6ZM5.1 5.35Q4.2 5.35 4.2 6.25V17.75Q4.2 18.65 5.1 18.65H18.9Q19.8 18.65 19.8 17.75V6.25Q19.8 5.35 18.9 5.35Z", "fill": "url(#" + id + "-knick-split-vertical-smoke)"}), h("path", {"d": "M6.82 11.05H17.18Q18.13 11.05 18.13 12Q18.13 12.95 17.18 12.95H6.82Q5.87 12.95 5.87 12Q5.87 11.05 6.82 11.05Z", "fill": "url(#" + id + "-knick-split-vertical-metal)", "transform": "rotate(90 12 12)"}))),
    h("use", {"href": "#" + id + "-knick-split-vertical-rear"})
  );
}
