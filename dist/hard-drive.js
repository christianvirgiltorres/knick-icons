// Generated from icons/hard-drive.svg
import { createElement as h, useId } from "react";

export function HardDrive({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-hard-drive-smoke", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#a9a9b4"}), h("stop", {"offset": ".5", "stopColor": "#777784"}), h("stop", {"offset": "1", "stopColor": "#4e4e58"})), h("linearGradient", {"id": id + "-knick-hard-drive-metal", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#c4c4cb"}), h("stop", {"offset": ".5", "stopColor": "#8f8f9a"}), h("stop", {"offset": "1", "stopColor": "#585863"})), h("path", {"id": id + "-knick-hard-drive-window", "d": "M6.75 2.8H17.25Q20 2.8 20 5.55V18.45Q20 21.2 17.25 21.2H6.75Q4 21.2 4 18.45V5.55Q4 2.8 6.75 2.8ZM6.75 4.45Q5.65 4.45 5.65 5.55V18.45Q5.65 19.55 6.75 19.55H17.25Q18.35 19.55 18.35 18.45V5.55Q18.35 4.45 17.25 4.45Z"}), h("g", {"id": id + "-knick-hard-drive-rear"}, h("path", {"d": "M6.75 2.8H17.25Q20 2.8 20 5.55V18.45Q20 21.2 17.25 21.2H6.75Q4 21.2 4 18.45V5.55Q4 2.8 6.75 2.8ZM6.75 4.45Q5.65 4.45 5.65 5.55V18.45Q5.65 19.55 6.75 19.55H17.25Q18.35 19.55 18.35 18.45V5.55Q18.35 4.45 17.25 4.45Z", "fill": "url(#" + id + "-knick-hard-drive-smoke)"}), h("path", {"d": "M6.7 10.65C6.7 8.19 8.69 6.2 11.15 6.2C13.61 6.2 15.6 8.19 15.6 10.65C15.6 11.97 15.02 13.16 14.11 13.97L16.53 16.36Q16.77 16.6 16.77 16.94Q16.78 17.29 16.54 17.53Q16.3 17.77 15.96 17.77Q15.61 17.78 15.37 17.54L12.64 14.84C12.18 15.01 11.67 15.1 11.15 15.1C8.69 15.1 6.7 13.11 6.7 10.65ZM8.35 10.65C8.35 12.2 9.6 13.45 11.15 13.45C11.19 13.45 11.23 13.45 11.27 13.45Q11.18 13.27 11.18 13.06Q11.17 12.71 11.41 12.47Q11.65 12.23 11.99 12.23Q12.34 12.22 12.58 12.46L12.93 12.81C13.55 12.3 13.95 11.52 13.95 10.65C13.95 9.1 12.7 7.85 11.15 7.85C9.6 7.85 8.35 9.1 8.35 10.65ZM10.31 10.65C10.31 10.19 10.69 9.81 11.15 9.81C11.61 9.81 11.99 10.19 11.99 10.65C11.99 11.11 11.61 11.49 11.15 11.49C10.69 11.49 10.31 11.11 10.31 10.65ZM6.49 18.1C6.49 17.74 6.79 17.44 7.15 17.44C7.51 17.44 7.81 17.74 7.81 18.1C7.81 18.46 7.51 18.76 7.15 18.76C6.79 18.76 6.49 18.46 6.49 18.1Z", "fill": "url(#" + id + "-knick-hard-drive-metal)"}))),
    h("use", {"href": "#" + id + "-knick-hard-drive-rear"})
  );
}
