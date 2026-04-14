import type { ServiceItem } from "@/entities/service/model";
import type { DeveloperOffer } from "@/entities/developer/model";
import type { Partner } from "@/entities/partner/model";

/** 6 карточек раздела «Полезные сервисы» — точная раскладка макета Figma. */
export const MOCK_SERVICES: ServiceItem[] = [
  {
    id: "check-object",
    title: "Проверьте объект",
    description:
      "Узнайте статус застройщика, разрешения ГАСН и кадастровые данные",
    category: "realty",
    accent: "brand",
    href: "#",
  },
  {
    id: "compare",
    title: "Сравните объекты",
    description: "Сопоставьте цены, этажность и сроки сдачи",
    category: "realty",
    accent: "success",
    href: "#",
  },
  {
    id: "family",
    title: "Семейные программы",
    description: "Льготы, субсидии и ипотека для молодых семей",
    category: "finance",
    accent: "brand",
    href: "#",
  },
  {
    id: "problem",
    title: "Проблемные объекты",
    description: "Статья 66 и защита прав дольщиков",
    category: "info",
    accent: "danger",
    href: "#",
  },
  {
    id: "gos",
    title: "Государственные проекты",
    description: "Новый Ташкент, Yangi Andijon и другие инициативы",
    category: "realty",
    accent: "dark",
    href: "#",
  },
  {
    id: "help",
    title: "Есть вопросы?",
    description: "Юридическая и консультационная помощь",
    category: "legal",
    accent: "neutral",
    href: "#",
  },
];

export const MOCK_DEVELOPERS: DeveloperOffer[] = [
  { id: "d1", title: "ЖК «Небесный»", description: "Премиум · 18 этажей", location: "Ташкент" },
  { id: "d2", title: "ЖК «Парк-Сити»", description: "Бизнес · 24 этажа", location: "Ташкент" },
  { id: "d3", title: "ЖК «Оазис»", description: "Комфорт · 16 этажей", location: "Самарканд" },
  { id: "d4", title: "ЖК «Централ»", description: "Премиум · 22 этажа", location: "Ташкент" },
  { id: "d5", title: "ЖК «Роял»", description: "Элит · 12 этажей", location: "Ташкент" },
];

/** Банки-партнёры верхнего ряда — «Предлагаемые эскроу по ипотеке» */
export const MOCK_BANKS: Partner[] = [
  { id: "sqb", name: "SQB" },
  { id: "nbu", name: "НБУ" },
  { id: "ipoteka", name: "Ипотека Банк" },
  { id: "asaka", name: "Асакабанк" },
  { id: "qqb", name: "QQB" },
];

/** Государственные/официальные партнёры нижнего ряда перед футером */
export const MOCK_PARTNERS: Partner[] = [
  { id: "gasn", name: "ГАСН" },
  { id: "kadastr", name: "Кадастр" },
  { id: "minstroy", name: "Минстрой" },
  { id: "e-imzo", name: "E-IMZO" },
  { id: "one-id", name: "ONE ID" },
  { id: "gov", name: "my.gov.uz" },
];

export const MOCK_STATS = [
  { label: "Объектов в реестре", value: "4 396" },
  { label: "Аккредитованных застройщиков", value: "1 400" },
  { label: "Действующих ДДУ", value: "1 400" },
  { label: "Эскроу-счетов открыто", value: "1 400" },
];

/** Данные для бирюзового bar-chart справа в блоке «Строительство в цифрах» */
export const MOCK_CHART = [
  { label: "Ташкент", value: 92 },
  { label: "Самарканд", value: 68 },
  { label: "Бухара", value: 54 },
  { label: "Фергана", value: 47 },
  { label: "Наманган", value: 42 },
  { label: "Нукус", value: 36 },
];
