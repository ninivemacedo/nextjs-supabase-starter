Crie uma nova página Next.js 16 neste projeto seguindo os padrões estabelecidos.

Argumento recebido (pode ser o caminho da rota, ex: `dashboard/settings` ou `pricing`): $ARGUMENTS

## Passos

1. **Determine o tipo de página** com base no caminho ou no argumento:
   - Caminhos dentro de `dashboard/` → página protegida (grupo `(dashboard)`)
   - Caminhos `login`, `register` → página de auth (grupo `(auth)`)
   - Outros → página pública na raiz de `app/`

2. **Crie o arquivo** no local correto:
   - Protegida: `app/(dashboard)/[caminho]/page.tsx`
   - Auth: `app/(auth)/[caminho]/page.tsx`
   - Pública: `app/[caminho]/page.tsx`

3. **Use o template correto**:

**Página protegida (Server Component):**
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

**Página de auth (Client Component):**
```tsx
"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function NomePage() {
  // estado e lógica do formulário aqui

  return (
    <>
      <h1 className="text-2xl font-semibold text-gray-900 mb-6">Título</h1>
      {/* formulário */}
    </>
  );
}
```

**Página pública (Server Component):**
```tsx
export default function NomePage() {
  return (
    <main>
      {/* conteúdo */}
    </main>
  );
}
```

4. Se o argumento estiver vazio, pergunte à usuária o caminho e o tipo da página antes de criar.

5. Após criar, informe o caminho completo do arquivo criado e a URL de acesso em desenvolvimento (ex: `http://localhost:3000/dashboard/settings`).
