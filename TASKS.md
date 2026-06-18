# TASKS.md — Estado do Projeto

> Fonte de verdade para o Claude Code: leia este arquivo no início de toda conversa para saber onde o projeto está e qual é o próximo passo.
> Atualize cada item ao concluir. Consulte `docs/BACKLOG.md` para o detalhamento de features.

---

## Fase atual: Template pronto — aguardando primeiro projeto real

---

## ✅ Fase 1 — Fundação e configuração

- [x] Criar README.md
- [x] Criar `.env.example`
- [x] Criar `CLAUDE.md` com stack, arquitetura e padrões
- [x] Criar `TASKS.md` (este arquivo)
- [x] Criar `AGENTS.md` (regras para agentes sobre Next.js 16)
- [x] Criar `.gitignore`
- [x] Primeiro commit no GitHub

---

## ✅ Fase 2 — Scaffold Next.js + Supabase

- [x] `npx create-next-app@latest` — Next.js 16, TypeScript, Tailwind, App Router
- [x] Instalar `@supabase/supabase-js` e `@supabase/ssr`
- [x] Criar `.env.local` com chaves do Supabase
- [x] Criar `lib/supabase/client.ts` (browser client — `createBrowserClient`)
- [x] Criar `lib/supabase/server.ts` (server client — `createServerClient`)
- [x] Criar `proxy.ts` (equivalente ao middleware no Next.js 16 — refresh de sessão + proteção de rotas)

---

## ✅ Fase 3 — Supabase: projeto e banco

- [x] Projeto criado no Supabase Dashboard
- [x] `NEXT_PUBLIC_SUPABASE_URL` e `NEXT_PUBLIC_SUPABASE_ANON_KEY` configurados
- [x] RLS ativo por padrão em novas tabelas

---

## ✅ Fase 4 — Autenticação

- [x] Provedor email/senha configurado no Supabase
- [x] Página `/login` (Client Component com `signInWithPassword`)
- [x] Página `/register` (Client Component com `signUp`)
- [x] Rota `/auth/callback/route.ts` (troca code por sessão)
- [x] Proteção de rotas via `proxy.ts` (redireciona `/dashboard/*` → `/login` se não autenticado)
- [x] Proteção dupla nas páginas de dashboard (Server Component com `getUser()` + `redirect`)
- [x] Fluxo completo testado: cadastro → login → logout

---

## ✅ Fase 5 — Layout e UI base

- [x] `app/layout.tsx` com fontes Geist Sans + Geist Mono via `next/font`
- [x] `app/(dashboard)/layout.tsx` — layout da área protegida
- [x] `app/globals.css` — tokens shadcn/ui em formato oklch (light + dark mode via `.dark`)
- [x] `lib/utils.ts` — helper `cn()` (clsx + tailwind-merge)
- [x] Prettier configurado com `.prettierrc`
- [x] ESLint configurado (Next.js flat config)

---

## ✅ Fase 6 — Design System (shadcn/ui)

- [x] shadcn/ui instalado (style: `base-nova`, baseColor: `neutral`)
- [x] **55 componentes instalados** em `components/ui/`
- [x] `app/globals.css` reescrito com tokens oklch completos (34 tokens semânticos + sidebar + chart)
- [x] Dark mode configurado via classe `.dark` (não `prefers-color-scheme`)
- [x] `hooks/use-mobile.ts` gerado como dependência do Sidebar
- [x] Catálogo documentado em `.claude/skills/ds-components/SKILL.md`
- [x] Tokens documentados em `.claude/skills/ds-foundations/SKILL.md`

---

## ✅ Fase 7 — Storybook

- [x] Storybook 8.x instalado e configurado para Next.js App Router + Tailwind v4
- [x] Agente `storybook-expert` configurado em `.claude/agents/`
- [x] Skills `/sb-story`, `/sb-audit`, `/sb-docs`, `/sb-a11y`, `/sb-test` disponíveis
- [x] **55 stories criadas** para todos os componentes ui/ (Blocos 1–5 completos)

