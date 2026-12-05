// Generated from icons/avatar.svg
import { createElement as h, useId } from "react";

export function Avatar({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-avatar-smoke", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#a9a9b4"}), h("stop", {"offset": ".5", "stopColor": "#777784"}), h("stop", {"offset": "1", "stopColor": "#4e4e58"})), h("linearGradient", {"id": id + "-knick-avatar-metal", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#c4c4cb"}), h("stop", {"offset": ".5", "stopColor": "#8f8f9a"}), h("stop", {"offset": "1", "stopColor": "#585863"})), h("path", {"id": id + "-knick-avatar-window", "d": "M2.45 12C2.45 6.73 6.73 2.45 12 2.45C17.27 2.45 21.55 6.73 21.55 12C21.55 17.27 17.27 21.55 12 21.55C6.73 21.55 2.45 17.27 2.45 12ZM4.25 12C4.25 16.28 7.72 19.75 12 19.75C16.28 19.75 19.75 16.28 19.75 12C19.75 7.72 16.28 4.25 12 4.25C7.72 4.25 4.25 7.72 4.25 12Z"}), h("g", {"id": id + "-knick-avatar-rear"}, h("path", {"d": "M2.45 12C2.45 6.73 6.73 2.45 12 2.45C17.27 2.45 21.55 6.73 21.55 12C21.55 17.27 17.27 21.55 12 21.55C6.73 21.55 2.45 17.27 2.45 12ZM4.25 12C4.25 16.28 7.72 19.75 12 19.75C16.28 19.75 19.75 16.28 19.75 12C19.75 7.72 16.28 4.25 12 4.25C7.72 4.25 4.25 7.72 4.25 12Z", "fill": "url(#" + id + "-knick-avatar-smoke)"}), h("path", {"d": "M5.65 17.65Q6.3 12.5 12 12.5Q17.7 12.5 18.35 17.65Q15.99 20.85 12 20.85Q8.01 20.85 5.65 17.65ZM9.1 8.65C9.1 7.05 10.4 5.75 12 5.75C13.6 5.75 14.9 7.05 14.9 8.65C14.9 10.25 13.6 11.55 12 11.55C10.4 11.55 9.1 10.25 9.1 8.65Z", "fill": "url(#" + id + "-knick-avatar-metal)"}))),
    h("use", {"href": "#" + id + "-knick-avatar-rear"})
  );
}
