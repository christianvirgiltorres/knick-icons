// Generated from icons/test-tube.svg
import { createElement as h, useId } from "react";

export function TestTube({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-test-tube-metal", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#c4c4cb"}), h("stop", {"offset": ".5", "stopColor": "#8f8f9a"}), h("stop", {"offset": "1", "stopColor": "#585863"})), h("linearGradient", {"id": id + "-knick-test-tube-frost", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#e1e1e7"}), h("stop", {"offset": ".5", "stopColor": "#adaeb8"}), h("stop", {"offset": "1", "stopColor": "#757683"})), h("path", {"id": id + "-knick-test-tube-window", "d": "M14.41 3.24 19.31 6.09Q19.6 6.26 19.68 6.58Q19.77 6.91 19.6 7.2Q19.43 7.49 19.11 7.57Q18.79 7.66 18.51 7.5L12.21 18.32Q10.78 20.79 8.32 19.35Q5.85 17.92 7.29 15.46L13.58 4.63Q13.3 4.47 13.22 4.15Q13.13 3.82 13.3 3.53Q13.47 3.24 13.79 3.16Q14.12 3.07 14.41 3.24ZM17.1 6.68 14.98 5.45 8.69 16.27Q8.07 17.33 9.13 17.95Q10.19 18.57 10.81 17.51L17.1 6.68Z"}), h("g", {"id": id + "-knick-test-tube-rear"}, h("path", {"d": "M14.41 3.24 19.31 6.09Q19.6 6.26 19.68 6.58Q19.77 6.91 19.6 7.2Q19.43 7.49 19.11 7.57Q18.79 7.66 18.51 7.5L12.21 18.32Q10.78 20.79 8.32 19.35Q5.85 17.92 7.29 15.46L13.58 4.63Q13.3 4.47 13.22 4.15Q13.13 3.82 13.3 3.53Q13.47 3.24 13.79 3.16Q14.12 3.07 14.41 3.24ZM17.1 6.68 14.98 5.45 8.69 16.27Q8.07 17.33 9.13 17.95Q10.19 18.57 10.81 17.51L17.1 6.68Z", "fill": "url(#" + id + "-knick-test-tube-metal)"}), h("path", {"d": "M10.99 12.09Q12.12 12.22 13.31 13.44L10.91 17.57C10.54 18.21 9.72 18.42 9.07 18.05C8.43 17.68 8.22 16.86 8.59 16.22L10.99 12.09Z", "fill": "url(#" + id + "-knick-test-tube-frost)"}))),
    h("use", {"href": "#" + id + "-knick-test-tube-rear"})
  );
}
