# Design System — Panqueca OS

> O Design System deste projeto tem dois papéis separados: **governança** (quem mantém) e **uso** (quem consome). Este documento explica os dois lados.

---

## O que é o Design System aqui

O DS não é uma biblioteca externa. São três peças que vivem no próprio projeto:

```mermaid
graph LR
    subgraph DS ["Design System"]
        G["app/globals.css\n34 tokens semânticos oklch\nLight + Dark mode"]
        C["components/ui/\n55 componentes shadcn/ui\ncopiados localmente"]
        S["Storybook\nDocumentação interativa\n+ Testes de componentes"]
    end

    G -->|"alimenta as cores"| C
    C -->|"documentado em"| S
```

---

## As três peças

### 1. `app/globals.css` — tokens de design

É o arquivo que define **todas as cores e estilos globais** do projeto. Sem ele, os componentes shadcn ficam sem cor.

Contém:
- **34 tokens semânticos** (ex: `--background`, `--foreground`, `--primary`, `--destructive`)
- Variações para **light mode** (padrão) e **dark mode** (classe `.dark`)
- Tokens extras para sidebar (`--sidebar-*`) e gráficos (`--chart-*`)
- Configuração do `border-radius` global

Os tokens são em **oklch** (não hex nem hsl) — padrão moderno com melhor suporte a telas P3 e transições de dark mode mais suaves.

> Regra: nunca colocar cores hardcoded nos componentes. Sempre usar os tokens via Tailwind (`bg-primary`, `text-foreground`, etc.).

---

### 2. `components/ui/` — os 55 componentes

Os componentes shadcn são **copiados para o projeto** — não instalados como dependência. Isso significa que podem ser editados livremente para as necessidades do produto.

Os 55 componentes disponíveis cobrem:

| Categoria | Componentes |
|-----------|------------|
| **Formulários** | Input, Textarea, Select, Checkbox, Radio Group, Switch, Slider, Toggle, Toggle Group, Form |
| **Overlays** | Dialog, Sheet, Drawer, Alert Dialog, Popover, Hover Card, Tooltip |
| **Navegação** | Navigation Menu, Menubar, Breadcrumb, Tabs, Sidebar, Command |
| **Dados** | Table, Data Table, Calendar, Date Picker, Chart |
| **Feedback** | Alert, Badge, Progress, Skeleton, Sonner (Toast) |
| **Layout** | Card, Separator, Aspect Ratio, Collapsible, Accordion, Resizable |
| **Ação** | Button, Dropdown Menu, Context Menu |
| **Misc** | Avatar, Carousel, Input OTP, Label, Pagination, Scroll Area, Number Field |

Ver lista completa em `.claude/skills/ds-components/SKILL.md`.

---

### 3. Storybook — documentação viva

O Storybook serve como catálogo interativo dos componentes. Roda em `localhost:6006` (`npm run storybook`).

Funções do Storybook neste projeto:
- **Documentação**: ver cada componente com suas variantes e props
- **Testes visuais**: detectar regressões antes de chegar ao browser
- **Testes de interação**: simular cliques, foco, teclado
- **Auditoria de acessibilidade**: addon a11y integrado

---

## Governança vs Uso — a separação de papéis

Esta é a distinção mais importante. Os agentes que **criam e mantêm** o DS são diferentes dos agentes que **usam** o DS para construir o produto.

```mermaid
graph TD
    subgraph GOV ["🔧 GOVERNANÇA — quem mantém o DS"]
        DO["DesignOps Agent\n/designops\n/ds-manage"]
        SE["Storybook Expert\n/sb-story\n/sb-audit\n/sb-docs\n/sb-test\n/sb-a11y"]
    end

    subgraph USE ["🖥️ USO — quem consome o DS"]
        FE["Frontend Agent\n/new-page\n/new-component\n/new-feature"]
    end

    subgraph DS ["Design System"]
        G["globals.css\ntokens"]
        C["components/ui/\n55 componentes"]
        SB["Storybook\ndocumentação"]
    end

    DO -->|"instala, atualiza tokens, audita"| G
    DO -->|"instala novos componentes"| C
    SE -->|"cria stories, documenta, testa"| SB
    SE -->|"audita cobertura e a11y"| C

    FE -->|"importa e usa"| C
    FE -->|"aplica tokens via Tailwind"| G
```

---

### DesignOps Agent — o dono do DS

Responsável por **manter o DS saudável**. Não cria páginas nem features.

