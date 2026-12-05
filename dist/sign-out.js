// Generated from icons/sign-out.svg
import { createElement as h, useId } from "react";

export function SignOut({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-sign-out-mist", "gradientUnits": "userSpaceOnUse", "x1": "7", "y1": "3", "x2": "15", "y2": "21"}, h("stop", {"stopColor": "#c9c9d0"}), h("stop", {"offset": ".48", "stopColor": "#aba9b3"}), h("stop", {"offset": "1", "stopColor": "#777782"})), h("linearGradient", {"id": id + "-knick-sign-out-metal", "gradientUnits": "userSpaceOnUse", "x1": "7", "y1": "3", "x2": "15", "y2": "21"}, h("stop", {"stopColor": "#b6b6bc"}), h("stop", {"offset": ".48", "stopColor": "#85858e"}), h("stop", {"offset": "1", "stopColor": "#56565e"})), h("path", {"id": id + "-knick-sign-out-window", "d": "M12.8 3.03H17.5Q20.88 3.03 20.88 6.4V17.6Q20.88 20.98 17.5 20.98H12.8Q12.27 20.97 11.9 20.6Q11.52 20.23 11.52 19.7Q11.52 19.17 11.9 18.8Q12.27 18.43 12.8 18.43H17.5Q18.33 18.43 18.33 17.6V6.4Q18.33 5.58 17.5 5.58H12.8Q12.27 5.57 11.9 5.2Q11.52 4.83 11.52 4.3Q11.52 3.77 11.9 3.4Q12.27 3.03 12.8 3.03Z"}), h("g", {"id": id + "-knick-sign-out-rear"}, h("use", {"href": "#" + id + "-knick-sign-out-window", "fill": "url(#" + id + "-knick-sign-out-mist)", "stroke": "#f2f2f5", "strokeOpacity": ".48", "strokeWidth": "0.22", "strokeLinejoin": "round"}))),
    h("use", {"href": "#" + id + "-knick-sign-out-rear"}),
    h("path", {"d": "M15.2 13.32H6.1L7.94 15.16Q8.12 15.35 8.22 15.59Q8.32 15.84 8.32 16.1Q8.32 16.36 8.22 16.61Q8.12 16.85 7.94 17.04Q7.75 17.22 7.51 17.32Q7.26 17.42 7 17.42Q6.74 17.42 6.49 17.32Q6.25 17.22 6.06 17.04L1.96 12.94Q1.79 12.76 1.69 12.54Q1.68 12.52 1.68 12.51Q1.58 12.28 1.58 12.03Q1.57 12.02 1.57 12Q1.57 11.77 1.65 11.55Q1.66 11.52 1.68 11.49Q1.78 11.25 1.96 11.06L6.06 6.96Q6.25 6.78 6.49 6.68Q6.74 6.57 7 6.57Q7.26 6.57 7.51 6.68Q7.75 6.78 7.94 6.96Q8.12 7.15 8.22 7.39Q8.32 7.64 8.32 7.9Q8.32 8.16 8.22 8.41Q8.12 8.65 7.94 8.84L6.1 10.68H15.2Q15.46 10.68 15.71 10.78Q15.95 10.88 16.14 11.06Q16.32 11.25 16.42 11.49Q16.52 11.74 16.52 12Q16.52 12.26 16.42 12.51Q16.32 12.75 16.14 12.94Q15.95 13.12 15.71 13.22Q15.46 13.32 15.2 13.32Z", "fill": "url(#" + id + "-knick-sign-out-metal)", "stroke": "#f2f2f5", "strokeOpacity": ".48", "strokeWidth": "0.22", "strokeLinejoin": "round"})
  );
}
