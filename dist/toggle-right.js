// Generated from icons/toggle-right.svg
import { createElement as h, useId } from "react";

export function ToggleRight({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-toggle-right-smoke", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#a9a9b4"}), h("stop", {"offset": ".5", "stopColor": "#777784"}), h("stop", {"offset": "1", "stopColor": "#4e4e58"})), h("linearGradient", {"id": id + "-knick-toggle-right-frost", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#e1e1e7"}), h("stop", {"offset": ".5", "stopColor": "#adaeb8"}), h("stop", {"offset": "1", "stopColor": "#757683"})), h("path", {"id": id + "-knick-toggle-right-window", "d": "M7.8 6.5H16.2Q21.7 6.5 21.7 12Q21.7 17.5 16.2 17.5H7.8Q2.3 17.5 2.3 12Q2.3 6.5 7.8 6.5ZM7.8 8.25Q4.05 8.25 4.05 12Q4.05 15.75 7.8 15.75H16.2Q19.95 15.75 19.95 12Q19.95 8.25 16.2 8.25Z"}), h("g", {"id": id + "-knick-toggle-right-rear"}, h("path", {"d": "M7.8 6.5H16.2Q21.7 6.5 21.7 12Q21.7 17.5 16.2 17.5H7.8Q2.3 17.5 2.3 12Q2.3 6.5 7.8 6.5ZM7.8 8.25Q4.05 8.25 4.05 12Q4.05 15.75 7.8 15.75H16.2Q19.95 15.75 19.95 12Q19.95 8.25 16.2 8.25Z", "fill": "url(#" + id + "-knick-toggle-right-smoke)"}), h("path", {"d": "M16.08 8.77C17.87 8.77 19.31 10.21 19.31 12C19.31 13.79 17.87 15.23 16.08 15.23C14.29 15.23 12.85 13.79 12.85 12C12.85 10.21 14.29 8.77 16.08 8.77Z", "fill": "url(#" + id + "-knick-toggle-right-frost)"}))),
    h("use", {"href": "#" + id + "-knick-toggle-right-rear"})
  );
}
