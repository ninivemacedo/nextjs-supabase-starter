# Stack e Arquitetura — Panqueca OS

> Leia este arquivo para se situar rapidamente: o que existe, onde fica, e por que foi construído assim.

---

## Stack

| Camada | Tecnologia | Versão | Por que foi escolhida |
|--------|-----------|--------|----------------------|
| Framework | Next.js | 16.x | App Router + Server Components — padrão atual |
| UI | React | 19.x | Versão mais recente, server/client components |
| Linguagem | TypeScript | 5.x | Estrito, sem `any` |
| Estilos | Tailwind CSS | 4.x | Utility-first, sem CSS modules |
| Banco / Auth | Supabase | 2.x | BaaS completo: banco Postgres + auth + storage |
| Supabase client | @supabase/ssr | 0.12.x | Único pacote atual recomendado — nunca usar `auth-helpers` |
| Componentes UI | shadcn/ui | — | Copia os componentes no projeto (não é uma lib externa) |
| Ícones | lucide-react | 1.x | Biblioteca padrão do shadcn/ui |
| Storybook | Storybook | 10.x | Documentação + testes de componentes |
| Formatação | Prettier | 3.x | Com plugin Tailwind para ordenar classes |

---

## Mapa de arquivos — o que cada um faz

```mermaid
graph TD
    subgraph ROOT ["Raiz do projeto"]
        PROXY["proxy.ts\n⚠️ Equivalente ao middleware.ts\n(depreciado no Next.js 16)\nRefresh de sessão + proteção de rotas"]
    end

    subgraph LIB ["lib/"]
        SC["supabase/client.ts\ncreateBrowserClient\n→ usar em Client Components"]
        SS["supabase/server.ts\ncreateServerClient\n→ usar em Server Components e Route Handlers"]
        UT["utils.ts\ncn() helper\nclsx + tailwind-merge"]
    end

    subgraph APP ["app/"]
        LAY["layout.tsx\nFontes Geist Sans + Mono\nvia next/font"]
        GLO["globals.css\nTokens CSS oklch\nLight + Dark mode"]
        AUTH["(auth)/\nlogin/ + register/\nClient Components"]
        DASH["(dashboard)/\nÁrea protegida\nServer Components"]
        CB["auth/callback/route.ts\nTroca code por sessão OAuth\nexchangeCodeForSession"]
    end

    subgraph COMP ["components/"]
        UI["ui/\n55 componentes shadcn/ui\ncopiados localmente"]
    end

    PROXY -->|"redireciona se não autenticado"| DASH
    PROXY -->|"redireciona se já logado"| AUTH
    SC --> AUTH
    SS --> DASH
    SS --> CB
    UT --> UI
    GLO --> UI
```

---

## Arquivo por arquivo — detalhe e importância

### `proxy.ts` — o guardião das rotas

O Next.js 16 depreciou o `middleware.ts`. O equivalente é o `proxy.ts`. Ele roda em **toda requisição** e faz duas coisas:

1. **Refresca a sessão Supabase** nos cookies (sem isso, o usuário é deslogado sem avisar)
2. **Protege rotas**: `/dashboard/*` → `/login` se não autenticado; `/login` e `/register` → `/dashboard` se já logado

> Nunca remova ou renomeie este arquivo — a auth quebra.

---

### `lib/supabase/client.ts` — cliente do browser

```
createBrowserClient(url, key)
```

Usar **somente em Client Components** (`"use client"`). Páginas de auth (login, register) usam este cliente para `signInWithPassword` e `signUp`.

---

### `lib/supabase/server.ts` — cliente do servidor

```
createServerClient(url, key, { cookies })
```

Usar em **Server Components**, **Route Handlers** e **Server Actions**. Lê e escreve cookies via `next/headers`. Nunca importar em Client Components — exporia a service role key.

---

### `lib/utils.ts` — helper `cn()`

Une `clsx` (condicionais) e `tailwind-merge` (resolve conflitos de classes Tailwind). Todo componente shadcn usa isso. Exemplo:

```ts
cn("px-4 py-2", isActive && "bg-primary", className)
```

---

### `app/globals.css` — coração do Design System

Define **34 tokens CSS semânticos** em oklch para light e dark mode, mais tokens de sidebar e chart. Estes tokens são o que faz o shadcn/ui funcionar com as cores certas. Ver `docs/DESIGN-SYSTEM.md` para detalhes.

---

### `app/(auth)/` — páginas de autenticação

