---
name: ds-foundations
description: Referencia do Design System — tokens, tipografia, cores, espacamento, border-radius e modo escuro. Atualizado pelo agente DesignOps.
---

# Design System Foundations

> Referencia viva dos tokens e foundations do Design System.
> Ultima atualizacao: 2026-06-18 — tokens oklch aplicados em `app/globals.css`.

## Stack base

- **shadcn/ui** (style: base-nova) + **Base UI (@base-ui/react)** + **Tailwind CSS v4**
- Config: `components.json` na raiz do projeto
- Tokens: CSS variables em `app/globals.css`
- Helper: `cn()` em `lib/utils.ts` (clsx + tailwind-merge)

## Tipografia

| Token CSS | Valor | Uso |
|-----------|-------|-----|
| `--font-geist-sans` | Geist (Google Fonts, next/font) | Texto geral (`font-sans`) |
| `--font-geist-mono` | Geist Mono (Google Fonts, next/font) | Codigo (`font-mono`) |

Fontes carregadas em `app/layout.tsx` via `next/font/google`. As variaveis CSS sao injetadas no `<html>` como `className`.

## Paleta de cores — tokens semanticos

Todos os valores estao em `app/globals.css`. Formato: oklch (padrao shadcn/ui + Tailwind v4).

### Light mode (`:root`)

| Token | Valor oklch | Descricao |
|-------|-------------|-----------|
| `--background` | `oklch(1 0 0)` | Fundo da pagina |
| `--foreground` | `oklch(0.145 0 0)` | Texto principal |
| `--card` | `oklch(1 0 0)` | Fundo de card |
| `--card-foreground` | `oklch(0.145 0 0)` | Texto em card |
| `--popover` | `oklch(1 0 0)` | Fundo de popover/dropdown |
| `--popover-foreground` | `oklch(0.145 0 0)` | Texto em popover |
| `--primary` | `oklch(0.205 0 0)` | Cor de acao principal |
| `--primary-foreground` | `oklch(0.985 0 0)` | Texto sobre primary |
| `--secondary` | `oklch(0.97 0 0)` | Cor secundaria |
| `--secondary-foreground` | `oklch(0.205 0 0)` | Texto sobre secondary |
| `--muted` | `oklch(0.97 0 0)` | Fundo sutil/desabilitado |
| `--muted-foreground` | `oklch(0.556 0 0)` | Texto de suporte/placeholder |
| `--accent` | `oklch(0.97 0 0)` | Destaque hover/foco |
| `--accent-foreground` | `oklch(0.205 0 0)` | Texto sobre accent |
| `--destructive` | `oklch(0.577 0.245 27.325)` | Erro/acao destrutiva (vermelho) |
| `--destructive-foreground` | `oklch(0.985 0 0)` | Texto sobre destructive |
| `--border` | `oklch(0.922 0 0)` | Bordas gerais |
| `--input` | `oklch(0.922 0 0)` | Borda de inputs |
| `--ring` | `oklch(0.708 0 0)` | Focus ring |

### Dark mode (`.dark`)

| Token | Valor oklch |
|-------|-------------|
| `--background` | `oklch(0.145 0 0)` |
| `--foreground` | `oklch(0.985 0 0)` |
| `--card` | `oklch(0.205 0 0)` |
| `--card-foreground` | `oklch(0.985 0 0)` |
| `--popover` | `oklch(0.205 0 0)` |
| `--popover-foreground` | `oklch(0.985 0 0)` |
| `--primary` | `oklch(0.922 0 0)` |
| `--primary-foreground` | `oklch(0.205 0 0)` |
| `--secondary` | `oklch(0.269 0 0)` |
| `--secondary-foreground` | `oklch(0.985 0 0)` |
| `--muted` | `oklch(0.269 0 0)` |
| `--muted-foreground` | `oklch(0.708 0 0)` |
| `--accent` | `oklch(0.269 0 0)` |
| `--accent-foreground` | `oklch(0.985 0 0)` |
| `--destructive` | `oklch(0.704 0.191 22.216)` |
| `--destructive-foreground` | `oklch(0.985 0 0)` |
| `--border` | `oklch(1 0 0 / 10%)` |
| `--input` | `oklch(1 0 0 / 15%)` |
| `--ring` | `oklch(0.556 0 0)` |

