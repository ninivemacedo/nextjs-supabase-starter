# Storybook Expert Memory

Memória persistente do agente Storybook. Atualizar quando padrões ou aprendizados forem confirmados.

## Configuração

- Storybook 8.x com `@storybook/nextjs`
- Addons: `@storybook/addon-a11y`, `@storybook/addon-themes` (light/dark via `withThemeByClassName`)
- Stories em `components/**/*.stories.tsx` e `app/**/*.stories.tsx`
- Alias `@/` → raiz do projeto (configurado em `webpackFinal` do `main.ts`)
- Globals.css importado em `preview.tsx` para carregar Tailwind
- `layout: 'centered'` definido como padrão global em `preview.tsx`
- A11y configurado para WCAG 2.1 AA (`wcag2a`, `wcag2aa`, `wcag21aa`)

## Stack dos componentes

- Todos os componentes ui/ são shadcn/ui customizados usando **Base UI** (`@base-ui/react/*`) como primitivo
  - NÃO é Radix UI — os primitivos são `@base-ui/react/button`, `@base-ui/react/dialog`, etc.
  - Componentes "use client" que usam Base UI: Button, Checkbox, Dialog, Select, Tabs, Switch, Avatar, Progress, Tooltip, RadioGroup, Separator, Popover, HoverCard (PreviewCard), AlertDialog, Sheet (Dialog primitivo), Toggle, ToggleGroup
  - Componentes "use client" que usam bibliotecas externas não-Base UI: Drawer (vaul), Sonner (next-themes + sonner), Command (cmdk), Chart (recharts), Menubar (@base-ui/react/menubar + @base-ui/react/menu), Combobox (@base-ui/react/combobox), Sidebar (@base-ui/react/use-render + mergeProps)
  - Componentes puramente React (sem "use client"): Card, Alert, Badge, Input, Textarea, Skeleton, Spinner, Empty, Field, InputGroup, ButtonGroup, Item, Kbd, Label, NativeSelect, Slider, NavigationMenu (sem "use client", Base UI)
- CVA (class-variance-authority) para variantes
- `cn()` em `lib/utils.ts` (clsx + tailwind-merge)

## Cobertura atual de stories

**Última atualização: 2026-06-18.**
**55 de 55 componentes ui/ têm stories. Cobertura completa.**

### Stories criadas (Bloco 5 — completo)

| Arquivo | Stories |
|---|---|
| `menubar.stories.tsx` | Default, WithLabelsAndGroups, WithCheckboxItems, WithRadioItems, WithSubMenu, WithDestructiveItem, FullMenubar, OpenViaClick (interaction test) |
| `navigation-menu.stories.tsx` | Default, SimpleLinks, WithActiveLink, WithFeaturedContent, AlignedCenter |
| `command.stories.tsx` | Default, WithShortcuts, EmptyState, WithoutInput, MultipleGroups, AsDialog, SearchInteraction (interaction test) |
| `combobox.stories.tsx` | Default, WithDefaultValue, WithClearButton, WithGroups, Disabled, MultipleSelection, WithEmptyState, OpenAndSelectInteraction (interaction test) |
| `chart.stories.tsx` | BarChartStory, LineChartStory, AreaChartStory, PieChartStory, WithTooltipIndicators |
| `sidebar.stories.tsx` | SidebarExpanded, SidebarCollapsed, FloatingVariant, IconCollapsible, WithSkeletonLoading, RightSide, ToggleInteraction (interaction test) |

### Stories criadas (Bloco 4 — completo)

