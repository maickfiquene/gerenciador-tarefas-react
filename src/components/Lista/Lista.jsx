import clsx from 'clsx'
import Button from '../Button/Button.jsx'

function Lista({ tarefas, onAlternar, onRemover }) {
  if (tarefas.length === 0) {
    return <p className="text-slate-500">Nenhuma tarefa cadastrada.</p>
  }

  return (
    <ul className="divide-y rounded-lg bg-white px-4 shadow">
      {tarefas.map((tarefa) => (
        <li key={tarefa.id} className="flex items-center justify-between gap-3 py-3">
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={tarefa.concluida} onChange={() => onAlternar(tarefa.id)} />
            <span className={clsx(tarefa.concluida && 'text-slate-400 line-through')}>{tarefa.texto}</span>
          </label>
          <Button variant="danger" aria-label={`Remover ${tarefa.texto}`} onClick={() => onRemover(tarefa.id)}>
            Remover
          </Button>
        </li>
      ))}
    </ul>
  )
}

export default Lista
