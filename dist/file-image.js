// Generated from icons/file-image.svg
import { createElement as h, useId } from "react";

export function FileImage({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-file-image-smoke", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#a9a9b4"}), h("stop", {"offset": ".5", "stopColor": "#777784"}), h("stop", {"offset": "1", "stopColor": "#4e4e58"})), h("linearGradient", {"id": id + "-knick-file-image-metal", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#c4c4cb"}), h("stop", {"offset": ".5", "stopColor": "#8f8f9a"}), h("stop", {"offset": "1", "stopColor": "#585863"})), h("path", {"id": id + "-knick-file-image-window", "d": "M7 2.45H17Q19.45 2.45 19.45 4.9V19.1Q19.45 21.55 17 21.55H7Q4.55 21.55 4.55 19.1V4.9Q4.55 2.45 7 2.45ZM7 4.1Q6.2 4.1 6.2 4.9V19.1Q6.2 19.9 7 19.9H17Q17.8 19.9 17.8 19.1V4.9Q17.8 4.1 17 4.1Z"}), h("g", {"id": id + "-knick-file-image-rear"}, h("path", {"d": "M7 2.45H17Q19.45 2.45 19.45 4.9V19.1Q19.45 21.55 17 21.55H7Q4.55 21.55 4.55 19.1V4.9Q4.55 2.45 7 2.45ZM7 4.1Q6.2 4.1 6.2 4.9V19.1Q6.2 19.9 7 19.9H17Q17.8 19.9 17.8 19.1V4.9Q17.8 4.1 17 4.1Z", "fill": "url(#" + id + "-knick-file-image-smoke)"}), h("path", {"d": "M8.52 7.42H15.48Q16.7 7.42 16.7 8.64V15.25Q16.7 16.47 15.48 16.47H8.52Q7.3 16.47 7.3 15.25V8.64Q7.3 7.42 8.52 7.42ZM8.75 8.72Q8.6 8.72 8.6 8.87V14.86L11.65 12.08L14.83 14.72V15.17H15.25Q15.4 15.17 15.4 15.02V8.87Q15.4 8.72 15.25 8.72ZM9.32 10.03C9.32 9.63 9.65 9.3 10.05 9.3C10.45 9.3 10.78 9.63 10.78 10.03C10.78 10.43 10.45 10.76 10.05 10.76C9.65 10.76 9.32 10.43 9.32 10.03Z", "fill": "url(#" + id + "-knick-file-image-metal)"}))),
    h("use", {"href": "#" + id + "-knick-file-image-rear"})
  );
}