| Arquivo | Stories |
|---|---|
| `popover.stories.tsx` | Default, WithForm, WithOptionsList, SideTop, WithTrigger, OpenViaTrigger (interaction test) |
| `hover-card.stories.tsx` | Default, WithAvatar, SideLeft, SideTop |
| `alert-dialog.stories.tsx` | Default, DestructiveAction, WithWarningIcon, SmallSize, WithTrigger, OpenViaTrigger (interaction test) |
| `sheet.stories.tsx` | Default, SlideFromLeft, SlideFromTop, SlideFromBottom, WithTrigger, WithoutCloseButton, OpenViaTrigger (interaction test) |
| `drawer.stories.tsx` | Default, WithForm, DirectionRight, WithTrigger, OpenViaTrigger (interaction test) |
| `toggle.stories.tsx` | Default, Pressed, Outline, OutlinePressed, Disabled, WithIcon, WithIconAndText, AllSizes, AllVariants, PressInteraction (interaction test) |
| `toggle-group.stories.tsx` | Default, WithText, MultipleSelection, Outline, OutlineCompact, SmallSize, LargeSize, Vertical, SelectionInteraction (interaction test) |
| `slider.stories.tsx` | Default, WithValue, RangeSlider, WithSteps, Disabled, MinValue, MaxValue, CustomRange, Vertical, AllVariants |
| `native-select.stories.tsx` | Default, WithSelectedValue, WithOptGroups, SmallSize, Disabled, WithDisabledOption, AllSizes, CountryList |
| `sonner.stories.tsx` | Default, Success, Error, Warning, Info, WithAction, WithPromise, AllTypes |

### Stories criadas (Bloco 3 — completo)

| Arquivo | Stories |
|---|---|
| `kbd.stories.tsx` | Default, SingleLetter, WithSymbol, KeyCombination, CommonShortcuts, InlineWithText, FunctionKeys, SpecialKeys |
| `empty.stories.tsx` | Default, WithIcon, WithLargeIcon, FullComposition, NoResults, NoAccess, EmptyFolder, TitleOnly |
| `item.stories.tsx` | Default, AllVariants, AllSizes, WithIconMedia, WithImageMedia, WithActions, WithHeader, WithFooter, ItemGroupWithSeparator, SmallWithIcons |
| `button-group.stories.tsx` | Default, Horizontal, Vertical, WithIcons, WithButtonGroupText, WithTextAndButton, WithSeparator, VerticalWithText, MixedVariants |
| `input-group.stories.tsx` | Default, WithInlineStartIcon, WithInlineEndText, WithBothAddons, WithInlineButton, WithStartButton, PasswordField, WithBlockStartLabel, WithBlockEndHint, WithTextarea, Disabled |
| `breadcrumb.stories.tsx` | Default, TwoLevels, FourLevels, WithEllipsis, WithCustomSeparator, CurrentPageHighlighted, LongPath |
| `pagination.stories.tsx` | Default, FirstPage, LastPage, WithEllipsis, WithEllipsisEnd, SimpleNavOnly |
| `accordion.stories.tsx` | Default, AllClosed, MultipleExpanded, FAQ, SingleItem, ExpandCollapseInteraction (interaction test) |
| `collapsible.stories.tsx` | Default, DefaultOpen, Controlled, WithPlainTrigger, WithFilterOptions, ToggleInteraction (interaction test) |

### Stories criadas (Bloco 2 — completo)

| Arquivo | Stories |
|---|---|
| `select.stories.tsx` | Default, WithDefaultValue, WithGroups, SmallSize, Disabled, WithDisabledItem, OpenViaClick (interaction test) |
| `progress.stories.tsx` | Default, Empty, Quarter, Half, ThreeQuarters, Complete, WithLabel, WithLabelAndValue, AllSteps |
| `table.stories.tsx` | Default, WithCaption, WithFooter, WithCaptionAndFooter, ManyRows, WithSortingVisual |
| `tooltip.stories.tsx` | Default, SideTop, SideBottom, SideLeft, SideRight, AllSides, WithLongContent, HoverInteraction (interaction test) |
| `separator.stories.tsx` | Default, Horizontal, Vertical, InNavigation, BetweenSections, Decorative |

### Stories criadas (Bloco 1 — completo)

