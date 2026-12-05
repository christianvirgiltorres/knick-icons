// Generated from icons/file-pdf.svg
import { createElement as h, useId } from "react";

export function FilePdf({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-file-pdf-smoke", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#a9a9b4"}), h("stop", {"offset": ".5", "stopColor": "#777784"}), h("stop", {"offset": "1", "stopColor": "#4e4e58"})), h("linearGradient", {"id": id + "-knick-file-pdf-metal", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#c4c4cb"}), h("stop", {"offset": ".5", "stopColor": "#8f8f9a"}), h("stop", {"offset": "1", "stopColor": "#585863"})), h("path", {"id": id + "-knick-file-pdf-window", "d": "M7 2.45H17Q19.45 2.45 19.45 4.9V19.1Q19.45 21.55 17 21.55H7Q4.55 21.55 4.55 19.1V4.9Q4.55 2.45 7 2.45ZM7 4.1Q6.2 4.1 6.2 4.9V19.1Q6.2 19.9 7 19.9H17Q17.8 19.9 17.8 19.1V4.9Q17.8 4.1 17 4.1Z"}), h("g", {"id": id + "-knick-file-pdf-rear"}, h("path", {"d": "M7 2.45H17Q19.45 2.45 19.45 4.9V19.1Q19.45 21.55 17 21.55H7Q4.55 21.55 4.55 19.1V4.9Q4.55 2.45 7 2.45ZM7 4.1Q6.2 4.1 6.2 4.9V19.1Q6.2 19.9 7 19.9H17Q17.8 19.9 17.8 19.1V4.9Q17.8 4.1 17 4.1Z", "fill": "url(#" + id + "-knick-file-pdf-smoke)"}), h("path", {"d": "M11.05 9.31H11.88Q14.06 9.31 14.06 12.12Q14.06 14.91 11.9 14.99Q11.89 14.99 11.88 14.99H11.05Q10.56 14.99 10.56 14.5V9.8Q10.56 9.31 11.05 9.31ZM6.4 14.5V9.8Q6.4 9.31 6.88 9.31H8.43Q10.11 9.31 10.11 11.11Q10.11 12.89 8.44 12.93L7.37 12.93V14.5Q7.37 14.99 6.88 14.99Q6.4 14.99 6.4 14.5ZM14.75 14.5V9.8Q14.75 9.31 15.24 9.31H17.59Q18.08 9.31 18.08 9.8Q18.08 10.29 17.59 10.29H15.72V11.58H17.16Q17.65 11.58 17.65 12.07Q17.65 12.56 17.16 12.56H15.72V14.5Q15.72 14.99 15.24 14.99Q14.75 14.99 14.75 14.5ZM11.54 10.29V14.01H11.87Q13.08 13.96 13.08 12.12Q13.08 10.29 11.88 10.29H11.54ZM7.37 11.95 8.42 11.95Q9.13 11.94 9.13 11.11Q9.13 10.29 8.43 10.29H7.37V11.95Z", "fill": "url(#" + id + "-knick-file-pdf-metal)"}))),
    h("use", {"href": "#" + id + "-knick-file-pdf-rear"})
  );
}
