# TASKS.md — Roteiro de Setup do Projeto

Arquivo de handoff: guia passo a passo para construir o projeto do zero.
Marque cada item com ✅ quando concluído.

---

## Fase 1 — Fundação (documentação e configuração)

- [x] Criar README.md
- [x] Criar .env.example
- [x] Criar CLAUDE.md
- [x] Criar TASKS.md (este arquivo)
- [x] Criar .gitignore
- [ ] Fazer o primeiro commit no GitHub

---

## Fase 2 — Scaffold do projeto Next.js

- [ ] Rodar `npx create-next-app@latest` com TypeScript + Tailwind + App Router
- [ ] Instalar dependências do Supabase:
  ```bash
  npm install @supabase/supabase-js @supabase/ssr
  ```
- [ ] Criar `.env.local` a partir de `.env.example` e preencher com as chaves do Supabase
- [ ] Criar `lib/supabase/client.ts` (browser client)
- [ ] Criar `lib/supabase/server.ts` (server client)
- [ ] Criar `middleware.ts` na raiz (refresh de sessão automático)

---

## Fase 3 — Supabase: projeto e banco

- [ ] Criar projeto no [Supabase Dashboard](https://supabase.com/dashboard)
- [ ] Copiar `Project URL` e `anon key` para `.env.local`
- [ ] Ativar RLS nas tabelas (padrão para todas)
- [ ] Criar primeira migration (tabela de usuários/perfil, se necessário)

---

## Fase 4 — Autenticação

- [ ] Configurar provedor de auth no Supabase (email/senha como base)
- [ ] Criar página `/login`
- [ ] Criar página `/register`
- [ ] Criar rota de callback `/auth/callback/route.ts`
- [ ] Proteger rotas do dashboard via middleware
- [ ] Testar fluxo completo: cadastro → login → logout

---

## Fase 5 — Layout e UI base

- [ ] Definir layout raiz (`app/layout.tsx`) com providers
- [ ] Criar layout do dashboard (`app/(dashboard)/layout.tsx`) com sidebar/navbar
- [ ] Criar componentes UI base: Button, Input, Card
- [ ] Definir paleta de cores e tipografia no Tailwind

---

## Fase 6 — Features do produto

> A preencher conforme o produto for definido.

- [ ] Feature 1: ...
- [ ] Feature 2: ...

---

## Fase 7 — Deploy

- [ ] Configurar variáveis de ambiente na plataforma de deploy
- [ ] Configurar URL de redirect do Supabase Auth para produção
- [ ] Primeiro deploy em produção
- [ ] Testar fluxo de auth em produção

---

## Notas e decisões

| Data | Decisão | Motivo |
|------|---------|--------|
| 2026-06-17 | Stack: Next.js 15 + Supabase | Fullstack JS moderno com BaaS completo |
| 2026-06-17 | App Router (não Pages Router) | Padrão atual do Next.js, Server Components |
| 2026-06-17 | `@supabase/ssr` (não auth-helpers) | Pacote atual recomendado pelo Supabase |
