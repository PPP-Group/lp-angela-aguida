import { useEffect, useRef } from 'react'

/* Marca o elemento com data-visivel="sim" quando ele entra na tela. O CSS faz
   o resto. Uma vez só: nada aqui pisca de novo ao subir a página. */
export function useRevelar(opcoes = {}) {
  const alvo = useRef(null)

  useEffect(() => {
    const no = alvo.current
    if (!no) return

    const observador = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((e) => {
          if (e.isIntersecting) {
            e.target.dataset.visivel = 'sim'
            observador.unobserve(e.target)
          }
        })
      },
      { threshold: opcoes.limiar ?? 0.16, rootMargin: opcoes.margem ?? '0px 0px -8% 0px' },
    )

    const filhos = no.querySelectorAll('.revelar')
    if (filhos.length) filhos.forEach((f) => observador.observe(f))
    if (no.classList.contains('revelar')) observador.observe(no)

    return () => observador.disconnect()
  }, [opcoes.limiar, opcoes.margem])

  return alvo
}
