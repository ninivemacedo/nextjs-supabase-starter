# Memoria — DesignOps Agent

Componentes instalados, decisoes de tokens e padroes de compliance para este projeto.

## Historico de instalacoes

### 2026-06-18 — Instalacao completa do catalogo shadcn/ui

- **Comando:** `npx shadcn@latest add --all --overwrite --yes`
- **Style:** `base-nova`
- **Total:** 55 componentes instalados em `components/ui/`
- **Hook extra:** `hooks/use-mobile.ts` (criado como dependencia do sidebar)
- **Justificativa:** setup inicial do DS — instalacao de toda a biblioteca para ter o catalogo completo disponivel

**Componentes instalados:**
accordion, alert, alert-dialog, aspect-ratio, avatar, badge, breadcrumb, button, button-group, calendar, card, carousel, chart, checkbox, collapsible, combobox, command, context-menu, dialog, direction, drawer, dropdown-menu, empty, field, hover-card, input, input-group, input-otp, item, kbd, label, menubar, native-select, navigation-menu, pagination, popover, progress, radio-group, resizable, scroll-area, select, separator, sheet, sidebar, skeleton, slider, sonner, spinner, switch, table, tabs, textarea, toggle, toggle-group, tooltip

**Observacao sobre tooltip:** o shadcn recomenda envolver o app com `TooltipProvider` em `app/layout.tsx`. Pendente de aplicar se o Tooltip for usado.

## Observacoes de compliance

### globals.css — tokens nao conformes (2026-06-18) [CORRIGIDO]

O arquivo `app/globals.css` usava cores hardcoded em hex (`#ffffff`, `#171717`, `#0a0a0a`, `#ededed`) em vez do formato oklch padrao do shadcn. Tambem usava `@media (prefers-color-scheme: dark)` em vez da classe `.dark`.

### globals.css — reescrita completa (2026-06-18)

- **Tokens migrados:** hex -> oklch (todos os 34 tokens semanticos + chart + sidebar)
- **Dark mode:** migrado de `@media prefers-color-scheme` para classe `.dark`
- **`@custom-variant dark`:** declarada para habilitar utilitarios `dark:` do Tailwind v4
- **`@theme inline`:** expandido para mapear todos os tokens como utilitarios Tailwind (`--color-*`, `--font-*`, `--radius-*`)
- **Base color:** neutral (cinzas sem matiz de cor)
- **Fontes:** mantidas Geist Sans e Geist Mono (carregadas via next/font em layout.tsx)
- **`@layer base`:** adicionado com reset de `border-color` e `bg/text` no body

**Decisao de design:** `--radius: 0.625rem` (10px) — valor padrao do shadcn base-nova. Nao personalizado.

**Tokens de sidebar:** distinct set (`--sidebar`, `--sidebar-foreground`, etc.) conforme exigido pelo componente Sidebar do shadcn, que usa CSS custom properties proprias para permitir sidebar com cor diferente do background.

**Tokens de chart:** 5 tokens (`--chart-1` a `--chart-5`) com paletas diferentes entre light e dark, usados pelo componente Chart (Recharts).
