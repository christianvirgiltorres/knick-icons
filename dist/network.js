// Generated from icons/network.svg
import { createElement as h, useId } from "react";

export function Network({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-network-smoke", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#a9a9b4"}), h("stop", {"offset": ".5", "stopColor": "#777784"}), h("stop", {"offset": "1", "stopColor": "#4e4e58"})), h("linearGradient", {"id": id + "-knick-network-metal", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#c4c4cb"}), h("stop", {"offset": ".5", "stopColor": "#8f8f9a"}), h("stop", {"offset": "1", "stopColor": "#585863"})), h("path", {"id": id + "-knick-network-window", "d": "M6.5 10.55V12.55H11.1V7.05Q11.1 6.68 11.36 6.41Q11.63 6.15 12 6.15Q12.37 6.15 12.64 6.41Q12.9 6.68 12.9 7.05V12.55H17.5V10.55Q17.5 10.18 17.76 9.91Q18.03 9.65 18.4 9.65Q18.77 9.65 19.04 9.91Q19.3 10.18 19.3 10.55V13.45Q19.3 13.82 19.04 14.09Q18.77 14.35 18.4 14.35H12.9V17.35Q12.9 17.72 12.64 17.99Q12.37 18.25 12 18.25Q11.63 18.25 11.36 17.99Q11.1 17.72 11.1 17.35V14.35H5.6Q5.23 14.35 4.96 14.09Q4.7 13.82 4.7 13.45V10.55Q4.7 10.18 4.96 9.91Q5.23 9.65 5.6 9.65Q5.97 9.65 6.24 9.91Q6.5 10.18 6.5 10.55Z"}), h("g", {"id": id + "-knick-network-rear"}, h("path", {"d": "M6.5 10.55V12.55H11.1V7.05Q11.1 6.68 11.36 6.41Q11.63 6.15 12 6.15Q12.37 6.15 12.64 6.41Q12.9 6.68 12.9 7.05V12.55H17.5V10.55Q17.5 10.18 17.76 9.91Q18.03 9.65 18.4 9.65Q18.77 9.65 19.04 9.91Q19.3 10.18 19.3 10.55V13.45Q19.3 13.82 19.04 14.09Q18.77 14.35 18.4 14.35H12.9V17.35Q12.9 17.72 12.64 17.99Q12.37 18.25 12 18.25Q11.63 18.25 11.36 17.99Q11.1 17.72 11.1 17.35V14.35H5.6Q5.23 14.35 4.96 14.09Q4.7 13.82 4.7 13.45V10.55Q4.7 10.18 4.96 9.91Q5.23 9.65 5.6 9.65Q5.97 9.65 6.24 9.91Q6.5 10.18 6.5 10.55Z", "fill": "url(#" + id + "-knick-network-smoke)"}), h("path", {"d": "M10.1 16.6H13.9Q15 16.6 15 17.7V20.6Q15 21.7 13.9 21.7H10.1Q9 21.7 9 20.6V17.7Q9 16.6 10.1 16.6ZM10.1 2.65H13.9Q15 2.65 15 3.75V6.65Q15 7.75 13.9 7.75H10.1Q9 7.75 9 6.65V3.75Q9 2.65 10.1 2.65ZM3.7 8H7.5Q8.5 8 8.5 9V11.7Q8.5 12.7 7.5 12.7H3.7Q2.7 12.7 2.7 11.7V9Q2.7 8 3.7 8ZM16.5 8H20.3Q21.3 8 21.3 9V11.7Q21.3 12.7 20.3 12.7H16.5Q15.5 12.7 15.5 11.7V9Q15.5 8 16.5 8Z", "fill": "url(#" + id + "-knick-network-metal)"}))),
    h("use", {"href": "#" + id + "-knick-network-rear"})
  );
}
