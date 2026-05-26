# IT PWA Fullstack

## Описание
Демо-проект “лендинг IT-курса” (PWA + SEO) и backend Express API с подключенной PostgreSQL базой данных. В приложении есть авторизация JWT и RBAC: роли `user` и `admin`, а админ может получать список пользователей.

## Стек технологий
- Frontend: React (Next.js)
- Backend: Node.js, Express
- База данных: PostgreSQL
- Авторизация: JWT + RBAC
- Контейнеризация: Docker, Docker Compose

## Запуск проекта
### Требования
- Docker
- Docker Compose

### Шаги
1. Клонировать репозиторий: `git clone <url>`
2. Скопировать файл переменных окружения: `cp .env.example .env`
3. Запустить все сервисы: `docker compose up --build`
4. Открыть в браузере: http://localhost:3000

## Переменные окружения
Описание всех переменных из `.env.example`:
- `POSTGRES_DB` — имя БД PostgreSQL
- `POSTGRES_USER` — пользователь БД
- `POSTGRES_PASSWORD` — пароль БД
- `DATABASE_URL` — строка подключения Prisma/Express
- `JWT_SECRET` — секрет для подписи JWT
- `JWT_EXPIRES_IN` — срок жизни JWT (например, `1h`)
- `CORS_ORIGIN` — разрешенный origin для запросов из браузера (например, `http://localhost:3000`)
- `BCRYPT_SALT_ROUNDS` — количество раундов bcrypt для хэширования пароля
- `ADMIN_EMAIL` — email админ-аккаунта для seed при старте backend
- `ADMIN_PASSWORD` — пароль админ-аккаунта для seed при старте backend
- `NEXT_PUBLIC_BACKEND_URL` — URL backend API, используемый в браузере
- `NEXT_PUBLIC_BASE_URL` — базовый URL для canonical-меток

## Запуск тестов
Вариант 1: обычный запуск:
`npm test`

Вариант 2: запуск с покрытием:
`npm run test:coverage`

Перед тестами убедитесь, что переменные из `.env` заданы и доступна PostgreSQL (например, через `docker compose up -d db` или через поднятый compose-стек).

