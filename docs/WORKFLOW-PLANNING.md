# Workflow de Desenvolvimento — Panqueca OS

> Guia completo do processo de criação de projetos neste template.
> Todo novo projeto começa aqui e segue este pipeline antes de escrever uma linha de código.

---

## Visão Geral

O workflow é dividido em duas grandes etapas: **Planejamento** (antes de codar) e **Desenvolvimento** (durante a execução). Um agente especializado cuida de cada fase, garantindo que nenhuma etapa crítica seja pulada.

```mermaid
flowchart TD
    IDEA["💡 Ideia bruta do projeto"]

    subgraph PLANNING ["📋 FASE 1 — PLANEJAMENTO"]
        B["🎤 /briefing\nBriefing Agent\nEntrevista guiada\n→ docs/BRIEFING.md"]
        P["📄 /prd\nProduct Manager\nEpicos + MoSCoW\n→ docs/PRD.md"]
        BL["📝 /backlog\nScrum Master\nStories + Tasks\n→ docs/BACKLOG.md"]
        QG["✅ /qa-gate\nQA Agent\nValidação cruzada"]
    end

    subgraph DEV ["⚙️ FASE 2 — DESENVOLVIMENTO"]
        SP["🗓️ /sprint\nScrum Master\nPlaneja sprints"]
        FE["🖥️ Frontend Agent\nPáginas, componentes"]
        DO["🔧 DevOps Agent\nMigrations, deploy"]
        RV["🔍 /review\nCode Review\nAntes de cada commit"]
    end

    subgraph QA ["🧪 FASE 3 — QUALIDADE"]
        QS["🔒 /qa-security"]
        QA2["♿ /qa-a11y"]
        QP["⚡ /qa-perf"]
        QT["🧪 /qa-test"]
    end

    DEPLOY["🚀 /deploy\nVercel"]

    IDEA --> B
    B --> P
    P --> BL
    BL --> QG
    QG -->|"APROVADO"| SP
    QG -->|"REPROVADO"| B

    SP --> FE
    SP --> DO
    FE --> RV
    DO --> RV
    RV --> SP

    SP -->|"Release pronta"| QS
    QS --> QA2
    QA2 --> QP
    QP --> QT
    QT --> DEPLOY
```

---

## Fase 1 — Planejamento

O planejamento acontece **antes de qualquer código**. O objetivo é transformar uma ideia vaga em um backlog executável, validado por um QA Gate.

### Pipeline sequencial

```mermaid
sequenceDiagram
    participant U as 👩 Usuária
    participant BA as 🎤 Briefing Agent
    participant PM as 📄 Product Manager
    participant SM as 📝 Scrum Master
    participant QA as ✅ QA Agent

    U->>BA: /briefing
    BA->>U: Pitch livre — me conta sobre o projeto
    U->>BA: Descreve a ideia
    BA->>BA: Analisa 6 dimensões
    BA->>U: Entrevista guiada (2-3 perguntas por vez)
    U->>BA: Responde
    BA->>U: Recapitulação — confirma?
    U->>BA: Confirma
    BA->>U: ✅ docs/BRIEFING.md gerado

    U->>PM: /prd
    PM->>PM: Lê briefing + CLAUDE.md
    PM->>PM: Agrupa em epicos MoSCoW
    PM->>U: Resumo executivo
    U->>PM: Ajustes
    PM->>U: ✅ docs/PRD.md gerado

    U->>SM: /backlog
    SM->>SM: Lê PRD + CLAUDE.md
    SM->>SM: Decompõe em Stories + Tasks
    SM->>SM: Estima P/M/G, mapeia deps
    SM->>U: ✅ docs/BACKLOG.md gerado

    U->>QA: /qa-gate
    QA->>QA: Valida BRIEFING + PRD + BACKLOG
    QA->>QA: Validação cruzada entre artefatos
    alt APROVADO
        QA->>U: ✅ APROVADO — partir para desenvolvimento
    else REPROVADO
        QA->>U: ❌ REPROVADO — feedback por agente responsável
        U->>BA: Corrige e repete
    end
```

