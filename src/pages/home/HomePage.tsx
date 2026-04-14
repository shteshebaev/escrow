import { Header } from "@/widgets/header";
import { Footer } from "@/widgets/footer";
import { HeroBanner } from "@/widgets/hero-banner";
import { UsefulServices } from "@/widgets/useful-services";
import { TopOffers } from "@/widgets/top-offers";
import { Partners, OfficialRepresentatives } from "@/widgets/partners";
import { About } from "@/widgets/about";
import { Stats } from "@/widgets/stats";

/**
 * HomePage играет роль оркестратора: компонует виджеты в порядке макета Figma.
 * Бизнес-логики внутри нет — она делегирована хукам и виджетам.
 *
 * Порядок блоков (1:1 с node 4:465):
 *   1. Header (utility-bar + main-nav)
 *   2. HeroBanner (Новый Ташкент + search-bar)
 *   3. UsefulServices (6 карточек)
 *   4. TopOffers (5 объектов застройщиков)
 *   5. Partners (банки-эскроу-партнёры)
 *   6. About (UlushliQurilish + чек-лист + коллаж)
 *   7. Stats (4 KPI + bar-chart)
 *   8. OfficialRepresentatives (гос. органы)
 *   9. Footer (тёмный, 3 колонки + контакт)
 */
export default function HomePage(): JSX.Element {
  return (
    <div className="min-h-screen bg-surface-muted flex flex-col">
      <Header />

      <main className="flex-1 pb-12">
        <HeroBanner />
        <UsefulServices />
        <TopOffers />
        <Partners />
        <About />
        <Stats />
        <OfficialRepresentatives />
      </main>

      <Footer />
    </div>
  );
}
