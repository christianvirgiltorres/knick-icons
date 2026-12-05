// Generated from icons/sign-in.svg
import { createElement as h, useId } from "react";

export function SignIn({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-sign-in-mist", "gradientUnits": "userSpaceOnUse", "x1": "7", "y1": "3", "x2": "15", "y2": "21"}, h("stop", {"stopColor": "#c9c9d0"}), h("stop", {"offset": ".48", "stopColor": "#aba9b3"}), h("stop", {"offset": "1", "stopColor": "#777782"})), h("linearGradient", {"id": id + "-knick-sign-in-metal", "gradientUnits": "userSpaceOnUse", "x1": "7", "y1": "3", "x2": "15", "y2": "21"}, h("stop", {"stopColor": "#b6b6bc"}), h("stop", {"offset": ".48", "stopColor": "#85858e"}), h("stop", {"offset": "1", "stopColor": "#56565e"})), h("path", {"id": id + "-knick-sign-in-window", "d": "M12.8 3.03H17.5Q20.88 3.03 20.88 6.4V17.6Q20.88 20.98 17.5 20.98H12.8Q12.27 20.97 11.9 20.6Q11.52 20.23 11.52 19.7Q11.52 19.17 11.9 18.8Q12.27 18.43 12.8 18.43H17.5Q18.33 18.43 18.33 17.6V6.4Q18.33 5.58 17.5 5.58H12.8Q12.27 5.57 11.9 5.2Q11.52 4.83 11.52 4.3Q11.52 3.77 11.9 3.4Q12.27 3.03 12.8 3.03Z"}), h("g", {"id": id + "-knick-sign-in-rear"}, h("use", {"href": "#" + id + "-knick-sign-in-window", "fill": "url(#" + id + "-knick-sign-in-mist)", "stroke": "#f2f2f5", "strokeOpacity": ".48", "strokeWidth": "0.22", "strokeLinejoin": "round"}))),
    h("use", {"href": "#" + id + "-knick-sign-in-rear"}),
    h("path", {"d": "M2.9 10.68H12L10.16 8.84Q9.98 8.65 9.88 8.41Q9.77 8.16 9.77 7.9Q9.77 7.64 9.88 7.39Q9.98 7.15 10.16 6.96Q10.35 6.78 10.59 6.68Q10.84 6.57 11.1 6.57Q11.36 6.57 11.61 6.68Q11.85 6.78 12.04 6.96L16.14 11.06Q16.32 11.25 16.42 11.49Q16.52 11.74 16.52 12Q16.52 12.23 16.45 12.45Q16.44 12.48 16.42 12.51Q16.32 12.75 16.14 12.94L12.04 17.04Q11.85 17.22 11.61 17.32Q11.36 17.42 11.1 17.42Q10.84 17.42 10.59 17.32Q10.35 17.22 10.16 17.04Q9.98 16.85 9.88 16.61Q9.77 16.36 9.77 16.1Q9.77 15.84 9.88 15.59Q9.98 15.35 10.16 15.16L12 13.32H2.9Q2.64 13.32 2.39 13.22Q2.15 13.12 1.96 12.94Q1.78 12.75 1.68 12.51Q1.58 12.26 1.58 12Q1.58 11.74 1.68 11.49Q1.78 11.25 1.96 11.06Q2.15 10.88 2.39 10.78Q2.64 10.68 2.9 10.68Z", "fill": "url(#" + id + "-knick-sign-in-metal)", "stroke": "#f2f2f5", "strokeOpacity": ".48", "strokeWidth": "0.22", "strokeLinejoin": "round"})
  );
}
