Crie um novo componente React neste projeto seguindo os padrões de TypeScript estrito e Tailwind CSS v4.

Argumento recebido (nome e/ou domínio do componente, ex: `ui/Button` ou `dashboard/StatsCard`): $ARGUMENTS

## Passos

1. **Determine o local** do componente:
   - Se o argumento incluir `ui/` → primitivo em `components/ui/`
   - Se incluir um domínio (ex: `dashboard/`, `auth/`) → `components/[domínio]/`
   - Se não incluir domínio → pergunte onde deve ficar

2. **Crie o arquivo** `components/[domínio]/NomeComponente.tsx`

3. **Determine se é Server ou Client Component:**
   - Se tiver event handlers, `useState`, `useEffect`, ou refs → Client Component (`"use client"`)
   - Caso contrário → Server Component (padrão, sem diretiva)

4. **Use o template correto**:

**Server Component:**
```tsx
interface NomeComponenteProps {
  // props aqui
}

export function NomeComponente({ }: NomeComponenteProps) {
  return (
    <div>
      {/* conteúdo */}
    </div>
  );
}
```

**Client Component:**
```tsx
"use client";

interface NomeComponenteProps {
  // props aqui
}

export function NomeComponente({ }: NomeComponenteProps) {
  return (
    <div>
      {/* conteúdo */}
    </div>
  );
}
```

5. Regras obrigatórias:
   - Sempre definir interface de props (nunca `any`)
   - Named export (não default export em componentes de `components/`)
   - Criar o diretório `components/` e subdiretórios se ainda não existirem

6. Se o argumento estiver vazio, pergunte o nome e o domínio do componente antes de criar.

7. Após criar, informe o caminho e mostre um exemplo de uso do componente.
