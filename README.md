# Демонстрация упрощенной архитектуры FEATURE-SLICED DESIGN

```bash
src/
├── app/                       # Инфраструктурный слой приложения (providers, store)
│   ├── providers/             # Глобальные провайдеры
│   │   ├── redux.tsx          # Обёртка для ReduxProvider
│   │   ├── router.tsx         # Обёртка для BrowserRouter / Routes
│   │   └── theme.tsx          # ThemeProvider (ConfigProvider + state темы)
│   └── store.ts               # Redux store (combineReducers, middleware)
│
├── entities/                  # Слой бизнес-моделей (state + логика)
│   └── vehicle/
│       ├── vehicle.types.ts   # Типы и интерфейсы (Vehicle, VehicleStatus)
│       ├── vehicle.slice.ts   # Redux slice (state + reducers + actions)
│       ├── vehicle.selectors.ts # Селекторы для доступа к state
│       └── index.ts           # Barrel file для удобного импорта
│
├── features/                  # UI-фичи / пользовательская функциональность
│   └── vehicleFilter/
│       ├── VehicleFilter.tsx  # Компонент фильтрации машин
│       └── index.ts           # Barrel file
│
├── pages/                     # Страницы приложения
│   └── VehiclesPage.tsx       # Страница, которая собирает entities + features
│
├── shared/                    # Общие ресурсы проекта
│   ├── theme/                 # Данные темы (light/dark)
│   │   ├── lightTheme.ts      # Токены для светлой темы
│   │   └── darkTheme.ts       # Токены для тёмной темы
│   └── styles/                # SCSS стили
│       ├── _variables.scss    # Локальные переменные SCSS (padding, margin)
│       └── globals.scss       # Общие стили для приложения
│
└── main.tsx                   # Точка входа приложения
```
