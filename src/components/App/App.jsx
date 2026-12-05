import { useEffect, useState } from 'react'
import Header from '../Header/Header.jsx'
import Footer from '../Footer/Footer.jsx'
import Formulario from '../Formulario/Formulario.jsx'
import Lista from '../Lista/Lista.jsx'
import Cronometro from '../Cronometro/Cronometro.jsx'

function App() {
  // Estado no pai, pois Formulario e Lista dependem dele (lifting state up)
  const [tarefas, setTarefas] = useState([])

  const pendentes = tarefas.filter((tarefa) => !tarefa.concluida).length
  const resumo = `${pendentes} ${pendentes === 1 ? 'tarefa pendente' : 'tarefas pendentes'}`

  useEffect(() => {
    document.title = resumo
  }, [resumo])

  function adicionar(texto) {
    setTarefas((atual) => [...atual, { id: crypto.randomUUID(), texto, concluida: false }])
  }

  function alternar(id) {
    setTarefas((atual) =>
      atual.map((tarefa) => (tarefa.id === id ? { ...tarefa, concluida: !tarefa.concluida } : tarefa)),
    )
  }

  function remover(id) {
    setTarefas((atual) => atual.filter((tarefa) => tarefa.id !== id))
  }

  return (
    <div className="flex min-h-screen flex-col bg-slate-100 text-slate-800">
      <Header titulo="Gerenciador de Tarefas" />

      <main className="mx-auto w-full max-w-2xl flex-1 space-y-6 px-4 py-8">
        <Formulario onAdicionar={adicionar} />
        <p className="font-semibold">{resumo}</p>
        <Lista tarefas={tarefas} onAlternar={alternar} onRemover={remover} />
        <Cronometro />
      </main>

      <Footer texto="Atividade de lifting state up e useEffect" />
    </div>
  )
}

export default App
