Crie um novo componente React seguindo os padrões do agente frontend (`.claude/agents/frontend.md`).

Nome e domínio (ex: `ui/Button`, `dashboard/StatsCard`): $ARGUMENTS

## Passos

1. **Determine o local:**
   - `ui/` → primitivo em `components/ui/`
   - Domínio específico → `components/[domínio]/`
   - Sem domínio → pergunte onde deve ficar

2. **Determine o tipo:**
   - Tem event handlers, `useState`, `useEffect` → Client Component (`"use client"`)
   - Caso contrário → Server Component (sem diretiva)

3. **Crie com o template correto:**

**Server Component:**
```tsx
interface NomeComponenteProps {
  // props tipadas aqui
}

export function NomeComponente({}: NomeComponenteProps) {
  return <div>{/* conteúdo */}</div>;
}
```

**Client Component:**
```tsx
"use client";

interface NomeComponenteProps {
  // props tipadas aqui
}

export function NomeComponente({}: NomeComponenteProps) {
  return <div>{/* conteúdo */}</div>;
}
```

4. Regras obrigatórias:
   - Named export (não `export default`)
   - Interface de props (nunca `any`)
   - Criar diretórios necessários se não existirem

5. Após criar, mostre o caminho e um exemplo de importação.
