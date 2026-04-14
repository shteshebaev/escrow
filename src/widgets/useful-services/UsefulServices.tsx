import { ServiceCard } from "./ServiceCard";
import { SectionTitle } from "@/shared/ui/section-title";
import { MOCK_SERVICES } from "@/shared/constants/mocks";

/**
 * Секция «Полезные сервисы» — 6 карточек в ряд (6 колонок на desktop,
 * 3 на tablet, 2 на mobile). Точно соответствует макету Figma.
 */
export function UsefulServices(): JSX.Element {
  return (
    <section className="app-shell mx-auto max-w-content px-[var(--gutter)] pt-12">
      <SectionTitle title="Полезные сервисы" align="center" />
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mt-8">
        {MOCK_SERVICES.map((s) => (
          <ServiceCard key={s.id} service={s} />
        ))}
      </div>
    </section>
  );
}
