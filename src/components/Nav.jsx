import { useEffect, useRef, useState } from 'react'
import { identidade, secoes } from '../data/campanha.js'
import { Marca } from './Marca.jsx'

/* A barra mede a própria altura e escreve --nav-altura, que o scroll-margin
   das seções usa. No celular vira gaveta; a partir de 62rem os links ficam
   na linha. O botão do modo calmo fica sempre visível — é acessibilidade,
   não um brinde escondido no menu. */
export function Nav({ secaoAtiva, calmo, alternarCalmo }) {
  const [aberto, setAberto] = useState(false)
  const [encolhida, setEncolhida] = useState(false)
  const barra = useRef(null)

  useEffect(() => {
    const medir = () => {
      if (!barra.current) return
      document.documentElement.style.setProperty(
        '--nav-altura',
        `${barra.current.offsetHeight}px`,
      )
    }
    medir()
    window.addEventListener('resize', medir)
    return () => window.removeEventListener('resize', medir)
  }, [])

  useEffect(() => {
    const aoRolar = () => setEncolhida(window.scrollY > 40)
    aoRolar()
    window.addEventListener('scroll', aoRolar, { passive: true })
    return () => window.removeEventListener('scroll', aoRolar)
  }, [])

  useEffect(() => {
    if (!aberto) return
    const fecharNoEsc = (e) => e.key === 'Escape' && setAberto(false)
    window.addEventListener('keydown', fecharNoEsc)
    return () => window.removeEventListener('keydown', fecharNoEsc)
  }, [aberto])

  return (
    <header ref={barra} className="nav" data-encolhida={encolhida ? 'sim' : 'nao'}>
      <div className="limite nav__interior">
        <a className="nav__marca" href="#inicio" aria-label={`${identidade.nome}, ir para o topo`}>
          <Marca variante="padrao" altura="2.1rem" />
        </a>

        <nav className="nav__links" data-aberto={aberto ? 'sim' : 'nao'} aria-label="Seções da página">
          <ul>
            {secoes.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  onClick={() => setAberto(false)}
                  aria-current={secaoAtiva === s.id ? 'true' : undefined}
                >
                  {s.rotulo}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="nav__acoes">
          <button
            type="button"
            className="nav__calmo"
            onClick={alternarCalmo}
            aria-pressed={calmo}
            title="Reduz o movimento, o brilho e a textura da página"
          >
            <span className="nav__calmo-bolha" aria-hidden="true" />
            <span className="nav__calmo-texto">Modo calmo</span>
          </button>

          <span className="nav__voto">
            <strong>11120</strong>
          </span>

          <button
            type="button"
            className="nav__gatilho"
            onClick={() => setAberto((a) => !a)}
            aria-expanded={aberto}
            aria-label={aberto ? 'Fechar o menu' : 'Abrir o menu'}
          >
            <span aria-hidden="true" data-aberto={aberto ? 'sim' : 'nao'} />
          </button>
        </div>
      </div>
    </header>
  )
}
