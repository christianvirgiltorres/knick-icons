// Generated from icons/binary.svg
import { createElement as h, useId } from "react";

export function Binary({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-binary-metal", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#c4c4cb"}), h("stop", {"offset": ".5", "stopColor": "#8f8f9a"}), h("stop", {"offset": "1", "stopColor": "#585863"})), h("path", {"id": id + "-knick-binary-window", "d": "M6.85 5.1Q10.45 5.1 10.45 8.7V15.3Q10.45 18.9 6.85 18.9Q3.25 18.9 3.25 15.3V8.7Q3.25 5.1 6.85 5.1ZM13.15 7.9 16.32 4.85Q16.62 4.57 17.02 4.58Q17.42 4.58 17.7 4.87Q17.98 5.16 17.98 5.55V17.48H19.7Q20.1 17.48 20.39 17.76Q20.67 18.05 20.67 18.45Q20.67 18.85 20.39 19.14Q20.1 19.42 19.7 19.43H14.25Q13.85 19.42 13.56 19.14Q13.27 18.85 13.27 18.45Q13.27 18.05 13.56 17.76Q13.85 17.48 14.25 17.48H16.02V7.84L14.51 9.3Q14.21 9.58 13.81 9.57Q13.41 9.57 13.13 9.28Q12.85 8.98 12.86 8.58Q12.86 8.18 13.15 7.9ZM6.85 6.95Q5.1 6.95 5.1 8.7V15.3Q5.1 17.05 6.85 17.05Q8.6 17.05 8.6 15.3V8.7Q8.6 6.95 6.85 6.95Z"}), h("g", {"id": id + "-knick-binary-rear"}, h("path", {"d": "M6.85 5.1Q10.45 5.1 10.45 8.7V15.3Q10.45 18.9 6.85 18.9Q3.25 18.9 3.25 15.3V8.7Q3.25 5.1 6.85 5.1ZM13.15 7.9 16.32 4.85Q16.62 4.57 17.02 4.58Q17.42 4.58 17.7 4.87Q17.98 5.16 17.98 5.55V17.48H19.7Q20.1 17.48 20.39 17.76Q20.67 18.05 20.67 18.45Q20.67 18.85 20.39 19.14Q20.1 19.42 19.7 19.43H14.25Q13.85 19.42 13.56 19.14Q13.27 18.85 13.27 18.45Q13.27 18.05 13.56 17.76Q13.85 17.48 14.25 17.48H16.02V7.84L14.51 9.3Q14.21 9.58 13.81 9.57Q13.41 9.57 13.13 9.28Q12.85 8.98 12.86 8.58Q12.86 8.18 13.15 7.9ZM6.85 6.95Q5.1 6.95 5.1 8.7V15.3Q5.1 17.05 6.85 17.05Q8.6 17.05 8.6 15.3V8.7Q8.6 6.95 6.85 6.95Z", "fill": "url(#" + id + "-knick-binary-metal)"}))),
    h("use", {"href": "#" + id + "-knick-binary-rear"})
  );
}
