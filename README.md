# Carrinho de Compras em React

Aplicação interativa feita com React, Vite e Tailwind CSS para praticar estado, eventos e imutabilidade.

## Funcionalidades

- Contador com `useState`
- Adicionar e remover produtos do carrinho
- Cálculo do valor total
- Feedback visual no botão ao adicionar um item
- Checkout com validação do nome (borda vermelha e mensagem de erro)

## Como executar

```bash
npm install
npm run dev
```

## Reflexão

### Por que não devemos mutar o estado diretamente (ex: `carrinho.push(item)`) e qual a importância do spread operator (`[...carrinho, item]`) no React?

O React decide se precisa renderizar novamente comparando o valor novo do estado com o anterior pela referência. O `carrinho.push(item)` altera o mesmo array, então a referência não muda. Mesmo que a função atualizadora seja chamada com esse array, o React entende que nada mudou e pode não atualizar a tela.

```js
// Errado: altera o array que já está no estado
carrinho.push(item)
setCarrinho(carrinho)

// Certo: cria um novo array
setCarrinho([...carrinho, item])
```

O spread operator copia os itens para um novo array, com uma nova referência, e o React percebe a mudança. Manter o estado imutável também evita efeitos inesperados em outras partes do código que usam o valor anterior, e facilita encontrar erros.

O spread faz uma cópia rasa. Para alterar um objeto dentro do array, como a quantidade de um produto, também é preciso copiar o objeto: `{ ...item, quantidade: item.quantidade + 1 }`.

Quando o novo estado depende do anterior, o ideal é usar a forma com função, `setCarrinho((atual) => [...atual, item])`, que sempre recebe o valor mais recente.
