Scaffold completo de uma nova feature: migration SQL + página protegida + server action.

Nome da feature (ex: `posts`, `tasks`): $ARGUMENTS

## Divisão de papéis

Este command orquestra dois agentes:
- **Frontend**: cria a página e o server action
- **DevOps**: será acionado separadamente para aplicar a migration

## O que criar

### 1. Migration — `supabase/migrations/{timestamp}_create_{feature}_table.sql`

```sql
create table if not exists public.{feature} (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  -- adicione campos específicos aqui
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.{feature} enable row level security;

create policy "Usuários veem seus próprios registros"
  on public.{feature} for select to authenticated using (auth.uid() = user_id);

create policy "Usuários criam seus próprios registros"
  on public.{feature} for insert to authenticated with check (auth.uid() = user_id);

create policy "Usuários atualizam seus próprios registros"
  on public.{feature} for update to authenticated using (auth.uid() = user_id);

create policy "Usuários deletam seus próprios registros"
  on public.{feature} for delete to authenticated using (auth.uid() = user_id);
```

### 2. Server Action — `app/actions/{feature}.ts`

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

### 3. Página — `app/(dashboard)/dashboard/{feature}/page.tsx`

```typescript
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export default async function {Feature}Page() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: items } = await supabase
    .from("{feature}")
    .select("id, created_at")
    .order("created_at", { ascending: false });

  return (
    <main className="min-h-screen p-8">
      <h1 className="text-2xl font-semibold text-gray-900">{Feature}</h1>
    </main>
  );
}
```

## Ao finalizar

Mostre os 3 arquivos criados e instrua:
1. Use `/devops aplica a migration {timestamp}_create_{feature}_table.sql`
2. Depois use `/gen-types` para atualizar os tipos TypeScript
3. Depois implemente o UI real da página
