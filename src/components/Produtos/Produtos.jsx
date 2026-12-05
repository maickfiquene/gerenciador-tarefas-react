import { useEffect, useState } from 'react'
import Button from '../Button/Button.jsx'
import Card from '../Card/Card.jsx'
import { formatarPreco } from '../../formatarPreco.js'

function Produto({ produto, onAdicionar }) {
  const [adicionado, setAdicionado] = useState(0)

  // Volta o botão ao normal após 1 segundo; a limpeza cancela o timer anterior
  useEffect(() => {
    if (!adicionado) return
    const timer = setTimeout(() => setAdicionado(0), 1000)
    return () => clearTimeout(timer)
  }, [adicionado])

  function adicionar() {
    onAdicionar(produto)
    setAdicionado((cliques) => cliques + 1)
  }

  return (
    <Card titulo={produto.nome} descricao={formatarPreco(produto.preco)}>
      <Button className={adicionado ? '!bg-green-600' : undefined} onClick={adicionar}>
        {adicionado ? 'Adicionado ✓' : 'Adicionar'}
      </Button>
    </Card>
  )
}

function Produtos({ produtos, onAdicionar }) {
  return (
    <section>
      <h2 className="mb-3 text-xl font-bold">Produtos</h2>
      <div className="grid gap-4 sm:grid-cols-3">
        {produtos.map((produto) => (
          <Produto key={produto.id} produto={produto} onAdicionar={onAdicionar} />
        ))}
      </div>
    </section>
  )
}

export default Produtos
