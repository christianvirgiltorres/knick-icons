// Generated from icons/play.svg
import { createElement as h, useId } from "react";

export function Play({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-play-metal", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#c4c4cb"}), h("stop", {"offset": ".5", "stopColor": "#8f8f9a"}), h("stop", {"offset": "1", "stopColor": "#585863"})), h("path", {"id": id + "-knick-play-window", "d": "M6.4 5.75C6.4 4.4 7.5 3.86 8.68 4.54C9.8 5.19 10.4 5.53 11.55 6.2C11.55 9.8 11.55 14.2 11.55 17.8C10.4 18.47 9.8 18.81 8.68 19.46C7.5 20.14 6.4 19.6 6.4 18.25C6.4 14.1 6.4 9.9 6.4 5.75ZM11.55 6.2C12.68 6.85 13.8 7.5 14.93 8.15C16.49 9.05 18.05 9.96 19.61 10.86C20.48 11.36 20.48 12.64 19.61 13.14C18.05 14.04 16.49 14.95 14.93 15.85C13.8 16.5 12.68 17.15 11.55 17.8C11.55 14.2 11.55 9.8 11.55 6.2Z"}), h("g", {"id": id + "-knick-play-rear"}, h("path", {"d": "M6.4 5.75C6.4 4.4 7.5 3.86 8.68 4.54C9.8 5.19 10.4 5.53 11.55 6.2C11.55 9.8 11.55 14.2 11.55 17.8C10.4 18.47 9.8 18.81 8.68 19.46C7.5 20.14 6.4 19.6 6.4 18.25C6.4 14.1 6.4 9.9 6.4 5.75ZM11.55 6.2C12.68 6.85 13.8 7.5 14.93 8.15C16.49 9.05 18.05 9.96 19.61 10.86C20.48 11.36 20.48 12.64 19.61 13.14C18.05 14.04 16.49 14.95 14.93 15.85C13.8 16.5 12.68 17.15 11.55 17.8C11.55 14.2 11.55 9.8 11.55 6.2Z", "fill": "url(#" + id + "-knick-play-metal)"}))),
    h("use", {"href": "#" + id + "-knick-play-rear"})
  );
}
