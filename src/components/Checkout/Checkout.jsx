import { useState } from 'react'
import Alert from '../Alert/Alert.jsx'
import Button from '../Button/Button.jsx'
import Input from '../Input/Input.jsx'

function Checkout({ carrinhoVazio, onFinalizar }) {
  const [nome, setNome] = useState('')
  const [erro, setErro] = useState('')
  const [sucesso, setSucesso] = useState('')

  function enviar(evento) {
    evento.preventDefault()
    setSucesso('')

    if (!nome.trim()) {
      setErro('Informe seu nome.')
      return
    }

    setErro('')
    if (carrinhoVazio) return

    setSucesso(`Pedido confirmado, ${nome.trim()}!`)
    setNome('')
    onFinalizar()
  }

  return (
    <section className="rounded-lg bg-white p-5 shadow">
      <h2 className="mb-3 text-xl font-bold">Checkout</h2>
      <form onSubmit={enviar} noValidate className="space-y-3">
        <Input
          label="Nome"
          value={nome}
          variant={erro ? 'error' : 'default'}
          aria-invalid={Boolean(erro)}
          onChange={(evento) => {
            setNome(evento.target.value)
            setErro('')
            setSucesso('')
          }}
        />
        {erro && <p className="text-sm text-red-600">{erro}</p>}
        {carrinhoVazio && !sucesso && (
          <Alert variant="warning">Adicione um produto para finalizar a compra.</Alert>
        )}
        {sucesso && <Alert variant="success">{sucesso}</Alert>}
        <Button type="submit">Finalizar compra</Button>
      </form>
    </section>
  )
}

export default Checkout
