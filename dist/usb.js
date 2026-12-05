// Generated from icons/usb.svg
import { createElement as h, useId } from "react";

export function Usb({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-usb-metal", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#c4c4cb"}), h("stop", {"offset": ".5", "stopColor": "#8f8f9a"}), h("stop", {"offset": "1", "stopColor": "#585863"})), h("path", {"id": id + "-knick-usb-window", "d": "M10.05 20C10.05 19.25 10.48 18.59 11.1 18.27V16.86Q11.1 16.81 11.1 16.76V13.87L5.74 10.14Q5.35 9.87 5.35 9.4V7.82C4.78 7.5 4.4 6.9 4.4 6.2C4.4 5.18 5.23 4.35 6.25 4.35C7.27 4.35 8.1 5.18 8.1 6.2C8.1 6.9 7.72 7.5 7.15 7.82V8.93L11.1 11.68V6.32H8.95L12 2.4L15.05 6.32H12.9V13.36Q12.9 13.41 12.9 13.46V15.06L16.75 12.33V11.95H16.42Q15.8 11.95 15.8 11.33V8.87Q15.8 8.25 16.42 8.25H18.88Q19.5 8.25 19.5 8.87V11.33Q19.5 11.95 18.88 11.95H18.55V12.8Q18.55 13.27 18.17 13.53L12.9 17.27V18.27C13.52 18.59 13.95 19.25 13.95 20C13.95 21.08 13.08 21.95 12 21.95C10.92 21.95 10.05 21.08 10.05 20Z"}), h("g", {"id": id + "-knick-usb-rear"}, h("path", {"d": "M10.05 20C10.05 19.25 10.48 18.59 11.1 18.27V16.86Q11.1 16.81 11.1 16.76V13.87L5.74 10.14Q5.35 9.87 5.35 9.4V7.82C4.78 7.5 4.4 6.9 4.4 6.2C4.4 5.18 5.23 4.35 6.25 4.35C7.27 4.35 8.1 5.18 8.1 6.2C8.1 6.9 7.72 7.5 7.15 7.82V8.93L11.1 11.68V6.32H8.95L12 2.4L15.05 6.32H12.9V13.36Q12.9 13.41 12.9 13.46V15.06L16.75 12.33V11.95H16.42Q15.8 11.95 15.8 11.33V8.87Q15.8 8.25 16.42 8.25H18.88Q19.5 8.25 19.5 8.87V11.33Q19.5 11.95 18.88 11.95H18.55V12.8Q18.55 13.27 18.17 13.53L12.9 17.27V18.27C13.52 18.59 13.95 19.25 13.95 20C13.95 21.08 13.08 21.95 12 21.95C10.92 21.95 10.05 21.08 10.05 20Z", "fill": "url(#" + id + "-knick-usb-metal)"}))),
    h("use", {"href": "#" + id + "-knick-usb-rear"})
  );
}