| Quando chamar | Skill |
|--------------|-------|
| Instalar um componente shadcn novo | `/ds-manage add <componente>` |
| Atualizar tokens de cor ou tipografia | `/ds-manage tokens` |
| Auditar se os componentes estão seguindo os tokens | `/ds-manage audit` |
| Listar componentes disponíveis | `/ds-manage list` |
| Qualquer tarefa de DS avulsa | `/designops` |

---

### Storybook Expert — o documentador

Responsável por **documentar e testar** os componentes que existem. Não cria componentes novos nem toca em tokens.

| Quando chamar | Skill |
|--------------|-------|
| Criar story para um componente | `/sb-story <ComponentName>` |
| Auditar quais componentes têm story | `/sb-audit` |
| Criar documentação MDX | `/sb-docs <ComponentName>` |
| Auditar acessibilidade no Storybook | `/sb-a11y` |
| Adicionar interaction tests | `/sb-test <ComponentName>` |

---

### Frontend Agent — o consumidor do DS

Responsável por **construir o produto usando** o DS. Não instala componentes, não muda tokens.

O que o Frontend Agent faz com o DS:
- Importa componentes de `components/ui/`
- Usa classes Tailwind que mapeiam para os tokens (`bg-card`, `text-muted-foreground`, etc.)
- Compõe componentes primitivos em componentes de produto (ex: `UserCard` usando `Card`, `Avatar`, `Badge`)

O que o Frontend Agent **não faz**:
- ❌ Instalar novos componentes shadcn (isso é do DesignOps)
- ❌ Editar `globals.css` para mudar tokens (isso é do DesignOps)
- ❌ Criar stories (isso é do Storybook Expert)

---

## Como adicionar um novo componente ao DS

```mermaid
sequenceDiagram
    participant U as Usuária
    participant FE as Frontend Agent
    participant DO as DesignOps Agent
    participant SE as Storybook Expert

    U->>FE: "Preciso de um DatePicker na tela X"
    FE->>FE: Verifica se Calendar/DatePicker já existe em components/ui/
    alt Componente existe
        FE->>FE: Importa e usa
        FE->>U: ✅ Feature pronta
    else Componente não existe
        FE->>U: "Preciso que o DesignOps instale o componente X"
        U->>DO: /ds-manage add date-picker
        DO->>DO: npx shadcn@latest add date-picker
        DO->>DO: Atualiza .claude/skills/ds-components/SKILL.md
        DO->>U: ✅ Componente disponível em components/ui/
        U->>FE: Agora pode usar
        FE->>FE: Importa e usa
        FE->>U: ✅ Feature pronta
        U->>SE: /sb-story DatePicker
        SE->>SE: Cria story com todas as variantes
        SE->>U: ✅ Documentado no Storybook
    end
```

---

## Tokens disponíveis (referência rápida)

| Token CSS | Classe Tailwind | Uso |
|-----------|----------------|-----|
| `--background` | `bg-background` | Fundo da página |
| `--foreground` | `text-foreground` | Texto principal |
| `--card` | `bg-card` | Fundo de cards |
| `--card-foreground` | `text-card-foreground` | Texto em cards |
| `--primary` | `bg-primary` | Cor de ação principal |
| `--primary-foreground` | `text-primary-foreground` | Texto sobre primary |
| `--secondary` | `bg-secondary` | Cor secundária |
| `--muted` | `bg-muted` | Fundo de elementos discretos |
| `--muted-foreground` | `text-muted-foreground` | Texto discreto / placeholder |
| `--accent` | `bg-accent` | Hover de itens de menu |
| `--destructive` | `bg-destructive` | Ações destrutivas (delete, error) |
| `--border` | `border-border` | Bordas padrão |
| `--input` | `border-input` | Borda de inputs |
| `--ring` | `ring-ring` | Focus ring |

Ver lista completa em `.claude/skills/ds-foundations/SKILL.md`.

---

## Regras de ouro

1. **Nunca usar cores hardcoded** — sempre tokens via Tailwind
2. **Nunca instalar componente shadcn diretamente** — chamar DesignOps
3. **Nunca editar `globals.css` sem ser o DesignOps** — mudança de token afeta o projeto inteiro
4. **Todo componente novo merece uma story** — chamar Storybook Expert após criar
5. **Dark mode é gratuito** — se os tokens estiverem sendo usados corretamente, dark mode funciona sem trabalho extra
