function Header({ titulo }) {
  return (
    <header className="bg-slate-800 px-4 py-6 text-center text-white">
      <h1 className="text-3xl font-bold">{titulo}</h1>
    </header>
  )
}

export default Header
