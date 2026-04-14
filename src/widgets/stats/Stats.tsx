import { Card } from "@/shared/ui/card";
import { MOCK_STATS } from "@/shared/constants/mocks";
import { BarChart } from "./BarChart";

/**
 * Блок «Строительство в цифрах»: слева 4 stat-карточки 2×2, справа bar-chart.
 * Точная двухколоночная раскладка как в Figma.
 */
export function Stats(): JSX.Element {
  return (
    <section className="app-shell mx-auto max-w-content px-[var(--gutter)] pt-16">
      <h2 className="m-0 text-[26px] font-bold text-ink-900 mb-6">
        Строительство в цифрах
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="grid grid-cols-2 gap-4">
          {MOCK_STATS.map((s) => (
            <Card key={s.label} className="flex flex-col justify-between">
              <div className="text-[11px] font-bold uppercase tracking-wider text-ink-500">
                {s.label}
              </div>
              <div className="text-[40px] font-black text-ink-900 leading-none mt-2">
                {s.value}
              </div>
            </Card>
          ))}
        </div>

        <BarChart />
      </div>
    </section>
  );
}
