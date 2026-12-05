# Gerenciador de Tarefas em React

Aplicação feita com React, Vite e Tailwind CSS para praticar lifting state up e `useEffect`.

## Funcionalidades

- Adicionar, concluir e remover tarefas
- Título da aba com a quantidade de tarefas pendentes
- Contador do tempo em que a página está aberta

## Como executar

```bash
npm install
npm run dev
```

## Organização do estado

A lista de tarefas fica no `App`, e não dentro de um dos filhos, porque `Formulario` precisa acrescentar itens e `Lista` precisa exibi-los.

## Reflexão

### O que acontece se omitirmos o array de dependências do `useEffect`?

O efeito passa a rodar depois de toda renderização do componente. Isso pode repetir trabalho sem necessidade e, se o efeito atualizar um estado a cada execução, causar um ciclo infinito de renderizações.

- Sem array: roda depois de toda renderização.
- Com `[]`: roda quando o componente é montado.
- Com `[valor]`: roda na montagem e quando `valor` muda.

A função retornada pelo efeito (cleanup) roda antes da próxima execução e quando o componente é desmontado. No modo de desenvolvimento com `StrictMode`, o React monta, desmonta e monta novamente para ajudar a encontrar falhas no cleanup.

### Como funciona o fluxo de dados no lifting state up?

O estado sobe para o ancestral comum dos componentes que precisam dele. Os dados descem para os filhos por props, e os eventos sobem por funções que o pai também envia por props.

1. O usuário envia o `Formulario`, que chama `onAdicionar(texto)`.
2. O `App` atualiza o estado com a nova tarefa.
3. O `App` renderiza novamente e envia o novo array para a `Lista`.

Os irmãos não se comunicam diretamente: o pai é a única fonte da verdade.
