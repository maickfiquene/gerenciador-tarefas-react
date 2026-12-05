import Button from '../Button/Button.jsx'
import { formatarPreco } from '../../formatarPreco.js'

function Carrinho({ itens, total, onRemover }) {
  return (
    <section className="rounded-lg bg-white p-5 shadow">
      <h2 className="mb-3 text-xl font-bold">Carrinho</h2>

      {itens.length === 0 ? (
        <p className="text-slate-500">Seu carrinho está vazio.</p>
      ) : (
        <ul className="divide-y">
          {itens.map((item) => (
            <li key={item.id} className="flex items-center justify-between gap-3 py-2">
              <span>
                {item.quantidade}x {item.nome}
              </span>
              <span className="ml-auto">{formatarPreco(item.preco * item.quantidade)}</span>
              <Button variant="danger" aria-label={`Remover ${item.nome}`} onClick={() => onRemover(item.id)}>
                Remover
              </Button>
            </li>
          ))}
        </ul>
      )}

      <p className="mt-3 text-right text-lg font-bold">Total: {formatarPreco(total)}</p>
    </section>
  )
}

export default Carrinho
