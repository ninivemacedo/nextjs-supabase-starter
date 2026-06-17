# panqueca_os

Webapp fullstack moderna em Next.js com Supabase.

## Stack

| Camada | Tecnologia |
|--------|-----------|
| Framework | Next.js 15 (App Router) |
| UI | React 19 + Tailwind CSS |
| Auth | Supabase Auth |
| Banco de dados | Supabase (PostgreSQL) |
| Storage | Supabase Storage |
| Deploy | A definir |

## Pré-requisitos

- Node.js 20+
- Conta no [Supabase](https://supabase.com)

## Setup local

1. Clone o repositório
2. Instale as dependências:
   ```bash
   npm install
   ```
3. Copie o arquivo de variáveis de ambiente:
   ```bash
   cp .env.example .env.local
   ```
4. Preencha as variáveis em `.env.local` com os valores do seu projeto Supabase
5. Rode o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```
6. Acesse [http://localhost:3000](http://localhost:3000)

## Estrutura do projeto

```
panqueca_os/
├── app/                  # Next.js App Router (páginas e layouts)
│   ├── (auth)/           # Rotas de autenticação
│   └── (dashboard)/      # Rotas protegidas
├── components/           # Componentes React reutilizáveis
├── lib/                  # Utilitários e clientes (Supabase, etc.)
├── public/               # Arquivos estáticos
└── supabase/             # Migrations e seeds do banco
    └── migrations/
```

## Variáveis de ambiente

Veja `.env.example` para a lista completa de variáveis necessárias.

## Banco de dados

As migrations ficam em `supabase/migrations/`. Para aplicar:

```bash
# Via Supabase CLI (após instalar: npm i -g supabase)
supabase db push
```
