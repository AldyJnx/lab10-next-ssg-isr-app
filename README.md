# Lab 10 — Next.js 16 (SSG / ISR / CSR)

Aplicación del Laboratorio 10 del curso **Desarrollo Web Avanzado** (TECSUP, 2026-1).
Demuestra el sistema de enrutamiento del **App Router** de Next.js 16 con tres estrategias de renderizado.

## Rutas

| Ruta | Estrategia | Justificación |
|---|---|---|
| `/` | SSG | Landing estática. |
| `/pokemon` | ISR (24 h) | Lista de los 151 Pokémon — datos casi inmutables, basta con revalidar 1 vez al día. |
| `/pokemon/[name]` | SSG + ISR (24 h) | `generateStaticParams` pre-renderiza los 151 detalles en build; ISR refresca si la API cambia. |
| `/rickandmorty` | SSG (`cache: "force-cache"`) | Catálogo completo cacheado en build. |
| `/rickandmorty/search` | CSR | Búsqueda en tiempo real con `useState` / `useEffect` y filtros `name`, `status`, `type`, `gender`. |
| `/rickandmorty/character/[id]` | SSG + ISR (10 días) | Pre-renderiza los primeros 20 en build; el resto se genera bajo demanda gracias a `dynamicParams = true` (default). |

## Stack

- Next.js 16.2 (App Router + Turbopack)
- React 19
- TypeScript
- Tailwind CSS v4
- `react-icons`

## Desarrollo

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

## Build de producción

```bash
npm run build
npm start
```

## Deploy en Vercel

1. Sube este proyecto a GitHub.
2. Importa el repo en [vercel.com/new](https://vercel.com/new).
3. Framework: **Next.js** (autodetectado). No requiere variables de entorno.
4. Deploy.
