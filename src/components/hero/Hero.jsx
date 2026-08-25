import { heroi, identidade } from '../../data/campanha.js'
import { Luz } from '../Luz.jsx'
import { Marca } from '../Marca.jsx'

/* O herói é o cartaz da campanha traduzido para a tela.

   Três peças, na ordem em que a pessoa lê: a marca aprovada, o slogan em
   corpo de cartaz e o retrato. Embaixo de tudo, a tira do número — cinco
   ladrilhos que se sobrepõem em multiply, do mesmo jeito que as letras do
   logotipo se sobrepõem. É o gesto da identidade virando estrutura, e é a
   única coisa da página que se move sozinha na chegada.

   A tira do número fica em pé sozinha: é o dado que a pessoa precisa levar
   embora, sem depender de clique. */
export function Hero() {
  const digitos = identidade.numero.split('')

  return (
    <section className="hero grao" id="topo">
      <Luz posicao="direita" escala={1.15} opacidade={0.85} />
      <Luz posicao="esquerda" escala={0.9} opacidade={0.5} />

      <div className="limite hero__interior">
        <div className="hero__coluna">
          <Marca variante="padrao" className="hero__marca" altura="clamp(4.5rem, 11vw, 8.5rem)" />

          <h1 className="hero__grito">
            {heroi.chamada.map((linha, i) => (
              <span className="hero__linha sobrepor" data-eco={linha} key={linha} style={{ '--atraso': `${0.14 * i}s` }}>
                {linha}
              </span>
            ))}
          </h1>

          <p className="hero__apoio">{heroi.apoio}</p>

          <div className="hero__acoes">
            {heroi.acoes.map((a) => (
              <a key={a.href} className={`botao botao--${a.tipo}`} href={a.href}>
                {a.texto}
              </a>
            ))}
          </div>
        </div>

        <figure className="hero__retrato">
          <img
            src="/assets/angela-recorte.webp"
            width="1305"
            height="1841"
            alt={`${identidade.nome}, ${identidade.cargo} por ${identidade.estado}`}
            fetchpriority="high"
            decoding="async"
          />
        </figure>
      </div>

      <div className="hero__numero" role="img" aria-label={`Ângela Águida Portella, número ${digitos.join(' ')}`}>
        <span className="hero__numero-tira" aria-hidden="true">
          {digitos.map((d, i) => (
            <span className="hero__digito" key={i} style={{ '--ordem': i }}>
              {d}
            </span>
          ))}
        </span>
        <span className="hero__numero-nota" aria-hidden="true">
          {identidade.cargo} · {identidade.partido}
        </span>
      </div>
    </section>
  )
}
