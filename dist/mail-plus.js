// Generated from icons/mail-plus.svg
import { createElement as h, useId } from "react";

export function MailPlus({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-mail-plus-smoke", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#a9a9b4"}), h("stop", {"offset": ".5", "stopColor": "#777784"}), h("stop", {"offset": "1", "stopColor": "#4e4e58"})), h("linearGradient", {"id": id + "-knick-mail-plus-metal", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#c4c4cb"}), h("stop", {"offset": ".5", "stopColor": "#8f8f9a"}), h("stop", {"offset": "1", "stopColor": "#585863"})), h("path", {"id": id + "-knick-mail-plus-window", "d": "M4.92 5H19.08Q21.5 5 21.5 7.42V13.67C21.05 13.08 20.47 12.61 19.8 12.28V7.78Q19.78 7.79 19.76 7.81L12.48 13.08Q12 13.43 11.52 13.08L4.24 7.81Q4.22 7.79 4.2 7.78V16.58Q4.2 17.3 4.92 17.3H12.82C12.9 17.91 13.1 18.48 13.38 19H4.92Q2.5 19 2.5 16.58V7.42Q2.5 5 4.92 5ZM18.51 6.7H5.49L12 11.41Z"}), h("g", {"id": id + "-knick-mail-plus-rear"}, h("path", {"d": "M4.92 5H19.08Q21.5 5 21.5 7.42V13.67C21.05 13.08 20.47 12.61 19.8 12.28V7.78Q19.78 7.79 19.76 7.81L12.48 13.08Q12 13.43 11.52 13.08L4.24 7.81Q4.22 7.79 4.2 7.78V16.58Q4.2 17.3 4.92 17.3H12.82C12.9 17.91 13.1 18.48 13.38 19H4.92Q2.5 19 2.5 16.58V7.42Q2.5 5 4.92 5ZM18.51 6.7H5.49L12 11.41Z", "fill": "url(#" + id + "-knick-mail-plus-smoke)"}), h("path", {"d": "M13.85 16.65C13.85 14.55 15.55 12.85 17.65 12.85C19.75 12.85 21.45 14.55 21.45 16.65C21.45 18.75 19.75 20.45 17.65 20.45C15.55 20.45 13.85 18.75 13.85 16.65ZM15.35 15.97Q15.07 15.97 14.87 16.17Q14.67 16.37 14.67 16.65Q14.67 16.93 14.87 17.13Q15.07 17.32 15.35 17.32H16.98V18.95Q16.97 19.23 17.17 19.43Q17.37 19.62 17.65 19.62Q17.93 19.62 18.13 19.43Q18.32 19.23 18.32 18.95V17.32H19.95Q20.23 17.32 20.43 17.13Q20.62 16.93 20.62 16.65Q20.62 16.37 20.43 16.17Q20.23 15.97 19.95 15.97H18.32V14.35Q18.32 14.07 18.13 13.87Q17.93 13.68 17.65 13.68Q17.37 13.68 17.17 13.87Q16.97 14.07 16.98 14.35V15.97Z", "fill": "url(#" + id + "-knick-mail-plus-metal)"}))),
    h("use", {"href": "#" + id + "-knick-mail-plus-rear"})
  );
}
