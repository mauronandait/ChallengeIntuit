# Challenge Intuit - FullStack

## Contenido de cada solución

### 1) Frontend: intuit-frontend (Angular 19)

- **Stack**: Angular 19, TypeScript, RxJS.
- **Funcionalidad**: App de clima que consume `WeatherAPI.com` para:
  - Búsqueda de ciudades.
  - Datos del día actual: temperatura máxima/mínima, humedad, probabilidad de lluvia.
  - Pronóstico para los próximos 5 días.
- **Estructura**:
  - `src/app/features/weather`: componentes y lógica del feature de clima.
  - `src/app/core`: servicios (`services`), modelos (`models`) y utilidades (`utils`).
  - `src/environments`: manejo de variables de entorno (ver configuración más abajo).
- **Seguridad/Configuración**:
  - La API key no está en el repo. Copiar `environment.example.ts` a `environment.ts` y `environment.prod.ts` y setear `apiKey`.
  - Archivos de environment ignorados por git.
- **Cómo ejecutar**:
  - Desde `intuit-frontend/`: `npm install` y `npm start`.
  - Scripts: `npm run build`, `npm run build:dev`.
- **Documentación específica**: ver [README.md](intuit-frontend/README.md)

---

### 2) Backend: intuit-backend (API de Clientes .NET 8)

- **Stack**: .NET 8 Web API, Entity Framework Core, AutoMapper, FluentValidation, Serilog, Swagger.
- **Funcionalidad**: ABM de Clientes con endpoints para `GetAll`, `GetById`, `Search`, `Insert`, `Update`.
- **Arquitectura por capas**:
  - `Clients.Api`: controladores, configuración (Swagger/Serilog).
  - `Clients.Application`: servicios de negocio, validaciones, DTOs y mapeos.
  - `Clients.Domain`: entidades de dominio (`Client`).
  - `Clients.Infrastructure`: repositorio, `AppDbContext`, migraciones.
- **Base de datos**:
  - Relacional (SQL Server por defecto). ConnectionString en `Clients.Api/appsettings.json`.
  - Migraciones EF Core incluidas y aplicadas al iniciar.
- **Cómo ejecutar**:
  - Desde `intuit-backend/Clients.Api`: `dotnet restore` y `dotnet run`.
  - Swagger disponible en `/swagger` en desarrollo.
- **Documentación específica**: ver [README.md](intuit-backend/README.md)
