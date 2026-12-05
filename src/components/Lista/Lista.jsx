function Lista({ itens }) {
  return (
    <ul className="lista">
      {itens.map((item) => (
        // Os textos são únicos, por isso servem como key
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}

export default Lista
