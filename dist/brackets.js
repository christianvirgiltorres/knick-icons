// Generated from icons/brackets.svg
import { createElement as h, useId } from "react";

export function Brackets({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-brackets-metal", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#c4c4cb"}), h("stop", {"offset": ".5", "stopColor": "#8f8f9a"}), h("stop", {"offset": "1", "stopColor": "#585863"})), h("path", {"id": id + "-knick-brackets-window", "d": "M15.75 3.53H19.7Q20.17 3.53 20.5 3.85Q20.83 4.18 20.83 4.65V19.35Q20.83 19.82 20.5 20.15Q20.17 20.47 19.7 20.48H15.75Q15.28 20.47 14.95 20.15Q14.62 19.82 14.62 19.35Q14.62 18.88 14.95 18.55Q15.28 18.23 15.75 18.23H18.58V5.78H15.75Q15.28 5.77 14.95 5.45Q14.62 5.12 14.62 4.65Q14.62 4.18 14.95 3.85Q15.28 3.53 15.75 3.53ZM8.25 5.78H5.43V18.23H8.25Q8.72 18.23 9.05 18.55Q9.37 18.88 9.37 19.35Q9.37 19.82 9.05 20.15Q8.72 20.47 8.25 20.48H4.3Q3.83 20.47 3.5 20.15Q3.18 19.82 3.18 19.35V4.65Q3.18 4.18 3.5 3.85Q3.83 3.53 4.3 3.53H8.25Q8.72 3.53 9.05 3.85Q9.37 4.18 9.37 4.65Q9.37 5.12 9.05 5.45Q8.72 5.77 8.25 5.78Z"}), h("g", {"id": id + "-knick-brackets-rear"}, h("path", {"d": "M15.75 3.53H19.7Q20.17 3.53 20.5 3.85Q20.83 4.18 20.83 4.65V19.35Q20.83 19.82 20.5 20.15Q20.17 20.47 19.7 20.48H15.75Q15.28 20.47 14.95 20.15Q14.62 19.82 14.62 19.35Q14.62 18.88 14.95 18.55Q15.28 18.23 15.75 18.23H18.58V5.78H15.75Q15.28 5.77 14.95 5.45Q14.62 5.12 14.62 4.65Q14.62 4.18 14.95 3.85Q15.28 3.53 15.75 3.53ZM8.25 5.78H5.43V18.23H8.25Q8.72 18.23 9.05 18.55Q9.37 18.88 9.37 19.35Q9.37 19.82 9.05 20.15Q8.72 20.47 8.25 20.48H4.3Q3.83 20.47 3.5 20.15Q3.18 19.82 3.18 19.35V4.65Q3.18 4.18 3.5 3.85Q3.83 3.53 4.3 3.53H8.25Q8.72 3.53 9.05 3.85Q9.37 4.18 9.37 4.65Q9.37 5.12 9.05 5.45Q8.72 5.77 8.25 5.78Z", "fill": "url(#" + id + "-knick-brackets-metal)"}))),
    h("use", {"href": "#" + id + "-knick-brackets-rear"})
  );
}
