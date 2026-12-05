// Generated from icons/sitemap.svg
import { createElement as h, useId } from "react";

export function Sitemap({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-sitemap-smoke", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#a9a9b4"}), h("stop", {"offset": ".5", "stopColor": "#777784"}), h("stop", {"offset": "1", "stopColor": "#4e4e58"})), h("linearGradient", {"id": id + "-knick-sitemap-metal", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#c4c4cb"}), h("stop", {"offset": ".5", "stopColor": "#8f8f9a"}), h("stop", {"offset": "1", "stopColor": "#585863"})), h("path", {"id": id + "-knick-sitemap-window", "d": "M12.82 7V11.18H19.15Q19.49 11.18 19.73 11.42Q19.97 11.66 19.98 12V16.3Q19.97 16.64 19.73 16.88Q19.49 17.12 19.15 17.12Q18.81 17.12 18.57 16.88Q18.32 16.64 18.32 16.3V12.82H12.82V16.4Q12.82 16.74 12.58 16.98Q12.34 17.22 12 17.22Q11.66 17.22 11.42 16.98Q11.17 16.74 11.18 16.4V12.82H5.67V16.3Q5.67 16.64 5.43 16.88Q5.19 17.12 4.85 17.12Q4.51 17.12 4.27 16.88Q4.02 16.64 4.03 16.3V12Q4.02 11.66 4.27 11.42Q4.51 11.18 4.85 11.18H11.18V7Q11.17 6.66 11.42 6.42Q11.66 6.18 12 6.18Q12.34 6.18 12.58 6.42Q12.82 6.66 12.82 7Z"}), h("g", {"id": id + "-knick-sitemap-rear"}, h("path", {"d": "M12.82 7V11.18H19.15Q19.49 11.18 19.73 11.42Q19.97 11.66 19.98 12V16.3Q19.97 16.64 19.73 16.88Q19.49 17.12 19.15 17.12Q18.81 17.12 18.57 16.88Q18.32 16.64 18.32 16.3V12.82H12.82V16.4Q12.82 16.74 12.58 16.98Q12.34 17.22 12 17.22Q11.66 17.22 11.42 16.98Q11.17 16.74 11.18 16.4V12.82H5.67V16.3Q5.67 16.64 5.43 16.88Q5.19 17.12 4.85 17.12Q4.51 17.12 4.27 16.88Q4.02 16.64 4.03 16.3V12Q4.02 11.66 4.27 11.42Q4.51 11.18 4.85 11.18H11.18V7Q11.17 6.66 11.42 6.42Q11.66 6.18 12 6.18Q12.34 6.18 12.58 6.42Q12.82 6.66 12.82 7Z", "fill": "url(#" + id + "-knick-sitemap-smoke)"}), h("path", {"d": "M9.92 2.6H14.08Q15 2.6 15 3.52V6.13Q15 7.05 14.08 7.05H9.92Q9 7.05 9 6.13V3.52Q9 2.6 9.92 2.6ZM10.45 16.2H13.55Q14.55 16.2 14.55 17.2V20.3Q14.55 21.3 13.55 21.3H10.45Q9.45 21.3 9.45 20.3V17.2Q9.45 16.2 10.45 16.2ZM17.6 16.2H20.7Q21.7 16.2 21.7 17.2V20.3Q21.7 21.3 20.7 21.3H17.6Q16.6 21.3 16.6 20.3V17.2Q16.6 16.2 17.6 16.2ZM3.3 16.2H6.4Q7.4 16.2 7.4 17.2V20.3Q7.4 21.3 6.4 21.3H3.3Q2.3 21.3 2.3 20.3V17.2Q2.3 16.2 3.3 16.2Z", "fill": "url(#" + id + "-knick-sitemap-metal)"}))),
    h("use", {"href": "#" + id + "-knick-sitemap-rear"})
  );
}
