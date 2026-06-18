Audite a cobertura de stories do Storybook usando o agente storybook-expert (`.claude/agents/storybook-expert.md`).

$ARGUMENTS

## O que fazer

1. Liste todos os componentes em `components/` (todos os subdiretórios)
2. Identifique quais têm arquivo `.stories.tsx` e quais não têm
3. Para stories existentes, verifique:
   - Formato CSF3 com TypeScript correto (`satisfies Meta<typeof Component>`)
   - Tag `autodocs` presente
   - Ao menos um story `Default`
   - Interaction tests para elementos interativos (botões, forms, etc.)
4. Gere relatório:

```
## Auditoria de Stories

**Cobertura:** X de Y componentes (Z%)

### Sem stories
- components/ui/Button.tsx
- ...

### Stories com problemas
- components/dashboard/Card.stories.tsx — falta interaction test
- ...

### Recomendações (priorizadas)
1. ...
```
