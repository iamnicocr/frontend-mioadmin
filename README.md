# NextJS MIO Frontend

Frontend funcional del sistema administrativo MIO, construido con Next.js App Router, TypeScript y Tailwind CSS.

## Requisitos

- Node.js 20+
- Backend NestJS MIO corriendo en `http://13.59.51.80:3001/`

## Variables de entorno

Copia el archivo:

```bash
cp .env.example .env.local
```

## Ejecutar

```bash
npm install
npm run dev
```

Frontend:

```text
http://13.59.51.80:3001/
```

## Importante

El frontend usa un proxy interno en `src/app/api/[...path]/route.ts` para reenviar todas las llamadas a:

- `/api/employees`
- `/api/stops`
- `/api/routes`
- `/api/schedules`

hacia el backend NestJS configurado en `BACKEND_URL`.
