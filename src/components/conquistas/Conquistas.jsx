import { conquistas } from '../../data/campanha.js'
import { useRevelar } from '../../lib/useRevelar.js'

/* A prova de trabalho, em seis entregas. Esta seção abre o bloco CONQUISTAS —
   depois dela vêm o TEAMARR em painel próprio, os números e as leis.

   Cada cartão traz a etiqueta do eixo correspondente na seção de propostas.
   É o que costura as duas metades da página: o que já existe e o que continua. */
export function Conquistas() {
  const alvo = useRevelar()

  return (
    <section className="secao conquistas" id="conquistas" ref={alvo}>
      <div className="limite">
        <header className="conquistas__cabeca revelar">
          <p className="tarja">{conquistas.tarja}</p>
          <h2 className="titulo-secao">{conquistas.titulo}</h2>
        </header>

        <ul className="conquistas__grade">
          {conquistas.itens.map((c) => (
            <li className="conquistas__item revelar" key={c.titulo}>
              <p className="conquistas__eixo">{c.eixo}</p>
              <h3 className="conquistas__titulo">{c.titulo}</h3>
              <p className="conquistas__texto">{c.texto}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
