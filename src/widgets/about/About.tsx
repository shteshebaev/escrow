import { CheckCircle2 } from "lucide-react";

const BULLETS = [
  "Единый реестр объектов и застройщиков",
  "Цифровые эскроу-счета с банками-партнёрами",
  "Онлайн-подача заявок на ипотеку и субсидии",
  "Контроль строительства от ГАСН",
  "Защита прав дольщиков (Статья 66)",
];

/**
 * Блок «UlushliQurilish»: двухколоночная раскладка — текст + чек-лист слева,
 * коллаж из 4 фотографий строек справа (узкая большая + 3 маленьких).
 * 1:1 с Figma (node 47:148..47:161).
 */
export function About(): JSX.Element {
  return (
    <section className="app-shell mx-auto max-w-content px-[var(--gutter)] pt-16">
      <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-12 items-start">
        <div>
          <h2 className="m-0 text-[34px] leading-[1.1] font-bold text-brand-dark">
            UlushliQurilish
          </h2>
          <p className="mt-5 text-[15px] font-light text-ink-600 leading-[1.75] max-w-[560px]">
            Единая цифровая платформа, объединяющая граждан, застройщиков,
            банки и государственные органы в процессе урбанизации. Мы упрощаем
            покупку жилья, защищаем средства дольщиков и обеспечиваем
            прозрачность строительного рынка Республики Узбекистан.
          </p>

          <div className="mt-8">
            <div className="text-[13px] font-bold uppercase tracking-wider text-ink-500 mb-4">
              Преимущества платформы
            </div>
            <ul className="space-y-3 list-none m-0 p-0">
              {BULLETS.map((text) => (
                <li
                  key={text}
                  className="flex items-start gap-3 text-[15px] font-light text-ink-900"
                >
                  <CheckCircle2
                    size={22}
                    className="text-success shrink-0 mt-0.5"
                    strokeWidth={2.2}
                  />
                  {text}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <AboutCollage />
      </div>
    </section>
  );
}

/**
 * Коллаж из 4 фотографий строительства, как в Figma:
 * слева большой вертикальный прямоугольник, справа — 3 поменьше.
 * Замените градиенты на реальные <img> когда ассеты будут экспортированы.
 */
function AboutCollage(): JSX.Element {
  return (
    <div className="grid grid-cols-2 grid-rows-3 gap-3 h-[460px]">
      <div
        className="row-span-3 rounded-2xl shadow-card"
        style={{
          background: "linear-gradient(180deg, #1E4898 0%, #0854E5 100%)",
        }}
      />
      <div
        className="rounded-2xl shadow-card"
        style={{
          background: "linear-gradient(135deg, #3B82F6 0%, #60A5FA 100%)",
        }}
      />
      <div
        className="rounded-2xl shadow-card"
        style={{
          background: "linear-gradient(135deg, #0891B2 0%, #06B6D4 100%)",
        }}
      />
      <div
        className="rounded-2xl shadow-card"
        style={{
          background: "linear-gradient(135deg, #64748B 0%, #94A3B8 100%)",
        }}
      />
    </div>
  );
}
