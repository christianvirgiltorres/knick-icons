// Generated from icons/markdown.svg
import { createElement as h, useId } from "react";

export function Markdown({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-markdown-smoke", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#a9a9b4"}), h("stop", {"offset": ".5", "stopColor": "#777784"}), h("stop", {"offset": "1", "stopColor": "#4e4e58"})), h("linearGradient", {"id": id + "-knick-markdown-metal", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#c4c4cb"}), h("stop", {"offset": ".5", "stopColor": "#8f8f9a"}), h("stop", {"offset": "1", "stopColor": "#585863"})), h("path", {"id": id + "-knick-markdown-window", "d": "M4.1 5H19.9Q22 5 22 7.1V16.9Q22 19 19.9 19H4.1Q2 19 2 16.9V7.1Q2 5 4.1 5ZM4.1 6.75Q3.75 6.75 3.75 7.1V16.9Q3.75 17.25 4.1 17.25H19.9Q20.25 17.25 20.25 16.9V7.1Q20.25 6.75 19.9 6.75Z"}), h("g", {"id": id + "-knick-markdown-rear"}, h("path", {"d": "M4.1 5H19.9Q22 5 22 7.1V16.9Q22 19 19.9 19H4.1Q2 19 2 16.9V7.1Q2 5 4.1 5ZM4.1 6.75Q3.75 6.75 3.75 7.1V16.9Q3.75 17.25 4.1 17.25H19.9Q20.25 17.25 20.25 16.9V7.1Q20.25 6.75 19.9 6.75Z", "fill": "url(#" + id + "-knick-markdown-smoke)"}), h("path", {"d": "M5.04 15V9Q5.03 8.68 5.26 8.46Q5.48 8.23 5.8 8.23Q6.13 8.23 6.36 8.47L8.55 10.79L10.74 8.47Q10.96 8.24 11.28 8.24Q11.6 8.23 11.83 8.44Q12.07 8.67 12.07 9V15Q12.07 15.32 11.84 15.54Q11.62 15.76 11.3 15.76Q10.98 15.76 10.76 15.54Q10.53 15.32 10.53 15V10.92L9.11 12.43Q9.09 12.44 9.08 12.46Q8.85 12.67 8.53 12.66Q8.21 12.66 7.99 12.43L6.57 10.92V15Q6.56 15.32 6.34 15.54Q6.12 15.76 5.8 15.76Q5.48 15.76 5.26 15.54Q5.03 15.32 5.04 15ZM16.81 9V13.15L17.36 12.61Q17.58 12.38 17.9 12.38Q18.22 12.38 18.44 12.61Q18.66 12.83 18.66 13.15Q18.66 13.47 18.44 13.69L16.59 15.54Q16.37 15.76 16.05 15.76Q15.77 15.76 15.57 15.59Q15.54 15.57 15.51 15.54L13.66 13.69Q13.43 13.47 13.43 13.15Q13.43 12.83 13.66 12.61Q13.88 12.38 14.2 12.38Q14.52 12.38 14.74 12.61L15.28 13.15V9Q15.28 8.68 15.51 8.46Q15.73 8.23 16.05 8.23Q16.37 8.23 16.59 8.46Q16.81 8.68 16.81 9Z", "fill": "url(#" + id + "-knick-markdown-metal)"}))),
    h("use", {"href": "#" + id + "-knick-markdown-rear"})
  );
}
