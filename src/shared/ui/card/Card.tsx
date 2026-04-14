import clsx from "clsx";
import type { HTMLAttributes, PropsWithChildren } from "react";

type CardProps = PropsWithChildren<HTMLAttributes<HTMLDivElement>> & {
  padded?: boolean;
  interactive?: boolean;
};

/**
 * Base surface card that replicates Drop Shadow/400 + 12–16px radius
 * from the Figma design system. Used everywhere for grouping content.
 */
export function Card({
  padded = true,
  interactive = false,
  className,
  children,
  ...rest
}: CardProps): JSX.Element {
  return (
    <div
      className={clsx(
        "bg-surface rounded-2xl border border-surface-line shadow-card transition-shadow",
        padded && "p-6",
        interactive && "hover:shadow-card-hover cursor-pointer",
        className
      )}
      {...rest}
    >
      {children}
    </div>
  );
}
