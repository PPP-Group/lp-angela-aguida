import Lenis from 'lenis'

/* Rolagem suave. Sai de cena quando o visitante pediu menos movimento — pelo
   sistema ou pelo modo calmo da própria página. */
export function iniciarRolagem() {
  const semMovimento =
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
    document.documentElement.dataset.calmo === 'sim'

  if (semMovimento) return () => {}

  const lenis = new Lenis({ duration: 1.05, smoothWheel: true, touchMultiplier: 1.6 })
  let quadro
  const passo = (t) => {
    lenis.raf(t)
    quadro = requestAnimationFrame(passo)
  }
  quadro = requestAnimationFrame(passo)

  return () => {
    cancelAnimationFrame(quadro)
    lenis.destroy()
  }
}
