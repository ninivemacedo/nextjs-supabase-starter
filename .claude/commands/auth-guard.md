Adicione proteção de autenticação à rota ou página indicada, seguindo os padrões do agente frontend (`.claude/agents/frontend.md`).

Rota alvo: $ARGUMENTS

## O que fazer

1. Localize o arquivo da página (`app/...page.tsx`)
2. Determine se é Server Component ou Client Component
3. Aplique o padrão correto:

**Server Component (padrão para páginas do dashboard):**
```tsx
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

// Dentro do componente:
const supabase = await createClient();
const { data: { user } } = await supabase.auth.getUser();
if (!user) redirect("/login");
```

**Client Component:**
```tsx
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

// Dentro do componente:
const supabase = createClient();
const { data: { user } } = await supabase.auth.getUser();
// redirecionar se !user
```

4. O `proxy.ts` já protege a rota no nível do middleware — este guard é a segunda camada de proteção dentro da própria página.

5. Nunca usar `getSession()` — sempre `getUser()`.

Se o argumento estiver vazio, pergunte qual rota proteger antes de continuar.
