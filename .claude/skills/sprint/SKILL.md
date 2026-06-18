---
name: sprint
description: Planeja ou reorganiza sprints — define sprint goals, aloca stories, ajusta prioridades e verifica capacidade.
argument-hint: "[numero | plan | replan]"
context: fork
agent: sm
---

Execute **sprint planning**: **$ARGUMENTS**

## O que fazer

1. Leia `docs/BACKLOG.md` (backlog com stories e sprints atuais)
2. Leia `TASKS.md` se existir (estado atual do projeto)
3. Identifique a acao:
   - Se `plan` ou sem argumento: planejar proximos sprints
   - Se numero (ex: `2`): detalhar ou ajustar sprint especifico
   - Se `replan`: reorganizar todos os sprints com base no progresso atual

### Sprint Planning

**Regras:**
- Cadencia: 1 semana por sprint
- Cada sprint tem um **Sprint Goal** claro (1 frase)
- Prioridade de alocacao: must → should → could
- Respeitar dependencias entre stories
- Max ~3 stories G ou equivalente por sprint

### Replanning

Quando `replan`:
1. Verificar quais stories ja foram concluidas
2. Mover stories nao concluidas para sprints futuros
3. Recalcular alocacao com base no progresso real

## Formato do output

```markdown
## Sprint Planning — Resultado

### Sprint 1 — [Goal]
| Story | Titulo | Estimativa | Prioridade |
|-------|--------|-----------|------------|
| S-001 | ...    | P         | must       |
```

## Se o BACKLOG.md nao existir

Informe ao usuario que e necessario gerar o backlog primeiro (via `/backlog`).
