Crie stories CSF3 para o componente indicado usando o agente storybook-expert (`.claude/agents/storybook-expert.md`).

Componente: $ARGUMENTS

## O que fazer

1. Leia o código-fonte do componente para entender props, variantes e estados
2. Crie `NomeComponente.stories.tsx` co-localizado com o componente
3. Siga o template CSF3 com TypeScript (`satisfies Meta<typeof Component>`)
4. Escreva: Default, todas as variantes, estados (disabled, loading), composições
5. Adicione interaction tests com `play` para elementos interativos
6. Verifique que não há erros no console e que os controls funcionam

Se o argumento estiver vazio, pergunte qual componente terá stories criadas.
