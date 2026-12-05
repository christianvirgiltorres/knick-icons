// Generated from icons/pause.svg
import { createElement as h, useId } from "react";

export function Pause({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-pause-metal", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#c4c4cb"}), h("stop", {"offset": ".5", "stopColor": "#8f8f9a"}), h("stop", {"offset": "1", "stopColor": "#585863"})), h("path", {"id": id + "-knick-pause-window", "d": "M5.1 5.7C5.1 4.56 5.98 3.65 7.12 3.65C9.41 3.65 10.55 3.65 10.55 5.7C10.55 9.9 10.55 14.1 10.55 18.3C10.55 20.35 9.41 20.35 7.12 20.35C5.98 20.35 5.1 19.44 5.1 18.3C5.1 14.1 5.1 9.9 5.1 5.7ZM13.45 5.7C13.45 4.56 14.33 3.65 15.47 3.65C17.76 3.65 18.9 3.65 18.9 5.7C18.9 9.9 18.9 14.1 18.9 18.3C18.9 20.35 17.76 20.35 15.47 20.35C14.33 20.35 13.45 19.44 13.45 18.3C13.45 14.1 13.45 9.9 13.45 5.7Z"}), h("g", {"id": id + "-knick-pause-rear"}, h("path", {"d": "M5.1 5.7C5.1 4.56 5.98 3.65 7.12 3.65C9.41 3.65 10.55 3.65 10.55 5.7C10.55 9.9 10.55 14.1 10.55 18.3C10.55 20.35 9.41 20.35 7.12 20.35C5.98 20.35 5.1 19.44 5.1 18.3C5.1 14.1 5.1 9.9 5.1 5.7ZM13.45 5.7C13.45 4.56 14.33 3.65 15.47 3.65C17.76 3.65 18.9 3.65 18.9 5.7C18.9 9.9 18.9 14.1 18.9 18.3C18.9 20.35 17.76 20.35 15.47 20.35C14.33 20.35 13.45 19.44 13.45 18.3C13.45 14.1 13.45 9.9 13.45 5.7Z", "fill": "url(#" + id + "-knick-pause-metal)"}))),
    h("use", {"href": "#" + id + "-knick-pause-rear"})
  );
}
