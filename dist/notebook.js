// Generated from icons/notebook.svg
import { createElement as h, useId } from "react";

export function Notebook({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-notebook-metal", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#c4c4cb"}), h("stop", {"offset": ".5", "stopColor": "#8f8f9a"}), h("stop", {"offset": "1", "stopColor": "#585863"})), h("linearGradient", {"id": id + "-knick-notebook-frost", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#e1e1e7"}), h("stop", {"offset": ".5", "stopColor": "#adaeb8"}), h("stop", {"offset": "1", "stopColor": "#757683"})), h("path", {"id": id + "-knick-notebook-window", "d": "M7.15 2.9H17.43Q19.88 2.9 19.88 5.35V18.65Q19.88 21.1 17.43 21.1H7.15Q4.7 21.1 4.7 18.65V5.35Q4.7 2.9 7.15 2.9ZM7.15 4.54Q6.34 4.54 6.34 5.35V18.65Q6.34 19.46 7.15 19.46H17.43Q18.24 19.46 18.24 18.65V5.35Q18.24 4.54 17.43 4.54Z"}), h("g", {"id": id + "-knick-notebook-rear"}, h("path", {"d": "M7.15 2.9H17.43Q19.88 2.9 19.88 5.35V18.65Q19.88 21.1 17.43 21.1H7.15Q4.7 21.1 4.7 18.65V5.35Q4.7 2.9 7.15 2.9ZM7.15 4.54Q6.34 4.54 6.34 5.35V18.65Q6.34 19.46 7.15 19.46H17.43Q18.24 19.46 18.24 18.65V5.35Q18.24 4.54 17.43 4.54Z", "fill": "url(#" + id + "-knick-notebook-metal)"}), h("path", {"d": "M10.5 10.39H16.35Q16.64 10.39 16.85 10.6Q17.06 10.81 17.06 11.1Q17.06 11.39 16.85 11.6Q16.64 11.81 16.35 11.81H10.5Q10.21 11.81 10 11.6Q9.79 11.39 9.79 11.1Q9.79 10.81 10 10.6Q10.21 10.39 10.5 10.39ZM10.5 6.39H16.35Q16.64 6.39 16.85 6.6Q17.06 6.81 17.06 7.1Q17.06 7.39 16.85 7.6Q16.64 7.81 16.35 7.81H10.5Q10.21 7.81 10 7.6Q9.79 7.39 9.79 7.1Q9.79 6.81 10 6.6Q10.21 6.39 10.5 6.39ZM3.1 6.39H6.65Q6.94 6.39 7.15 6.6Q7.36 6.81 7.36 7.1Q7.36 7.39 7.15 7.6Q6.94 7.81 6.65 7.81H3.1Q2.81 7.81 2.6 7.6Q2.39 7.39 2.39 7.1Q2.39 6.81 2.6 6.6Q2.81 6.39 3.1 6.39ZM3.1 11.29H6.65Q6.94 11.29 7.15 11.5Q7.36 11.71 7.36 12Q7.36 12.29 7.15 12.5Q6.94 12.71 6.65 12.71H3.1Q2.81 12.71 2.6 12.5Q2.39 12.29 2.39 12Q2.39 11.71 2.6 11.5Q2.81 11.29 3.1 11.29ZM3.1 16.19H6.65Q6.94 16.19 7.15 16.4Q7.36 16.61 7.36 16.9Q7.36 17.19 7.15 17.4Q6.94 17.61 6.65 17.61H3.1Q2.81 17.61 2.6 17.4Q2.39 17.19 2.39 16.9Q2.39 16.61 2.6 16.4Q2.81 16.19 3.1 16.19Z", "fill": "url(#" + id + "-knick-notebook-frost)"}))),
    h("use", {"href": "#" + id + "-knick-notebook-rear"})
  );
}