| Arquivo | Stories |
|---|---|
| `button.stories.tsx` | Default, AllVariants, AllSizes, IconSizes, WithIcon, Disabled, Outline, Secondary, Ghost, Destructive, Link, ClickInteraction |
| `input.stories.tsx` | Default, WithPlaceholder, Disabled, Invalid, Email, Password |
| `textarea.stories.tsx` | Default, WithPlaceholder, WithValue, Disabled, Invalid |
| `card.stories.tsx` | Default, FullComposition, SmallSize, HeaderOnly, ContentOnly |
| `badge.stories.tsx` | Default, AllVariants, Secondary, Destructive, Outline, Ghost, AsAnchor |
| `alert.stories.tsx` | Default, WithIcon, Destructive, DestructiveWithIcon, WithAction, TitleOnly |
| `skeleton.stories.tsx` | Default, TextLines, CardLoading, AvatarLoading, TableLoading |
| `spinner.stories.tsx` | Default, Small, Medium, Large, ExtraLarge, AllSizes, WithColor, InlineWithText |
| `field.stories.tsx` | Default, WithDescription, WithError, WithErrorFromErrors, Horizontal, Disabled |
| `tabs.stories.tsx` | Default, LineVariant, WithDisabledTab, TabChange (interaction test) |
| `checkbox.stories.tsx` | Default, Checked, Disabled, DisabledChecked, WithLabel, ClickInteraction |
| `radio-group.stories.tsx` | Default, WithoutDefault, Disabled |
| `switch.stories.tsx` | Default, Checked, Disabled, DisabledChecked, Small, AllSizes, WithLabel, ClickInteraction |
| `avatar.stories.tsx` | WithImage, WithFallback, AllSizes, WithBadge, AvatarGroupStory, FallbackOnly |
| `dialog.stories.tsx` | Default, WithFooter, WithoutCloseButton, WithTrigger, OpenViaTrigger (interaction test) |

### Tier 1 — Alta prioridade (criar primeiro)
- `button.tsx` — variantes: default, outline, secondary, ghost, destructive, link; sizes: xs, sm, default, lg, icon, icon-xs, icon-sm, icon-lg
- `input.tsx` — estados: default, disabled, invalid, with placeholder
- `badge.tsx` — variantes: default, secondary, destructive, outline, ghost, link
- `card.tsx` — sizes: default, sm; sub-componentes: Header, Title, Description, Action, Content, Footer
- `alert.tsx` — variantes: default, destructive; sub-componentes: AlertTitle, AlertDescription, AlertAction
- `skeleton.tsx` — simples, sem variantes; demonstrar como bloco de loading
- `spinner.tsx` — simples; states: sizes via className
- `tabs.tsx` — variantes de TabsList: default, line; orientações: horizontal, vertical

### Tier 2 — Média prioridade
- `badge.tsx` (já em T1)
- `avatar.tsx` — sizes: sm, default, lg; com AvatarGroup, AvatarBadge, AvatarGroupCount
- `checkbox.tsx` — estados: unchecked, checked, disabled, invalid
- `radio-group.tsx` — estados: unselected, selected, disabled
- `switch.tsx` — sizes: sm, default; estados: checked, unchecked, disabled
- `select.tsx` — básico, com grupos, com label, disabled
- `dialog.tsx` — controlled/uncontrolled, com footer, sem close button
- `progress.tsx` — valores: 0, 25, 50, 75, 100; com label e value
- `table.tsx` — básica com dados mockados; com caption
- `tooltip.tsx` — sides: top, bottom, left, right
- `field.tsx` — orientações: vertical, horizontal, responsive; com erro; com descrição
- `textarea.tsx` — estados: default, disabled, invalid, with placeholder
- `separator.tsx` — orientações: horizontal, vertical

