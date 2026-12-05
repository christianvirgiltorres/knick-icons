// Generated from icons/grip-horizontal.svg
import { createElement as h, useId } from "react";

export function GripHorizontal({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-grip-horizontal-metal", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#c4c4cb"}), h("stop", {"offset": ".5", "stopColor": "#8f8f9a"}), h("stop", {"offset": "1", "stopColor": "#585863"})), h("path", {"id": id + "-knick-grip-horizontal-window", "d": "M10.35 14.8C10.35 13.89 11.09 13.15 12 13.15C12.91 13.15 13.65 13.89 13.65 14.8C13.65 15.71 12.91 16.45 12 16.45C11.09 16.45 10.35 15.71 10.35 14.8ZM10.35 9.2C10.35 8.29 11.09 7.55 12 7.55C12.91 7.55 13.65 8.29 13.65 9.2C13.65 10.11 12.91 10.85 12 10.85C11.09 10.85 10.35 10.11 10.35 9.2ZM16.1 14.8C16.1 13.89 16.84 13.15 17.75 13.15C18.66 13.15 19.4 13.89 19.4 14.8C19.4 15.71 18.66 16.45 17.75 16.45C16.84 16.45 16.1 15.71 16.1 14.8ZM4.6 14.8C4.6 13.89 5.34 13.15 6.25 13.15C7.16 13.15 7.9 13.89 7.9 14.8C7.9 15.71 7.16 16.45 6.25 16.45C5.34 16.45 4.6 15.71 4.6 14.8ZM16.1 9.2C16.1 8.29 16.84 7.55 17.75 7.55C18.66 7.55 19.4 8.29 19.4 9.2C19.4 10.11 18.66 10.85 17.75 10.85C16.84 10.85 16.1 10.11 16.1 9.2ZM4.6 9.2C4.6 8.29 5.34 7.55 6.25 7.55C7.16 7.55 7.9 8.29 7.9 9.2C7.9 10.11 7.16 10.85 6.25 10.85C5.34 10.85 4.6 10.11 4.6 9.2Z"}), h("g", {"id": id + "-knick-grip-horizontal-rear"}, h("path", {"d": "M10.35 14.8C10.35 13.89 11.09 13.15 12 13.15C12.91 13.15 13.65 13.89 13.65 14.8C13.65 15.71 12.91 16.45 12 16.45C11.09 16.45 10.35 15.71 10.35 14.8ZM10.35 9.2C10.35 8.29 11.09 7.55 12 7.55C12.91 7.55 13.65 8.29 13.65 9.2C13.65 10.11 12.91 10.85 12 10.85C11.09 10.85 10.35 10.11 10.35 9.2ZM16.1 14.8C16.1 13.89 16.84 13.15 17.75 13.15C18.66 13.15 19.4 13.89 19.4 14.8C19.4 15.71 18.66 16.45 17.75 16.45C16.84 16.45 16.1 15.71 16.1 14.8ZM4.6 14.8C4.6 13.89 5.34 13.15 6.25 13.15C7.16 13.15 7.9 13.89 7.9 14.8C7.9 15.71 7.16 16.45 6.25 16.45C5.34 16.45 4.6 15.71 4.6 14.8ZM16.1 9.2C16.1 8.29 16.84 7.55 17.75 7.55C18.66 7.55 19.4 8.29 19.4 9.2C19.4 10.11 18.66 10.85 17.75 10.85C16.84 10.85 16.1 10.11 16.1 9.2ZM4.6 9.2C4.6 8.29 5.34 7.55 6.25 7.55C7.16 7.55 7.9 8.29 7.9 9.2C7.9 10.11 7.16 10.85 6.25 10.85C5.34 10.85 4.6 10.11 4.6 9.2Z", "fill": "url(#" + id + "-knick-grip-horizontal-metal)"}))),
    h("use", {"href": "#" + id + "-knick-grip-horizontal-rear"})
  );
}
