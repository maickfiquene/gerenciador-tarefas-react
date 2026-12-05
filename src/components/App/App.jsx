import { useState } from 'react'
import Header from '../Header/Header.jsx'
import Footer from '../Footer/Footer.jsx'
import Contador from '../Contador/Contador.jsx'
import Produtos from '../Produtos/Produtos.jsx'
import Carrinho from '../Carrinho/Carrinho.jsx'
import Checkout from '../Checkout/Checkout.jsx'

const produtos = [
  { id: 1, nome: 'Teclado', preco: 150 },
  { id: 2, nome: 'Mouse', preco: 80 },
  { id: 3, nome: 'Fone de ouvido', preco: 120 },
]

function App() {
  const [carrinho, setCarrinho] = useState([])

  // O total é calculado a partir do carrinho, sem precisar de outro estado
  const total = carrinho.reduce((soma, item) => soma + item.preco * item.quantidade, 0)

  function adicionar(produto) {
    setCarrinho((atual) =>
      atual.some((item) => item.id === produto.id)
        ? atual.map((item) =>
            item.id === produto.id ? { ...item, quantidade: item.quantidade + 1 } : item,
          )
        : [...atual, { ...produto, quantidade: 1 }],
    )
  }

  // Remove uma unidade; o item sai da lista quando a quantidade chega a zero
  function remover(id) {
    setCarrinho((atual) =>
      atual
        .map((item) => (item.id === id ? { ...item, quantidade: item.quantidade - 1 } : item))
        .filter((item) => item.quantidade > 0),
    )
  }

  return (
    <div className="flex min-h-screen flex-col bg-slate-100 text-slate-800">
      <Header titulo="Carrinho de Compras" />

      <main className="mx-auto w-full max-w-4xl flex-1 space-y-8 px-4 py-8">
        <Contador />
        <Produtos produtos={produtos} onAdicionar={adicionar} />
        <Carrinho itens={carrinho} total={total} onRemover={remover} />
        <Checkout carrinhoVazio={carrinho.length === 0} onFinalizar={() => setCarrinho([])} />
      </main>

      <Footer texto="Atividade de estado e eventos no React" />
    </div>
  )
}

export default App
