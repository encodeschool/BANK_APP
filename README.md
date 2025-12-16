# 💳 Bank App – Full Stack Banking Application
![Bank App-Обложка](https://github.com/user-attachments/assets/39d93782-62a7-473d-993e-15a806e3107f)

Bank App — это full stack банковское приложение, реализованное с использованием Java Spring Boot для backend-части и React.js для frontend-части.
Проект демонстрирует базовые и продвинутые принципы построения банковских систем: работу с пользователями, счетами, транзакциями и безопасностью.

📺 Видео-разбор проекта доступен на нашем YouTube-канале: <br>
👉 https://www.youtube.com/watch?v=kCvhDoqXFfw

## 🏗 Архитектура проекта

Проект разделён на две основные части:
```bash
bank-app/
│
├── backend/      # Spring Boot приложение
└── frontend/     # React.js приложение
```
## 🔧 Backend (Spring Boot)

Backend реализован с использованием Java + Spring Boot и построен по классической многослойной архитектуре.

## 📦 Основные модули:

- User – пользователи системы

- Account – банковские счета

- Transaction – финансовые операции

Каждый модуль содержит:
```
controller/
repository/
service/
dto/
model/
```
## 🔐 Безопасность:

- JWT Authentication

- Spring Security

- Конфигурация безопасности находится в пакете:
```
config/
```
## 🛠 Используемые технологии:

- Java 17+

- Spring Boot

- Spring Security

- Spring Data JPA

- JWT (JSON Web Token)

- PostgreSQL

- Maven

## 🌐 Frontend (React.js)

Frontend реализован на React.js с модульной и масштабируемой структурой.

📁 Структура проекта:
```bash
src/
│
├── api/         # HTTP запросы к backend
├── assets/      # Статические ресурсы
├── components/  # Переиспользуемые компоненты
├── features/    # Бизнес-логика (accounts, users, transactions)
├── pages/       # Страницы приложения
├── store/       # Глобальное состояние (state management)
```
## 🛠 Используемые технологии:

- React.js

- JavaScript (ES6+)

- CSS / TailwindCSS (опционально)

- REST API

## ⚙️ Функциональность приложения

✅ Регистрация и авторизация пользователей <br>
✅ JWT-аутентификация<br>
✅ Создание и управление банковскими счетами<br>
✅ Проведение транзакций<br>
✅ Просмотр истории операций<br>
✅ Защищённый доступ к данным<br>

## 🚀 Как запустить проект
Backend:

1. Перейти в папку backend

2. Настроить application.yml или application.properties

3. Создать базу данных PostgreSQL

4. Запустить приложение
```bash
mvn spring-boot:run
```
## Frontend:

1. Перейти в папку frontend

2. Установить зависимости

3. Запустить проект
```bash
npm install
npm start
```
## 📌 Обучающий контент

Проект создавался в формате обучающего курса. <br>
Подробный видео-урок доступен здесь 👇<br>
🎥 https://www.youtube.com/watch?v=kCvhDoqXFfw

## 💡 Для кого этот проект

- Начинающих Java / Spring Boot разработчиков

- Frontend-разработчиков на React

- Full Stack разработчиков

- Тех, кто хочет понять основы финтех-приложений

- Для портфолио и практики

## 📬 Контакты и обратная связь

Если проект был полезен — ⭐️ поставь звезду репозиторию<br>
Вопросы и предложения приветствуются в Issues или комментариях под видео 😊
