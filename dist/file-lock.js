// Generated from icons/file-lock.svg
import { createElement as h, useId } from "react";

export function FileLock({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-file-lock-smoke", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#a9a9b4"}), h("stop", {"offset": ".5", "stopColor": "#777784"}), h("stop", {"offset": "1", "stopColor": "#4e4e58"})), h("linearGradient", {"id": id + "-knick-file-lock-metal", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#c4c4cb"}), h("stop", {"offset": ".5", "stopColor": "#8f8f9a"}), h("stop", {"offset": "1", "stopColor": "#585863"})), h("path", {"id": id + "-knick-file-lock-window", "d": "M7 2.45H17Q19.45 2.45 19.45 4.9V19.1Q19.45 21.55 17 21.55H7Q4.55 21.55 4.55 19.1V4.9Q4.55 2.45 7 2.45ZM7 4.1Q6.2 4.1 6.2 4.9V19.1Q6.2 19.9 7 19.9H17Q17.8 19.9 17.8 19.1V4.9Q17.8 4.1 17 4.1Z"}), h("g", {"id": id + "-knick-file-lock-rear"}, h("path", {"d": "M7 2.45H17Q19.45 2.45 19.45 4.9V19.1Q19.45 21.55 17 21.55H7Q4.55 21.55 4.55 19.1V4.9Q4.55 2.45 7 2.45ZM7 4.1Q6.2 4.1 6.2 4.9V19.1Q6.2 19.9 7 19.9H17Q17.8 19.9 17.8 19.1V4.9Q17.8 4.1 17 4.1Z", "fill": "url(#" + id + "-knick-file-lock-smoke)"}), h("path", {"d": "M9.6 11.7V10.4Q9.6 8 12 8Q14.4 8 14.4 10.4V11.7Q14.4 11.73 14.4 11.76Q14.9 11.93 14.9 12.6V15.4Q14.9 16.3 14 16.3H10Q9.1 16.3 9.1 15.4V12.6Q9.1 11.93 9.6 11.76Q9.6 11.73 9.6 11.7ZM13.2 11.7V10.4Q13.2 9.2 12 9.2Q10.8 9.2 10.8 10.4V11.7H13.2Z", "fill": "url(#" + id + "-knick-file-lock-metal)"}))),
    h("use", {"href": "#" + id + "-knick-file-lock-rear"})
  );
}
