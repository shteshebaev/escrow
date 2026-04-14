import clsx from "clsx";
import { Home, Building2, Map, Wallet, FileText } from "lucide-react";

type NavItem = {
  id: string;
  label: string;
  icon: React.ReactNode;
  active?: boolean;
};

const NAV_ITEMS: NavItem[] = [
  { id: "home", label: "Главная", icon: <Home size={20} />, active: true },
  { id: "bank", label: "Банк объектов", icon: <Building2 size={20} /> },
  { id: "map", label: "Карта объектов", icon: <Map size={20} /> },
  { id: "finance", label: "Финансы и сделки", icon: <Wallet size={20} /> },
  { id: "docs", label: "Документация и реестры", icon: <FileText size={20} /> },
];

export function MainNav(): JSX.Element {
  return (
    <nav
      className="app-shell mx-auto max-w-content px-[var(--gutter)]"
      aria-label="Основная навигация"
    >
      <ul className="flex items-center gap-10 m-0 p-0 list-none">
        {NAV_ITEMS.map((item) => (
          <li key={item.id} className="relative">
            <button
              className={clsx(
                "flex items-center gap-2 py-4 text-[17px] transition-colors",
                item.active
                  ? "text-ink-900 font-bold"
                  : "text-ink-900 font-light hover:text-brand"
              )}
              aria-current={item.active ? "page" : undefined}
            >
              <span className="text-brand">{item.icon}</span>
              {item.label}
            </button>
            {item.active ? (
              <span className="absolute left-0 right-0 bottom-0 h-[3px] bg-brand rounded-full" />
            ) : null}
          </li>
        ))}
      </ul>
    </nav>
  );
}
