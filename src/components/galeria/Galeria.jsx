import { useCallback, useEffect, useState } from 'react'
import { galeria } from '../../data/campanha.js'
import { useRevelar } from '../../lib/useRevelar.js'

/* A galeria é uma tira que rola no dedo — a mesma gramática de um carrossel de
   Instagram, que é onde a metade jovem do público já sabe navegar. Quem prefere
   clicar tem as setas; quem usa teclado tem as setas do teclado, porque a tira
   é um elemento focável.

   Ao abrir uma foto, a legenda vira o conteúdo principal: sem legenda, foto de
   político é só foto de político. */
export function Galeria() {
  const alvo = useRevelar()
  const [aberta, setAberta] = useState(null)

  const fechar = useCallback(() => setAberta(null), [])

  const andar = useCallback((passo) => {
    setAberta((atual) => {
      if (atual === null) return atual
      const proximo = (atual + passo + galeria.itens.length) % galeria.itens.length
      return proximo
    })
  }, [])

  useEffect(() => {
    if (aberta === null) return

    const aoTeclar = (e) => {
      if (e.key === 'Escape') fechar()
      if (e.key === 'ArrowRight') andar(1)
      if (e.key === 'ArrowLeft') andar(-1)
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', aoTeclar)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', aoTeclar)
    }
  }, [aberta, fechar, andar])

  const item = aberta === null ? null : galeria.itens[aberta]

  return (
    <section className="secao galeria" id="galeria" ref={alvo}>
      <div className="limite">
        <header className="galeria__cabeca revelar">
          <p className="tarja">{galeria.tarja}</p>
          <h2 className="titulo-secao">{galeria.titulo}</h2>
        </header>
      </div>

      <ul className="galeria__tira" tabIndex={0} aria-label="Fotos do mandato">
        {galeria.itens.map((g, i) => (
          <li className="galeria__item" key={g.arquivo}>
            <button type="button" className="galeria__botao" onClick={() => setAberta(i)}>
              <img
                src={`/assets/galeria/${g.arquivo}.webp`}
                width="760"
                height="986"
                alt={g.texto}
                loading="lazy"
                decoding="async"
              />
              <span className="galeria__legenda">{g.texto}</span>
            </button>
          </li>
        ))}
      </ul>

      {item && (
        <div className="galeria__lupa" role="dialog" aria-modal="true" aria-label={item.texto}>
          <button
            type="button"
            className="galeria__fundo"
            onClick={fechar}
            aria-label="Fechar a foto"
          />

          <figure className="galeria__palco">
            <img src={`/assets/galeria/${item.arquivo}.webp`} alt={item.texto} />
            <figcaption>{item.texto}</figcaption>
          </figure>

          <button type="button" className="galeria__seta galeria__seta--antes" onClick={() => andar(-1)} aria-label="Foto anterior">
            ‹
          </button>
          <button type="button" className="galeria__seta galeria__seta--depois" onClick={() => andar(1)} aria-label="Próxima foto">
            ›
          </button>
          <button type="button" className="galeria__fechar" onClick={fechar} aria-label="Fechar">
            ×
          </button>
        </div>
      )}
    </section>
  )
}
