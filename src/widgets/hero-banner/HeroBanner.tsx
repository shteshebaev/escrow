import { Button } from "antd";
import { Play, Info } from "lucide-react";
import { Chip } from "@/shared/ui/chip";

/**
 * Top hero block: "Мастер-план «Новый Ташкент»" promo with illustrative
 * city art on the right and two CTA buttons on the left.
 */
export function HeroBanner(): JSX.Element {
  return (
    <section
      className="app-shell mx-auto max-w-content px-[var(--gutter)] pt-8"
      aria-labelledby="hero-title"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 rounded-3xl overflow-hidden bg-white border border-surface-line shadow-card">
        <div className="p-10 lg:p-14 flex flex-col gap-6 justify-center">
          <Chip tone="brand" className="self-start">
            YANGI TOSHKENT
          </Chip>
          <h1
            id="hero-title"
            className="m-0 text-[34px] lg:text-[40px] leading-[1.15] font-bold text-ink-900"
          >
            Мастер-план «Новый Ташкент»
            <br />
            <span className="text-brand-dark">(Yangi Toshkent)</span>
          </h1>
          <p className="m-0 text-[17px] font-light text-ink-500 max-w-[480px]">
            Комплексное развитие столицы: жильё, инфраструктура и зелёные зоны —
            в одном цифровом пространстве.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Button type="primary" icon={<Play size={18} />}>
              Смотреть видео
            </Button>
            <Button icon={<Info size={18} />}>Узнать больше</Button>
          </div>
        </div>

        <div className="relative min-h-[320px] bg-gradient-to-br from-[#0854E5] to-[#00B0F0]">
          <div className="absolute inset-0 grid place-items-center text-white/90 text-xl font-bold">
            Визуализация Нового Ташкента
          </div>
        </div>
      </div>

      <HeroSearchBar />
    </section>
  );
}

function HeroSearchBar() {
  return (
    <div className="mt-6 grid grid-cols-1 md:grid-cols-4 gap-3 rounded-2xl bg-white p-3 border border-surface-line shadow-card">
      <SearchField label="Регион" value="Все регионы" />
      <SearchField label="Тип жилья" value="Квартиры" />
      <SearchField label="Застройщик" value="Любой" />
      <Button type="primary" className="h-12">
        Найти объекты
      </Button>
    </div>
  );
}

type SearchFieldProps = { label: string; value: string };

function SearchField({ label, value }: SearchFieldProps) {
  return (
    <button className="flex flex-col items-start justify-center h-12 px-4 rounded-xl bg-surface-muted hover:bg-[#eef1f6] transition text-left">
      <span className="text-[11px] font-light text-ink-500 uppercase tracking-wide">
        {label}
      </span>
      <span className="text-[15px] font-bold text-ink-900">{value}</span>
    </button>
  );
}
