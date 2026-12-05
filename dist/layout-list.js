// Generated from icons/layout-list.svg
import { createElement as h, useId } from "react";

export function LayoutList({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-layout-list-smoke", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#a9a9b4"}), h("stop", {"offset": ".5", "stopColor": "#777784"}), h("stop", {"offset": "1", "stopColor": "#4e4e58"})), h("linearGradient", {"id": id + "-knick-layout-list-metal", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#c4c4cb"}), h("stop", {"offset": ".5", "stopColor": "#8f8f9a"}), h("stop", {"offset": "1", "stopColor": "#585863"})), h("path", {"id": id + "-knick-layout-list-window", "d": "M5.3 3.45H18.7Q21.3 3.45 21.3 6.05V17.95Q21.3 20.55 18.7 20.55H5.3Q2.7 20.55 2.7 17.95V6.05Q2.7 3.45 5.3 3.45ZM5.3 5.2Q4.45 5.2 4.45 6.05V17.95Q4.45 18.8 5.3 18.8H18.7Q19.55 18.8 19.55 17.95V6.05Q19.55 5.2 18.7 5.2Z"}), h("g", {"id": id + "-knick-layout-list-rear"}, h("path", {"d": "M5.3 3.45H18.7Q21.3 3.45 21.3 6.05V17.95Q21.3 20.55 18.7 20.55H5.3Q2.7 20.55 2.7 17.95V6.05Q2.7 3.45 5.3 3.45ZM5.3 5.2Q4.45 5.2 4.45 6.05V17.95Q4.45 18.8 5.3 18.8H18.7Q19.55 18.8 19.55 17.95V6.05Q19.55 5.2 18.7 5.2Z", "fill": "url(#" + id + "-knick-layout-list-smoke)"}), h("path", {"d": "M11 15.35H17.15Q17.7 15.35 17.7 15.9V16.4Q17.7 16.95 17.15 16.95H11Q10.45 16.95 10.45 16.4V15.9Q10.45 15.35 11 15.35ZM11 7.05H17.15Q17.7 7.05 17.7 7.6V8.1Q17.7 8.65 17.15 8.65H11Q10.45 8.65 10.45 8.1V7.6Q10.45 7.05 11 7.05ZM11 11.2H17.15Q17.7 11.2 17.7 11.75V12.25Q17.7 12.8 17.15 12.8H11Q10.45 12.8 10.45 12.25V11.75Q10.45 11.2 11 11.2ZM6.78 10.9H8.22Q8.75 10.9 8.75 11.43V12.57Q8.75 13.1 8.22 13.1H6.78Q6.25 13.1 6.25 12.57V11.43Q6.25 10.9 6.78 10.9ZM6.78 6.75H8.22Q8.75 6.75 8.75 7.28V8.42Q8.75 8.95 8.22 8.95H6.78Q6.25 8.95 6.25 8.42V7.28Q6.25 6.75 6.78 6.75ZM6.78 15.05H8.22Q8.75 15.05 8.75 15.58V16.72Q8.75 17.25 8.22 17.25H6.78Q6.25 17.25 6.25 16.72V15.58Q6.25 15.05 6.78 15.05Z", "fill": "url(#" + id + "-knick-layout-list-metal)"}))),
    h("use", {"href": "#" + id + "-knick-layout-list-rear"})
  );
}
