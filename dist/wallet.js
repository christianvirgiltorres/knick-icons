// Generated from icons/wallet.svg
import { createElement as h, useId } from "react";

export function Wallet({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-wallet-metal", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#c4c4cb"}), h("stop", {"offset": ".5", "stopColor": "#8f8f9a"}), h("stop", {"offset": "1", "stopColor": "#585863"})), h("linearGradient", {"id": id + "-knick-wallet-frost", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#e1e1e7"}), h("stop", {"offset": ".5", "stopColor": "#adaeb8"}), h("stop", {"offset": "1", "stopColor": "#757683"})), h("path", {"id": id + "-knick-wallet-window", "d": "M3.84 5.42 15.74 3.02Q17.98 2.55 18.52 4.79Q18.6 5.11 18.42 5.4Q18.26 5.67 17.96 5.75H18.7Q20.25 5.75 20.25 7.3V9.3H16.35C14.31 9.3 12.65 10.96 12.65 13C12.65 15.04 14.31 16.7 16.35 16.7H20.25V18.55Q20.25 20.1 18.7 20.1H4.5Q2.45 20.1 2.45 18.05V7.8Q2.45 6.55 3.21 6.06Q3.24 5.9 3.33 5.76Q3.52 5.48 3.84 5.42ZM17.52 5.75Q17.42 5.72 17.32 5.66Q17.04 5.49 16.96 5.17Q16.78 4.43 16.06 4.58L10.28 5.75H17.52Z"}), h("g", {"id": id + "-knick-wallet-rear"}, h("path", {"d": "M3.84 5.42 15.74 3.02Q17.98 2.55 18.52 4.79Q18.6 5.11 18.42 5.4Q18.26 5.67 17.96 5.75H18.7Q20.25 5.75 20.25 7.3V9.3H16.35C14.31 9.3 12.65 10.96 12.65 13C12.65 15.04 14.31 16.7 16.35 16.7H20.25V18.55Q20.25 20.1 18.7 20.1H4.5Q2.45 20.1 2.45 18.05V7.8Q2.45 6.55 3.21 6.06Q3.24 5.9 3.33 5.76Q3.52 5.48 3.84 5.42ZM17.52 5.75Q17.42 5.72 17.32 5.66Q17.04 5.49 16.96 5.17Q16.78 4.43 16.06 4.58L10.28 5.75H17.52Z", "fill": "url(#" + id + "-knick-wallet-metal)"}), h("path", {"d": "M15.64 10.8H20.55Q21.77 10.8 21.77 12.02V14.02Q21.77 15.24 20.55 15.24H15.64Q14.42 15.24 14.42 14.02V12.02Q14.42 10.8 15.64 10.8ZM16.06 13C16.06 13.34 16.34 13.62 16.68 13.62C17.02 13.62 17.3 13.34 17.3 13C17.3 12.66 17.02 12.38 16.68 12.38C16.34 12.38 16.06 12.66 16.06 13Z", "fill": "url(#" + id + "-knick-wallet-frost)"}))),
    h("use", {"href": "#" + id + "-knick-wallet-rear"})
  );
}
