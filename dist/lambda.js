// Generated from icons/lambda.svg
import { createElement as h, useId } from "react";

export function Lambda({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-lambda-metal", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#c4c4cb"}), h("stop", {"offset": ".5", "stopColor": "#8f8f9a"}), h("stop", {"offset": "1", "stopColor": "#585863"})), h("path", {"id": id + "-knick-lambda-window", "d": "M5.85 3.09H8.05Q10.34 3.09 11.27 5.36L16.73 17.55Q17.18 18.54 18.62 18.54H19.52Q19.98 18.54 20.3 18.87Q20.63 19.19 20.63 19.65Q20.63 20.11 20.3 20.43Q19.98 20.76 19.52 20.76H18.62Q15.76 20.76 14.71 18.45L11.6 11.53L6.56 20.21Q6.33 20.61 5.88 20.72Q5.44 20.84 5.04 20.61Q4.64 20.38 4.53 19.93Q4.41 19.49 4.64 19.09L10.48 9.03L9.24 6.25Q9.23 6.24 9.22 6.22Q8.85 5.31 8.05 5.31H5.85Q5.39 5.31 5.07 4.98Q4.74 4.66 4.74 4.2Q4.74 3.74 5.07 3.42Q5.39 3.09 5.85 3.09Z"}), h("g", {"id": id + "-knick-lambda-rear"}, h("path", {"d": "M5.85 3.09H8.05Q10.34 3.09 11.27 5.36L16.73 17.55Q17.18 18.54 18.62 18.54H19.52Q19.98 18.54 20.3 18.87Q20.63 19.19 20.63 19.65Q20.63 20.11 20.3 20.43Q19.98 20.76 19.52 20.76H18.62Q15.76 20.76 14.71 18.45L11.6 11.53L6.56 20.21Q6.33 20.61 5.88 20.72Q5.44 20.84 5.04 20.61Q4.64 20.38 4.53 19.93Q4.41 19.49 4.64 19.09L10.48 9.03L9.24 6.25Q9.23 6.24 9.22 6.22Q8.85 5.31 8.05 5.31H5.85Q5.39 5.31 5.07 4.98Q4.74 4.66 4.74 4.2Q4.74 3.74 5.07 3.42Q5.39 3.09 5.85 3.09Z", "fill": "url(#" + id + "-knick-lambda-metal)"}))),
    h("use", {"href": "#" + id + "-knick-lambda-rear"})
  );
}
