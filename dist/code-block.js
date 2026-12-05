// Generated from icons/code-block.svg
import { createElement as h, useId } from "react";

export function CodeBlock({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-code-block-smoke", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#a9a9b4"}), h("stop", {"offset": ".5", "stopColor": "#777784"}), h("stop", {"offset": "1", "stopColor": "#4e4e58"})), h("linearGradient", {"id": id + "-knick-code-block-metal", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#c4c4cb"}), h("stop", {"offset": ".5", "stopColor": "#8f8f9a"}), h("stop", {"offset": "1", "stopColor": "#585863"})), h("path", {"id": id + "-knick-code-block-window", "d": "M4.95 3.7H19.05Q21.5 3.7 21.5 6.15V17.85Q21.5 20.3 19.05 20.3H4.95Q2.5 20.3 2.5 17.85V6.15Q2.5 3.7 4.95 3.7ZM5.25 5.45Q4.25 5.45 4.25 6.45V17.55Q4.25 18.55 5.25 18.55H18.75Q19.75 18.55 19.75 17.55V6.45Q19.75 5.45 18.75 5.45Z"}), h("g", {"id": id + "-knick-code-block-rear"}, h("path", {"d": "M4.95 3.7H19.05Q21.5 3.7 21.5 6.15V17.85Q21.5 20.3 19.05 20.3H4.95Q2.5 20.3 2.5 17.85V6.15Q2.5 3.7 4.95 3.7ZM5.25 5.45Q4.25 5.45 4.25 6.45V17.55Q4.25 18.55 5.25 18.55H18.75Q19.75 18.55 19.75 17.55V6.45Q19.75 5.45 18.75 5.45Z", "fill": "url(#" + id + "-knick-code-block-smoke)"}), h("path", {"d": "M14.01 7.71 11.41 16.71Q11.33 17 11.06 17.15Q10.79 17.3 10.49 17.21Q10.2 17.13 10.05 16.86Q9.9 16.59 9.99 16.29L12.59 7.29Q12.67 7 12.94 6.85Q13.21 6.7 13.51 6.79Q13.8 6.87 13.95 7.14Q14.1 7.41 14.01 7.71ZM15.01 8.57 18.01 11.47Q18.23 11.68 18.24 11.99Q18.25 12.29 18.03 12.51Q18.02 12.52 18.01 12.53L15.01 15.43Q14.79 15.65 14.49 15.64Q14.18 15.63 13.97 15.41Q13.75 15.19 13.76 14.89Q13.77 14.58 13.99 14.37L16.44 12L13.99 9.63Q13.77 9.42 13.76 9.11Q13.75 8.81 13.97 8.59Q14.18 8.37 14.49 8.36Q14.79 8.35 15.01 8.57ZM10.01 9.63 7.56 12 10.01 14.37Q10.23 14.58 10.24 14.89Q10.25 15.19 10.03 15.41Q9.82 15.63 9.51 15.64Q9.21 15.65 8.99 15.43L5.99 12.53Q5.98 12.52 5.97 12.51Q5.75 12.29 5.76 11.99Q5.77 11.68 5.99 11.47L8.99 8.57Q9.21 8.35 9.51 8.36Q9.82 8.37 10.03 8.59Q10.25 8.81 10.24 9.11Q10.23 9.42 10.01 9.63Z", "fill": "url(#" + id + "-knick-code-block-metal)"}))),
    h("use", {"href": "#" + id + "-knick-code-block-rear"})
  );
}
