// Generated from icons/regex.svg
import { createElement as h, useId } from "react";

export function Regex({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-regex-metal", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#c4c4cb"}), h("stop", {"offset": ".5", "stopColor": "#8f8f9a"}), h("stop", {"offset": "1", "stopColor": "#585863"})), h("linearGradient", {"id": id + "-knick-regex-smoke", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#a9a9b4"}), h("stop", {"offset": ".5", "stopColor": "#777784"}), h("stop", {"offset": "1", "stopColor": "#4e4e58"})), h("path", {"id": id + "-knick-regex-window", "d": "M15.68 6.5V9.32L18.12 7.91Q18.47 7.7 18.86 7.81Q19.25 7.91 19.45 8.26Q19.66 8.61 19.55 9Q19.45 9.39 19.1 9.59L16.66 11L19.1 12.41Q19.45 12.61 19.55 13Q19.66 13.39 19.45 13.74Q19.25 14.09 18.86 14.19Q18.47 14.3 18.12 14.09L15.68 12.68V15.5Q15.67 15.9 15.39 16.19Q15.1 16.47 14.7 16.47Q14.3 16.47 14.01 16.19Q13.72 15.9 13.72 15.5V12.69L11.3 14.09Q10.95 14.3 10.56 14.19Q10.17 14.09 9.97 13.74Q9.76 13.39 9.87 13Q9.97 12.61 10.32 12.41L12.76 11L10.32 9.59Q9.97 9.39 9.87 9Q9.76 8.61 9.97 8.26Q10.17 7.91 10.56 7.81Q10.95 7.7 11.3 7.91L13.72 9.31V6.5Q13.72 6.1 14.01 5.81Q14.3 5.53 14.7 5.53Q15.1 5.53 15.39 5.81Q15.67 6.1 15.68 6.5Z"}), h("g", {"id": id + "-knick-regex-rear"}, h("path", {"d": "M15.68 6.5V9.32L18.12 7.91Q18.47 7.7 18.86 7.81Q19.25 7.91 19.45 8.26Q19.66 8.61 19.55 9Q19.45 9.39 19.1 9.59L16.66 11L19.1 12.41Q19.45 12.61 19.55 13Q19.66 13.39 19.45 13.74Q19.25 14.09 18.86 14.19Q18.47 14.3 18.12 14.09L15.68 12.68V15.5Q15.67 15.9 15.39 16.19Q15.1 16.47 14.7 16.47Q14.3 16.47 14.01 16.19Q13.72 15.9 13.72 15.5V12.69L11.3 14.09Q10.95 14.3 10.56 14.19Q10.17 14.09 9.97 13.74Q9.76 13.39 9.87 13Q9.97 12.61 10.32 12.41L12.76 11L10.32 9.59Q9.97 9.39 9.87 9Q9.76 8.61 9.97 8.26Q10.17 7.91 10.56 7.81Q10.95 7.7 11.3 7.91L13.72 9.31V6.5Q13.72 6.1 14.01 5.81Q14.3 5.53 14.7 5.53Q15.1 5.53 15.39 5.81Q15.67 6.1 15.68 6.5Z", "fill": "url(#" + id + "-knick-regex-metal)"}), h("path", {"d": "M3.62 15.75C3.62 16.73 4.42 17.53 5.4 17.53C6.38 17.53 7.18 16.73 7.18 15.75C7.18 14.77 6.38 13.97 5.4 13.97C4.42 13.97 3.62 14.77 3.62 15.75Z", "fill": "url(#" + id + "-knick-regex-smoke)"}))),
    h("use", {"href": "#" + id + "-knick-regex-rear"})
  );
}
