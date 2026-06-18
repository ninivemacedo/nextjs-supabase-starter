# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Leitura obrigatória ao iniciar qualquer conversa

1. **`TASKS.md`** — estado atual do projeto: o que foi feito, o que está em progresso, próximo passo. É a fonte de verdade.
2. **`docs/WORKFLOW-PLANNING.md`** — workflow completo com diagramas: como este projeto é desenvolvido do briefing ao deploy.
3. **`docs/STACK.md`** — mapa de todos os arquivos, dependências e decisões arquiteturais. Ler para entender o que existe e por quê.
4. **`docs/DESIGN-SYSTEM.md`** — como o DS funciona: governança (DesignOps + Storybook Expert) vs uso (Frontend Agent).
5. **`docs/BACKLOG.md`** — se existir: stories e tasks detalhadas do produto em construção.

## Comandos

```bash
npm run dev            # servidor de desenvolvimento em localhost:3000
npm run build          # build de produção (TypeScript + lint incluídos)
npm run lint           # ESLint (Next.js flat config)
npm run storybook      # Storybook em localhost:6006
npm run build-storybook # build estático do Storybook
npm run format         # formata todos os arquivos com Prettier
npm run format:check   # verifica formatação sem alterar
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

Este projeto tem agentes especializados em `.claude/agents/`. Identifique a tarefa e spawne o agente correto via `Agent` tool — sem precisar que a usuária chame manualmente.

### Agentes disponíveis

| Agente | Quando usar |
|---|---|
| `devops` | Infraestrutura: migrations, deploys, logs, branches, env vars |
| `frontend` | UI: páginas, componentes, layouts, auth guards |
| `review` | Code review do diff antes de commitar |
| `storybook-expert` | Stories, documentação, testes e acessibilidade no Storybook |
| `briefing` | Discovery: entrevista guiada para transformar ideia em briefing estruturado |
| `pm` | Product Manager: gera PRD a partir do briefing |
| `sm` | Scrum Master: decompõe PRD em stories, organiza sprints |
| `qa` | Quality Assurance: testes, acessibilidade, performance, segurança |
| `designops` | Design System: instala componentes shadcn, gerencia tokens, audita compliance |

**Regra de ouro para tarefas mistas** (ex: "cria a feature e aplica no banco"):
1. Agente `frontend` cria os arquivos de código + migration SQL
2. Agente `devops` aplica a migration no Supabase
Nunca misture os escopos numa mesma operação.

### Skills disponíveis (`.claude/skills/`)

Skills são invocadas diretamente pelo usuário ou pelo CS. Cada uma delega para o agente correto.

**Planejamento (pipeline: briefing → prd → backlog → sprint)**

| Skill | Agente | O que faz |
|---|---|---|
| `/briefing` | briefing | Entrevista guiada de discovery → `docs/BRIEFING.md` |
| `/prd` | pm | Gera PRD a partir do briefing → `docs/PRD.md` |
| `/prd-epic <nome>` | pm | Adiciona ou detalha um épico no PRD |
| `/prd-review` | pm | Revisa PRD existente com scorecard |
| `/backlog` | sm | Decompõe PRD em stories e tasks → `docs/BACKLOG.md` |
| `/sprint` | sm | Planeja ou reorganiza sprints |
| `/refine` | sm | Refina stories (divide, re-estima, atualiza AC) |
| `/progress` | sm | Rastreia progresso das stories e sprints |
| `/status` | Explore | Estado atual do projeto (git, planejamento, saúde) |
| `/sm` | sm | Qualquer tarefa de Scrum Master avulsa |

**Design System**

| Skill | Agente | O que faz |
|---|---|---|
| `/ds-foundations` | — | Referência de tokens, tipografia, cores (ref. estática) |
| `/ds-components` | — | Catálogo de componentes shadcn instalados (ref. estática) |
| `/ds-manage <ação>` | designops | Instala componentes, atualiza tokens, audita compliance |
| `/designops` | designops | Qualquer tarefa de Design System avulsa |

**Qualidade**

| Skill | Agente | O que faz |
|---|---|---|
| `/qa-audit` | qa | Auditoria completa (testes + a11y + perf + segurança) |
| `/qa-security` | qa | Auditoria de segurança em 6 áreas |
| `/qa-a11y` | qa | Acessibilidade WCAG 2.1 AA (app) |
| `/qa-perf` | qa | Performance / Core Web Vitals |
| `/qa-test` | qa | Executa testes e verifica cobertura |
| `/qa-gate` | qa | Valida artefatos de planejamento (briefing/PRD/backlog) |
| `/qa` | qa | Qualquer tarefa de QA avulsa |

**Frontend & infra (commands em `.claude/commands/`)**

| Command | Agente | O que faz |
|---|---|---|
| `/new-page` | frontend | Scaffold de página com template correto |
| `/new-component` | frontend | Componente TypeScript com props tipadas |
| `/new-migration` | frontend | Arquivo SQL com RLS template |
| `/new-feature` | frontend + devops | Scaffold completo: página + action + migration |
| `/auth-guard` | frontend | Adiciona proteção de auth a uma rota |
| `/gen-types` | devops | Gera `types/database.ts` do schema Supabase |
| `/deploy` | devops | Deploy no Vercel |
| `/devops` | devops | Qualquer tarefa de infra avulsa |
| `/review` | review | Code review do diff atual |
| `/db-migration` | devops | Cria e aplica migration no Supabase |

**Storybook**

| Skill/Command | Agente | O que faz |
|---|---|---|
| `/sb-story` | storybook-expert | Cria stories CSF3 para um componente |
| `/sb-audit` | storybook-expert | Audita cobertura de stories |
| `/sb-docs` | storybook-expert | Cria documentação MDX no Storybook |
| `/sb-a11y` | storybook-expert | Audita acessibilidade no Storybook |
| `/sb-test` | storybook-expert | Adiciona interaction tests com play functions |

### Memória persistente dos agentes

Os agentes registram aprendizados em `.claude/agent-memory/`:
- `devops/MEMORY.md` — padrões de infra, migrações aplicadas, incidentes
- `frontend/MEMORY.md` — componentes existentes, domínios mapeados
- `storybook-expert/MEMORY.md` — padrões de stories
- `briefing/MEMORY.md` — padrões de discovery
- `pm/MEMORY.md` — padrões de PRD
- `sm/MEMORY.md` — padrões de decomposição
- `qa/MEMORY.md` — findings de segurança, baselines de performance
- `designops/MEMORY.md` — componentes instalados, decisões de tokens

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
