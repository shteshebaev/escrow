import { OfferCard } from "./OfferCard";
import { SectionTitle } from "@/shared/ui/section-title";
import { MOCK_DEVELOPERS } from "@/shared/constants/mocks";

export function TopOffers(): JSX.Element {
  return (
    <section className="app-shell mx-auto max-w-content px-[var(--gutter)] pt-12">
      <SectionTitle
        title="Топ предложений от застройщиков"
        action={{ label: "Все предложения", href: "#" }}
      />
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mt-6">
        {MOCK_DEVELOPERS.map((offer) => (
          <OfferCard key={offer.id} offer={offer} />
        ))}
      </div>
    </section>
  );
}
