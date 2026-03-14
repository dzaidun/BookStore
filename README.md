# BookStore - Fullstack CRUD Book Management

![ASP.NET Core](https://img.shields.io/badge/ASP.NET%20Core-10.0-512BD4?style=for-the-badge&logo=dotnet&logoColor=white)
![Entity Framework](https://img.shields.io/badge/Entity%20Framework-10.0-512BD4?style=for-the-badge&logo=dotnet&logoColor=white)
![SQL Server](https://img.shields.io/badge/SQL%20Server-CC2927?style=for-the-badge&logo=microsoft-sql-server&logoColor=white)
![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)
![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/vite-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white)

BookStore is a fullstack educational project where the primary goal is to practice building a **simple Clean Architecture** implementation. The app uses a books CRUD domain as a practical case to train layer separation (Domain, Application, Infrastructure, WebAPI), dependency direction, and API-driven frontend integration.

## About This Project

This project is intentionally focused on learning, not on production complexity.

- **Main focus:** practicing a simple Clean Architecture from scratch.
- **Why books CRUD:** a small and clear domain that keeps attention on architecture decisions.
- **What is practiced:** layer boundaries, repository abstractions, handlers/use-cases, EF Core infrastructure, and WebAPI composition.
- **Frontend role:** consume backend endpoints and validate the architecture with a real client.

## Key Features

- **Books CRUD:** Create, read, update, and delete books.
- **Clean Architecture Style:** Domain, Application, Infrastructure, and WebAPI separation.
- **Entity Framework Core:** SQL Server integration with migrations.
- **Swagger / OpenAPI:** Built-in API documentation in development.
- **React Frontend:** Type-safe UI built with React + TypeScript + Vite.
- **CORS Setup:** Frontend communication configured for local development.

## Tech Stack

### Backend
- **ASP.NET Core 10.0** - Web API framework
- **C# / .NET 10** - Backend platform
- **Entity Framework Core 10** - ORM and migrations
- **SQL Server (LocalDB)** - Database
- **Swagger / OpenAPI** - API exploration and testing

### Frontend
- **React 19** - UI library
- **TypeScript** - Type-safe frontend code
- **Vite 7** - Fast dev server and build tool
- **Tailwind CSS 4** - Utility-first styling
- **shadcn/ui + Radix UI** - Reusable UI components

## Project Structure

```text
BookStore/
├── backend/
│   └── BookStore/
│       ├── BookStore.Domain/           # Entities and contracts
│       ├── BookStore.Application/      # DTOs and use-case handlers
│       ├── BookStore.Infrastructure/   # EF Core DbContext, repositories, migrations
│       ├── BookStore.WebAPI/           # Controllers, DI, API startup
│       └── BookStore.slnx
└── frontend/
    └── bookstore-frontend/             # React + TypeScript client app
```

## Local Setup

### Prerequisites
- .NET 10 SDK
- SQL Server LocalDB (or SQL Server instance)
- Node.js 18+ and npm

### 1. Clone and enter project

```bash
git clone https://github.com/dzaidun/BookStore.git
cd BookStore
```

### 2. Backend setup

```bash
cd backend/BookStore
dotnet restore
dotnet ef database update --project BookStore.Infrastructure --startup-project BookStore.WebAPI
dotnet run --project BookStore.WebAPI
```

Backend URLs in development:
- `https://localhost:7075`
- `http://localhost:5248`

Swagger UI:
- `https://localhost:7075/swagger`

### 3. Frontend setup

Open a second terminal:

```bash
cd frontend/bookstore-frontend
npm install
npm run dev
```

Frontend URL:
- `http://localhost:5173`

## API Endpoints

Base route:
- `https://localhost:7075/api/Books`

Available endpoints:
- `GET /api/Books` - Get all books
- `GET /api/Books/{id}` - Get book by id
- `POST /api/Books` - Create book
- `PUT /api/Books/{id}` - Update book
- `DELETE /api/Books/{id}` - Delete book

## Configuration Notes

- Database connection string is configured in `backend/BookStore/BookStore.WebAPI/appsettings.json` under `ConnectionStrings:DefaultConnection`.
- Frontend API base URL is configured in `frontend/bookstore-frontend/src/api/booksApi.ts`.
- CORS policy currently allows `http://localhost:5173`.

## Author

**Denys Zaidun**
- GitHub: [dzaidun](https://github.com/dzaidun)