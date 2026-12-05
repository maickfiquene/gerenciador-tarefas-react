import { useState } from 'react'
import Button from '../Button/Button.jsx'
import Input from '../Input/Input.jsx'

function Formulario({ onAdicionar }) {
  // O texto digitado só interessa ao formulário, por isso fica aqui
  const [texto, setTexto] = useState('')

  function enviar(evento) {
    evento.preventDefault()
    if (!texto.trim()) return
    onAdicionar(texto.trim())
    setTexto('')
  }

  return (
    <form onSubmit={enviar} className="flex items-end gap-3">
      <div className="flex-1">
        <Input label="Nova tarefa" value={texto} onChange={(evento) => setTexto(evento.target.value)} />
      </div>
      <Button type="submit">Adicionar</Button>
    </form>
  )
}

export default Formulario
