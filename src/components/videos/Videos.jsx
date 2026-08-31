import { videos } from '../../data/campanha.js'
import { useRevelar } from '../../lib/useRevelar.js'

/* Os três vídeos do briefing. Os roteiros estão definidos; os links, não.

   A seção só existe se pelo menos um item tiver `url`. É de propósito: um
   quadro de vídeo vazio, ou um "em breve", custa mais confiança do que a
   ausência do bloco. Assim que a campanha colar os links em campanha.js, a
   seção aparece sozinha.

   O incorporado é `<iframe>` com `loading="lazy"` — o vídeo não pesa no
   carregamento de quem nunca rola até aqui. */
export function Videos() {
  const alvo = useRevelar()
  const comLink = videos.itens.filter((v) => v.url)

  if (comLink.length === 0) return null

  return (
    <section className="secao videos" id="videos" ref={alvo}>
      <div className="limite">
        <header className="videos__cabeca revelar">
          <p className="tarja">{videos.tarja}</p>
          <h2 className="titulo-secao">{videos.titulo}</h2>
        </header>

        <ul className="videos__grade">
          {comLink.map((v) => (
            <li className="videos__item revelar" key={v.titulo}>
              <div className="videos__quadro">
                <iframe
                  src={v.url}
                  title={v.titulo}
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              <h3 className="videos__titulo">{v.titulo}</h3>
              <p className="videos__resumo">{v.resumo}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
