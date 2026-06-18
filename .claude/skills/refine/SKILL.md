---
name: refine
description: Refina stories do backlog — divide stories grandes, adiciona detalhes, re-estima complexidade e atualiza acceptance criteria.
argument-hint: "[S-xxx | epico | all]"
context: fork
agent: sm
---

Execute **refinamento (grooming)** do backlog: **$ARGUMENTS**

## O que fazer

1. Leia `docs/BACKLOG.md` (backlog atual)
2. Leia `docs/PRD.md` (contexto de requisitos)
3. Identifique o escopo do refinamento:
   - Se `S-xxx` especificado: refine essa story especifica
   - Se `epico` especificado: refine todas as stories desse epico
   - Se `all` ou nada: analise todo o backlog

### Acoes de refinamento

**Dividir stories grandes:**
- Se estimativa > G (> 8h), quebre em stories menores
- Cada sub-story deve passar em INVEST

**Adicionar detalhes:**
- Completar acceptance criteria faltantes (Given/When/Then)
- Listar arquivos-alvo em tasks sem eles
- Detalhar tasks vagas

**Re-estimar:**
- Reavaliar complexidade com base em contexto atualizado

**Validar INVEST:**
- I (Independente), N (Negociavel), V (Valiosa), E (Estimavel), S (Small), T (Testavel)

## Formato do output

```markdown
## Refinamento — Resultado

**Escopo:** [S-xxx | Epico X | Backlog completo]
**Stories modificadas:** N

### Alteracoes

| Story | Acao | Detalhe |
|-------|------|---------|
| S-001 | Dividida | → S-001a (P) + S-001b (M) |
| S-003 | Re-estimada | M → G |
```

## Se o BACKLOG.md nao existir

Informe ao usuario que e necessario gerar o backlog primeiro (via `/backlog`).