### Tokens de chart

Usados pelo componente `Chart` (Recharts). Configurados via `ChartConfig`, mas os defaults sao:

| Token | Light | Dark |
|-------|-------|------|
| `--chart-1` | `oklch(0.646 0.222 41.116)` | `oklch(0.488 0.243 264.376)` |
| `--chart-2` | `oklch(0.6 0.118 184.704)` | `oklch(0.696 0.17 162.48)` |
| `--chart-3` | `oklch(0.398 0.07 227.392)` | `oklch(0.769 0.188 70.08)` |
| `--chart-4` | `oklch(0.828 0.189 84.429)` | `oklch(0.627 0.265 303.9)` |
| `--chart-5` | `oklch(0.769 0.188 70.08)` | `oklch(0.645 0.246 16.439)` |

### Tokens de sidebar

Usados pelo componente `Sidebar`. Mapeiam para os mesmos valores semanticos.

| Token | Light | Dark |
|-------|-------|------|
| `--sidebar` | `oklch(0.985 0 0)` | `oklch(0.205 0 0)` |
| `--sidebar-foreground` | `oklch(0.145 0 0)` | `oklch(0.985 0 0)` |
| `--sidebar-primary` | `oklch(0.205 0 0)` | `oklch(0.488 0.243 264.376)` |
| `--sidebar-primary-foreground` | `oklch(0.985 0 0)` | `oklch(0.985 0 0)` |
| `--sidebar-accent` | `oklch(0.97 0 0)` | `oklch(0.269 0 0)` |
| `--sidebar-accent-foreground` | `oklch(0.205 0 0)` | `oklch(0.985 0 0)` |
| `--sidebar-border` | `oklch(0.922 0 0)` | `oklch(1 0 0 / 10%)` |
| `--sidebar-ring` | `oklch(0.708 0 0)` | `oklch(0.556 0 0)` |

## Border Radius

| Token CSS | Valor | Referencia Tailwind |
|-----------|-------|---------------------|
| `--radius` | `0.625rem` (10px) | base |
| `--radius-sm` | `calc(var(--radius) - 4px)` = 6px | `rounded-sm` |
| `--radius-md` | `calc(var(--radius) - 2px)` = 8px | `rounded-md` |
| `--radius-lg` | `var(--radius)` = 10px | `rounded-lg` |
| `--radius-xl` | `calc(var(--radius) + 4px)` = 14px | `rounded-xl` |

## Espacamento

Scale padrao do Tailwind CSS v4 (base 4px = 1 unidade). Sem customizacoes.

## Modo escuro

- Ativado pela classe `.dark` no elemento `<html>` (padrao shadcn/ui)
- Variante Tailwind: `@custom-variant dark (&:is(.dark *))` — declarada em `app/globals.css`
- NAO usa `prefers-color-scheme` — toggle controlado via JS/estado da aplicacao

## Mapeamento no Tailwind (`@theme inline`)

Os tokens CSS sao mapeados para utilitarios Tailwind via `@theme inline` em `app/globals.css`:
- `--color-*` — disponibiliza como `bg-background`, `text-foreground`, `border-border`, etc.
- `--font-*` — disponibiliza como `font-sans`, `font-mono`
- `--radius-*` — disponibiliza como `rounded-sm`, `rounded-md`, `rounded-lg`, `rounded-xl`

## Para alterar tokens

Use `/ds-manage update-tokens` — nunca edite `app/globals.css` diretamente sem passar pelo DesignOps.

## Base color configurada

`baseColor: neutral` — paleta neutra (cinzas), sem tom de cor dominante no light mode.
