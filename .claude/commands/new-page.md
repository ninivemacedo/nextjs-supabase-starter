Crie uma nova página Next.js 16 seguindo os padrões do agente frontend (`.claude/agents/frontend.md`).

Rota: $ARGUMENTS

## Passos

1. **Determine o tipo** com base no caminho:
   - Caminhos `dashboard/` → protegida (grupo `(dashboard)`) → Server Component com auth guard
   - Caminhos `login`, `register` → auth (grupo `(auth)`) → Client Component
   - Outros → pública na raiz de `app/` → Server Component

2. **Crie o arquivo** no local correto e use o template adequado:

**Protegida — `app/(dashboard)/[caminho]/page.tsx`:**
```tsx
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export default async function NomePage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  return (
    <main className="min-h-screen p-8">
      <h1 className="text-2xl font-semibold text-gray-900">Título</h1>
    </main>
  );
}
```

**Auth — `app/(auth)/[caminho]/page.tsx`:**
```tsx
"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function NomePage() {
  return (
    <>
      <h1 className="text-2xl font-semibold text-gray-900 mb-6">Título</h1>
    </>
  );
}
```

**Pública — `app/[caminho]/page.tsx`:**
```tsx
export default function NomePage() {
  return <main>{/* conteúdo */}</main>;
}
```

3. Se o argumento estiver vazio, pergunte o caminho e o tipo antes de criar.
4. Após criar, informe o caminho do arquivo e a URL: `http://localhost:3000/[rota]`
