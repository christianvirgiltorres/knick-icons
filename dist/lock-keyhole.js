// Generated from icons/lock-keyhole.svg
import { createElement as h, useId } from "react";

export function LockKeyhole({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-lock-keyhole-smoke", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#a9a9b4"}), h("stop", {"offset": ".5", "stopColor": "#777784"}), h("stop", {"offset": "1", "stopColor": "#4e4e58"})), h("linearGradient", {"id": id + "-knick-lock-keyhole-metal", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#c4c4cb"}), h("stop", {"offset": ".5", "stopColor": "#8f8f9a"}), h("stop", {"offset": "1", "stopColor": "#585863"})), h("path", {"id": id + "-knick-lock-keyhole-window", "d": "M6.27 10V7.5Q6.27 5.13 7.95 3.45Q9.63 1.77 12 1.77Q14.37 1.78 16.05 3.45Q17.72 5.13 17.72 7.5V10Q17.72 10.38 17.45 10.65Q17.18 10.92 16.8 10.92Q16.42 10.92 16.15 10.65Q15.87 10.38 15.87 10V7.5Q15.87 3.62 12 3.63Q8.12 3.63 8.12 7.5V10Q8.12 10.38 7.85 10.65Q7.58 10.92 7.2 10.92Q6.82 10.92 6.55 10.65Q6.27 10.38 6.27 10Z"}), h("g", {"id": id + "-knick-lock-keyhole-rear"}, h("path", {"d": "M6.27 10V7.5Q6.27 5.13 7.95 3.45Q9.63 1.77 12 1.77Q14.37 1.78 16.05 3.45Q17.72 5.13 17.72 7.5V10Q17.72 10.38 17.45 10.65Q17.18 10.92 16.8 10.92Q16.42 10.92 16.15 10.65Q15.87 10.38 15.87 10V7.5Q15.87 3.62 12 3.63Q8.12 3.63 8.12 7.5V10Q8.12 10.38 7.85 10.65Q7.58 10.92 7.2 10.92Q6.82 10.92 6.55 10.65Q6.27 10.38 6.27 10Z", "fill": "url(#" + id + "-knick-lock-keyhole-smoke)"}), h("path", {"d": "M6.9 9.25H17.1Q19.35 9.25 19.35 11.5V18.2Q19.35 20.45 17.1 20.45H6.9Q4.65 20.45 4.65 18.2V11.5Q4.65 9.25 6.9 9.25ZM10.45 13.18C10.45 13.8 10.82 14.34 11.35 14.59V16.41Q11.35 16.83 11.77 16.83H12.23Q12.65 16.83 12.65 16.41V14.59C13.18 14.34 13.55 13.8 13.55 13.18C13.55 12.32 12.86 11.63 12 11.63C11.14 11.63 10.45 12.32 10.45 13.18Z", "fill": "url(#" + id + "-knick-lock-keyhole-metal)"}))),
    h("use", {"href": "#" + id + "-knick-lock-keyhole-rear"})
  );
}
