---
name: ds-components
description: Catalogo de componentes do Design System — lista de primitivos shadcn/ui instalados e regras de uso.
---

# Design System Components

> Catalogo vivo dos componentes do Design System.
> Atualizado pelo agent DesignOps — rode `/ds-manage list` para sincronizar.

## Localizacao

- **Primitivos (shadcn/ui):** `components/ui/`
- **Componentes de negocio:** `components/` (fora de `ui/`)

## Componentes instalados

> Ultima atualizacao: 2026-06-18
> Instalados via `npx shadcn@latest add --all --overwrite --yes` (style: base-nova)

<!-- LISTA_COMPONENTES_INICIO -->
| Componente | Arquivo | Instalado em |
|------------|---------|--------------|
| Accordion | `components/ui/accordion.tsx` | 2026-06-18 |
| Alert | `components/ui/alert.tsx` | 2026-06-18 |
| Alert Dialog | `components/ui/alert-dialog.tsx` | 2026-06-18 |
| Aspect Ratio | `components/ui/aspect-ratio.tsx` | 2026-06-18 |
| Avatar | `components/ui/avatar.tsx` | 2026-06-18 |
| Badge | `components/ui/badge.tsx` | 2026-06-18 |
| Breadcrumb | `components/ui/breadcrumb.tsx` | 2026-06-18 |
| Button | `components/ui/button.tsx` | 2026-06-18 |
| Button Group | `components/ui/button-group.tsx` | 2026-06-18 |
| Calendar | `components/ui/calendar.tsx` | 2026-06-18 |
| Card | `components/ui/card.tsx` | 2026-06-18 |
| Carousel | `components/ui/carousel.tsx` | 2026-06-18 |
| Chart | `components/ui/chart.tsx` | 2026-06-18 |
| Checkbox | `components/ui/checkbox.tsx` | 2026-06-18 |
| Collapsible | `components/ui/collapsible.tsx` | 2026-06-18 |
| Combobox | `components/ui/combobox.tsx` | 2026-06-18 |
| Command | `components/ui/command.tsx` | 2026-06-18 |
| Context Menu | `components/ui/context-menu.tsx` | 2026-06-18 |
| Dialog | `components/ui/dialog.tsx` | 2026-06-18 |
| Direction | `components/ui/direction.tsx` | 2026-06-18 |
| Drawer | `components/ui/drawer.tsx` | 2026-06-18 |
| Dropdown Menu | `components/ui/dropdown-menu.tsx` | 2026-06-18 |
| Empty | `components/ui/empty.tsx` | 2026-06-18 |
| Field | `components/ui/field.tsx` | 2026-06-18 |
| Hover Card | `components/ui/hover-card.tsx` | 2026-06-18 |
| Input | `components/ui/input.tsx` | 2026-06-18 |
| Input Group | `components/ui/input-group.tsx` | 2026-06-18 |
| Input OTP | `components/ui/input-otp.tsx` | 2026-06-18 |
| Item | `components/ui/item.tsx` | 2026-06-18 |
| Kbd | `components/ui/kbd.tsx` | 2026-06-18 |
| Label | `components/ui/label.tsx` | 2026-06-18 |
| Menubar | `components/ui/menubar.tsx` | 2026-06-18 |
| Native Select | `components/ui/native-select.tsx` | 2026-06-18 |
| Navigation Menu | `components/ui/navigation-menu.tsx` | 2026-06-18 |
| Pagination | `components/ui/pagination.tsx` | 2026-06-18 |
| Popover | `components/ui/popover.tsx` | 2026-06-18 |
| Progress | `components/ui/progress.tsx` | 2026-06-18 |
| Radio Group | `components/ui/radio-group.tsx` | 2026-06-18 |
| Resizable | `components/ui/resizable.tsx` | 2026-06-18 |
| Scroll Area | `components/ui/scroll-area.tsx` | 2026-06-18 |
| Select | `components/ui/select.tsx` | 2026-06-18 |
| Separator | `components/ui/separator.tsx` | 2026-06-18 |
| Sheet | `components/ui/sheet.tsx` | 2026-06-18 |
| Sidebar | `components/ui/sidebar.tsx` | 2026-06-18 |
| Skeleton | `components/ui/skeleton.tsx` | 2026-06-18 |
| Slider | `components/ui/slider.tsx` | 2026-06-18 |
| Sonner (Toast) | `components/ui/sonner.tsx` | 2026-06-18 |
| Spinner | `components/ui/spinner.tsx` | 2026-06-18 |
| Switch | `components/ui/switch.tsx` | 2026-06-18 |
| Table | `components/ui/table.tsx` | 2026-06-18 |
| Tabs | `components/ui/tabs.tsx` | 2026-06-18 |
| Textarea | `components/ui/textarea.tsx` | 2026-06-18 |
| Toggle | `components/ui/toggle.tsx` | 2026-06-18 |
| Toggle Group | `components/ui/toggle-group.tsx` | 2026-06-18 |
| Tooltip | `components/ui/tooltip.tsx` | 2026-06-18 |
<!-- LISTA_COMPONENTES_FIM -->

## Regras de uso

### Primitivos (`components/ui/`)
- **NAO edite** estes arquivos diretamente
- Composicao e customizacao via props e classes Tailwind
- Variantes via `cva` (class variance authority)
- Acessibilidade: Radix UI cuida dos `aria-*` — nao remova

### Componentes de negocio (`components/`)
- Componham primitivos do DS
- Named exports (`export function`, nao `export default`)
- Props tipadas com interface TypeScript
- Use `cn()` de `@/lib/utils` para merge condicional de classes

### Exemplo de composicao

```tsx
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface UserCardProps {
  name: string;
  className?: string;
}

export function UserCard({ name, className }: UserCardProps) {
  return (
    <Card className={cn("w-full", className)}>
      <CardHeader>
        <CardTitle>{name}</CardTitle>
      </CardHeader>
      <CardContent>
        <Button variant="outline" size="sm">Ver perfil</Button>
      </CardContent>
    </Card>
  );
}
```

## Para adicionar componentes

Use `/ds-manage add <componente>` — o agent DesignOps instalara via CLI e atualizara este catalogo.
