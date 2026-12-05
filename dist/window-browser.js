// Generated from icons/window-browser.svg
import { createElement as h, useId } from "react";

export function WindowBrowser({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-window-browser-metal", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#c4c4cb"}), h("stop", {"offset": ".5", "stopColor": "#8f8f9a"}), h("stop", {"offset": "1", "stopColor": "#585863"})), h("path", {"id": id + "-knick-window-browser-window", "d": "M4.85 3.7H19.15Q21.6 3.7 21.6 6.15V17.85Q21.6 20.3 19.15 20.3H4.85Q2.4 20.3 2.4 17.85V6.15Q2.4 3.7 4.85 3.7ZM4.25 9.85V17.85Q4.25 18.45 4.85 18.45H19.15Q19.75 18.45 19.75 17.85V9.85ZM5.41 7.38C5.41 7.72 5.68 7.99 6.02 7.99C6.36 7.99 6.63 7.72 6.63 7.38C6.63 7.04 6.36 6.77 6.02 6.77C5.68 6.77 5.41 7.04 5.41 7.38ZM7.75 7.38C7.75 7.72 8.02 7.99 8.36 7.99C8.7 7.99 8.97 7.72 8.97 7.38C8.97 7.04 8.7 6.77 8.36 6.77C8.02 6.77 7.75 7.04 7.75 7.38ZM10.09 7.38C10.09 7.72 10.36 7.99 10.7 7.99C11.04 7.99 11.31 7.72 11.31 7.38C11.31 7.04 11.04 6.77 10.7 6.77C10.36 6.77 10.09 7.04 10.09 7.38Z"}), h("g", {"id": id + "-knick-window-browser-rear"}, h("path", {"d": "M4.85 3.7H19.15Q21.6 3.7 21.6 6.15V17.85Q21.6 20.3 19.15 20.3H4.85Q2.4 20.3 2.4 17.85V6.15Q2.4 3.7 4.85 3.7ZM4.25 9.85V17.85Q4.25 18.45 4.85 18.45H19.15Q19.75 18.45 19.75 17.85V9.85ZM5.41 7.38C5.41 7.72 5.68 7.99 6.02 7.99C6.36 7.99 6.63 7.72 6.63 7.38C6.63 7.04 6.36 6.77 6.02 6.77C5.68 6.77 5.41 7.04 5.41 7.38ZM7.75 7.38C7.75 7.72 8.02 7.99 8.36 7.99C8.7 7.99 8.97 7.72 8.97 7.38C8.97 7.04 8.7 6.77 8.36 6.77C8.02 6.77 7.75 7.04 7.75 7.38ZM10.09 7.38C10.09 7.72 10.36 7.99 10.7 7.99C11.04 7.99 11.31 7.72 11.31 7.38C11.31 7.04 11.04 6.77 10.7 6.77C10.36 6.77 10.09 7.04 10.09 7.38Z", "fill": "url(#" + id + "-knick-window-browser-metal)"}))),
    h("use", {"href": "#" + id + "-knick-window-browser-rear"})
  );
}
