import { useCallback, useEffect, useState } from 'react'

const CHAVE = 'angela-modo-calmo'

/* O modo calmo mora no <html data-calmo>, para que o CSS alcance tudo, e no
   localStorage, para que quem escolheu uma vez não precise escolher de novo.
   Quem chega com prefers-reduced-motion ligado já entra calmo. */
export function useCalmo() {
  const [calmo, setCalmo] = useState(false)

  useEffect(() => {
    const salvo = localStorage.getItem(CHAVE)
    const inicial =
      salvo !== null
        ? salvo === 'sim'
        : window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setCalmo(inicial)
  }, [])

  useEffect(() => {
    document.documentElement.dataset.calmo = calmo ? 'sim' : 'nao'
  }, [calmo])

  const alternar = useCallback(() => {
    setCalmo((antes) => {
      const proximo = !antes
      localStorage.setItem(CHAVE, proximo ? 'sim' : 'nao')
      return proximo
    })
  }, [])

  return [calmo, alternar]
}
