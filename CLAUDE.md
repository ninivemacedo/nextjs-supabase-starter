# CLAUDE.md — Guia para o Claude Code

Instruções permanentes para o assistente neste projeto.

## Stack e convenções

- **Framework:** Next.js **16** com App Router. ⚠️ APIs podem diferir do treinamento — verificar `node_modules/next/dist/docs/` antes de escrever código novo (ver `AGENTS.md`). Sempre usar Server Components por padrão; Client Components (`"use client"`) apenas quando necessário (interatividade, hooks de estado/efeito).
- **Estilo:** Tailwind CSS. Sem CSS modules ou styled-components.
- **Auth + DB + Storage:** Supabase. Usar `@supabase/ssr` para integração com Next.js (não o pacote `@supabase/auth-helpers-nextjs`, que é legado).
- **Tipagem:** TypeScript estrito. Sempre tipar props, retornos de função e dados do banco.
- **Linguagem do código:** Inglês (variáveis, funções, comentários). Comunicação com a usuária: Português brasileiro.

## Estrutura de pastas

```
app/
  (auth)/         # login, register, callback
  (dashboard)/    # área protegida — requer sessão
  layout.tsx      # layout raiz
  page.tsx        # home pública
components/
  ui/             # primitivos (Button, Input, Card...)
  [feature]/      # componentes por domínio
lib/
  supabase/
    client.ts     # createBrowserClient
    server.ts     # createServerClient
  utils.ts        # utilitários gerais
supabase/
  migrations/     # SQL versionado
```

> **Next.js 16:** o arquivo de proxy/middleware chama-se `proxy.ts` (não `middleware.ts`, que foi depreciado).

## Regras de segurança

- **Nunca** expor `SUPABASE_SERVICE_ROLE_KEY` em Client Components ou no browser.
- Toda lógica sensível fica em Server Components, Server Actions ou Route Handlers.
- Row Level Security (RLS) ativado em todas as tabelas do Supabase.

## Padrões de código

- Sem comentários óbvios — só comentar o "por quê", nunca o "o quê".
- Sem `any` em TypeScript. Usar tipos gerados pelo Supabase quando disponíveis.
- Preferir `async/await` sobre `.then()`.
- Server Actions para mutações de formulário (não criar API routes desnecessárias).

## O que NÃO fazer

- Não criar arquivos `.md` de documentação extras, a não ser que explicitamente pedido.
- Não adicionar bibliotecas sem perguntar primeiro.
- Não usar `pages/` — este projeto usa exclusivamente o App Router.

## Referências

- [Supabase + Next.js Guide](https://supabase.com/docs/guides/getting-started/quickstarts/nextjs)
- [Next.js App Router Docs](https://nextjs.org/docs/app)