### Tier 3 — Menor prioridade (complexidade alta ou uso menos frequente)
- `button-group.tsx` — orientações: horizontal, vertical; com ButtonGroupText, ButtonGroupSeparator
- `input-group.tsx` — com addon inline-start/end, block-start/end, com button
- `empty.tsx` — com EmptyMedia (default/icon), EmptyHeader, EmptyDescription, EmptyContent
- `item.tsx` — variantes: default, outline, muted; sizes: xs, sm, default; com ItemMedia
- `label.tsx` — standalone e vinculado a input
- `kbd.tsx` — simples; com KbdGroup
- `accordion.tsx`, `collapsible.tsx`, `popover.tsx`, `hover-card.tsx` — overlays simples
- `dropdown-menu.tsx`, `context-menu.tsx`, `menubar.tsx`, `navigation-menu.tsx` — menus complexos
- `sheet.tsx`, `drawer.tsx` — panels deslizantes
- `alert-dialog.tsx` — confirmação destrutiva
- `pagination.tsx` — com e sem ellipsis
- `breadcrumb.tsx` — básico, com ellipsis
- `calendar.tsx`, `slider.tsx`, `toggle.tsx`, `toggle-group.tsx` — inputs especializados
- `command.tsx`, `combobox.tsx` — search/select avançados
- `input-otp.tsx` — OTP input
- `carousel.tsx` — galeria com controles
- `scroll-area.tsx`, `resizable.tsx` — layout utilities
- `chart.tsx` — visualização de dados (wrapper recharts)
- `aspect-ratio.tsx`, `direction.tsx` — utilitários puros
- `sonner.tsx` — toast notifications
- `native-select.tsx` — select nativo
- `sidebar.tsx` — layout complexo com sub-componentes

## Padrões confirmados

### Base UI: componentes "use client" funcionam no Storybook sem decorator especial
- Componentes com `"use client"` que usam Base UI (Dialog, Select, Tabs, Switch, etc.) funcionam sem decorator especial no Storybook 8 com `@storybook/nextjs`, mas precisam que o estado seja controlado via `args` ou render function.
- Para Dialog e Sheet: usar `defaultOpen={true}` com render function para mostrar o conteúdo aberto no canvas sem precisar clicar.

### Base UI: prop `render` em vez de `asChild`
- Base UI usa `render={<ElementTag />}` onde Radix UI usaria `asChild`. Ex: `<DialogTrigger render={<Button />}>`.
- `Badge` usa `useRender` do Base UI e aceita `render` prop para trocar a tag (ex: `render={<a href="#" />}`).
- `DialogClose` aceita `render={<Button variant="outline" />}` para estilizar o botão de fechar.

### CVA + argTypes
- Componentes com CVA: mapear as variantes com `control: 'select'` e `options` derivados do objeto `cva`.
- Extrair literais do enum CVA diretamente do arquivo do componente — não inferir.

### Base UI: nomes de props de estado
- `Checkbox`: prop `onCheckedChange` (não `onChange`) para callback de mudança de estado.
- `Switch`: prop `onCheckedChange` com valor booleano. `defaultChecked` para estado inicial controlado.
- `RadioGroup` (`@base-ui/react/radio-group`): não tem prop `onValueChange` como Radix — usa eventos nativos.
- Checkbox e RadioGroupItem têm `data-checked` ao invés de `aria-checked` para estilos CSS — mas `aria-checked` ainda funciona para queries de teste.
- Switch usa `data-checked` / `data-unchecked` para CSS mas é acessível com `role="switch"`.

### Tabs Base UI
- `TabsPrimitive.Root.Props` inclui `orientation` ("horizontal" | "vertical"). O componente wrapper inverte a lógica visual: `data-horizontal` = layout em coluna (tabs em cima, conteúdo embaixo).
- `TabsList` tem prop `variant` ("default" | "line") — não é prop nativa do Base UI, é adição do componente.
- `TabsTrigger` usa `data-active` (não `aria-selected`) para CSS, mas Base UI mantém `aria-selected` no DOM para acessibilidade — interaction tests podem usar `toHaveAttribute("aria-selected", "true")`.

