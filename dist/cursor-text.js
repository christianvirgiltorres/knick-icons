// Generated from icons/cursor-text.svg
import { createElement as h, useId } from "react";

export function CursorText({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-cursor-text-metal", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#c4c4cb"}), h("stop", {"offset": ".5", "stopColor": "#8f8f9a"}), h("stop", {"offset": "1", "stopColor": "#585863"})), h("path", {"id": id + "-knick-cursor-text-window", "d": "M8.15 2.45H9.2Q11.04 2.45 12 3.33Q12.96 2.45 14.8 2.45H15.85Q16.28 2.45 16.59 2.76Q16.9 3.07 16.9 3.5Q16.9 3.93 16.59 4.24Q16.28 4.55 15.85 4.55H14.8Q13.05 4.55 13.05 6.3V10.95H14.5Q14.93 10.95 15.24 11.26Q15.55 11.57 15.55 12Q15.55 12.43 15.24 12.74Q14.93 13.05 14.5 13.05H13.05V17.7Q13.05 19.45 14.8 19.45H15.85Q16.28 19.45 16.59 19.76Q16.9 20.07 16.9 20.5Q16.9 20.93 16.59 21.24Q16.28 21.55 15.85 21.55H14.8Q12.96 21.55 12 20.67Q11.04 21.55 9.2 21.55H8.15Q7.72 21.55 7.41 21.24Q7.1 20.93 7.1 20.5Q7.1 20.07 7.41 19.76Q7.72 19.45 8.15 19.45H9.2Q10.95 19.45 10.95 17.7V13.05H9.5Q9.07 13.05 8.76 12.74Q8.45 12.43 8.45 12Q8.45 11.57 8.76 11.26Q9.07 10.95 9.5 10.95H10.95V6.3Q10.95 4.55 9.2 4.55H8.15Q7.72 4.55 7.41 4.24Q7.1 3.93 7.1 3.5Q7.1 3.07 7.41 2.76Q7.72 2.45 8.15 2.45Z"}), h("g", {"id": id + "-knick-cursor-text-rear"}, h("path", {"d": "M8.15 2.45H9.2Q11.04 2.45 12 3.33Q12.96 2.45 14.8 2.45H15.85Q16.28 2.45 16.59 2.76Q16.9 3.07 16.9 3.5Q16.9 3.93 16.59 4.24Q16.28 4.55 15.85 4.55H14.8Q13.05 4.55 13.05 6.3V10.95H14.5Q14.93 10.95 15.24 11.26Q15.55 11.57 15.55 12Q15.55 12.43 15.24 12.74Q14.93 13.05 14.5 13.05H13.05V17.7Q13.05 19.45 14.8 19.45H15.85Q16.28 19.45 16.59 19.76Q16.9 20.07 16.9 20.5Q16.9 20.93 16.59 21.24Q16.28 21.55 15.85 21.55H14.8Q12.96 21.55 12 20.67Q11.04 21.55 9.2 21.55H8.15Q7.72 21.55 7.41 21.24Q7.1 20.93 7.1 20.5Q7.1 20.07 7.41 19.76Q7.72 19.45 8.15 19.45H9.2Q10.95 19.45 10.95 17.7V13.05H9.5Q9.07 13.05 8.76 12.74Q8.45 12.43 8.45 12Q8.45 11.57 8.76 11.26Q9.07 10.95 9.5 10.95H10.95V6.3Q10.95 4.55 9.2 4.55H8.15Q7.72 4.55 7.41 4.24Q7.1 3.93 7.1 3.5Q7.1 3.07 7.41 2.76Q7.72 2.45 8.15 2.45Z", "fill": "url(#" + id + "-knick-cursor-text-metal)"}))),
    h("use", {"href": "#" + id + "-knick-cursor-text-rear"})
  );
}
