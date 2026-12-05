# Primeira Aplicação React

Aplicação criada com Vite (template React) para praticar JSX, componentização e props.

## Como executar

```bash
npm install
npm run dev
```

Depois, abra o endereço exibido no terminal (normalmente http://localhost:5173).

## Estrutura

```
src/
├── components/
│   ├── App/App.jsx        # monta a página
│   ├── Header/Header.jsx  # título
│   ├── Card/Card.jsx      # recebe dados via props
│   ├── Button/Button.jsx  # variantes primary, secondary, danger
│   ├── Badge/Badge.jsx    # variantes info, success, warning
│   ├── Input/Input.jsx    # variantes default, error
│   ├── Alert/Alert.jsx    # variantes success, error, warning
│   ├── Lista/Lista.jsx    # renderiza um array com .map() e key
│   └── Footer/Footer.jsx  # rodapé
├── index.css
└── main.jsx
```

## Reflexão

### Explique a diferença entre a abordagem imperativa (JavaScript puro/manipulação do DOM) e a declarativa (React). Por que o Virtual DOM otimiza a performance?

Na abordagem **imperativa**, o programador descreve o passo a passo de como mudar a tela: busca o elemento, cria novos nós, altera o texto e os insere na página.

```js
const ul = document.querySelector('ul')
itens.forEach((item) => {
  const li = document.createElement('li')
  li.textContent = item
  ul.appendChild(li)
})
```

Na abordagem **declarativa**, o programador descreve como a interface deve ficar para determinados dados, e o React se encarrega de atualizar o DOM.

```jsx
<ul>
  {itens.map((item) => (
    <li key={item}>{item}</li>
  ))}
</ul>
```

Com isso, não é preciso sincronizar a tela com os dados manualmente, o que reduz erros e facilita a manutenção.

O **Virtual DOM** é uma representação da interface em objetos JavaScript, mantida na memória. Quando os dados mudam, o React gera uma nova representação, compara com a anterior (processo chamado de *reconciliação*) e aplica no DOM real apenas as diferenças.

Isso ajuda na performance porque alterar o DOM real pode ser custoso, já que o navegador talvez precise recalcular estilos, layout e redesenhar a tela. O React evita alterações desnecessárias e agrupa atualizações. A propriedade `key` ajuda nessa comparação, identificando quais itens de uma lista foram adicionados, removidos ou movidos.

Vale lembrar que o Virtual DOM não é sempre mais rápido que uma manipulação manual bem otimizada, pois a comparação também tem um custo. Sua vantagem é entregar um bom desempenho sem que o programador precise controlar cada alteração no DOM.

## Estilização com Tailwind CSS

Os componentes são estilizados com Tailwind CSS 3, configurado em `tailwind.config.js`. As variações são escolhidas por props, por exemplo `<Button variant="danger">`.

As classes de cada variante são escritas por completo em um objeto. Montar nomes como `bg-${cor}-500` não funciona de forma confiável, porque o Tailwind só gera as classes que encontra inteiras no código.

### Quais as vantagens e desvantagens de usar Tailwind CSS em vez de arquivos CSS tradicionais na componentização do React?

**Vantagens**

- O estilo fica junto do componente, sem alternar entre arquivos.
- Não é preciso inventar nomes de classes, e há menos conflitos entre estilos globais.
- Espaçamentos e cores seguem uma escala padrão, o que mantém a consistência.
- O CSS final contém apenas as classes usadas.
- Apagar um componente também remove a referência aos seus estilos.

**Desvantagens**

- O `className` pode ficar longo e difícil de ler.
- É preciso aprender os nomes das classes utilitárias.
- Estilos podem se repetir se não forem organizados em componentes.
- Exige instalação e configuração no processo de build.
- Classes montadas dinamicamente exigem cuidado.
