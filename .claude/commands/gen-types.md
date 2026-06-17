Gere os tipos TypeScript do schema do Supabase e salve em `types/database.ts`.

$ARGUMENTS

## Passos

1. **Verifique se o Supabase MCP está disponível** na sessão atual (procure por ferramentas `mcp__claude_ai_Supabase__*`).

2. **Se o MCP estiver disponível:**
   - Use `mcp__claude_ai_Supabase__list_projects` para identificar o projeto correto (panqueca_os)
   - Use `mcp__claude_ai_Supabase__generate_typescript_types` para obter os tipos
   - Salve o resultado em `types/database.ts`

3. **Se o MCP não estiver disponível**, oriente a usuária a rodar via CLI:
   ```bash
   npx supabase gen types typescript --project-id SEU_PROJECT_ID > types/database.ts
   ```
   O `project-id` está na URL do Supabase Dashboard (formato: `abcdefghijklmnop`).

4. **Crie o diretório** `types/` se não existir.

5. **Após gerar**, informe:
   - Caminho do arquivo gerado
   - Como usar os tipos no código:
     ```typescript
     import type { Database } from "@/types/database";
     type Post = Database["public"]["Tables"]["posts"]["Row"];
     ```
   - Lembre de regerar sempre que uma migration for aplicada

6. Se o banco ainda não tiver tabelas customizadas (só as de auth do Supabase), avise que os tipos gerados serão mínimos e que o ideal é rodar novamente após criar as primeiras tabelas.