### Field: composição e estados
- `Field` aceita `data-invalid="true"` e `data-disabled="true"` via `data-*` props para ativar estilos CSS dos filhos.
- `FieldLabel` renderiza como `<label>` (via `Label` interno) — usar `htmlFor` para vincular ao input.
- `FieldTitle` renderiza como `<div>` — usar quando não há `htmlFor` necessário (ex: campo horizontal com controle ao lado).
- `FieldError` aceita `errors={Array<{message?: string}>}` para listas de erros ou `children` para mensagem direta.
- `FieldDescription` tem nth-last selectors CSS para ajuste de margem automático — não precisam de margem manual.

### Decorator para inputs de largura fixa
- `Input`, `Textarea` e `Field` precisam de decorator com `<div className="w-XX">` pois são 100% por padrão.
- Não usar `width` inline — usar classes Tailwind no decorator.

### Dialog: interação com portais — usar `screen`, não `canvas`
- O `DialogContent` renderiza via `DialogPortal` → fora do `canvasElement`. `within(canvasElement).findByRole("dialog")` **não encontra** o dialog.
- Correto: importar `screen` de `@storybook/test` e usar `await screen.findByRole("dialog")`, que busca em `document.body`.
- Padrão confirmado para qualquer componente que use portal (Dialog, Sheet, Drawer, AlertDialog, Tooltip, Popover, etc.).

### Tabs: `aria-selected` vs `data-active` — incerteza pendente de verificação
- `TabsTrigger` usa `data-active` para CSS, mas Base UI deve manter `aria-selected` no DOM (exigência da spec WAI-ARIA para tabs).
- O interaction test em `tabs.stories.tsx` usa `toHaveAttribute("aria-selected", "true")` — provavelmente correto.
- **Se o test falhar ao rodar o Storybook**, trocar por `toHaveAttribute("data-active", "")`.
- Quando confirmado (passando ou falhando), atualizar esta nota com o resultado.

### Progress: children não é necessário
- `Progress` já renderiza `ProgressTrack` + `ProgressIndicator` internamente. Passar apenas `value` e opcionalmente `ProgressLabel`/`ProgressValue` como children.

### Select Base UI: role "combobox" e listbox via portal
- `SelectTrigger` do Base UI renderiza como `role="combobox"` no DOM — interaction tests devem usar `canvas.getByRole("combobox")` para localizar o trigger.
- `SelectContent` usa `SelectPrimitive.Portal` → o `role="listbox"` aparece fora do `canvasElement`. Usar `await screen.findByRole("listbox")` (não `within(canvasElement)`) para localizar o dropdown aberto.
- `Select.Root` aceita `disabled` como prop booleana — não é `SelectTrigger` que recebe disabled; é o `Select` root.

### Tooltip Base UI: role "tooltip" via portal e hover com userEvent
- `TooltipContent` usa `TooltipPrimitive.Portal` → o `role="tooltip"` aparece fora do `canvasElement`.
- Interaction test de hover: `await userEvent.hover(trigger)` + `await screen.findByRole("tooltip")`.
- `TooltipTrigger` do Base UI **não aceita** `render` prop diretamente em alguns cenários — usar `render={<Button />}` apenas quando o trigger precisa ser um Button estilizado. Para elementos HTML simples, passar diretamente como filho.
- `TooltipProvider` é obrigatório como ancestral — colocar no decorator do meta para evitar repetição em cada story.
- `TooltipPrimitive.Provider` aceita `delay` (padrão 0 no wrapper customizado) — delay 0 facilita testes de interação.

