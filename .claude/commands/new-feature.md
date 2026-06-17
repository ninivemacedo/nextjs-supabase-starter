Scaffold completo de uma nova feature neste projeto: migration + página + server action.

Argumento recebido (nome da feature, ex: `posts`, `tasks`, `products`): $ARGUMENTS

## O que este comando faz

Cria os três artefatos que toda feature nova precisa:
1. Migration SQL com a tabela principal e RLS
2. Página protegida no dashboard
3. Server Action para a mutação principal (criar registro)

## Passos

1. **Se o argumento estiver vazio**, pergunte:
   - Nome da feature (ex: "posts")
   - Quais campos a tabela terá (além de `id`, `user_id`, `created_at`, `updated_at`)
   - Qual a mutação principal (criar, atualizar, deletar?)

2. **Crie a migration** `supabase/migrations/{timestamp}_create_{feature}_table.sql`:
```sql
create table if not exists public.{feature} (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  -- campos específicos da feature
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.{feature} enable row level security;

create policy "Usuários veem seus próprios registros"
  on public.{feature} for select
  to authenticated
  using (auth.uid() = user_id);

create policy "Usuários criam seus próprios registros"
  on public.{feature} for insert
  to authenticated
  with check (auth.uid() = user_id);

create policy "Usuários atualizam seus próprios registros"
  on public.{feature} for update
  to authenticated
  using (auth.uid() = user_id);

create policy "Usuários deletam seus próprios registros"
  on public.{feature} for delete
  to authenticated
  using (auth.uid() = user_id);
```

3. **Crie o Server Action** `app/actions/{feature}.ts`:
```typescript
"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function create{Feature}(formData: FormData) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) throw new Error("Não autenticado");

  const { error } = await supabase.from("{feature}").insert({
    user_id: user.id,
    // campos do formData aqui
  });

  if (error) throw new Error(error.message);

  revalidatePath("/dashboard/{feature}");
}
```

4. **Crie a página** `app/(dashboard)/dashboard/{feature}/page.tsx`:
```typescript
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export default async function {Feature}Page() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const { data: items } = await supabase
    .from("{feature}")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <main className="min-h-screen p-8">
      <h1 className="text-2xl font-semibold text-gray-900">{Feature}</h1>
      <pre className="mt-4 text-sm text-gray-600">{JSON.stringify(items, null, 2)}</pre>
    </main>
  );
}
```

5. **Crie o diretório** `app/actions/` se não existir.

6. **Após criar tudo**, mostre um resumo com:
   - Os 3 arquivos criados e seus caminhos
   - Próximos passos: aplicar a migration no Supabase Dashboard → rodar `/gen-types` → implementar o UI real da página
