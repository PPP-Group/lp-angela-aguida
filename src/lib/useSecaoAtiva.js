import { useEffect, useState } from 'react'

/* Qual seção está sendo lida agora. Serve ao menu. */
export function useSecaoAtiva(ids) {
  /* Começa em nulo: no topo da página nenhuma seção está sendo lida, e marcar
     a primeira faria o menu mentir. */
  const [ativa, setAtiva] = useState(null)

  useEffect(() => {
    const nos = ids.map((id) => document.getElementById(id)).filter(Boolean)
    if (!nos.length) return

    const observador = new IntersectionObserver(
      (entradas) => {
        const visiveis = entradas
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visiveis[0]) setAtiva(visiveis[0].target.id)
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: [0, 0.25, 0.5] },
    )

    nos.forEach((n) => observador.observe(n))
    return () => observador.disconnect()
  }, [ids])

  return ativa
}
