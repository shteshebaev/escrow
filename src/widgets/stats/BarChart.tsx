import { MOCK_CHART } from "@/shared/constants/mocks";

/**
 * Простой горизонтальный bar-chart для блока «Строительство в цифрах».
 * Бирюзовые полоски + серый трек. Соответствует chart-блоку справа в Figma.
 */
export function BarChart(): JSX.Element {
  const max = Math.max(...MOCK_CHART.map((d) => d.value));

  return (
    <div className="bg-white rounded-2xl border border-surface-line shadow-card p-6 h-full">
      <div className="flex items-baseline justify-between mb-4">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-wider text-ink-500">
            Новые объекты за квартал
          </div>
          <div className="text-[22px] font-bold text-ink-900 mt-1">
            По регионам
          </div>
        </div>
        <div className="text-[12px] text-ink-500">Q1 2026</div>
      </div>

      <div className="space-y-3">
        {MOCK_CHART.map((row) => {
          const pct = Math.round((row.value / max) * 100);
          return (
            <div key={row.label} className="flex items-center gap-3">
              <div className="w-24 shrink-0 text-[12px] text-ink-600 truncate">
                {row.label}
              </div>
              <div className="flex-1 h-6 bg-surface-muted rounded-pill overflow-hidden relative">
                <div
                  className="h-full bg-success rounded-pill transition-[width] duration-700"
                  style={{ width: `${pct}%` }}
                />
              </div>
              <div className="w-10 text-right text-[12px] font-bold text-ink-900">
                {row.value}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