### Artefatos de planejamento

| Arquivo | Gerado por | Consumido por | Conteúdo |
|---------|-----------|---------------|---------|
| `docs/BRIEFING.md` | `/briefing` | `/prd` | 6 dimensões: visão, público, funcionalidades, técnico, negócio, design |
| `docs/PRD.md` | `/prd` | `/backlog` | 10 seções: epicos MoSCoW, critérios de aceitação, cronograma de releases |
| `docs/BACKLOG.md` | `/backlog` | Desenvolvimento | Stories INVEST, tasks com arquivos-alvo, sprints sugeridos |

### As 6 dimensões do Briefing

```mermaid
mindmap
  root((Briefing))
    Visão
      Problema
      Proposta de valor
      Diferencial
      Não-objetivos
    Público
      Personas
      Dores
      Jornada atual
    Funcionalidades
      MVP core
      Desejáveis V1
      Futuras V2+
    Técnico
      Integrações
      Restrições
      Escala
    Negócio
      Modelo de valor
      KPIs
      Timeline
    Design
      Referências visuais
      Tom da marca
      Acessibilidade
```

---

## Fase 2 — Desenvolvimento

Com o backlog aprovado, o desenvolvimento segue em sprints de 1 semana. Cada sprint tem um Sprint Goal claro e histórias priorizadas por must → should → could.

### Ciclo de desenvolvimento

```mermaid
flowchart LR
    subgraph SPRINT ["Sprint (1 semana)"]
        direction TB
        PLAN["📋 /sprint plan\nAloca stories"] 
        CODE["🖥️ Frontend Agent\nNova página/componente"]
        DB["🔧 DevOps Agent\nMigration + infra"]
        REVIEW["🔍 /review\nCode review"]
        COMMIT["📦 git commit"]
    end

    BACKLOG["docs/BACKLOG.md"] --> PLAN
    PLAN --> CODE
    PLAN --> DB
    CODE --> REVIEW
    DB --> REVIEW
    REVIEW -->|"APROVADO"| COMMIT
    REVIEW -->|"REPROVADO"| CODE
    COMMIT --> PROGRESS["📊 /progress\nAtualiza status"]
    PROGRESS --> SPRINT
```

### Agentes de desenvolvimento e quando usar

| Agente | Skill | Quando usar |
|--------|-------|-------------|
| `frontend` | `/new-page`, `/new-component`, `/new-feature`, `/auth-guard` | Criar UI, páginas, layouts |
| `devops` | `/deploy`, `/db-migration`, `/devops` | Infraestrutura, banco, deploy |
| `review` | `/review` | Antes de todo commit |
| `storybook-expert` | `/sb-story`, `/sb-audit`, `/sb-docs`, `/sb-a11y`, `/sb-test` | Documentar e testar componentes |
| `designops` | `/ds-manage`, `/designops` | Adicionar componentes, ajustar tokens |

### Regra de ouro para tarefas mistas

```mermaid
sequenceDiagram
    participant U as Usuária
    participant FE as Frontend Agent
    participant DO as DevOps Agent

    U->>FE: "Cria a feature X com tabela no banco"
    FE->>FE: Cria arquivos em app/, components/, lib/
    FE->>FE: Gera arquivo SQL da migration
    FE->>U: ✅ Código pronto + SQL para aplicar
    U->>DO: /db-migration [descrição]
    DO->>DO: Exibe SQL ao usuário
    U->>DO: Confirma
    DO->>DO: Aplica via apply_migration
    DO->>DO: Valida com get_advisors
    DO->>U: ✅ Migration aplicada
```

---

## Fase 3 — Qualidade

Antes de cada release, o QA Agent roda uma bateria de auditorias. Cada área tem uma skill dedicada.

### Pipeline de qualidade

