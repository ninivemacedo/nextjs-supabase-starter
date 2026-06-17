# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Comandos

```bash
npm run dev      # servidor de desenvolvimento em localhost:3000
npm run build    # build de produção (TypeScript + lint incluídos)
npm run lint     # ESLint (Next.js flat config)
```

Não há testes automatizados configurados.

## Stack

- **Next.js 16** com App Router. ⚠️ APIs podem diferir do treinamento — verificar `node_modules/next/dist/docs/` antes de escrever código novo (ver `AGENTS.md`).
- **React 19**, **TypeScript** estrito (sem `any`), **Tailwind CSS v4**
- **Supabase** via `@supabase/ssr` (nunca usar o legado `@supabase/auth-helpers-nextjs`)
- **Linguagem do código:** inglês. **Comunicação com a usuária:** português brasileiro, linguagem simples — ela não tem experiência em desenvolvimento. Nunca use termos técnicos sem explicar o que significam. Prefira agir autonomamente a pedir que ela rode comandos manualmente.

## Variáveis de ambiente

Ver `.env.example`. Obrigatórias em `.env.local`:

```
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY
SUPABASE_SERVICE_ROLE_KEY   # server-side only
NEXT_PUBLIC_SITE_URL        # opcional, para redirects de auth
```

## Arquitetura de auth

O fluxo usa cookies gerenciados pelo `proxy.ts` + `@supabase/ssr`. As partes:

**`proxy.ts`** (equivalente ao `middleware.ts`, depreciado no Next.js 16) — executado em toda requisição. Refresca a sessão Supabase nos cookies e aplica duas regras de rota: redireciona `/dashboard/*` para `/login` se não autenticado; redireciona `/login` e `/register` para `/dashboard` se já autenticado.

**`lib/supabase/server.ts`** — `createServerClient` que lê/escreve cookies via `next/headers`. Usar em Server Components e Route Handlers.

**`lib/supabase/client.ts`** — `createBrowserClient`. Usar apenas em Client Components (`"use client"`).

**`app/(auth)/`** — páginas de login e register são Client Components (formulários com `useState`), usam o browser client para `signInWithPassword` / `signUp`.

**`app/auth/callback/route.ts`** — Route Handler fora do grupo `(auth)`. Troca o `code` por sessão (`exchangeCodeForSession`) e redireciona para `/dashboard`.

**`app/(dashboard)/`** — Server Components. Cada página chama `supabase.auth.getUser()` e faz `redirect("/login")` se `user` for null — defesa em camadas além do `proxy.ts`.

## Estrutura de pastas

```
app/
  (auth)/           # login, register — Client Components
  (dashboard)/      # área protegida — Server Components
  auth/callback/    # route handler de OAuth/magic link
  layout.tsx
  page.tsx
lib/
  supabase/
    client.ts       # createBrowserClient
    server.ts       # createServerClient
proxy.ts            # proteção de rotas + refresh de sessão
```

`components/` e `supabase/migrations/` ainda não existem — criar quando necessário.

## Orquestração de agentes

Este projeto tem dois papéis distintos. Identifique o tipo de tarefa e adote o papel correto automaticamente — sem precisar que a usuária chame um comando manualmente.

**Adote o papel DevOps** (instrução em `.claude/commands/devops.md`) quando a tarefa envolver:
- Aplicar migrations no Supabase
- Gerenciar branches de preview
- Deploy ou rollback no Vercel
- Ler logs ou rodar advisors de saúde
- Gerenciar variáveis de ambiente
- Qualquer operação direta em produção

**Use os commands de scaffolding** quando a tarefa envolver criar código novo:
- `/new-page`, `/new-component`, `/new-feature`, `/new-migration`, `/gen-types`

**Regra de ouro:** se uma tarefa misturar os dois (ex: "cria a migration e aplica no banco"), divida — primeiro o papel Dev cria o arquivo, depois o papel DevOps aplica. Nunca misture os escopos numa mesma operação.

Para tarefas de infraestrutura complexas e demoradas, use o `Agent` tool para spawnar o DevOps como subagente em background.

## Regras de segurança

- `SUPABASE_SERVICE_ROLE_KEY` nunca em Client Components ou no bundle do browser.
- RLS ativado em todas as tabelas Supabase.
- Lógica sensível fica em Server Components, Server Actions ou Route Handlers.

## Padrões de código

- Server Components por padrão; `"use client"` só quando necessário (estado, efeitos, event handlers).
- Server Actions para mutações de formulário — não criar Route Handlers desnecessários.
- `async/await` em vez de `.then()`.
- Tipar sempre props, retornos e dados do banco (usar tipos gerados pelo Supabase quando disponíveis).
- Não adicionar bibliotecas sem perguntar primeiro.
- Não criar arquivos `.md` extras sem pedido explícito.
