# Gestor de tareas

Proyecto Integrador M4. SPA para gestionar tareas diarias, con React + TypeScript,
Firebase (Auth + Firestore), AWS SES mediante Vercel Functions y deploy en Vercel.

## Instalación

```bash
npm install
cp .env.example .env   # completar con tus credenciales
npm run dev
```

## Scripts

| Script          | Qué hace                         |
| --------------- | -------------------------------- |
| `npm run dev`   | Servidor de desarrollo           |
| `npm run build` | Chequeo de tipos y build         |
| `npm run test`  | Tests con Vitest                 |
| `npm run lint`  | Análisis estático con oxlint     |

## Estructura

- `src/pages` vistas · `src/components` UI · `src/features` lógica por dominio
- `src/services` integraciones externas · `src/routes` router y rutas protegidas
- `src/hooks` · `src/types` · `src/utils`
- `api/` Vercel Functions (la consigna sugiere `functions/`, pero Vercel detecta `api/`)
- `tests/` tests unitarios y de componentes
