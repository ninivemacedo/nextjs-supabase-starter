---
name: qa-perf
description: Audita performance de paginas contra Core Web Vitals e boas praticas de Next.js/React.
argument-hint: "<pagina | all>"
context: fork
agent: qa
---

Audite a performance de: **$ARGUMENTS**

## O que fazer

1. Identifique o escopo (pagina especifica ou `all`)

2. Verifique **Core Web Vitals** vs targets:

| Metrica | Alvo |
|---------|------|
| LCP | < 2.5s |
| CLS | < 0.1 |
| INP | < 200ms |

3. Faca **analise estatica** do codigo:

| # | Verificacao | Como |
|---|------------|------|
| 1 | `"use client"` desnecessarios | Grep — verificar se componente realmente precisa |
| 2 | Imagens sem `next/image` | Grep por `<img` |
| 3 | Fontes sem `next/font` | Verificar se fontes usam `next/font` |
| 4 | `select('*')` | Grep — queries devem ser seletivas |
| 5 | Bundle size | Verificar imports pesados |
| 6 | Server vs Client | Componentes que poderiam ser Server Components |

4. Reporte com metricas atuais vs targets, problemas com severidade e sugestoes concretas

## Exemplos de uso

- `/qa-perf /dashboard` — audita performance do dashboard
- `/qa-perf all` — auditoria completa de performance
