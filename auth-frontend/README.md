# Auth Frontend — Angular 17

Frontend Angular para o `AuthController` Spring Boot.

## Pré-requisitos

- Node.js 18+
- Angular CLI: `npm install -g @angular/cli`

## Instalação

```bash
npm install
ng serve
```

Acesse `http://localhost:4200`

## Estrutura do projeto

```
src/
├── app/
│   ├── core/
│   │   ├── guards/
│   │   │   └── auth.guard.ts          # authGuard + guestGuard
│   │   ├── interceptors/
│   │   │   └── jwt.interceptor.ts     # Injeta Bearer token + refresh automático no 401
│   │   ├── models/
│   │   │   └── auth.model.ts          # Interfaces: LoginRequest, LoginResponse, User...
│   │   └── services/
│   │       └── auth.service.ts        # Chama os 4 endpoints do AuthController
│   ├── features/
│   │   ├── auth/
│   │   │   ├── login/                 # POST /auth/login
│   │   │   └── register/              # POST /auth/register
│   │   └── dashboard/                 # POST /auth/refresh + POST /auth/logout
│   ├── app.component.ts
│   ├── app.config.ts                  # provideRouter + provideHttpClient + jwtInterceptor
│   └── app.routes.ts                  # Lazy loading + authGuard + guestGuard
└── environments/
    ├── environment.ts                 # apiUrl: http://localhost:8080
    └── environment.prod.ts
```

## Endpoints integrados

| Método | Endpoint            | Onde é chamado            |
|--------|---------------------|---------------------------|
| POST   | `/auth/register`    | `RegisterComponent`       |
| POST   | `/auth/login`       | `LoginComponent`          |
| POST   | `/auth/refresh`     | `DashboardComponent` + interceptor (auto no 401) |
| POST   | `/auth/logout`      | `DashboardComponent`      |

## Configuração da API

Edite `src/environments/environment.ts`:

```ts
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8080' // URL do seu backend Spring Boot
};
```

## CORS no backend

Certifique-se que o Spring Boot permite requisições de `http://localhost:4200`:

```java
@CrossOrigin(origins = "http://localhost:4200")
```
