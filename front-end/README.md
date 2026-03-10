# Projeto React (Vite) - Biblioteca de Livros

Pequeno projeto React criado com estrutura de Vite para praticar:

- Estrutura de projeto React
- Componentização
- Props vs State
- Rendering condicional
- Hooks: `useState`, `useEffect`, `useMemo`, `useCallback`, `useRef`
- Lifting state
- Composição com `children`

Fonte de estudo: [React Docs (pt-BR)](https://pt-br.react.dev/)

## Estrutura do projeto

```txt
front-end/
  index.html
  package.json
  vite.config.js
  src/
    App.jsx
    main.jsx
    styles.css
    data/
      initialBooks.js
    components/
      BookForm.jsx
      BookItem.jsx
      BookList.jsx
      Card.jsx
      Filters.jsx
      Header.jsx
      StatsPanel.jsx
```

## Onde cada conceito aparece

- `useState`: estados principais em `App.jsx` e estado local em `BookForm.jsx`
- `useEffect`: leitura/escrita no `localStorage` e atualização de `document.title`
- `useMemo`: cálculo de categorias, lista filtrada e estatísticas
- `useCallback`: callbacks de adicionar, alternar lido, remover e resetar filtros
- `useRef`: foco automático no campo de título do formulário
- Lifting state: lista de livros no `App` e atualização via callback do `BookForm`
- Composição: `Card` recebe `children` para conteúdo flexível
- Rendering condicional: lista vazia e botão de limpar filtros

## Como executar

1. Instale dependências:

```bash
npm install
```

2. Rode em modo desenvolvimento:

```bash
npm run dev
```

3. Build de produção:

```bash
npm run build
```

