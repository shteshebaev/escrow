import { Phone, ChevronRight } from "lucide-react";

type FooterColumn = { title: string; links: string[] };

const COLUMNS: FooterColumn[] = [
  {
    title: "О системе",
    links: ["О проекте", "Новости", "Условия использования"],
  },
  {
    title: "Для отдельных лиц",
    links: ["Справочник домов", "Осмотр домов", "Проблемные объекты"],
  },
  {
    title: "Для бизнеса",
    links: ["Для строителей", "Финансирование проектов", "Для консультаций"],
  },
];

/**
 * Footer: тёмный фон, логотип + 3 колонки ссылок + контактный блок
 * с телефоном и CTA «Войти». Раскладка 1:1 с Figma футером (node 167:3052).
 */
export function Footer(): JSX.Element {
  return (
    <footer className="mt-20 bg-[#14161C] text-white">
      <div className="app-shell mx-auto max-w-content px-[var(--gutter)] py-14 grid grid-cols-1 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1.2fr] gap-10">
        <FooterBrand />

        {COLUMNS.map((col) => (
          <FooterColumn key={col.title} column={col} />
        ))}

        <FooterContact />
      </div>

      <div className="border-t border-white/10">
        <div className="app-shell mx-auto max-w-content px-[var(--gutter)] py-5 flex flex-wrap items-center justify-between gap-4">
          <div className="text-[12px] font-light text-white/50">
            © 2026 UY-JOY. Все права защищены.
          </div>
          <div className="flex items-center gap-6 text-[12px] font-light text-white/60">
            <a href="#" className="hover:text-white transition-colors">
              Политика конфиденциальности
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Публичная оферта
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterBrand() {
  return (
    <div className="flex items-start gap-4">
      <div className="w-[56px] h-[56px] rounded-xl bg-brand grid place-items-center text-white font-black text-xl shrink-0">
        UY
      </div>
      <div>
        <div className="text-[22px] font-black tracking-wide">UY-JOY</div>
        <div className="text-[12px] font-light text-white/60 mt-1 max-w-[220px]">
          Единая цифровая платформа Урбанизации
        </div>
      </div>
    </div>
  );
}

function FooterColumn({ column }: { column: FooterColumn }) {
  return (
    <div>
      <div className="text-[11px] font-bold uppercase tracking-wider text-white/50 mb-4">
        {column.title}
      </div>
      <ul className="m-0 p-0 list-none space-y-2.5">
        {column.links.map((link) => (
          <li key={link}>
            <a
              href="#"
              className="inline-flex items-center gap-1 text-[14px] font-light text-white/80 hover:text-white transition-colors"
            >
              {link}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function FooterContact() {
  return (
    <div className="flex flex-col items-start lg:items-end gap-4">
      <div className="flex items-center gap-3 text-[20px] font-bold">
        <Phone size={20} className="text-brand" />
        (+998) 71 210 11 04
      </div>
      <div className="text-[13px] font-light text-white/60">
        Call-center: <span className="font-bold text-white">3017</span>
      </div>
      <button className="inline-flex items-center gap-2 h-11 px-6 rounded-pill bg-brand hover:bg-brand-dark transition-colors text-[14px] font-bold">
        Войти
        <ChevronRight size={16} />
      </button>
    </div>
  );
}
