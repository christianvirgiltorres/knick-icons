// Generated from icons/shopping-bag.svg
import { createElement as h, useId } from "react";

export function ShoppingBag({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-shopping-bag-smoke", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#a9a9b4"}), h("stop", {"offset": ".5", "stopColor": "#777784"}), h("stop", {"offset": "1", "stopColor": "#4e4e58"})), h("linearGradient", {"id": id + "-knick-shopping-bag-metal", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#c4c4cb"}), h("stop", {"offset": ".5", "stopColor": "#8f8f9a"}), h("stop", {"offset": "1", "stopColor": "#585863"})), h("path", {"id": id + "-knick-shopping-bag-window", "d": "M7.62 8.25V6Q7.62 4.19 8.91 2.91Q10.19 1.62 12 1.62Q13.81 1.62 15.09 2.91Q16.38 4.19 16.38 6V8.25Q16.38 8.61 16.12 8.87Q15.86 9.12 15.5 9.12Q15.14 9.12 14.88 8.87Q14.62 8.61 14.62 8.25V6Q14.62 3.38 12 3.38Q9.38 3.38 9.38 6V8.25Q9.37 8.61 9.12 8.87Q8.86 9.12 8.5 9.12Q8.14 9.12 7.88 8.87Q7.62 8.61 7.62 8.25Z"}), h("g", {"id": id + "-knick-shopping-bag-rear"}, h("path", {"d": "M7.62 8.25V6Q7.62 4.19 8.91 2.91Q10.19 1.62 12 1.62Q13.81 1.62 15.09 2.91Q16.38 4.19 16.38 6V8.25Q16.38 8.61 16.12 8.87Q15.86 9.12 15.5 9.12Q15.14 9.12 14.88 8.87Q14.62 8.61 14.62 8.25V6Q14.62 3.38 12 3.38Q9.38 3.38 9.38 6V8.25Q9.37 8.61 9.12 8.87Q8.86 9.12 8.5 9.12Q8.14 9.12 7.88 8.87Q7.62 8.61 7.62 8.25Z", "fill": "url(#" + id + "-knick-shopping-bag-smoke)"}), h("path", {"d": "M5.25 7.6H18.75Q19.7 7.6 19.86 8.6L21.05 18.72Q21.18 19.96 20.63 20.57Q20.09 21.15 18.92 21.15H5.08Q3.9 21.15 3.37 20.56Q2.81 19.96 2.95 18.72L4.14 8.6Q4.3 7.6 5.25 7.6ZM8.93 10.6Q8.92 10.32 8.73 10.12Q8.53 9.93 8.25 9.93Q7.97 9.93 7.77 10.12Q7.57 10.32 7.57 10.6V11.44Q7.57 13.27 8.87 14.57Q10.17 15.86 12 15.86Q13.83 15.86 15.13 14.57Q16.42 13.27 16.42 11.44V10.6Q16.42 10.32 16.23 10.12Q16.03 9.93 15.75 9.93Q15.47 9.93 15.27 10.12Q15.07 10.32 15.07 10.6V11.44Q15.07 14.51 12 14.51Q8.93 14.51 8.93 11.44Z", "fill": "url(#" + id + "-knick-shopping-bag-metal)"}))),
    h("use", {"href": "#" + id + "-knick-shopping-bag-rear"})
  );
}
