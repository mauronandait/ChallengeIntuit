# Documentación del Proyecto

## Backend: API de Clientes

### Descripción
La API de Clientes es un servicio RESTful desarrollado en .NET8 que permite gestionar una tabla de clientes. Proporciona operaciones CRUD (Crear, Leer, Actualizar) y funcionalidades de búsqueda. La API está diseñada para interactuar con una base de datos relacional y utiliza Entity Framework Core para la gestión de datos.

---

### Endpoints Disponibles

#### 1. Obtener Todos los Clientes
**Método:** `GET` 
**URL:** `/api/clients` 
**Descripción:** Devuelve una lista de todos los clientes registrados. 
**Respuesta:** 
- `200 OK`: Lista de clientes en formato JSON.

---

#### 2. Obtener Cliente por ID
**Método:** `GET` 
**URL:** `/api/clients/{id}` 
**Descripción:** Devuelve los datos de un cliente específico según su ID. 
**Parámetros:** 
- `id` (int): ID del cliente. 
**Respuesta:** 
- `200 OK`: Datos del cliente. 
- `404 Not Found`: Cliente no encontrado.

---

#### 3. Buscar Clientes por Nombre
**Método:** `GET` 
**URL:** `/api/clients/search` 
**Descripción:** Busca clientes cuyo nombre o apellido coincida parcialmente con el parámetro proporcionado. 
**Parámetros:** 
- `name` (string): Nombre o parte del nombre del cliente. 
**Respuesta:** 
- `200 OK`: Lista de clientes coincidentes. 
- `400 Bad Request`: Si el parámetro `name` está vacío.

---

#### 4. Crear un Nuevo Cliente
**Método:** `POST` 
**URL:** `/api/clients` 
**Descripción:** Crea un nuevo cliente en la base de datos. 
**Cuerpo de la Solicitud:** 
```json
{
 "id":1,
 "firstName": "Juan",
 "lastName": "Pérez",
 "birthDate": "1990-05-12",
 "cuit": "20123456789",
 "address": "Calle Falsa123",
 "mobilePhone": "+5491112345678",
 "email": "juan.perez@example.com"
}
```
**Respuesta:** 
- `201 Created`: Cliente creado exitosamente. 
- `400 Bad Request`: Si los datos son inválidos o el CUIT ya existe.

---

#### 5. Actualizar un Cliente
**Método:** `PUT` 
**URL:** `/api/clients/{id}` 
**Descripción:** Actualiza los datos de un cliente existente. 
**Parámetros:** 
- `id` (int): ID del cliente. 
**Cuerpo de la Solicitud:** Igual al del endpoint de creación. 
**Respuesta:** 
- `200 OK`: Cliente actualizado exitosamente. 
- `404 Not Found`: Cliente no encontrado. 
- `400 Bad Request`: Si los datos son inválidos o el CUIT ya existe.

---

### Validaciones

- **Campos Obligatorios:** 
 - `FirstName`, `LastName`, `Cuit`, `MobilePhone`, `Email`.
- **Formato de CUIT:** Debe ser válido (11 dígitos, opcionalmente con guiones). 
- **Formato de Email:** Debe ser un email válido. 
- **Fecha de Nacimiento:** No puede ser nula y debe ser una fecha válida.

---

### Arquitectura

#### Capas Principales
1. **API (Clients.Api):** 
 - Controladores que exponen los endpoints.
 - Configuración de servicios como Swagger y Serilog.

2. **Aplicación (Clients.Application):** 
 - Servicios de negocio (`ClientService`).
 - Validaciones (`ClientDtoValidator`).
 - DTOs y mapeos (`ClientDto`, `ClientProfile`).

3. **Dominio (Clients.Domain):** 
 - Entidades principales (`Client`).

4. **Infraestructura (Clients.Infrastructure):** 
 - Repositorios (`ClientRepository`).
 - Contexto de base de datos (`AppDbContext`).

---

### Configuración

#### Base de Datos
- Motor: SQL Server.
- Configuración de conexión: En el archivo `appsettings.json` bajo la clave `ConnectionStrings:SqlServer`.

#### Migraciones
Las migraciones pendientes se aplican automáticamente al iniciar la aplicación.

---

### Herramientas Adicionales

- **Swagger:** Documentación interactiva disponible en `/swagger` (solo en desarrollo). 
- **Serilog:** Registro de logs en consola. 
- **AutoMapper:** Mapeo entre entidades y DTOs. 
- **FluentValidation:** Validación de datos de entrada.

---

### Ejemplo de Uso con Postman

1. **Obtener todos los clientes:**
 - Método: `GET`
 - URL: `https://localhost:5001/api/clients`

2. **Crear un cliente:**
 - Método: `POST`
 - URL: `https://localhost:5001/api/clients`
 - Cuerpo: Ver ejemplo en el endpoint correspondiente.