---

## ✅ Fase 8 — Infraestrutura de agentes e skills

- [x] **9 agentes** especializados em `.claude/agents/`:
  - `frontend` — UI, páginas, componentes
  - `devops` — Supabase, Vercel, migrations
  - `review` — code review do diff
  - `storybook-expert` — stories, docs, testes
  - `briefing` — discovery e entrevista guiada
  - `pm` — Product Manager, PRD
  - `sm` — Scrum Master, backlog, sprints
  - `qa` — Quality Assurance completo
  - `designops` — Design System governance
- [x] **25 skills** em `.claude/skills/`:
  - Planejamento: `/briefing`, `/prd`, `/prd-epic`, `/prd-review`, `/backlog`, `/sprint`, `/refine`, `/progress`, `/status`, `/sm`
  - Design System: `/ds-foundations`, `/ds-components`, `/ds-manage`, `/designops`
  - Qualidade: `/qa`, `/qa-audit`, `/qa-security`, `/qa-a11y`, `/qa-perf`, `/qa-test`, `/qa-gate`
  - Storybook: `/sb-docs`, `/sb-a11y`, `/sb-test`
  - Banco: `/db-migration`
- [x] Memória persistente configurada para todos os agentes em `.claude/agent-memory/`
- [x] `docs/WORKFLOW-PLANNING.md` — workflow completo com diagramas Mermaid

---

## ⏳ Pendente — Por projeto (não do template)

> Estas etapas são executadas para cada novo produto construído sobre este template.
> O workflow completo está documentado em `docs/WORKFLOW-PLANNING.md`.

### Pipeline de planejamento (executar nesta ordem)

- [ ] `/briefing` — entrevista guiada de discovery → `docs/BRIEFING.md`
- [ ] `/prd` — Product Manager traduz briefing em épicos → `docs/PRD.md`
- [ ] `/backlog` — Scrum Master decompõe PRD em stories → `docs/BACKLOG.md`
- [ ] `/qa-gate` — QA valida todos os artefatos (APROVADO/REPROVADO)
- [ ] `/sprint plan` — planejar primeiro sprint

### Desenvolvimento

- [ ] Feature 1: _(definir após briefing)_
- [ ] Feature 2: ...

### Deploy

- [ ] Configurar variáveis de ambiente na Vercel
- [ ] Configurar URL de redirect do Supabase Auth para produção
- [ ] `/deploy` — primeiro deploy em produção
- [ ] `/qa-audit` — auditoria completa antes do lançamento

---

## Notas e decisões

| Data | Decisão | Motivo |
|------|---------|--------|
| 2026-06-17 | Stack: Next.js 16 + Supabase | Fullstack JS moderno com BaaS completo |
| 2026-06-17 | App Router (não Pages Router) | Padrão atual do Next.js, Server Components |
| 2026-06-17 | `@supabase/ssr` (não auth-helpers) | Pacote atual recomendado pelo Supabase |
| 2026-06-17 | `proxy.ts` (não `middleware.ts`) | `middleware.ts` foi depreciado no Next.js 16 |
| 2026-06-18 | shadcn/ui style `base-nova` | Estilo moderno com base-color neutral |
| 2026-06-18 | 55 componentes shadcn instalados | Catálogo completo disponível desde o início |
| 2026-06-18 | Tokens em oklch (não hex) | Padrão do shadcn/ui — melhor suporte a P3 e dark mode |
| 2026-06-18 | Dark mode via classe `.dark` | Controle via JS/estado, não via media query |
| 2026-06-18 | 9 agentes + 25 skills importados do Vanguarda | Pipeline completo de planejamento + QA + DS governance |
| 2026-06-18 | `docs/STACK.md` criado | Mapa de arquivos, dependências e decisões arquiteturais |
| 2026-06-18 | `docs/DESIGN-SYSTEM.md` criado | Separação de governança (DesignOps + SB Expert) vs uso (Frontend) |