```mermaid
flowchart TD
    RELEASE["Release candidata"]

    QA_AUDIT["🔍 /qa-audit\nAuditoria completa"]

    subgraph AREAS ["Áreas auditadas"]
        SEC["🔒 /qa-security\nDeps, secrets, RLS\nHeaders, auth, inputs"]
        A11Y["♿ /qa-a11y\nWCAG 2.1 AA\nHeadings, labels, contraste\nKeyboard, ARIA"]
        PERF["⚡ /qa-perf\nCore Web Vitals\nLCP < 2.5s, CLS < 0.1\nINP < 200ms"]
        TEST["🧪 /qa-test\nVitest + RTL + Playwright\n80% cobertura global"]
    end

    RELEASE --> QA_AUDIT
    QA_AUDIT --> SEC
    QA_AUDIT --> A11Y
    QA_AUDIT --> PERF
    QA_AUDIT --> TEST

    SEC --> SCORECARD["📊 Scorecard\nSAUDÁVEL / ATENÇÃO / CRÍTICO"]
    A11Y --> SCORECARD
    PERF --> SCORECARD
    TEST --> SCORECARD

    SCORECARD -->|"SAUDÁVEL"| DEPLOY["🚀 /deploy"]
    SCORECARD -->|"CRÍTICO"| FIX["🔧 Corrigir e re-auditar"]
    FIX --> QA_AUDIT
```

---

## Design System

O Design System é gerenciado pelo agente `designops` e documentado automaticamente em dois skills estáticos.

```mermaid
flowchart LR
    subgraph DS ["Design System"]
        GLOBALS["app/globals.css\nTokens oklch\nLight + Dark mode"]
        UI["components/ui/\n55 componentes shadcn"]
        UTILS["lib/utils.ts\ncn() helper"]
    end

    subgraph DOCS ["Documentação automática"]
        FOUND[".claude/skills/ds-foundations\nTokens, tipografia, cores"]
        COMP[".claude/skills/ds-components\nCatálogo de componentes"]
    end

    subgraph SKILLS ["Skills de gestão"]
        DSMAN["/ds-manage add|audit|list"]
        DSOPS["/designops"]
    end

    DSMAN -->|"instala"| UI
    DSMAN -->|"atualiza"| FOUND
    DSMAN -->|"atualiza"| COMP
    GLOBALS --> FOUND
    UI --> COMP
```

---

## TASKS.md como fonte de verdade

O `TASKS.md` é o arquivo que o Claude lê para saber exatamente **onde o projeto está** e **o que faz a seguir**. Deve ser atualizado a cada mudança significativa.

```mermaid
flowchart TD
    CLAUDE["🤖 Claude Code\n(nova conversa)"]
    CLAUDE_MD["CLAUDE.md\nStack, arquitetura, agentes"]
    TASKS["TASKS.md\nEstado atual do projeto\nO que foi feito\nO que falta"]
    BACKLOG["docs/BACKLOG.md\nStories e tasks detalhadas"]

    CLAUDE -->|"lê sempre"| CLAUDE_MD
    CLAUDE_MD -->|"aponta para"| TASKS
    TASKS -->|"se planejamento feito"| BACKLOG
    TASKS -->|"responde"| WHERE["Onde estamos?\nO que falta?\nPróximo passo?"]
```

### Estrutura do TASKS.md

```
# TASKS.md

## Fase atual: [Nome da fase]

## ✅ Concluído
- [x] Item feito

## 🔄 Em progresso
- [ ] Item em andamento

## ⏳ Pendente
- [ ] Próximo passo

## Notas e decisões
| Data | Decisão | Motivo |
```

---

## Comandos rápidos por situação

| Situação | Comando |
|---------|---------|
| Começar projeto do zero | `/briefing` |
| Transformar briefing em produto | `/prd` |
| Quebrar produto em tarefas | `/backlog` |
| Planejar a semana | `/sprint plan` |
| Ver o que falta fazer | `/status` |
| Ver progresso das stories | `/progress` |
| Criar uma nova tela | `/new-page <rota>` |
| Criar um componente | `/new-component <Nome>` |
| Criar feature completa | `/new-feature <descrição>` |
| Adicionar componente shadcn | `/ds-manage add <componente>` |
| Auditar tudo antes de lançar | `/qa-audit` |
| Deploy | `/deploy` |
