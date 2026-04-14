# ecrow · UY-JOY Home

Production-ready React-реализация главного экрана UY-JOY (node `4:465` в Figma).

## Стек

- **Vite 5** + **React 18** + **TypeScript** (strict)
- **Tailwind CSS** (дизайн-токены в `tailwind.config.js` + `src/shared/theme/colors.ts`)
- **Ant Design 5** (тема кастомизирована в `shared/theme/antd-theme.ts`)
- **TanStack Query** — слой данных (готов к API-интеграции)
- **React Router v6** — роутинг с lazy-loading
- **lucide-react** — иконки
- **SCSS** — глобальные стили (`shared/styles/global.scss`)

## Установка

```bash
cd D:\Sherzod\1My_Project\react\ecrow
npm install
cp .env.example .env
npm run dev
```

Сервер стартует на http://localhost:5173.

## Структура (FSD-lite)

```
src/
├── app/
│   ├── providers/AppProviders.tsx   # QueryClient + AntD ConfigProvider
│   └── router/index.tsx             # lazy-роуты
├── pages/
│   └── home/
│       ├── HomePage.tsx             # оркестратор виджетов
│       └── hooks/useHomeData.ts     # useQuery + mock
├── widgets/
│   ├── header/                      # TopUtilityBar + MainNav
│   ├── hero-banner/                 # "Новый Ташкент" + search
│   ├── useful-services/             # 5 карточек "Полезные сервисы"
│   ├── top-offers/                  # Застройщики
│   ├── partners/                    # Банки-партнёры
│   ├── about/                       # Про платформу + чеклист
│   ├── stats/                       # Строительство в цифрах
│   └── footer/                      # 3 колонки + контакты
├── entities/
│   ├── service/model.ts
│   ├── developer/model.ts
│   └── partner/model.ts
└── shared/
    ├── ui/card, chip, section-title
    ├── constants/mocks.ts
    ├── theme/colors.ts + antd-theme.ts
    └── styles/global.scss
```

## Дизайн-токены

Все цвета, шрифт Geologica, тени и радиусы собраны из Figma-системы Uy-joy
и подключены через Tailwind + ant-design theme:

| Токен              | Значение  |
| ------------------ | --------- |
| `brand`            | `#0854E5` |
| `brand.dark`       | `#2957A5` |
| `brand.light`      | `#00B0F0` |
| `ink.900` / text   | `#222222` |
| `ink.500`          | `#9F9F9F` |
| `surface.line`     | `#DEE5ED` |
| `surface.muted`    | `#F8F8F8` |
| `success`          | `#00C8B3` |
| `danger`           | `#FF383C` |
| shadow `card`      | `0 1 3 -1` + `0 4 16 -2` (Drop Shadow/400) |
| radius `pill`      | `9999px`  |
| content max-width  | `1578px`  |
| content gutter     | `171px` → `40px` (xl) → `20px` (md) |

## Куда добавлять код

- **Новая страница** → `src/pages/<name>/index.tsx` + регистрация в `src/app/router/index.tsx`.
- **Новый переиспользуемый блок** (используется в 2+ страницах) → `src/shared/ui/<name>/`.
- **Новый бизнес-блок** → `src/widgets/<name>/`.
- **Новый тип доменной модели** → `src/entities/<name>/model.ts`.
- **API-хук** → `src/pages/<page>/hooks/` или `src/shared/hooks/` если глобальный.
- **Mock-данные** → `src/shared/constants/mocks.ts` (на время отсутствия API).

## Замена mock на реальный API

Откройте `src/pages/home/hooks/useHomeData.ts` и замените `fetchHome()`
на fetch к вашему backend — сигнатура `HomePayload` остаётся без изменений.

```ts
async function fetchHome(): Promise<HomePayload> {
  const res = await fetch(`${import.meta.env.VITE_API_URL}/home`);
  if (!res.ok) throw new Error("home fetch failed");
  return res.json();
}
```

## Скрипты

| Команда           | Описание                               |
| ----------------- | -------------------------------------- |
| `npm run dev`     | Vite dev-server с hot reload           |
| `npm run build`   | Продакшн-билд (`tsc -b && vite build`) |
| `npm run preview` | Превью собранной сборки                |
| `npm run lint`    | ESLint по всему проекту                |

## Дальше

- **Подключите реальные изображения для pixel-perfect макета.** См. полный
  список в `src/shared/assets/images/ASSETS.md` — 20 файлов, экспортируются
  из Figma node `4:465`. Инструкция по экспорту и подмене — в том же файле.
- Добавить `ErrorBoundary` вокруг каждого виджета (см. п. 15 инструкции).
- Вынести в `shared/i18n/` переводы (текущие строки пока захардкожены на русском).
