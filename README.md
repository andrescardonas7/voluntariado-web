# Voluntariado Web — Cartago

Landing para inscripción de voluntarios de campaña: contenido informativo y formulario embebido de Typeform.

## Requisitos

- [Node.js](https://nodejs.org/) 20+
- [pnpm](https://pnpm.io/) 9 (`packageManager` en `package.json`)

## Desarrollo local

```bash
pnpm install
pnpm dev
```

Abre la URL que muestra Vite (por defecto `http://localhost:5173`).

## Scripts

| Comando | Descripción |
| --- | --- |
| `pnpm dev` | Servidor de desarrollo |
| `pnpm build` | Typecheck + build de producción en `dist/` |
| `pnpm preview` | Sirve el build local |
| `pnpm typecheck` | Solo comprobación TypeScript |

## Configuración

- **Typeform:** ID del embed en `src/config.ts` (`TYPEFORM_LIVE_ID`).
- **Textos y roles:** mismos valores en `src/config.ts` y copy de referencia en `docs/contenido-campana.md`.
- **Imagen del hero:** `public/ivan.jpg`.

No hay variables de entorno obligatorias para el build estático.

## Despliegue en Vercel

1. Sube el repo a GitHub.
2. En [Vercel](https://vercel.com), **Add New Project** e importa el repositorio.
3. Vercel detecta Vite; confirma:
   - **Install Command:** `pnpm install`
   - **Build Command:** `pnpm build`
   - **Output Directory:** `dist`
4. Deploy. Los previews se generan en cada push a ramas que no sean producción.

También puedes desplegar desde CLI (con [Vercel CLI](https://vercel.com/docs/cli) instalada y sesión iniciada):

```bash
pnpm build
vercel          # preview
vercel --prod   # producción
```

## Estructura

```
public/          Assets estáticos (favicon, imagen hero)
src/
  components/    Secciones de la landing
  config.ts      Textos, roles e ID de Typeform
  App.tsx        Composición de la página
docs/            Copy de referencia (no se sirve en producción)
```