### Separator Base UI: orientação via data-attributes
- `Separator` usa `data-horizontal` e `data-vertical` via Base UI para aplicar estilos CSS — a prop `orientation` é passada para o primitivo que adiciona o data-attribute automaticamente.
- Para separator vertical visível, o container pai precisa ter `height` (ex: `h-12` com `items-center` no flex container) — sem altura, o separator vertical não aparece.
- `aria-hidden="true"` funciona normalmente para separadores decorativos.

### Progress Base UI: ProgressValue renderiza o valor automaticamente
- `ProgressValue` renderiza o percentual como texto automaticamente (`aria-valuenow` do primitivo) — não precisa de children.
- `ProgressLabel` e `ProgressValue` são filhos opcionais de `Progress` — o componente wrapper os aceita como `children` e renderiza antes do `ProgressTrack` interno.
- O layout `flex flex-wrap gap-3` do `Progress.Root` faz `ProgressLabel` e `ProgressValue` ficarem na mesma linha quando ambos presentes (label à esquerda, value à direita via `ml-auto` no `ProgressValue`).

### Table: componente puramente React sem primitivo externo
- `Table` não usa Base UI — é um wrapper de elementos HTML nativos (`<table>`, `<thead>`, etc.) com classes Tailwind.
- Apesar de ter `"use client"` no arquivo, é seguro usar em Server Components via re-export. No Storybook não precisa de decorator especial.
- `layout: 'padded'` é mais adequado que `'centered'` para tabelas — evita overflow horizontal em telas menores.

### Accordion Base UI: API usa `multiple` + `defaultValue` como array

- O `Accordion` (wrapper do `@base-ui/react/accordion`) expõe `AccordionPrimitive.Root.Props` diretamente.
- Base UI Accordion **não tem** `type="single"/"multiple"` — usa prop `multiple?: boolean`.
- `defaultValue` é sempre `string[]` (array), mesmo quando apenas um item deve abrir por padrão.
- Para comportamento "somente um item aberto por vez": não passar `multiple` (default `false`).
- Para múltiplos abertos simultaneamente: passar `multiple={true}` (ou apenas `multiple`).
- `AccordionTrigger` renderiza como `role="button"` com `aria-expanded` — interaction tests usam `toHaveAttribute("aria-expanded", "true/false")`.

### Collapsible Base UI: trigger aceita `render` prop (Base UI) ou uso direto como botão

- `CollapsibleTrigger` é `CollapsiblePrimitive.Trigger` direto — aceita `render` prop via Base UI.
- Para trigger estilizado: `<CollapsibleTrigger render={<Button variant="outline" />}>` (sem children no render, pois o trigger não tem children nativos além do render).
- Alternativa: usar `CollapsibleTrigger` diretamente com `className` quando o trigger é um `<button>` simples — funciona pois Base UI renderiza como `<button>` por padrão.
- `CollapsibleContent` é `CollapsiblePrimitive.Panel` — não usa portal, conteúdo fica no DOM local. Interaction tests usam `canvas`, não `screen`.
- `open/onOpenChange` para estado controlado; `defaultOpen` para estado inicial.

### InputGroup: `data-disabled` no container, não `disabled` no grupo

- `InputGroup` lê `has-disabled:` via CSS — passar `data-disabled="true"` no container para desabilitar visualmente o grupo inteiro.
- O `input` interno ainda precisa de `disabled` para semântica correta.

### Breadcrumb: `BreadcrumbLink` usa `render` prop do Base UI (`useRender`)

- `BreadcrumbLink` usa `useRender` do Base UI internamente — aceita `render` prop para trocar a tag (ex: `render={<NextLink href="..." />}`).
- Para uso simples com `href`, passar diretamente: `<BreadcrumbLink href="#">Home</BreadcrumbLink>` — funciona sem `render`.

### Bloco 4: primitivos descobertos

