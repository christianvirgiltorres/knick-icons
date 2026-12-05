// Generated from icons/file-text.svg
import { createElement as h, useId } from "react";

export function FileText({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-file-text-smoke", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#a9a9b4"}), h("stop", {"offset": ".5", "stopColor": "#777784"}), h("stop", {"offset": "1", "stopColor": "#4e4e58"})), h("linearGradient", {"id": id + "-knick-file-text-metal", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#c4c4cb"}), h("stop", {"offset": ".5", "stopColor": "#8f8f9a"}), h("stop", {"offset": "1", "stopColor": "#585863"})), h("path", {"id": id + "-knick-file-text-window", "d": "M7 2.45H17Q19.45 2.45 19.45 4.9V19.1Q19.45 21.55 17 21.55H7Q4.55 21.55 4.55 19.1V4.9Q4.55 2.45 7 2.45ZM7 4.1Q6.2 4.1 6.2 4.9V19.1Q6.2 19.9 7 19.9H17Q17.8 19.9 17.8 19.1V4.9Q17.8 4.1 17 4.1Z"}), h("g", {"id": id + "-knick-file-text-rear"}, h("path", {"d": "M7 2.45H17Q19.45 2.45 19.45 4.9V19.1Q19.45 21.55 17 21.55H7Q4.55 21.55 4.55 19.1V4.9Q4.55 2.45 7 2.45ZM7 4.1Q6.2 4.1 6.2 4.9V19.1Q6.2 19.9 7 19.9H17Q17.8 19.9 17.8 19.1V4.9Q17.8 4.1 17 4.1Z", "fill": "url(#" + id + "-knick-file-text-smoke)"}), h("path", {"d": "M8.05 7.37H15.95Q16.25 7.37 16.47 7.58Q16.68 7.8 16.68 8.1Q16.68 8.4 16.47 8.62Q16.25 8.83 15.95 8.84H8.05Q7.75 8.83 7.53 8.62Q7.31 8.4 7.31 8.1Q7.31 7.8 7.53 7.58Q7.75 7.37 8.05 7.37ZM8.05 11.27H15.95Q16.25 11.27 16.47 11.48Q16.68 11.7 16.68 12Q16.68 12.3 16.47 12.52Q16.25 12.73 15.95 12.73H8.05Q7.75 12.73 7.53 12.52Q7.31 12.3 7.31 12Q7.31 11.7 7.53 11.48Q7.75 11.27 8.05 11.27ZM8.05 15.16H13.35Q13.65 15.16 13.87 15.38Q14.08 15.6 14.08 15.9Q14.08 16.2 13.87 16.42Q13.65 16.64 13.35 16.64H8.05Q7.75 16.64 7.53 16.42Q7.31 16.2 7.31 15.9Q7.31 15.6 7.53 15.38Q7.75 15.16 8.05 15.16Z", "fill": "url(#" + id + "-knick-file-text-metal)"}))),
    h("use", {"href": "#" + id + "-knick-file-text-rear"})
  );
}
