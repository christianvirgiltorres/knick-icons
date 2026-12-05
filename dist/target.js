// Generated from icons/target.svg
import { createElement as h, useId } from "react";

export function Target({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-target-smoke", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#a9a9b4"}), h("stop", {"offset": ".5", "stopColor": "#777784"}), h("stop", {"offset": "1", "stopColor": "#4e4e58"})), h("linearGradient", {"id": id + "-knick-target-metal", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#c4c4cb"}), h("stop", {"offset": ".5", "stopColor": "#8f8f9a"}), h("stop", {"offset": "1", "stopColor": "#585863"})), h("linearGradient", {"id": id + "-knick-target-frost", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#e1e1e7"}), h("stop", {"offset": ".5", "stopColor": "#adaeb8"}), h("stop", {"offset": "1", "stopColor": "#757683"})), h("path", {"id": id + "-knick-target-window", "d": "M2.65 12C2.65 6.84 6.84 2.65 12 2.65C17.16 2.65 21.35 6.84 21.35 12C21.35 17.16 17.16 21.35 12 21.35C6.84 21.35 2.65 17.16 2.65 12ZM4.4 12C4.4 16.2 7.8 19.6 12 19.6C16.2 19.6 19.6 16.2 19.6 12C19.6 7.8 16.2 4.4 12 4.4C7.8 4.4 4.4 7.8 4.4 12Z"}), h("g", {"id": id + "-knick-target-rear"}, h("path", {"d": "M2.65 12C2.65 6.84 6.84 2.65 12 2.65C17.16 2.65 21.35 6.84 21.35 12C21.35 17.16 17.16 21.35 12 21.35C6.84 21.35 2.65 17.16 2.65 12ZM4.4 12C4.4 16.2 7.8 19.6 12 19.6C16.2 19.6 19.6 16.2 19.6 12C19.6 7.8 16.2 4.4 12 4.4C7.8 4.4 4.4 7.8 4.4 12Z", "fill": "url(#" + id + "-knick-target-smoke)"}), h("path", {"d": "M6.6 12C6.6 9.02 9.02 6.6 12 6.6C14.98 6.6 17.4 9.02 17.4 12C17.4 14.98 14.98 17.4 12 17.4C9.02 17.4 6.6 14.98 6.6 12ZM8.15 12C8.15 14.13 9.87 15.85 12 15.85C14.13 15.85 15.85 14.13 15.85 12C15.85 9.87 14.13 8.15 12 8.15C9.87 8.15 8.15 9.87 8.15 12Z", "fill": "url(#" + id + "-knick-target-metal)"}), h("path", {"d": "M10.3 12C10.3 12.94 11.06 13.7 12 13.7C12.94 13.7 13.7 12.94 13.7 12C13.7 11.06 12.94 10.3 12 10.3C11.06 10.3 10.3 11.06 10.3 12Z", "fill": "url(#" + id + "-knick-target-frost)"}))),
    h("use", {"href": "#" + id + "-knick-target-rear"})
  );
}
