import { useState } from 'react'
import Button from '../Button/Button.jsx'

function Contador() {
  // Cada chamada de setContador faz o componente renderizar novamente
  const [contador, setContador] = useState(0)

  return (
    <section className="rounded-lg bg-white p-5 shadow">
      <h2 className="mb-3 text-xl font-bold">Contador</h2>
      <div className="flex items-center gap-4">
        <Button variant="secondary" aria-label="Diminuir" onClick={() => setContador((valor) => valor - 1)}>
          -
        </Button>
        <output className="w-10 text-center text-2xl font-bold">{contador}</output>
        <Button aria-label="Aumentar" onClick={() => setContador((valor) => valor + 1)}>
          +
        </Button>
        <Button variant="danger" onClick={() => setContador(0)}>
          Zerar
        </Button>
      </div>
    </section>
  )
}

export default Contador
