// Generated from icons/user-check.svg
import { createElement as h, useId } from "react";

export function UserCheck({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-user-check-smoke", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#a9a9b4"}), h("stop", {"offset": ".5", "stopColor": "#777784"}), h("stop", {"offset": "1", "stopColor": "#4e4e58"})), h("linearGradient", {"id": id + "-knick-user-check-metal", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#c4c4cb"}), h("stop", {"offset": ".5", "stopColor": "#8f8f9a"}), h("stop", {"offset": "1", "stopColor": "#585863"})), h("path", {"id": id + "-knick-user-check-window", "d": "M2.85 18.65C3.05 14.8 5.2 12.49 9.1 12.49C11.03 12.49 12.49 13.11 13.49 14.24C13.14 14.9 12.95 15.65 12.95 16.45C12.95 17.24 13.14 17.99 13.48 18.65ZM5.95 7.2C5.95 5.46 7.36 4.05 9.1 4.05C10.84 4.05 12.25 5.46 12.25 7.2C12.25 8.94 10.84 10.35 9.1 10.35C7.36 10.35 5.95 8.94 5.95 7.2Z"}), h("g", {"id": id + "-knick-user-check-rear"}, h("path", {"d": "M2.85 18.65C3.05 14.8 5.2 12.49 9.1 12.49C11.03 12.49 12.49 13.11 13.49 14.24C13.14 14.9 12.95 15.65 12.95 16.45C12.95 17.24 13.14 17.99 13.48 18.65ZM5.95 7.2C5.95 5.46 7.36 4.05 9.1 4.05C10.84 4.05 12.25 5.46 12.25 7.2C12.25 8.94 10.84 10.35 9.1 10.35C7.36 10.35 5.95 8.94 5.95 7.2Z", "fill": "url(#" + id + "-knick-user-check-smoke)"}), h("path", {"d": "M13.95 16.45C13.95 14.35 15.65 12.65 17.75 12.65C19.85 12.65 21.55 14.35 21.55 16.45C21.55 18.55 19.85 20.25 17.75 20.25C15.65 20.25 13.95 18.55 13.95 16.45ZM16.03 16.08Q15.84 15.88 15.56 15.88Q15.28 15.87 15.08 16.07Q14.88 16.26 14.88 16.54Q14.87 16.82 15.07 17.02L16.52 18.5Q16.71 18.7 16.99 18.7Q17.27 18.71 17.47 18.51Q17.49 18.5 17.5 18.48L20.3 15.36Q20.49 15.15 20.47 14.87Q20.46 14.59 20.25 14.41Q20.04 14.22 19.76 14.24Q19.48 14.25 19.3 14.46L16.98 17.04Z", "fill": "url(#" + id + "-knick-user-check-metal)"}))),
    h("use", {"href": "#" + id + "-knick-user-check-rear"})
  );
}
