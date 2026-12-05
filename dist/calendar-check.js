// Generated from icons/calendar-check.svg
import { createElement as h, useId } from "react";

export function CalendarCheck({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-calendar-check-smoke", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#a9a9b4"}), h("stop", {"offset": ".5", "stopColor": "#777784"}), h("stop", {"offset": "1", "stopColor": "#4e4e58"})), h("linearGradient", {"id": id + "-knick-calendar-check-metal", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#c4c4cb"}), h("stop", {"offset": ".5", "stopColor": "#8f8f9a"}), h("stop", {"offset": "1", "stopColor": "#585863"})), h("path", {"id": id + "-knick-calendar-check-window", "d": "M5.2 5.5H7.18V3.25Q7.18 2.91 7.42 2.67Q7.66 2.43 8 2.43Q8.34 2.43 8.58 2.67Q8.81 2.91 8.81 3.25V5.5H15.19V3.25Q15.18 2.91 15.42 2.67Q15.66 2.43 16 2.43Q16.34 2.43 16.58 2.67Q16.81 2.91 16.82 3.25V5.5H18.8Q21.25 5.5 21.25 7.95V18.95Q21.25 21.4 18.8 21.4H5.2Q2.75 21.4 2.75 18.95V7.95Q2.75 5.5 5.2 5.5ZM4.41 10.96V18.95Q4.41 19.74 5.2 19.74H18.8Q19.59 19.74 19.59 18.95V10.96H4.41ZM5.2 7.16Q4.41 7.16 4.41 7.95V9.34H19.59V7.95Q19.59 7.16 18.8 7.16H16.8Q16.76 7.4 16.58 7.58Q16.34 7.81 16 7.81Q15.66 7.81 15.42 7.58Q15.24 7.4 15.2 7.16H8.8Q8.76 7.4 8.58 7.58Q8.34 7.81 8 7.81Q7.66 7.81 7.42 7.58Q7.24 7.4 7.2 7.16Z"}), h("g", {"id": id + "-knick-calendar-check-rear"}, h("path", {"d": "M5.2 5.5H7.18V3.25Q7.18 2.91 7.42 2.67Q7.66 2.43 8 2.43Q8.34 2.43 8.58 2.67Q8.81 2.91 8.81 3.25V5.5H15.19V3.25Q15.18 2.91 15.42 2.67Q15.66 2.43 16 2.43Q16.34 2.43 16.58 2.67Q16.81 2.91 16.82 3.25V5.5H18.8Q21.25 5.5 21.25 7.95V18.95Q21.25 21.4 18.8 21.4H5.2Q2.75 21.4 2.75 18.95V7.95Q2.75 5.5 5.2 5.5ZM4.41 10.96V18.95Q4.41 19.74 5.2 19.74H18.8Q19.59 19.74 19.59 18.95V10.96H4.41ZM5.2 7.16Q4.41 7.16 4.41 7.95V9.34H19.59V7.95Q19.59 7.16 18.8 7.16H16.8Q16.76 7.4 16.58 7.58Q16.34 7.81 16 7.81Q15.66 7.81 15.42 7.58Q15.24 7.4 15.2 7.16H8.8Q8.76 7.4 8.58 7.58Q8.34 7.81 8 7.81Q7.66 7.81 7.42 7.58Q7.24 7.4 7.2 7.16Z", "fill": "url(#" + id + "-knick-calendar-check-smoke)"}), h("path", {"d": "M9.79 14.81 11.08 16.1 13.79 13.18Q14.03 12.93 14.37 12.92Q14.71 12.91 14.97 13.14Q15.22 13.38 15.23 13.72Q15.24 14.06 15.01 14.32L11.71 17.87Q11.7 17.88 11.69 17.89Q11.44 18.13 11.1 18.13Q10.76 18.13 10.51 17.89L8.61 15.99Q8.37 15.74 8.37 15.4Q8.37 15.06 8.61 14.81Q8.86 14.57 9.2 14.57Q9.54 14.57 9.79 14.81Z", "fill": "url(#" + id + "-knick-calendar-check-metal)"}))),
    h("use", {"href": "#" + id + "-knick-calendar-check-rear"})
  );
}
