// Generated from icons/pipeline.svg
import { createElement as h, useId } from "react";

export function Pipeline({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-pipeline-smoke", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#a9a9b4"}), h("stop", {"offset": ".5", "stopColor": "#777784"}), h("stop", {"offset": "1", "stopColor": "#4e4e58"})), h("linearGradient", {"id": id + "-knick-pipeline-metal", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#c4c4cb"}), h("stop", {"offset": ".5", "stopColor": "#8f8f9a"}), h("stop", {"offset": "1", "stopColor": "#585863"})), h("path", {"id": id + "-knick-pipeline-window", "d": "M17.75 8.5H20.35Q21.7 8.5 21.7 9.85V14.15Q21.7 15.5 20.35 15.5H17.75Q16.4 15.5 16.4 14.15V9.85Q16.4 8.5 17.75 8.5ZM3.65 8.5H6.25Q7.6 8.5 7.6 9.85V14.15Q7.6 15.5 6.25 15.5H3.65Q2.3 15.5 2.3 14.15V9.85Q2.3 8.5 3.65 8.5ZM10.7 8.5H13.3Q14.65 8.5 14.65 9.85V14.15Q14.65 15.5 13.3 15.5H10.7Q9.35 15.5 9.35 14.15V9.85Q9.35 8.5 10.7 8.5ZM11.55 10.2Q10.9 10.2 10.9 10.85V13.15Q10.9 13.8 11.55 13.8H12.45Q13.1 13.8 13.1 13.15V10.85Q13.1 10.2 12.45 10.2Z"}), h("g", {"id": id + "-knick-pipeline-rear"}, h("path", {"d": "M14.4 11.27H16.85Q17.15 11.27 17.36 11.49Q17.58 11.7 17.58 12Q17.58 12.3 17.36 12.51Q17.15 12.72 16.85 12.73H14.4Q14.1 12.72 13.89 12.51Q13.67 12.3 13.67 12Q13.67 11.7 13.89 11.49Q14.1 11.27 14.4 11.27ZM7.15 11.27H9.6Q9.9 11.27 10.11 11.49Q10.33 11.7 10.33 12Q10.33 12.3 10.11 12.51Q9.9 12.72 9.6 12.73H7.15Q6.85 12.72 6.64 12.51Q6.43 12.3 6.43 12Q6.43 11.7 6.64 11.49Q6.85 11.27 7.15 11.27Z", "fill": "url(#" + id + "-knick-pipeline-smoke)"}), h("path", {"d": "M17.75 8.5H20.35Q21.7 8.5 21.7 9.85V14.15Q21.7 15.5 20.35 15.5H17.75Q16.4 15.5 16.4 14.15V9.85Q16.4 8.5 17.75 8.5ZM3.65 8.5H6.25Q7.6 8.5 7.6 9.85V14.15Q7.6 15.5 6.25 15.5H3.65Q2.3 15.5 2.3 14.15V9.85Q2.3 8.5 3.65 8.5ZM10.7 8.5H13.3Q14.65 8.5 14.65 9.85V14.15Q14.65 15.5 13.3 15.5H10.7Q9.35 15.5 9.35 14.15V9.85Q9.35 8.5 10.7 8.5ZM11.55 10.2Q10.9 10.2 10.9 10.85V13.15Q10.9 13.8 11.55 13.8H12.45Q13.1 13.8 13.1 13.15V10.85Q13.1 10.2 12.45 10.2Z", "fill": "url(#" + id + "-knick-pipeline-metal)"}))),
    h("use", {"href": "#" + id + "-knick-pipeline-rear"})
  );
}
