import { ArrowRight } from "lucide-react";
import type { ServiceItem } from "@/entities/service/model";

type Props = { service: ServiceItem };

/**
 * Карточка раздела «Полезные сервисы»: иллюстрация сверху на цветной подложке +
 * заголовок + описание + CTA-ссылка. 1:1 с Figma (node 36:xxx).
 */
export function ServiceCard({ service }: Props): JSX.Element {
  const bgTint = SERVICE_TINT[service.accent];

  return (
    <article className="rounded-2xl overflow-hidden bg-white border border-surface-line shadow-card hover:shadow-card-hover transition cursor-pointer group h-full flex flex-col">
      <div
        className="relative h-[180px] overflow-hidden"
        style={{ background: bgTint }}
      >
        {/* Placeholder под реальную иллюстрацию из Figma.
            Замените на <img src={`/src/shared/assets/images/service-${service.id}.png`} ... /> */}
        <div className="absolute inset-0 flex items-end justify-center text-white/40 font-black text-5xl">
          {service.title.slice(0, 1)}
        </div>
      </div>

      <div className="p-5 flex flex-col gap-2 flex-1">
        <h3 className="m-0 text-[17px] font-bold text-ink-900 leading-snug group-hover:text-brand transition-colors">
          {service.title}
        </h3>
        <p className="m-0 text-[13px] font-light text-ink-500 leading-[1.5] flex-1">
          {service.description}
        </p>
        <a
          href={service.href}
          className="inline-flex items-center gap-1.5 text-[13px] font-bold text-brand mt-2"
        >
          Перейти
          <ArrowRight size={14} strokeWidth={2.5} />
        </a>
      </div>
    </article>
  );
}

const SERVICE_TINT: Record<string, string> = {
  brand: "linear-gradient(135deg, #0854E5 0%, #4E7FEE 100%)",
  success: "linear-gradient(135deg, #00C8B3 0%, #4BDBC9 100%)",
  danger: "linear-gradient(135deg, #FF383C 0%, #FF6B6F 100%)",
  neutral: "linear-gradient(135deg, #9F9F9F 0%, #BFBFBF 100%)",
  dark: "linear-gradient(135deg, #2957A5 0%, #4A7CC7 100%)",
};
