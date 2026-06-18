Execute o deploy do projeto no Vercel usando o agente DevOps (`.claude/agents/devops.md`).

$ARGUMENTS

## O que fazer

Spawne um subagente do tipo `devops` para executar o deploy. O agente vai:

1. Verificar o status atual do git (`git status`) — alertar se houver mudanças não commitadas
2. Verificar o último build local se possível (`npm run build`)
3. Executar o deploy via Vercel CLI:
   ```bash
   vercel --prod
   ```
   Ou, se for preview (não produção):
   ```bash
   vercel
   ```
4. Acompanhar os logs do deploy
5. Reportar o resultado usando o formato de comunicação do agente:
   ```
   🔍 O que está acontecendo: ...
   ⚠️ O que está em jogo: ...
   🛠️ Resultado: ...
   ```

Se o argumento for `preview` ou vazio, faz deploy de preview. Se for `prod` ou `production`, faz deploy de produção e pede confirmação antes.

Se o Vercel CLI não estiver disponível, oriente a instalar com `npm i -g vercel`.