- `Popover` → `@base-ui/react/popover` (Base UI). Usa `PopoverPrimitive.Portal` → renderiza em portal. `screen.findByText(...)` para queries no interaction test.
- `HoverCard` → `@base-ui/react/preview-card` (Base UI). Primitivo `PreviewCard`, **não** `HoverCard`. Usar `defaultOpen` para canvas. Sem interaction test útil (trigger é hover, não click).
- `AlertDialog` → `@base-ui/react/alert-dialog` (Base UI). Portal presente. Role é `"alertdialog"` (não `"dialog"`). `AlertDialogCancel` já usa `render={<Button />}` internamente. `AlertDialogAction` é um `<Button>` direto (não precisa de `render`).
- `Sheet` → `@base-ui/react/dialog` (Base UI Dialog com `side` prop no CSS). Comportamento idêntico ao `Dialog` para stories — `defaultOpen` funciona, role é `"dialog"`, usar `screen` para portal queries.
- `Drawer` → `vaul` (não Base UI). Biblioteca `vaul` usa prop `open/onOpenChange` para estado controlado, `direction` para lados (`"bottom"` padrão, `"top"`, `"left"`, `"right"`). Para exibir aberto no canvas: `open={true} onOpenChange={() => {}}`. **`DrawerTrigger` e `DrawerClose` usam `asChild` (Radix), NÃO `render` (Base UI)** — ex: `<DrawerClose asChild><Button>Fechar</Button></DrawerClose>`. Role não é `"dialog"` no vaul — usar `screen.findByText(...)` para queries de conteúdo no interaction test.
- `Toggle` → `@base-ui/react/toggle` (Base UI). Prop `defaultPressed` para estado inicial. `aria-pressed` é mantido no DOM — interaction tests usam `toHaveAttribute("aria-pressed", "true/false")`.
- `ToggleGroup` → `@base-ui/react/toggle-group` (Base UI). **Não usa** `type="single"/"multiple"` como Radix — usa prop `toggleMultiple` (boolean) para multi-seleção. `defaultValue` é `string` para single, `string[]` para multiple. Items internos usam `@base-ui/react/toggle` (via `TogglePrimitive`). `aria-pressed` disponível em cada item para interaction tests.
- `Slider` → `@base-ui/react/slider` (Base UI). Usa `defaultValue` como `number[]` (sempre array). Orientação via prop `orientation` ("horizontal" | "vertical"). `data-horizontal`/`data-vertical` controlam layout via CSS. Para range: dois valores no array. Decorator com `w-80` necessário para slider horizontal (componente é 100% da largura por padrão).
- `NativeSelect` → componente puramente React/HTML (`<select>` nativo com Tailwind). Sub-componentes: `NativeSelectOption` (`<option>`), `NativeSelectOptGroup` (`<optgroup>`). Prop `size` customizada (`"default"` | `"sm"`), não é o `size` do `<select>` nativo (que é omitido via `Omit`). Decorator com `w-56` para largura adequada.
- `Sonner` → biblioteca `sonner`. Exporta apenas `Toaster` (provider) do arquivo do componente. A função `toast()` vem direto do package `sonner` (não do componente). Padrão de story: decorator com `<Toaster />` + botão com `onClick={() => toast(...)}`. `play` function clica o botão para disparar o toast. `useTheme` de `next-themes` é usado internamente — o Storybook com `@storybook/nextjs` não requer mock para `useTheme`.

### Bloco 5: primitivos e padrões descobertos

