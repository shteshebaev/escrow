import clsx from "clsx";
import type { PropsWithChildren } from "react";

export type ChipTone =
  | "brand"
  | "success"
  | "danger"
  | "neutral"
  | "dark";

type ChipProps = PropsWithChildren<{
  tone?: ChipTone;
  className?: string;
}>;

const TONE_CLASSES: Record<ChipTone, string> = {
  brand: "bg-brand text-white",
  success: "bg-success text-white",
  danger: "bg-danger text-white",
  neutral: "bg-ink-500 text-white",
  dark: "bg-ink-900 text-white",
};

/**
 * Solid-filled pill that mirrors the `<Chip>` component in the
 * existing Uy-joy design system (radius 100, white text, black weight 12px).
 */
export function Chip({
  tone = "brand",
  className,
  children,
}: ChipProps): JSX.Element {
  return (
    <span
      className={clsx(
        "inline-flex items-center px-3 py-1 rounded-pill text-xs font-black tracking-wide leading-none",
        TONE_CLASSES[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
