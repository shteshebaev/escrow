import { MOCK_BANKS, MOCK_PARTNERS } from "@/shared/constants/mocks";
import type { Partner } from "@/entities/partner/model";

type Props = {
  title: string;
  partners: Partner[];
  variant?: "card" | "plain";
};

/**
 * Общая секция логотипов партнёров. Используется дважды:
 *   1. «Предлагаемые эскроу по ипотеке» — банки (card-стиль).
 *   2. «Наши официальные представители» — гос. органы (plain).
 */
function PartnersRow({ title, partners, variant = "card" }: Props) {
  return (
    <section className="app-shell mx-auto max-w-content px-[var(--gutter)] pt-12">
      <h2 className="m-0 text-[20px] font-bold text-ink-900 mb-5 text-center">
        {title}
      </h2>
      <div className="flex flex-wrap items-center justify-center gap-4">
        {partners.map((p) => (
          <div
            key={p.id}
            className={
              variant === "card"
                ? "flex items-center justify-center min-w-[200px] h-[72px] px-6 rounded-2xl bg-white border border-surface-line shadow-card hover:shadow-card-hover transition"
                : "flex items-center justify-center min-w-[140px] h-[56px] px-5 opacity-80 hover:opacity-100 transition"
            }
            title={p.name}
          >
            <span
              className={
                variant === "card"
                  ? "text-[16px] font-bold text-ink-900"
                  : "text-[13px] font-bold text-ink-600"
              }
            >
              {p.name}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

/** Первый ряд: банки-эскроу-партнёры. */
export function Partners(): JSX.Element {
  return (
    <PartnersRow
      title="Предлагаемые эскроу по ипотеке"
      partners={MOCK_BANKS}
    />
  );
}

/** Второй ряд перед футером: гос. органы / официальные представители. */
export function OfficialRepresentatives(): JSX.Element {
  return (
    <PartnersRow
      title="Наши официальные представители"
      partners={MOCK_PARTNERS}
      variant="plain"
    />
  );
}
