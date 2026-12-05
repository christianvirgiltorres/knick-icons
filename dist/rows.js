// Generated from icons/rows.svg
import { createElement as h, useId } from "react";

export function Rows({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-rows-metal", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#c4c4cb"}), h("stop", {"offset": ".5", "stopColor": "#8f8f9a"}), h("stop", {"offset": "1", "stopColor": "#585863"})), h("path", {"id": id + "-knick-rows-window", "d": "M3.81 15.71H20.19Q21.35 15.71 21.35 16.87V19.4Q21.35 20.56 20.19 20.56H3.81Q2.65 20.56 2.65 19.4V16.87Q2.65 15.71 3.81 15.71ZM3.81 9.58H20.19Q21.35 9.58 21.35 10.74V13.27Q21.35 14.43 20.19 14.43H3.81Q2.65 14.43 2.65 13.27V10.74Q2.65 9.58 3.81 9.58ZM3.81 3.45H20.19Q21.35 3.45 21.35 4.61V7.14Q21.35 8.3 20.19 8.3H3.81Q2.65 8.3 2.65 7.14V4.61Q2.65 3.45 3.81 3.45ZM4.23 11.01Q4.08 11.01 4.08 11.16V12.85Q4.08 13 4.23 13H19.77Q19.92 13 19.92 12.85V11.16Q19.92 11.01 19.77 11.01ZM4.23 4.88Q4.08 4.88 4.08 5.03V6.72Q4.08 6.87 4.23 6.87H19.77Q19.92 6.87 19.92 6.72V5.03Q19.92 4.88 19.77 4.88ZM4.23 17.14Q4.08 17.14 4.08 17.29V18.98Q4.08 19.13 4.23 19.13H19.77Q19.92 19.13 19.92 18.98V17.29Q19.92 17.14 19.77 17.14Z"}), h("g", {"id": id + "-knick-rows-rear"}, h("path", {"d": "M3.81 15.71H20.19Q21.35 15.71 21.35 16.87V19.4Q21.35 20.56 20.19 20.56H3.81Q2.65 20.56 2.65 19.4V16.87Q2.65 15.71 3.81 15.71ZM3.81 9.58H20.19Q21.35 9.58 21.35 10.74V13.27Q21.35 14.43 20.19 14.43H3.81Q2.65 14.43 2.65 13.27V10.74Q2.65 9.58 3.81 9.58ZM3.81 3.45H20.19Q21.35 3.45 21.35 4.61V7.14Q21.35 8.3 20.19 8.3H3.81Q2.65 8.3 2.65 7.14V4.61Q2.65 3.45 3.81 3.45ZM4.23 11.01Q4.08 11.01 4.08 11.16V12.85Q4.08 13 4.23 13H19.77Q19.92 13 19.92 12.85V11.16Q19.92 11.01 19.77 11.01ZM4.23 4.88Q4.08 4.88 4.08 5.03V6.72Q4.08 6.87 4.23 6.87H19.77Q19.92 6.87 19.92 6.72V5.03Q19.92 4.88 19.77 4.88ZM4.23 17.14Q4.08 17.14 4.08 17.29V18.98Q4.08 19.13 4.23 19.13H19.77Q19.92 19.13 19.92 18.98V17.29Q19.92 17.14 19.77 17.14Z", "fill": "url(#" + id + "-knick-rows-metal)"}))),
    h("use", {"href": "#" + id + "-knick-rows-rear"})
  );
}