`login/` e `register/` são **Client Components** (precisam de `useState` para os formulários). Usam o browser client. São rotas públicas — o `proxy.ts` redireciona para `/dashboard` se o usuário já estiver logado.

---

### `app/(dashboard)/` — área protegida

Server Components por padrão. Cada página faz `getUser()` e redireciona para `/login` se o usuário for null — defesa dupla além do `proxy.ts`. Adicionar todas as páginas do produto aqui.

---

### `app/auth/callback/route.ts` — rota de callback OAuth

Fica **fora** do grupo `(auth)` propositalmente. Troca o `code` da URL por uma sessão Supabase via `exchangeCodeForSession` e redireciona para `/dashboard`. Necessário para magic links e OAuth social.

---

### `components/ui/` — 55 componentes shadcn

Não é uma biblioteca — são arquivos copiados no projeto. Podem ser editados livremente. Ver `docs/DESIGN-SYSTEM.md` para a lista completa e como gerenciar.

---

## Decisões arquiteturais

| Decisão | Alternativa descartada | Motivo |
|---------|----------------------|--------|
| `proxy.ts` (não `middleware.ts`) | `middleware.ts` | Depreciado no Next.js 16 |
| `@supabase/ssr` | `@supabase/auth-helpers-nextjs` | Legado, não mantido |
| Server Components por padrão | Client Components | Melhor performance, acesso a dados no servidor |
| Dark mode via classe `.dark` | `prefers-color-scheme` | Controle via JS, respeita preferência explícita do usuário |
| Tokens oklch | hex / hsl | Padrão shadcn/ui, melhor suporte a P3 e dark mode |
| shadcn/ui (copia local) | Biblioteca de UI externa | Componentes editáveis, sem lock-in |

---

## Fluxo de autenticação completo

```mermaid
sequenceDiagram
    participant Browser
    participant Proxy as proxy.ts
    participant Auth as (auth)/login
    participant Callback as auth/callback
    participant Dashboard as (dashboard)
    participant Supabase

    Browser->>Proxy: GET /dashboard
    Proxy->>Proxy: getUser() — sem sessão
    Proxy->>Browser: redirect /login

    Browser->>Auth: GET /login
    Auth->>Browser: Formulário de login

    Browser->>Supabase: signInWithPassword(email, password)
    Supabase->>Browser: Sessão nos cookies

    Browser->>Proxy: GET /dashboard
    Proxy->>Proxy: getUser() — sessão válida
    Proxy->>Proxy: Refresca cookies
    Proxy->>Dashboard: Passa a requisição

    Dashboard->>Supabase: getUser() (defesa dupla)
    Supabase->>Dashboard: user
    Dashboard->>Browser: Página do dashboard
```

---

## Dependências e para que servem

### Produção

| Pacote | Para que serve |
|--------|---------------|
| `next` | Framework principal |
| `react` + `react-dom` | UI library |
| `@supabase/ssr` | Auth + banco com suporte a cookies SSR |
| `@supabase/supabase-js` | Cliente base do Supabase |
| `tailwind-merge` | Resolve conflitos de classes Tailwind no `cn()` |
| `clsx` | Condicionais de classes no `cn()` |
| `class-variance-authority` | Variantes tipadas nos componentes shadcn (cva) |
| `lucide-react` | Ícones — padrão shadcn/ui |
| `next-themes` | Toggle light/dark mode |
| `sonner` | Toasts / notificações |
| `recharts` | Gráficos (Chart components do shadcn) |
| `date-fns` | Manipulação de datas (DatePicker) |
| `react-day-picker` | Calendário do DatePicker |
| `embla-carousel-react` | Carousel |
| `input-otp` | Campo de OTP |
| `vaul` | Drawer (gaveta mobile) |
| `cmdk` | Command palette |
| `react-resizable-panels` | Layouts com painéis redimensionáveis |
| `@base-ui/react` | Primitivos acessíveis (NumberField, etc.) |
| `tw-animate-css` | Animações CSS para Tailwind |

### Dev

| Pacote | Para que serve |
|--------|---------------|
| `storybook` + `@storybook/nextjs` | Documentação e testes de componentes |
| `@storybook/addon-a11y` | Auditoria de acessibilidade no Storybook |
| `@storybook/addon-themes` | Toggle dark/light no Storybook |
| `typescript` | Tipagem estática |
| `eslint` + `eslint-config-next` | Linting com regras do Next.js |
| `prettier` + `prettier-plugin-tailwindcss` | Formatação + ordenação de classes |
| `tailwindcss` + `@tailwindcss/postcss` | CSS utility-first |
