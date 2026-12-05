// Generated from icons/deployment.svg
import { createElement as h, useId } from "react";

export function Deployment({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-deployment-smoke", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#a9a9b4"}), h("stop", {"offset": ".5", "stopColor": "#777784"}), h("stop", {"offset": "1", "stopColor": "#4e4e58"})), h("linearGradient", {"id": id + "-knick-deployment-metal", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#c4c4cb"}), h("stop", {"offset": ".5", "stopColor": "#8f8f9a"}), h("stop", {"offset": "1", "stopColor": "#585863"})), h("path", {"id": id + "-knick-deployment-window", "d": "M4.05 17.1H19.95L21.75 19.75Q21.98 20.19 21.86 20.49Q21.72 20.84 21.12 21H2.88Q2.28 20.84 2.14 20.49Q2.02 20.19 2.25 19.75ZM6.52 13.35H17.48Q18.2 13.35 18.2 14.07V14.63Q18.2 15.35 17.48 15.35H6.52Q5.8 15.35 5.8 14.63V14.07Q5.8 13.35 6.52 13.35Z"}), h("g", {"id": id + "-knick-deployment-rear"}, h("path", {"d": "M4.05 17.1H19.95L21.75 19.75Q21.98 20.19 21.86 20.49Q21.72 20.84 21.12 21H2.88Q2.28 20.84 2.14 20.49Q2.02 20.19 2.25 19.75ZM6.52 13.35H17.48Q18.2 13.35 18.2 14.07V14.63Q18.2 15.35 17.48 15.35H6.52Q5.8 15.35 5.8 14.63V14.07Q5.8 13.35 6.52 13.35Z", "fill": "url(#" + id + "-knick-deployment-smoke)"}), h("path", {"d": "M10.94 11.4V5.84L9.51 7.29Q9.2 7.61 8.76 7.61Q8.32 7.61 8.01 7.31Q7.69 7 7.69 6.56Q7.69 6.12 7.99 5.81L11.24 2.51Q11.25 2.5 11.25 2.5Q11.4 2.35 11.59 2.27Q11.77 2.19 11.99 2.19L12 2.19Q12.22 2.19 12.4 2.27Q12.59 2.34 12.74 2.49Q12.75 2.5 12.75 2.5Q12.75 2.5 12.76 2.51L12.76 2.51L16.01 5.81Q16.31 6.12 16.31 6.56Q16.31 7 15.99 7.31Q15.68 7.61 15.24 7.61Q14.8 7.61 14.49 7.29L13.06 5.84V11.4Q13.06 11.84 12.75 12.15Q12.44 12.46 12 12.46Q11.56 12.46 11.25 12.15Q10.94 11.84 10.94 11.4Z", "fill": "url(#" + id + "-knick-deployment-metal)"}))),
    h("use", {"href": "#" + id + "-knick-deployment-rear"})
  );
}
