# Weather App - Frontend

Esta aplicación muestra información del clima utilizando la API de WeatherAPI.com

## Configuración de Variables de Entorno

⚠️ **IMPORTANTE**: Por seguridad, la API key no está incluida en el repositorio.

### Pasos para configurar:

1. **Copia el archivo de ejemplo:**
   ```bash
   cp src/environments/environment.example.ts src/environments/environment.ts
   cp src/environments/environment.example.ts src/environments/environment.prod.ts
   ```

2. **Edita los archivos de environment:**
   - Abre `src/environments/environment.ts`
   - Abre `src/environments/environment.prod.ts`
   - Reemplaza `'TU_API_KEY_AQUI'` con tu API key real de WeatherAPI.com

### Obtener una API Key

Si necesitas obtener una API key:
1. Ve a https://www.weatherapi.com/
2. Regístrate para una cuenta gratuita
3. Copia tu API key desde tu dashboard

## Scripts Disponibles

- `npm start` - Inicia el servidor de desarrollo
- `npm run build` - Compila para producción
- `npm run build:dev` - Compila para desarrollo

## Arquitectura

La aplicación usa Angular con la arquitectura de Features. La API key se carga desde archivos de environment que están excluidos del control de versiones por seguridad.

### Estructura de Seguridad

- `environment.ts` - Variables de desarrollo (NO se sube al git)
- `environment.prod.ts` - Variables de producción (NO se sube al git)
- `environment.example.ts` - Plantilla para nuevos desarrolladores (SÍ se sube al git)

Los archivos de environment están configurados en `.gitignore` para proteger las credenciales.
