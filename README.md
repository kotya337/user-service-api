# Сервис пользователей (Node.js + Express + TypeScript)

REST API для регистрации, авторизации и управления пользователями.

## Технологии

- Node.js
- Express
- TypeScript
- Prisma ORM + SQLite
- bcryptjs
- jsonwebtoken
- express-validator

## Структура проекта

```text
src/
  config/
  controllers/
  middlewares/
  repositories/
  routes/
  services/
  types/
  utils/
  validators/
prisma/
```

## Быстрый старт

1. Установите зависимости:

```bash
npm install
```

2. Проверьте `.env` (по умолчанию уже создан):

```env
DATABASE_URL="file:./dev.db"
PORT=3000
JWT_SECRET="super-secret-key-change-me"
JWT_EXPIRES_IN="1d"
```

3. Примените миграции и сгенерируйте Prisma Client:

```bash
npm run prisma:migrate -- --name init
npm run prisma:generate
```

4. Запустите проект:

```bash
npm run dev
```

Сервис будет доступен по адресу: `http://localhost:3000`

## Эндпоинты

### 1) Регистрация

`POST /auth/register`

Пример тела:

```json
{
  "fullName": "Иванов Иван Иванович",
  "birthDate": "1999-01-01",
  "email": "ivan@example.com",
  "password": "password123"
}
```

### 2) Авторизация

`POST /auth/login`

Пример тела:

```json
{
  "email": "ivan@example.com",
  "password": "password123"
}
```

### 3) Получить пользователя по ID

`GET /users/:id` (доступ: админ или сам пользователь)

### 4) Получить список пользователей

`GET /users` (доступ: только админ)

### 5) Блокировка пользователя

`PATCH /users/:id/block` (доступ: админ или сам пользователь)

## Авторизация

Для защищенных маршрутов используйте заголовок:

`Authorization: Bearer <JWT>`

## Ошибки API

- `400` — ошибка валидации или некорректные данные
- `401` — неавторизован
- `403` — недостаточно прав / пользователь заблокирован
- `404` — ресурс не найден
