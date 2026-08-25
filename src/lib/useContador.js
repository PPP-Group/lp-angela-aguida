import { useEffect, useRef, useState } from 'react'

/* Conta de zero até o valor quando o número aparece na tela. No modo calmo e
   com prefers-reduced-motion o número já nasce pronto — contar é movimento. */
export function useContador(alvoValor, duracao = 1400) {
  const [valor, setValor] = useState(0)
  const no = useRef(null)

  useEffect(() => {
    const elemento = no.current
    if (!elemento) return

    /* A leitura do modo calmo acontece dentro do observador, e não aqui fora:
       os efeitos dos filhos rodam antes do efeito do App que escreve
       `data-calmo` no <html>, então neste ponto o atributo ainda pode não
       existir. Quando o número entra na tela, já existe. */
    const estaParado = () =>
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      document.documentElement.dataset.calmo === 'sim'

    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (!entrada.isIntersecting) return
        observador.disconnect()

        if (estaParado()) {
          setValor(alvoValor)
          return
        }

        const inicio = performance.now()
        const passo = (agora) => {
          const t = Math.min((agora - inicio) / duracao, 1)
          const suave = 1 - Math.pow(1 - t, 3)
          setValor(Math.round(alvoValor * suave))
          if (t < 1) requestAnimationFrame(passo)
        }
        requestAnimationFrame(passo)
      },
      { threshold: 0.5 },
    )

    observador.observe(elemento)
    return () => observador.disconnect()
  }, [alvoValor, duracao])

  return [valor, no]
}
