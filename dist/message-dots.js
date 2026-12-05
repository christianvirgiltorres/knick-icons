// Generated from icons/message-dots.svg
import { createElement as h, useId } from "react";

export function MessageDots({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-message-dots-smoke", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#a9a9b4"}), h("stop", {"offset": ".5", "stopColor": "#777784"}), h("stop", {"offset": "1", "stopColor": "#4e4e58"})), h("linearGradient", {"id": id + "-knick-message-dots-metal", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#c4c4cb"}), h("stop", {"offset": ".5", "stopColor": "#8f8f9a"}), h("stop", {"offset": "1", "stopColor": "#585863"})), h("path", {"id": id + "-knick-message-dots-window", "d": "M5.9 4.3H18.1Q21.3 4.3 21.3 7.5V15Q21.3 18.15 18.1 18.15H10.55L6 21.15V18.15H5.9Q2.7 18.15 2.7 15V7.5Q2.7 4.3 5.9 4.3ZM5.9 6.1Q4.5 6.1 4.5 7.5V15Q4.5 16.35 5.9 16.35H7.8V17.85L10 16.35H18.1Q19.5 16.35 19.5 15V7.5Q19.5 6.1 18.1 6.1Z"}), h("g", {"id": id + "-knick-message-dots-rear"}, h("path", {"d": "M5.9 4.3H18.1Q21.3 4.3 21.3 7.5V15Q21.3 18.15 18.1 18.15H10.55L6 21.15V18.15H5.9Q2.7 18.15 2.7 15V7.5Q2.7 4.3 5.9 4.3ZM5.9 6.1Q4.5 6.1 4.5 7.5V15Q4.5 16.35 5.9 16.35H7.8V17.85L10 16.35H18.1Q19.5 16.35 19.5 15V7.5Q19.5 6.1 18.1 6.1Z", "fill": "url(#" + id + "-knick-message-dots-smoke)"}), h("path", {"d": "M15.23 11.02C15.23 10.43 15.71 9.95 16.3 9.95C16.89 9.95 17.37 10.43 17.37 11.02C17.37 11.61 16.89 12.09 16.3 12.09C15.71 12.09 15.23 11.61 15.23 11.02ZM6.63 11.02C6.63 10.43 7.11 9.95 7.7 9.95C8.29 9.95 8.77 10.43 8.77 11.02C8.77 11.61 8.29 12.09 7.7 12.09C7.11 12.09 6.63 11.61 6.63 11.02ZM10.93 11.02C10.93 10.43 11.41 9.95 12 9.95C12.59 9.95 13.07 10.43 13.07 11.02C13.07 11.61 12.59 12.09 12 12.09C11.41 12.09 10.93 11.61 10.93 11.02Z", "fill": "url(#" + id + "-knick-message-dots-metal)"}))),
    h("use", {"href": "#" + id + "-knick-message-dots-rear"})
  );
}
