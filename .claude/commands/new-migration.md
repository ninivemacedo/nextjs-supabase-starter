Crie uma nova migration SQL para o Supabase neste projeto.

Argumento recebido (descrição da migration, ex: `create_posts_table` ou `add_avatar_to_users`): $ARGUMENTS

## Passos

1. **Gere o timestamp** no formato `YYYYMMDDHHMMSS` usando a data/hora atual (UTC).

2. **Determine o nome do arquivo**: `{timestamp}_{descricao}.sql`
   - A descrição vem do argumento em snake_case
   - Se o argumento estiver vazio, pergunte o que a migration vai fazer antes de continuar

3. **Crie o diretório** `supabase/migrations/` se não existir.

4. **Crie o arquivo** `supabase/migrations/{timestamp}_{descricao}.sql`

5. **Use o template apropriado** com base na descrição:

**Criar tabela (padrão quando a descrição começa com `create_`):**
```sql
-- Habilita extensão se necessário (remover se não precisar)
-- create extension if not exists "uuid-ossp";

create table if not exists public.nome_tabela (
  id uuid primary key default gen_random_uuid(),
  -- adicione colunas aqui
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Row Level Security
alter table public.nome_tabela enable row level security;

-- Políticas (ajuste conforme a lógica de negócio)
create policy "Usuários autenticados podem ver seus próprios registros"
  on public.nome_tabela
  for select
  to authenticated
  using (auth.uid() = user_id);

create policy "Usuários autenticados podem criar registros"
  on public.nome_tabela
  for insert
  to authenticated
  with check (auth.uid() = user_id);
```

**Alterar tabela (quando a descrição começa com `add_` ou `alter_`):**
```sql
alter table public.nome_tabela
  add column if not exists nome_coluna tipo;
```

**Drop / rename (outras operações):**
```sql
-- Escreva a operação específica aqui
```

6. Adapte o template ao que foi pedido no argumento — não deixe placeholders genéricos sem ajustar.

7. Após criar, informe:
   - Caminho do arquivo criado
   - Como aplicar: via Supabase Dashboard (SQL Editor) ou `npx supabase db push` (se o CLI estiver configurado)
   - Lembre que RLS deve estar habilitado em todas as tabelas novas
