import { propostas } from '../../data/campanha.js'
import { useRevelar } from '../../lib/useRevelar.js'

/* "É pra já" é a metade da frase da campanha que fala do futuro, então é aqui
   que a promessa mora. Cada cartão termina com a linha "Base:" apontando para
   a lei ou o cargo que já existe — é o que impede a seção de virar uma lista
   de desejos. */
export function Propostas() {
  const alvo = useRevelar()

  return (
    <section className="secao propostas sobre-cor" id="propostas" ref={alvo}>
      <div className="limite">
        <header className="propostas__cabeca revelar">
          <p className="tarja">{propostas.tarja}</p>
          <h2 className="titulo-secao">{propostas.titulo}</h2>
          <p className="linha-fina">{propostas.linhaFina}</p>
        </header>

        <ul className="propostas__grade">
          {propostas.itens.map((p) => (
            <li className="propostas__item revelar" key={p.titulo}>
              <h3 className="propostas__titulo">{p.titulo}</h3>
              <p className="propostas__texto">{p.texto}</p>
              <p className="propostas__base">{p.base}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
