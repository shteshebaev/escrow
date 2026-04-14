import clsx from "clsx";
import { ArrowRight } from "lucide-react";

type SectionTitleProps = {
  title: string;
  subtitle?: string;
  action?: { label: string; href?: string; onClick?: () => void };
  align?: "left" | "center";
  className?: string;
};

/**
 * Section heading row: title + optional subtitle + optional CTA link.
 * Matches "Полезные сервисы" / "Топ предложений" blocks from the Figma.
 */
export function SectionTitle({
  title,
  subtitle,
  action,
  align = "left",
  className,
}: SectionTitleProps): JSX.Element {
  return (
    <div
      className={clsx(
        "flex items-end justify-between gap-6 flex-wrap",
        align === "center" && "justify-center text-center",
        className
      )}
    >
      <div>
        <h2 className="text-[26px] leading-8 font-bold text-ink-900 m-0">
          {title}
        </h2>
        {subtitle ? (
          <p className="mt-1 text-[15px] font-light text-ink-500 m-0">
            {subtitle}
          </p>
        ) : null}
      </div>

      {action ? (
        <a
          href={action.href ?? "#"}
          onClick={action.onClick}
          className="inline-flex items-center gap-1 text-[17px] font-bold text-brand hover:text-brand-dark transition-colors"
        >
          {action.label}
          <ArrowRight size={18} strokeWidth={2.5} />
        </a>
      ) : null}
    </div>
  );
}
