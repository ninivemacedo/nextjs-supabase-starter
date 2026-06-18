---
name: status
description: Verifica o estado atual do projeto — tarefas, branch, build e pendencias. Use quando quiser saber o que ja foi feito e o que falta.
context: fork
agent: Explore
allowed-tools: Read, Grep, Glob, Bash
---

Voce e um agente de diagnostico do projeto.

## Tarefa

Faca um levantamento completo do estado atual do projeto e retorne um relatorio conciso.

## Passos

1. Leia `TASKS.md` se existir e identifique:
   - Ultima fase concluida
   - Proximas tarefas pendentes
   - Qualquer item bloqueado

2. Leia `docs/BRIEFING.md`, `docs/PRD.md`, `docs/BACKLOG.md` se existirem — mostre o que ja foi planejado

3. Verifique o estado do git:
   - Branch atual: `git branch --show-current`
   - Arquivos modificados: `git status --short`
   - Ultimo commit: `git log --oneline -3`

4. Verifique se `.env.local` existe (nao leia o conteudo, apenas confirme existencia)

5. Verifique `package.json` para scripts e dependencias principais

## Formato do relatorio

```
## Estado do Projeto

**Branch:** <branch>
**Ultimo commit:** <hash> <mensagem>
**Arquivos pendentes:** <quantidade ou "limpo">

### Planejamento
- Briefing: <existe/nao existe>
- PRD: <existe/nao existe>
- Backlog: <existe/nao existe>

### Progresso
- Proximo passo: <proxima tarefa pendente>

### Saude
- .env.local: <existe/nao existe>
- Build: <sem indicios de problema/alertas>

### Observacoes
<qualquer coisa relevante>
```
