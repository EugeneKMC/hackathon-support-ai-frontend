# hackathon-support-ai-frontend

Next.js frontend for the Hackathon Support AI. Bootstrapped from the conventions of the team's `kmc-careers-v3-next` project: same 3-layer component architecture, same forms stack (react-hook-form + Zod), and the same typed `fetchApi` integration method — but with a neutral theme and **no auth wired into the fetchers**.

## Stack

- **Next.js 16 App Router**, React 19, TypeScript (strict), Tailwind v4.
- Tailwind config lives in `src/app/globals.css` (`@theme inline`). **There is no `tailwind.config.*`.**
- Path alias `@/*` → `src/*`.
- **React Query** = client-side data cache. **react-hook-form + Zod** = forms.
- Package manager is **pnpm**.

## Specialized agents (use them)

Two project agents encode the house rules. Route work to them:

- **`frontend-dev`** — pages, feature surfaces, UI components, forms. Owns the 3-layer pattern, feature-folder discipline, loading/empty states, responsive design, toast-on-mutation. See `.claude/agents/frontend-dev.md`.
- **`api-integrator`** — all API integration: `fetchApi` helpers, server/client fetch, React Query hooks/mutations, response types. See `.claude/agents/api-integrator.md`.

`frontend-dev` defers all fetch/mutation authoring to `api-integrator`; `api-integrator` never authors UI.

## Architecture quick reference

### Components — 3 layers, never collapsed
1. `src/components/shad-ui/` — raw shadcn primitives, `Shad`-prefixed (`ShadInput`, `ShadButton`). Vendored; don't edit.
2. `src/components/ui/` — project wrappers (label/error/defaults baked in). Import `Button` from `@/components/ui/button`.
3. `src/components/ui/form/` — react-hook-form `Controller` wrappers (`FormInput`, `FormSelect`, `FormDatePicker`, …). A layer-3 component imports its visual from layer 2, never layer 1.

### Forms
- `<Form formReturn={useForm(...)} name="..." onSubmit={...}>` from `@/components/ui/form` provides the RHF context.
- Inside a form, use only layer-3 `ui/form/*` wrappers — never raw shadcn or layer-2 inputs.
- Zod schemas live in `src/features/<module>/schemas/`, wired via `zodResolver`.
- See `src/features/example/` for a working reference.

### API
- `src/api/fetch-api.ts` — base wrapper. Base URL from `NEXT_PUBLIC_API_BASE_URL`. No token logic.
- `src/api/server/server-fetch.ts` / `src/api/client/client-fetch.ts` — server/client entry points.
- Response shapes in `src/types/` (reuse `BaseResponse` / `PaginatedResponse` / `ErrorResponse` from `src/types/generic.ts`).
- React Query query keys are namespaced arrays; mutations invalidate keys and toast on success/error.

## Conventions

- **Server Component by default.** Add `"use client"` only when state/effects/handlers/browser APIs/React Query/RHF are needed, and push it to the lowest level.
- **One component per file.** No inline config — move arrays/maps to `config/`.
- **Tokens, not hex.** Use the tokens in `globals.css` (`bg-primary`, `text-foreground`, `text-foreground-200/-300`, `border-border`, …).
- **Default Tailwind spacing scale, not arbitrary values.** Scale number = pixels ÷ 4 (8px → `p-2`, 12px → `p-3`, 16px → `p-4`). Never write `p-[12px]` when `p-3` exists; round to the nearest scale step instead of `[...]`.
- **One font only (Inter).** Never use `font-mono` or introduce a second font family.
- **Table cells: uniform text size.** Every plain-**text** body cell in a table uses the same font size (`text-sm`). Only cells whose content is a **component** (badge, pill, avatar, button) may use a smaller size. Don't mix `text-xs` and `text-sm` across text columns.
- **Toast every write** (POST/PUT/PATCH/DELETE) from inside the mutation hook.
- **Mobile-first responsive** on every surface.

## Verification gate

- `pnpm exec tsc --noEmit` — no new TS errors.
- `pnpm exec next lint` — no new lint errors.
- No test runner exists — don't add one.

## Env

Copy `.env.example` → `.env.local` and set `NEXT_PUBLIC_API_BASE_URL`.

<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->
