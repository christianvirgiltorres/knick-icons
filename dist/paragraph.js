// Generated from icons/paragraph.svg
import { createElement as h, useId } from "react";

export function Paragraph({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-paragraph-metal", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#c4c4cb"}), h("stop", {"offset": ".5", "stopColor": "#8f8f9a"}), h("stop", {"offset": "1", "stopColor": "#585863"})), h("path", {"id": id + "-knick-paragraph-window", "d": "M11.43 19.6V13.9H9.2C7.48 13.98 5.85 13.11 4.97 11.63C4.08 10.15 4.08 8.3 4.97 6.82C5.85 5.34 7.48 4.47 9.2 4.55H11.43V4.5Q11.43 4.1 11.71 3.81Q12 3.53 12.4 3.53H19Q19.4 3.53 19.69 3.81Q19.97 4.1 19.97 4.5Q19.97 4.9 19.69 5.19Q19.4 5.47 19 5.47H17.62V19.6Q17.62 20 17.34 20.29Q17.05 20.57 16.65 20.57Q16.25 20.57 15.96 20.29Q15.68 20 15.68 19.6V5.47H13.37V19.6Q13.37 20 13.09 20.29Q12.8 20.57 12.4 20.57Q12 20.57 11.71 20.29Q11.43 20 11.43 19.6Z"}), h("g", {"id": id + "-knick-paragraph-rear"}, h("path", {"d": "M11.43 19.6V13.9H9.2C7.48 13.98 5.85 13.11 4.97 11.63C4.08 10.15 4.08 8.3 4.97 6.82C5.85 5.34 7.48 4.47 9.2 4.55H11.43V4.5Q11.43 4.1 11.71 3.81Q12 3.53 12.4 3.53H19Q19.4 3.53 19.69 3.81Q19.97 4.1 19.97 4.5Q19.97 4.9 19.69 5.19Q19.4 5.47 19 5.47H17.62V19.6Q17.62 20 17.34 20.29Q17.05 20.57 16.65 20.57Q16.25 20.57 15.96 20.29Q15.68 20 15.68 19.6V5.47H13.37V19.6Q13.37 20 13.09 20.29Q12.8 20.57 12.4 20.57Q12 20.57 11.71 20.29Q11.43 20 11.43 19.6Z", "fill": "url(#" + id + "-knick-paragraph-metal)"}))),
    h("use", {"href": "#" + id + "-knick-paragraph-rear"})
  );
}
