import { useEffect, useState } from 'react'

export function useTelaLarga(consulta = '(min-width: 62rem)') {
  const [larga, setLarga] = useState(() =>
    typeof window === 'undefined' ? false : window.matchMedia(consulta).matches,
  )

  useEffect(() => {
    const mq = window.matchMedia(consulta)
    const ouvir = (e) => setLarga(e.matches)
    setLarga(mq.matches)
    mq.addEventListener('change', ouvir)
    return () => mq.removeEventListener('change', ouvir)
  }, [consulta])

  return larga
}
