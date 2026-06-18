---
name: progress
description: Rastreia progresso do backlog — stories concluidas, sprint atual, velocidade e bloqueios.
argument-hint: "[sprint N | all]"
context: fork
agent: sm
---

Rastreie o **progresso** do backlog: **$ARGUMENTS**

## O que fazer

1. Leia `docs/BACKLOG.md` (backlog com status das stories)
2. Leia `TASKS.md` se existir
3. Analise o codebase para verificar implementacao real (Glob/Grep nos arquivos-alvo)
4. Identifique o escopo:
   - Se `sprint N` especificado: progresso desse sprint
   - Se `all` ou sem argumento: progresso geral do backlog

### Status das stories (3 niveis)

- **Concluida**: todos os AC verificaveis, arquivos-alvo existem e implementados
- **Em progresso**: alguns AC concluidos, implementacao parcial
- **Pendente**: nenhum AC concluido, nao iniciada

## Formato do output

```markdown
## Progresso — Relatorio

**Data:** YYYY-MM-DD

### Resumo

| Metrica | Valor |
|---------|-------|
| Stories totais | N |
| Concluidas | N (XX%) |
| Em progresso | N (XX%) |
| Pendentes | N (XX%) |
| Bloqueadas | N |

### Detalhamento

| Story | Status | AC concluidos | Observacao |
|-------|--------|--------------|------------|

### Bloqueios ativos

| Story | Bloqueada por | Motivo |
|-------|--------------|--------|

### Proximos passos sugeridos
1. [Acao recomendada]
```

## Se o BACKLOG.md nao existir

Informe ao usuario que e necessario gerar o backlog primeiro (via `/backlog`).
