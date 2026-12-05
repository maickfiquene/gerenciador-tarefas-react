function Card({ titulo, descricao, children }) {
  return (
    <article className="rounded-lg bg-white p-5 shadow">
      <h2 className="mb-2 text-lg font-bold">{titulo}</h2>
      <p className="text-slate-600">{descricao}</p>
      {children && <div className="mt-3">{children}</div>}
    </article>
  )
}

export default Card
