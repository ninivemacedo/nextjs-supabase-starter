Crie uma nova migration SQL para o Supabase seguindo os padrões do projeto.

Descrição: $ARGUMENTS

## Passos (papel: Frontend cria o arquivo, DevOps aplica)

1. **Gere o timestamp** no formato `YYYYMMDDHHMMSS` com a data/hora atual (UTC)
2. **Crie o diretório** `supabase/migrations/` se não existir
3. **Crie o arquivo** `supabase/migrations/{timestamp}_{descricao_em_snake_case}.sql`

### Template — criar tabela

```sql
create table if not exists public.nome_tabela (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  -- adicione colunas aqui
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Row Level Security (obrigatório em todas as tabelas)
alter table public.nome_tabela enable row level security;

create policy "Usuários veem seus próprios registros"
  on public.nome_tabela for select to authenticated
  using (auth.uid() = user_id);

create policy "Usuários criam seus próprios registros"
  on public.nome_tabela for insert to authenticated
  with check (auth.uid() = user_id);

create policy "Usuários atualizam seus próprios registros"
  on public.nome_tabela for update to authenticated
  using (auth.uid() = user_id);

create policy "Usuários deletam seus próprios registros"
  on public.nome_tabela for delete to authenticated
  using (auth.uid() = user_id);
```

### Template — alterar tabela

```sql
alter table public.nome_tabela
  add column if not exists nome_coluna tipo;
```

4. Adapte o template ao que foi pedido — sem placeholders genéricos
5. Após criar o arquivo, avise: **"Migration criada. Para aplicar no banco, use `/devops aplica a migration [nome-do-arquivo]`"**

Se a descrição estiver vazia, pergunte o que a migration vai fazer antes de continuar.
