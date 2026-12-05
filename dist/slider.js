// Generated from icons/slider.svg
import { createElement as h, useId } from "react";

export function Slider({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-slider-smoke", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#a9a9b4"}), h("stop", {"offset": ".5", "stopColor": "#777784"}), h("stop", {"offset": "1", "stopColor": "#4e4e58"})), h("linearGradient", {"id": id + "-knick-slider-metal", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#c4c4cb"}), h("stop", {"offset": ".5", "stopColor": "#8f8f9a"}), h("stop", {"offset": "1", "stopColor": "#585863"})), h("path", {"id": id + "-knick-slider-window", "d": "M11.11 12C11.11 13.96 12.69 15.54 14.65 15.54C16.61 15.54 18.19 13.96 18.19 12C18.19 10.04 16.61 8.46 14.65 8.46C12.69 8.46 11.11 10.04 11.11 12Z"}), h("g", {"id": id + "-knick-slider-rear"}, h("path", {"d": "M3.6 10.97H10.09C10.02 11.3 9.98 11.65 9.98 12C9.98 12.35 10.02 12.7 10.09 13.03H3.6Q2.6 13.03 2.6 12.03V11.97Q2.6 10.97 3.6 10.97ZM19.21 13.03C19.28 12.7 19.32 12.35 19.32 12C19.32 11.65 19.28 11.3 19.21 10.97H20.4Q21.4 10.97 21.4 11.97V12.03Q21.4 13.03 20.4 13.03H19.21Z", "fill": "url(#" + id + "-knick-slider-smoke)"}), h("path", {"d": "M11.11 12C11.11 10.04 12.69 8.46 14.65 8.46C16.61 8.46 18.19 10.04 18.19 12C18.19 13.96 16.61 15.54 14.65 15.54C12.69 15.54 11.11 13.96 11.11 12ZM13.18 12C13.18 12.81 13.84 13.47 14.65 13.47C15.46 13.47 16.12 12.81 16.12 12C16.12 11.19 15.46 10.53 14.65 10.53C13.84 10.53 13.18 11.19 13.18 12Z", "fill": "url(#" + id + "-knick-slider-metal)"}))),
    h("use", {"href": "#" + id + "-knick-slider-rear"})
  );
}
