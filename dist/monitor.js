// Generated from icons/monitor.svg
import { createElement as h, useId } from "react";

export function Monitor({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-monitor-metal", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#c4c4cb"}), h("stop", {"offset": ".5", "stopColor": "#8f8f9a"}), h("stop", {"offset": "1", "stopColor": "#585863"})), h("linearGradient", {"id": id + "-knick-monitor-smoke", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#a9a9b4"}), h("stop", {"offset": ".5", "stopColor": "#777784"}), h("stop", {"offset": "1", "stopColor": "#4e4e58"})), h("path", {"id": id + "-knick-monitor-window", "d": "M5.15 3.6H18.85Q21.4 3.6 21.4 6.15V15.15Q21.4 17.7 18.85 17.7H5.15Q2.6 17.7 2.6 15.15V6.15Q2.6 3.6 5.15 3.6ZM5.15 5.45Q4.45 5.45 4.45 6.15V15.15Q4.45 15.85 5.15 15.85H18.85Q19.55 15.85 19.55 15.15V6.15Q19.55 5.45 18.85 5.45Z"}), h("g", {"id": id + "-knick-monitor-rear"}, h("path", {"d": "M5.15 3.6H18.85Q21.4 3.6 21.4 6.15V15.15Q21.4 17.7 18.85 17.7H5.15Q2.6 17.7 2.6 15.15V6.15Q2.6 3.6 5.15 3.6ZM5.15 5.45Q4.45 5.45 4.45 6.15V15.15Q4.45 15.85 5.15 15.85H18.85Q19.55 15.85 19.55 15.15V6.15Q19.55 5.45 18.85 5.45Z", "fill": "url(#" + id + "-knick-monitor-metal)"}), h("path", {"d": "M12.95 17V19.65H16.3Q16.69 19.65 16.97 19.93Q17.25 20.21 17.25 20.6Q17.25 20.99 16.97 21.27Q16.69 21.55 16.3 21.55H7.7Q7.31 21.55 7.03 21.27Q6.75 20.99 6.75 20.6Q6.75 20.21 7.03 19.93Q7.31 19.65 7.7 19.65H11.05V17Q11.05 16.61 11.33 16.33Q11.61 16.05 12 16.05Q12.39 16.05 12.67 16.33Q12.95 16.61 12.95 17Z", "fill": "url(#" + id + "-knick-monitor-smoke)"}))),
    h("use", {"href": "#" + id + "-knick-monitor-rear"})
  );
}
