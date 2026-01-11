# Monorepo with Turborepo + PNPM

Монорепозиторий с микросервисной архитектурой.

## Структура проекта

```
monorepo/
├── apps/
│   └── web/                    # Vue 3 + TypeScript frontend
├── services/
│   ├── user-service/           # Express микросервис (порт 3001)
│   ├── product-service/        # Express микросервис (порт 3002)
│   └── order-service/          # Express микросервис (порт 3003)
├── packages/
│   └── shared/                 # Общие типы и утилиты
├── package.json
├── pnpm-workspace.yaml
└── turbo.json
```

## Технологии

- **Frontend:** Vue 3, TypeScript, Vite, Pinia, Vue Router
- **Backend:** Express, TypeScript
- **Инструменты:** Turborepo, PNPM workspaces

## Быстрый старт

```bash
# Установка зависимостей
pnpm install

# Запуск всех сервисов в режиме разработки
pnpm dev

# Сборка всех пакетов
pnpm build
```

## Сервисы

| Сервис          | Порт | Health Check                    |
|-----------------|------|--------------------------------|
| user-service    | 3001 | http://localhost:3001/health   |
| product-service | 3002 | http://localhost:3002/health   |
| order-service   | 3003 | http://localhost:3003/health   |
| web (frontend)  | 5173 | http://localhost:5173          |

## API Endpoints

### User Service (3001)
- `GET /health` - Health check
- `GET /api/users` - Список пользователей
- `GET /api/users/:id` - Пользователь по ID

### Product Service (3002)
- `GET /health` - Health check
- `GET /api/products` - Список продуктов
- `GET /api/products/:id` - Продукт по ID

### Order Service (3003)
- `GET /health` - Health check
- `GET /api/orders` - Список заказов
- `GET /api/orders/:id` - Заказ по ID
- `POST /api/orders` - Создать заказ

## Разработка отдельных пакетов

```bash
# Запуск только фронтенда
pnpm --filter @monorepo/web dev

# Запуск только user-service
pnpm --filter @monorepo/user-service dev

# Сборка shared пакета
pnpm --filter @monorepo/shared build
```
