// Generated from icons/barcode.svg
import { createElement as h, useId } from "react";

export function Barcode({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-barcode-metal", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#c4c4cb"}), h("stop", {"offset": ".5", "stopColor": "#8f8f9a"}), h("stop", {"offset": "1", "stopColor": "#585863"})), h("path", {"id": id + "-knick-barcode-window", "d": "M17.99 5.05H20.56Q20.8 5.05 20.8 5.29V18.71Q20.8 18.95 20.56 18.95H17.99Q17.75 18.95 17.75 18.71V5.29Q17.75 5.05 17.99 5.05ZM9.34 5.05H10.96Q11.2 5.05 11.2 5.29V18.71Q11.2 18.95 10.96 18.95H9.34Q9.1 18.95 9.1 18.71V5.29Q9.1 5.05 9.34 5.05ZM3.39 5.05H4.66Q4.9 5.05 4.9 5.29V18.71Q4.9 18.95 4.66 18.95H3.39Q3.15 18.95 3.15 18.71V5.29Q3.15 5.05 3.39 5.05ZM12.99 5.05H13.71Q13.95 5.05 13.95 5.29V18.71Q13.95 18.95 13.71 18.95H12.99Q12.75 18.95 12.75 18.71V5.29Q12.75 5.05 12.99 5.05ZM6.84 5.05H7.31Q7.55 5.05 7.55 5.29V18.71Q7.55 18.95 7.31 18.95H6.84Q6.6 18.95 6.6 18.71V5.29Q6.6 5.05 6.84 5.05ZM15.54 5.05H16.01Q16.25 5.05 16.25 5.29V18.71Q16.25 18.95 16.01 18.95H15.54Q15.3 18.95 15.3 18.71V5.29Q15.3 5.05 15.54 5.05Z"}), h("g", {"id": id + "-knick-barcode-rear"}, h("path", {"d": "M17.99 5.05H20.56Q20.8 5.05 20.8 5.29V18.71Q20.8 18.95 20.56 18.95H17.99Q17.75 18.95 17.75 18.71V5.29Q17.75 5.05 17.99 5.05ZM9.34 5.05H10.96Q11.2 5.05 11.2 5.29V18.71Q11.2 18.95 10.96 18.95H9.34Q9.1 18.95 9.1 18.71V5.29Q9.1 5.05 9.34 5.05ZM3.39 5.05H4.66Q4.9 5.05 4.9 5.29V18.71Q4.9 18.95 4.66 18.95H3.39Q3.15 18.95 3.15 18.71V5.29Q3.15 5.05 3.39 5.05ZM12.99 5.05H13.71Q13.95 5.05 13.95 5.29V18.71Q13.95 18.95 13.71 18.95H12.99Q12.75 18.95 12.75 18.71V5.29Q12.75 5.05 12.99 5.05ZM6.84 5.05H7.31Q7.55 5.05 7.55 5.29V18.71Q7.55 18.95 7.31 18.95H6.84Q6.6 18.95 6.6 18.71V5.29Q6.6 5.05 6.84 5.05ZM15.54 5.05H16.01Q16.25 5.05 16.25 5.29V18.71Q16.25 18.95 16.01 18.95H15.54Q15.3 18.95 15.3 18.71V5.29Q15.3 5.05 15.54 5.05Z", "fill": "url(#" + id + "-knick-barcode-metal)"}))),
    h("use", {"href": "#" + id + "-knick-barcode-rear"})
  );
}
