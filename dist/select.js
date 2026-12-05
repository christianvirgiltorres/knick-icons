// Generated from icons/select.svg
import { createElement as h, useId } from "react";

export function Select({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-select-smoke", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#a9a9b4"}), h("stop", {"offset": ".5", "stopColor": "#777784"}), h("stop", {"offset": "1", "stopColor": "#4e4e58"})), h("linearGradient", {"id": id + "-knick-select-metal", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#c4c4cb"}), h("stop", {"offset": ".5", "stopColor": "#8f8f9a"}), h("stop", {"offset": "1", "stopColor": "#585863"})), h("path", {"id": id + "-knick-select-window", "d": "M4.8 6.25H19.2Q21.65 6.25 21.65 8.7V15.3Q21.65 17.75 19.2 17.75H4.8Q2.35 17.75 2.35 15.3V8.7Q2.35 6.25 4.8 6.25ZM4.8 7.97Q4.07 7.97 4.07 8.7V15.3Q4.07 16.03 4.8 16.03H19.2Q19.93 16.03 19.93 15.3V8.7Q19.93 7.97 19.2 7.97Z"}), h("g", {"id": id + "-knick-select-rear"}, h("path", {"d": "M4.8 6.25H19.2Q21.65 6.25 21.65 8.7V15.3Q21.65 17.75 19.2 17.75H4.8Q2.35 17.75 2.35 15.3V8.7Q2.35 6.25 4.8 6.25ZM4.8 7.97Q4.07 7.97 4.07 8.7V15.3Q4.07 16.03 4.8 16.03H19.2Q19.93 16.03 19.93 15.3V8.7Q19.93 7.97 19.2 7.97Z", "fill": "url(#" + id + "-knick-select-smoke)"}), h("path", {"d": "M15.61 10.02 17 11.41 18.39 10.02Q18.62 9.79 18.95 9.79Q19.28 9.79 19.51 10.02Q19.74 10.25 19.74 10.58Q19.74 10.91 19.51 11.14L17.56 13.09Q17.33 13.32 17 13.32Q16.67 13.32 16.44 13.09L14.49 11.14Q14.26 10.91 14.26 10.58Q14.26 10.25 14.49 10.02Q14.72 9.79 15.05 9.79Q15.38 9.79 15.61 10.02ZM5.85 11.21H11.25Q11.58 11.21 11.81 11.44Q12.04 11.67 12.04 12Q12.04 12.33 11.81 12.56Q11.58 12.79 11.25 12.79H5.85Q5.52 12.79 5.29 12.56Q5.06 12.33 5.06 12Q5.06 11.67 5.29 11.44Q5.52 11.21 5.85 11.21Z", "fill": "url(#" + id + "-knick-select-metal)"}))),
    h("use", {"href": "#" + id + "-knick-select-rear"})
  );
}
