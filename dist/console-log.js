// Generated from icons/console-log.svg
import { createElement as h, useId } from "react";

export function ConsoleLog({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-console-log-smoke", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#a9a9b4"}), h("stop", {"offset": ".5", "stopColor": "#777784"}), h("stop", {"offset": "1", "stopColor": "#4e4e58"})), h("linearGradient", {"id": id + "-knick-console-log-metal", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#c4c4cb"}), h("stop", {"offset": ".5", "stopColor": "#8f8f9a"}), h("stop", {"offset": "1", "stopColor": "#585863"})), h("path", {"id": id + "-knick-console-log-window", "d": "M5.3 3.45H18.7Q21.3 3.45 21.3 6.05V17.95Q21.3 20.55 18.7 20.55H5.3Q2.7 20.55 2.7 17.95V6.05Q2.7 3.45 5.3 3.45ZM5.3 5.2Q4.45 5.2 4.45 6.05V17.95Q4.45 18.8 5.3 18.8H18.7Q19.55 18.8 19.55 17.95V6.05Q19.55 5.2 18.7 5.2Z"}), h("g", {"id": id + "-knick-console-log-rear"}, h("path", {"d": "M5.3 3.45H18.7Q21.3 3.45 21.3 6.05V17.95Q21.3 20.55 18.7 20.55H5.3Q2.7 20.55 2.7 17.95V6.05Q2.7 3.45 5.3 3.45ZM5.3 5.2Q4.45 5.2 4.45 6.05V17.95Q4.45 18.8 5.3 18.8H18.7Q19.55 18.8 19.55 17.95V6.05Q19.55 5.2 18.7 5.2Z", "fill": "url(#" + id + "-knick-console-log-smoke)"}), h("path", {"d": "M8.65 15.91H17.45Q17.77 15.91 18 16.13Q18.22 16.36 18.22 16.68Q18.22 17 18 17.23Q17.77 17.45 17.45 17.45H8.65Q8.33 17.45 8.1 17.23Q7.87 17 7.87 16.68Q7.87 16.36 8.1 16.13Q8.33 15.91 8.65 15.91ZM6.99 7.69 9.62 10.24Q9.85 10.47 9.85 10.79Q9.86 11.11 9.64 11.34Q9.63 11.35 9.62 11.36L6.99 13.91Q6.76 14.13 6.44 14.12Q6.12 14.12 5.89 13.89Q5.67 13.66 5.68 13.34Q5.68 13.02 5.91 12.79L7.97 10.8L5.91 8.81Q5.68 8.58 5.68 8.26Q5.67 7.94 5.89 7.71Q6.12 7.48 6.44 7.48Q6.76 7.47 6.99 7.69ZM11.75 12.45H17.45Q17.77 12.45 18 12.68Q18.22 12.91 18.22 13.23Q18.22 13.55 18 13.78Q17.77 14 17.45 14H11.75Q11.43 14 11.2 13.78Q10.98 13.55 10.98 13.23Q10.98 12.91 11.2 12.68Q11.43 12.45 11.75 12.45Z", "fill": "url(#" + id + "-knick-console-log-metal)"}))),
    h("use", {"href": "#" + id + "-knick-console-log-rear"})
  );
}
