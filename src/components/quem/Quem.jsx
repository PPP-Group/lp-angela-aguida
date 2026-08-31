import { quem } from '../../data/campanha.js'
import { useRevelar } from '../../lib/useRevelar.js'

/* Quem ela é, em prosa. Fundo de papel, texto azul: aqui a página conversa,
   não grita. A ficha ao lado existe porque muita gente decide voto olhando
   três linhas de currículo, e essas três linhas precisam estar à mão. */
export function Quem() {
  const alvo = useRevelar()

  return (
    <section className="secao quem" id="sobre" ref={alvo}>
      <div className="limite quem__grade">
        <div className="quem__texto revelar">
          <p className="tarja">{quem.tarja}</p>
          <h2 className="titulo-secao">{quem.titulo}</h2>

          <div className="quem__prosa leitura">
            {quem.paragrafos.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>

        <aside className="quem__lado revelar">
          <figure className="quem__foto">
            <img
              src="/assets/angela-rosto.webp"
              width="900"
              height="855"
              alt="Retrato de Angela Águida Portella"
              loading="lazy"
              decoding="async"
            />
          </figure>

          <dl className="quem__ficha">
            {quem.fichas.map((f) => (
              <div className="quem__ficha-item" key={f.rotulo}>
                <dt>{f.rotulo}</dt>
                <dd>{f.valor}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </section>
  )
}