- `Menubar` → `@base-ui/react/menubar` (Menubar) + `@base-ui/react/menu` (Menu — para CheckboxItem e RadioItem). Os sub-componentes `MenubarMenu`, `MenubarContent`, etc. são wrappers de `DropdownMenu`. `MenubarCheckboxItem` e `MenubarRadioItem` usam `MenuPrimitive.CheckboxItem`/`RadioItem` diretamente (Base UI) — não passam por `DropdownMenu`. Interaction test usa `within(canvasElement)` para o trigger e `screen.findByRole("menu")` para o conteúdo (portal).
- `NavigationMenu` → `@base-ui/react/navigation-menu` (Base UI). Usa `NavigationMenuPrimitive.Portal` + `Positioner` + `Popup` + `Viewport` para o dropdown — sem `role="menu"`, o conteúdo é renderizado via portal. Não há interaction test útil simples pois o hover/focus é o trigger. Sem decorator especial — funciona com `layout: 'padded'`. `align` prop no `NavigationMenu` root passa para o `NavigationMenuPositioner` interno. `NavigationMenuLink` aceita `active` prop (Base UI `data-active`).
- `Command` → `cmdk` (não Base UI nem Radix). Componente standalone de search/command palette. `CommandInput` filtra `CommandList` automaticamente via `cmdk` — interaction test de busca usa `userEvent.type` no input e verifica texto filtrado via `canvas` (não `screen` — conteúdo não usa portal). `CommandDialog` compõe com o `Dialog` do Base UI — usar `screen` para queries dentro do dialog. `CommandItem` com `value` prop controla a busca/filtragem.
- `Combobox` → `@base-ui/react/combobox` (Base UI). `ComboboxInput` renderiza como `InputGroup` internamente com `InputGroupInput` via `render` prop. O dropdown usa portal (`ComboboxPrimitive.Portal`) → usar `screen.findByText(...)` no interaction test. `multiple` prop no `Combobox.Root` habilita multi-seleção. Para chips (multi-select visual): usar `ComboboxChips` + `ComboboxChip` + `ComboboxChipsInput` + `useComboboxAnchor()` para ancorar o dropdown ao container de chips. `ComboboxItem` tem `ComboboxPrimitive.ItemIndicator` interno para checkmark. Interaction test: clicar no input abre o dropdown, clicar num item seleciona e preenche o input com o texto do item.
- `Chart` → `recharts` (não Base UI). `ChartContainer` envolve `ResponsiveContainer` e injeta CSS variables via `ChartStyle`. Passar `config` (tipo `ChartConfig`) com chaves correspondendo aos `dataKey` do recharts e cores como `hsl(var(--chart-N))`. Passar `className="h-[300px] w-full"` no `ChartContainer` para controlar dimensões — `aspect-video` é o padrão mas sobrescrevível. `ChartTooltip` é `RechartsPrimitive.Tooltip` direto (re-export). `ChartLegend` é `RechartsPrimitive.Legend` direto. `layout: 'padded'` obrigatório — gráficos precisam de largura para renderizar corretamente.
- `Sidebar` → Base UI parcialmente (`useRender`, `mergeProps` de `@base-ui/react`). `SidebarProvider` é obrigatório como ancestral — lança erro sem ele. Usa `useIsMobile()` de `hooks/use-mobile.ts` internamente — funciona no Storybook sem mock. No mobile, `Sidebar` renderiza como `Sheet` (Base UI Dialog). `collapsible="icon"` mantém sidebar visível mas colapsada em ícones — `SidebarMenuButton` com `tooltip` prop mostra tooltip quando collapsed. `SidebarMenuButton` e `SidebarMenuSubButton` usam `useRender` + `render` prop para trocar a tag (ex: `render={<a href="#" />}` para links). `layout: 'fullscreen'` obrigatório — o sidebar precisa de altura total para funcionar. `SidebarRail` é o marcador clicável na borda da sidebar.

## Issues de a11y

- `Spinner`: usa `role="status"` e `aria-label="Loading"` — correto. Não precisa de ajuste.
- `FieldError`: usa `role="alert"` — correto para erros de validação.
- `Alert`: usa `role="alert"` — verificar que variants `destructive` mantêm contraste adequado em dark mode.
- `Button` variant `ghost` e `link`: verificar contraste de cor em dark mode (dependem de tokens CSS).
- Componentes com `disabled`: shadcn usa `disabled:pointer-events-none disabled:opacity-50` — a11y OK pois o DOM ainda recebe `disabled`.
