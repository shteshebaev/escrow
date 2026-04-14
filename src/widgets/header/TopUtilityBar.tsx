import { Phone, Search, Bell, LogOut, ChevronDown } from "lucide-react";
import { Chip } from "@/shared/ui/chip";

export function TopUtilityBar(): JSX.Element {
  return (
    <div className="app-shell mx-auto max-w-content px-[var(--gutter)] py-4 flex items-center gap-6">
      <Logo />
      <SearchBox />
      <ContactBlock icon={<Phone size={16} />} label="Call–center:" value="3017" />
      <ContactBlock
        icon={<Phone size={16} />}
        label="Call–center:"
        value="(+998) 71 210 11 04"
      />
      <LangSwitcher />
      <div className="flex-1" />
      <UserBlock />
      <LogoutButton />
    </div>
  );
}

function Logo() {
  return (
    <div className="flex items-center gap-3 shrink-0">
      <div className="w-[58px] h-[58px] rounded-xl bg-brand-dark flex items-center justify-center text-white font-black text-xl">
        UY
      </div>
      <div className="leading-tight">
        <div className="font-bold text-[26px] text-ink-900">UlushliQurilish</div>
        <div className="text-[15px] font-light text-ink-500">
          электрон платформаси
        </div>
      </div>
    </div>
  );
}

function SearchBox() {
  return (
    <div className="hidden lg:flex items-center w-[420px] h-11 rounded-lg border border-surface-line bg-white px-4 gap-2">
      <input
        className="flex-1 outline-none text-[14px] placeholder:text-ink-500 bg-transparent"
        placeholder="Поиск"
        aria-label="Поиск по объектам"
      />
      <Search size={18} className="text-ink-500" />
    </div>
  );
}

type ContactBlockProps = {
  icon: React.ReactNode;
  label: string;
  value: string;
};

function ContactBlock({ icon, label, value }: ContactBlockProps) {
  return (
    <div className="hidden xl:flex items-center gap-2 shrink-0">
      <span className="text-brand">{icon}</span>
      <div className="leading-tight">
        <div className="text-[13px] font-light text-ink-500">{label}</div>
        <div className="text-[15px] font-light text-ink-900">{value}</div>
      </div>
    </div>
  );
}

function LangSwitcher() {
  return (
    <button
      className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-surface-muted transition"
      aria-label="Смена языка"
    >
      <span className="w-6 h-6 rounded-full bg-brand/10 border border-brand/30 text-brand text-[10px] font-bold grid place-items-center">
        UZ
      </span>
      <span className="text-[15px] font-light">Русский</span>
      <ChevronDown size={14} className="text-ink-500" />
    </button>
  );
}

function UserBlock() {
  return (
    <div className="hidden xl:flex flex-col items-end leading-tight shrink-0">
      <div className="text-[15px] font-bold text-ink-900">
        Самарцев Анатолий Ю.
      </div>
      <div className="flex items-center gap-2 text-[11px] text-ink-500">
        <span>ЖШШИР: 1691910341031</span>
        <Chip tone="brand" className="!text-[10px] !py-0.5">
          Дольщик
        </Chip>
      </div>
    </div>
  );
}

function LogoutButton() {
  return (
    <div className="flex items-center gap-2">
      <button
        className="w-11 h-11 rounded-full border border-surface-line grid place-items-center hover:bg-surface-muted"
        aria-label="Уведомления"
      >
        <Bell size={18} className="text-ink-900" />
      </button>
      <button
        className="flex items-center gap-2 h-11 px-4 rounded-pill border border-surface-line hover:bg-surface-muted text-[13px] font-light"
        aria-label="Выход"
      >
        <LogOut size={16} />
        Чиқиш
      </button>
    </div>
  );
}
