Gere os tipos TypeScript do schema do Supabase e salve em `types/database.ts`.

$ARGUMENTS

## Passos

Spawne o agente DevOps (`.claude/agents/devops.md`) para executar a geração de tipos.

O agente vai:

1. Verificar se o Supabase MCP está disponível (`mcp__claude_ai_Supabase__generate_typescript_types`)
2. Se disponível: usar o MCP para gerar os tipos do projeto
3. Criar o diretório `types/` se não existir
4. Salvar em `types/database.ts`

Se o MCP não estiver disponível, orientar a rodar via CLI:
```bash
npx supabase gen types typescript --project-id SEU_PROJECT_ID > types/database.ts
```

Após gerar, mostrar como usar:
```typescript
import type { Database } from "@/types/database";
type MinhaTabela = Database["public"]["Tables"]["nome_tabela"]["Row"];
```

Lembrar de regerar sempre que uma nova migration for aplicada.
