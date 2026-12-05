// Generated from icons/mail-check.svg
import { createElement as h, useId } from "react";

export function MailCheck({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-mail-check-smoke", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#a9a9b4"}), h("stop", {"offset": ".5", "stopColor": "#777784"}), h("stop", {"offset": "1", "stopColor": "#4e4e58"})), h("linearGradient", {"id": id + "-knick-mail-check-metal", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#c4c4cb"}), h("stop", {"offset": ".5", "stopColor": "#8f8f9a"}), h("stop", {"offset": "1", "stopColor": "#585863"})), h("path", {"id": id + "-knick-mail-check-window", "d": "M4.92 5H19.08Q21.5 5 21.5 7.42V13.67C21.05 13.08 20.47 12.61 19.8 12.28V7.78Q19.78 7.79 19.76 7.81L12.48 13.08Q12 13.43 11.52 13.08L4.24 7.81Q4.22 7.79 4.2 7.78V16.58Q4.2 17.3 4.92 17.3H12.82C12.9 17.91 13.1 18.48 13.38 19H4.92Q2.5 19 2.5 16.58V7.42Q2.5 5 4.92 5ZM18.51 6.7H5.49L12 11.41Z"}), h("g", {"id": id + "-knick-mail-check-rear"}, h("path", {"d": "M4.92 5H19.08Q21.5 5 21.5 7.42V13.67C21.05 13.08 20.47 12.61 19.8 12.28V7.78Q19.78 7.79 19.76 7.81L12.48 13.08Q12 13.43 11.52 13.08L4.24 7.81Q4.22 7.79 4.2 7.78V16.58Q4.2 17.3 4.92 17.3H12.82C12.9 17.91 13.1 18.48 13.38 19H4.92Q2.5 19 2.5 16.58V7.42Q2.5 5 4.92 5ZM18.51 6.7H5.49L12 11.41Z", "fill": "url(#" + id + "-knick-mail-check-smoke)"}), h("path", {"d": "M13.85 16.65C13.85 14.55 15.55 12.85 17.65 12.85C19.75 12.85 21.45 14.55 21.45 16.65C21.45 18.75 19.75 20.45 17.65 20.45C15.55 20.45 13.85 18.75 13.85 16.65ZM15.88 16.13Q15.68 15.93 15.4 15.93Q15.12 15.92 14.93 16.12Q14.73 16.32 14.73 16.6Q14.72 16.88 14.92 17.07L16.4 18.57Q16.6 18.77 16.88 18.77Q17.16 18.78 17.35 18.58Q17.36 18.57 17.37 18.56L20.25 15.47Q20.44 15.27 20.43 14.99Q20.42 14.71 20.22 14.52Q20.02 14.33 19.74 14.34Q19.46 14.35 19.27 14.55L16.87 17.12Z", "fill": "url(#" + id + "-knick-mail-check-metal)"}))),
    h("use", {"href": "#" + id + "-knick-mail-check-rear"})
  );
}
