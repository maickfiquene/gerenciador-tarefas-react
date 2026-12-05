function Lista({ itens }) {
  return (
    <ul className="ml-5 mt-2 list-disc">
      {itens.map((item) => (
        // Os textos são únicos, por isso servem como key
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}

export default Lista
