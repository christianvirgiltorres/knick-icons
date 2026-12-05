// Generated from icons/qr-code.svg
import { createElement as h, useId } from "react";

export function QrCode({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-qr-code-metal", "gradientUnits": "userSpaceOnUse", "x1": "7", "y1": "3", "x2": "15", "y2": "21"}, h("stop", {"stopColor": "#b6b6bc"}), h("stop", {"offset": ".48", "stopColor": "#85858e"}), h("stop", {"offset": "1", "stopColor": "#56565e"})), h("path", {"id": id + "-knick-qr-code-window", "d": "M3.75 2.5H9.25Q10.5 2.5 10.5 3.75V9.25Q10.5 10.5 9.25 10.5H3.75Q2.5 10.5 2.5 9.25V3.75Q2.5 2.5 3.75 2.5ZM14.75 2.5H20.25Q21.5 2.5 21.5 3.75V9.25Q21.5 10.5 20.25 10.5H14.75Q13.5 10.5 13.5 9.25V3.75Q13.5 2.5 14.75 2.5ZM3.75 13.5H9.25Q10.5 13.5 10.5 14.75V20.25Q10.5 21.5 9.25 21.5H3.75Q2.5 21.5 2.5 20.25V14.75Q2.5 13.5 3.75 13.5ZM13.65 13.5H15.35Q15.5 13.5 15.5 13.65V15.65Q15.5 15.5 15.65 15.5H17.65Q17.5 15.5 17.5 15.35V13.65Q17.5 13.5 17.65 13.5H21.35Q21.5 13.5 21.5 13.65V15.35Q21.5 15.5 21.35 15.5H19.35Q19.5 15.5 19.5 15.65V17.35Q19.5 17.5 19.35 17.5H15.65Q15.5 17.5 15.5 17.35Q15.5 17.5 15.35 17.5H13.65Q13.5 17.5 13.5 17.35V13.65Q13.5 13.5 13.65 13.5ZM4.48 4.1Q4.1 4.1 4.1 4.48V8.52Q4.1 8.9 4.48 8.9H8.52Q8.9 8.9 8.9 8.52V4.48Q8.9 4.1 8.52 4.1ZM15.48 4.1Q15.1 4.1 15.1 4.48V8.52Q15.1 8.9 15.48 8.9H19.52Q19.9 8.9 19.9 8.52V4.48Q19.9 4.1 19.52 4.1ZM4.48 15.1Q4.1 15.1 4.1 15.48V19.52Q4.1 19.9 4.48 19.9H8.52Q8.9 19.9 8.9 19.52V15.48Q8.9 15.1 8.52 15.1ZM13.65 19.5H17.35Q17.5 19.5 17.5 19.65V21.35Q17.5 21.5 17.35 21.5H13.65Q13.5 21.5 13.5 21.35V19.65Q13.5 19.5 13.65 19.5ZM16.52 5.3H18.48Q18.7 5.3 18.7 5.52V7.48Q18.7 7.7 18.48 7.7H16.52Q16.3 7.7 16.3 7.48V5.52Q16.3 5.3 16.52 5.3ZM5.52 16.3H7.48Q7.7 16.3 7.7 16.52V18.48Q7.7 18.7 7.48 18.7H5.52Q5.3 18.7 5.3 18.48V16.52Q5.3 16.3 5.52 16.3ZM5.52 5.3H7.48Q7.7 5.3 7.7 5.52V7.48Q7.7 7.7 7.48 7.7H5.52Q5.3 7.7 5.3 7.48V5.52Q5.3 5.3 5.52 5.3ZM19.65 19.5H21.35Q21.5 19.5 21.5 19.65V21.35Q21.5 21.5 21.35 21.5H19.65Q19.5 21.5 19.5 21.35V19.65Q19.5 19.5 19.65 19.5Z"}), h("g", {"id": id + "-knick-qr-code-rear"}, h("use", {"href": "#" + id + "-knick-qr-code-window", "fill": "url(#" + id + "-knick-qr-code-metal)", "stroke": "#f2f2f5", "strokeOpacity": ".48", "strokeWidth": "0.12", "strokeLinejoin": "round"}))),
    h("use", {"href": "#" + id + "-knick-qr-code-rear"})
  );
}
