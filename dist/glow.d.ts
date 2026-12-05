import type { ImgHTMLAttributes, ReactElement } from "react";
export type GlowVariant = "outer" | "inner" | "both";
export type GlowSurface = "dark" | "light";
export type GlowIconName = "add" | "airplane" | "align-center" | "align-justify" | "align-left" | "align-right" | "anchor" | "api" | "archive" | "arrow-clockwise" | "arrow-counterclockwise" | "arrow-down" | "arrow-left" | "arrow-redo" | "arrow-right" | "arrow-sync" | "arrow-undo" | "arrow-up" | "balloon" | "beach" | "bed" | "bell-off" | "bell" | "bold" | "bone" | "book" | "bookmark" | "bot" | "braces" | "brackets" | "breakpoint" | "briefcase" | "broom" | "bug" | "building" | "calculator" | "calendar" | "camera" | "campfire" | "cart" | "checkbox-checked" | "checkbox" | "checkmark" | "chevron-down" | "chevron-left" | "chevron-right" | "chevron-up" | "clipboard" | "clock" | "cloud-download" | "cloud-upload" | "cloud" | "code" | "columns" | "command" | "component" | "confetti" | "container" | "copy" | "credit-card" | "cube" | "cursor-text" | "dashboard" | "database" | "delete" | "deployment" | "diamond" | "diff" | "dismiss" | "door" | "download" | "drag" | "drop" | "dumbbell" | "earth" | "edit" | "emoji-laugh" | "emoji" | "eraser" | "error-circle" | "ethernet" | "export" | "eye-off" | "eye" | "fan" | "fast-forward" | "feather" | "file-add" | "file-code" | "file-search" | "file" | "filter" | "first-page" | "flash" | "flashlight" | "flask" | "folder-add" | "folder-open" | "folder" | "food" | "full-screen-maximize" | "full-screen-minimize" | "gas" | "ghost" | "gift" | "git-branch" | "git-commit" | "git-fork" | "git-merge" | "git-pull-request" | "glasses" | "globe" | "grid" | "hamburger" | "hand" | "handshake" | "heading" | "headphones" | "headset" | "heart" | "help-circle" | "home" | "ice-cream" | "image" | "inbox" | "info-circle" | "italic" | "key" | "keyboard" | "laptop" | "lasso" | "last-page" | "leaf" | "lightbulb" | "link" | "list" | "loading-dots" | "loading-pulse" | "loading-spokes" | "loading" | "lock" | "magnet" | "mail" | "map" | "markdown" | "megaphone" | "message" | "money" | "monitor" | "more-circle" | "more" | "mouse-pointer" | "music-note-2" | "network" | "numbered-list" | "open" | "options" | "package-open" | "package" | "palette" | "panel-bottom" | "paperclip" | "parachute" | "paste" | "pause" | "people" | "person" | "phone" | "pin-globe" | "pin" | "pipeline" | "play-circle" | "play" | "power" | "premium" | "printer" | "puzzle-piece" | "qr-code" | "queue" | "radio-button-empty" | "radio-button" | "rating" | "receipt" | "record" | "regex" | "replay" | "restore" | "reward" | "rewind" | "rocket" | "route" | "rss" | "sailboat" | "save" | "saved" | "scissors" | "scooter" | "search" | "send" | "server" | "settings" | "share" | "shield-alert" | "shield-check" | "sidebar-left" | "sidebar-right" | "sign-in" | "sign-out" | "sort" | "star" | "stop-circle" | "strikethrough" | "subtract" | "success-circle" | "table" | "tag" | "terminal" | "test-tube" | "toggle-left" | "toggle-right" | "trophy" | "umbrella" | "underline" | "unlock" | "upload" | "user-add" | "user-remove" | "variable" | "volume-off" | "volume-on" | "warning" | "weather-moon" | "webhook" | "wifi-off" | "wifi" | "windmill" | "window-browser" | "zoom-in" | "zoom-out";
export declare const GLOW_VARIANTS: readonly GlowVariant[];
export interface GlowSrcOptions {
  /** Surface the icon sits on. Light files use a graphite glow. Default "dark". */
  surface?: GlowSurface;
  /** The still frame without animation. Default false. */
  still?: boolean;
  /** URL of the folder you serve knick-icons/glow from. Default "/icons-glow". */
  base?: string;
}
export declare function glowSrc(name: GlowIconName, variant?: GlowVariant, options?: GlowSrcOptions): string;
export type GlowIconProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "srcSet" | "width" | "height" | "children"> & {
  name: GlowIconName;
  variant?: GlowVariant;
  surface?: GlowSurface;
  /** Size of the icon in px. The glow is drawn around it without changing layout. Default 24. */
  size?: number;
  base?: string;
};
export declare function GlowIcon(props: GlowIconProps): ReactElement;
export declare function OuterGlow(props: Omit<GlowIconProps, "variant">): ReactElement;
export declare function InnerGlow(props: Omit<GlowIconProps, "variant">): ReactElement;
export declare function BothGlow(props: Omit<GlowIconProps, "variant">): ReactElement;
