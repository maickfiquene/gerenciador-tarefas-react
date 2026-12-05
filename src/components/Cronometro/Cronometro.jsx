import { useEffect, useState } from 'react'

function Cronometro() {
  const [segundos, setSegundos] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => setSegundos((valor) => valor + 1), 1000)
    // Cleanup: encerra o timer quando o componente sai da tela
    return () => clearInterval(timer)
  }, [])

  const minutos = String(Math.floor(segundos / 60)).padStart(2, '0')
  const resto = String(segundos % 60).padStart(2, '0')

  return (
    <p className="text-center text-sm text-slate-500">
      Página aberta há {minutos}:{resto}
    </p>
  )
}

export default Cronometro
