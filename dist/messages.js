// Generated from icons/messages.svg
import { createElement as h, useId } from "react";

export function Messages({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-messages-smoke", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#a9a9b4"}), h("stop", {"offset": ".5", "stopColor": "#777784"}), h("stop", {"offset": "1", "stopColor": "#4e4e58"})), h("linearGradient", {"id": id + "-knick-messages-metal", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#c4c4cb"}), h("stop", {"offset": ".5", "stopColor": "#8f8f9a"}), h("stop", {"offset": "1", "stopColor": "#585863"})), h("path", {"id": id + "-knick-messages-window", "d": "M7.9 3.65H18.2Q21.9 3.65 21.9 7.35V14.5Q21.9 14.85 21.65 15.1Q21.4 15.35 21.05 15.35Q20.83 15.35 20.63 15.24L17.84 13.66Q17.53 13.49 17.44 13.15Q17.35 12.81 17.52 12.5Q17.69 12.19 18.03 12.1Q18.37 12.01 18.68 12.18L20.2 13.04V7.35Q20.2 5.35 18.2 5.35H7.9Q7.55 5.35 7.3 5.1Q7.05 4.85 7.05 4.5Q7.05 4.15 7.3 3.9Q7.55 3.65 7.9 3.65Z"}), h("g", {"id": id + "-knick-messages-rear"}, h("path", {"d": "M7.9 3.65H18.2Q21.9 3.65 21.9 7.35V14.5Q21.9 14.85 21.65 15.1Q21.4 15.35 21.05 15.35Q20.83 15.35 20.63 15.24L17.84 13.66Q17.53 13.49 17.44 13.15Q17.35 12.81 17.52 12.5Q17.69 12.19 18.03 12.1Q18.37 12.01 18.68 12.18L20.2 13.04V7.35Q20.2 5.35 18.2 5.35H7.9Q7.55 5.35 7.3 5.1Q7.05 4.85 7.05 4.5Q7.05 4.15 7.3 3.9Q7.55 3.65 7.9 3.65Z", "fill": "url(#" + id + "-knick-messages-smoke)"}), h("path", {"d": "M5.25 7.05H14.77Q17.26 7.05 17.26 9.55V15.4Q17.26 17.86 14.77 17.86H8.88L5.33 20.2V17.86H5.25Q2.76 17.86 2.76 15.4V9.55Q2.76 7.05 5.25 7.05ZM5.25 8.46Q4.16 8.46 4.16 9.55V15.4Q4.16 16.45 5.25 16.45H6.73V17.62L8.45 16.45H14.77Q15.86 16.45 15.86 15.4V9.55Q15.86 8.46 14.77 8.46Z", "fill": "url(#" + id + "-knick-messages-metal)"}))),
    h("use", {"href": "#" + id + "-knick-messages-rear"})
  );
}
