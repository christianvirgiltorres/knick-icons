// Generated from icons/api.svg
import { createElement as h, useId } from "react";

export function Api({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-api-metal", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#c4c4cb"}), h("stop", {"offset": ".5", "stopColor": "#8f8f9a"}), h("stop", {"offset": "1", "stopColor": "#585863"})), h("path", {"id": id + "-knick-api-window", "d": "M6 7.2H8V4.4Q8 3.4 9 3.4Q10 3.4 10 4.4V7.2H14V4.4Q14 3.4 15 3.4Q16 3.4 16 4.4V7.2H18Q19 7.2 19 8.2V8.3Q19 9.3 18 9.3H17.73Q17.75 9.49 17.75 9.7V12.95Q17.75 15.45 15.25 15.45H13.1V17.1Q13.1 21.7 8.7 21.7H6.5Q6.04 21.7 5.72 21.38Q5.4 21.06 5.4 20.6Q5.4 20.14 5.72 19.82Q6.04 19.5 6.5 19.5H8.7Q10.9 19.5 10.9 17.1V15.45H8.75Q6.25 15.45 6.25 12.95V9.7Q6.25 9.49 6.27 9.3H6Q5 9.3 5 8.3V8.2Q5 7.2 6 7.2ZM9.15 10.1Q8.6 10.1 8.6 10.65V11.1Q8.6 11.65 9.15 11.65H14.85Q15.4 11.65 15.4 11.1V10.65Q15.4 10.1 14.85 10.1Z"}), h("g", {"id": id + "-knick-api-rear"}, h("path", {"d": "M6 7.2H8V4.4Q8 3.4 9 3.4Q10 3.4 10 4.4V7.2H14V4.4Q14 3.4 15 3.4Q16 3.4 16 4.4V7.2H18Q19 7.2 19 8.2V8.3Q19 9.3 18 9.3H17.73Q17.75 9.49 17.75 9.7V12.95Q17.75 15.45 15.25 15.45H13.1V17.1Q13.1 21.7 8.7 21.7H6.5Q6.04 21.7 5.72 21.38Q5.4 21.06 5.4 20.6Q5.4 20.14 5.72 19.82Q6.04 19.5 6.5 19.5H8.7Q10.9 19.5 10.9 17.1V15.45H8.75Q6.25 15.45 6.25 12.95V9.7Q6.25 9.49 6.27 9.3H6Q5 9.3 5 8.3V8.2Q5 7.2 6 7.2ZM9.15 10.1Q8.6 10.1 8.6 10.65V11.1Q8.6 11.65 9.15 11.65H14.85Q15.4 11.65 15.4 11.1V10.65Q15.4 10.1 14.85 10.1Z", "fill": "url(#" + id + "-knick-api-metal)"}))),
    h("use", {"href": "#" + id + "-knick-api-rear"})
  );
}
