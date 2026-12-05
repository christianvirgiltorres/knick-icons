// Generated from icons/notification-dot.svg
import { createElement as h, useId } from "react";

export function NotificationDot({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-notification-dot-metal", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#c4c4cb"}), h("stop", {"offset": ".5", "stopColor": "#8f8f9a"}), h("stop", {"offset": "1", "stopColor": "#585863"})), h("linearGradient", {"id": id + "-knick-notification-dot-frost", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#e1e1e7"}), h("stop", {"offset": ".5", "stopColor": "#adaeb8"}), h("stop", {"offset": "1", "stopColor": "#757683"})), h("path", {"id": id + "-knick-notification-dot-window", "d": "M4.45 16.35C6.6 14.41 6.85 12.13 6.85 9.15C6.85 6.31 9.16 4 12 4C12.91 4 13.76 4.23 14.5 4.64C14.48 4.8 14.47 4.96 14.47 5.12C14.47 6.89 15.58 8.41 17.15 9C17.15 9.05 17.15 9.1 17.15 9.15C17.15 12.13 17.4 14.41 19.55 16.35Q19.91 16.78 19.81 17.05Q19.72 17.31 19.2 17.42H4.8Q4.28 17.31 4.19 17.05Q4.09 16.78 4.45 16.35ZM9.5 18.97H14.5Q14 21.02 12 21.02Q10 21.02 9.5 18.97Z"}), h("g", {"id": id + "-knick-notification-dot-rear"}, h("path", {"d": "M4.45 16.35C6.6 14.41 6.85 12.13 6.85 9.15C6.85 6.31 9.16 4 12 4C12.91 4 13.76 4.23 14.5 4.64C14.48 4.8 14.47 4.96 14.47 5.12C14.47 6.89 15.58 8.41 17.15 9C17.15 9.05 17.15 9.1 17.15 9.15C17.15 12.13 17.4 14.41 19.55 16.35Q19.91 16.78 19.81 17.05Q19.72 17.31 19.2 17.42H4.8Q4.28 17.31 4.19 17.05Q4.09 16.78 4.45 16.35ZM9.5 18.97H14.5Q14 21.02 12 21.02Q10 21.02 9.5 18.97Z", "fill": "url(#" + id + "-knick-notification-dot-metal)"}), h("path", {"d": "M15.94 5.12C15.94 6.6 17.14 7.8 18.62 7.8C20.1 7.8 21.3 6.6 21.3 5.12C21.3 3.64 20.1 2.44 18.62 2.44C17.14 2.44 15.94 3.64 15.94 5.12Z", "fill": "url(#" + id + "-knick-notification-dot-frost)"}))),
    h("use", {"href": "#" + id + "-knick-notification-dot-rear"})
  );
}
