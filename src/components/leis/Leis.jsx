import { useMemo, useState } from 'react'
import { leis } from '../../data/campanha.js'
import { useRevelar } from '../../lib/useRevelar.js'

/* O que virou lei. Cada linha carrega o número da lei ou do projeto — se não
   tem número, não entra na lista.

   O filtro por área não é enfeite: quem chega nesta página costuma chegar por
   um assunto só (a mãe atípica quer saber de autismo, a cuidadora quer saber
   de pessoa idosa) e precisa achar a linha dela sem ler as oito. */
export function Leis() {
  const alvo = useRevelar()
  const [area, setArea] = useState('Todas')

  const areas = useMemo(
    () => ['Todas', ...Array.from(new Set(leis.itens.map((i) => i.area)))],
    [],
  )

  const lista = area === 'Todas' ? leis.itens : leis.itens.filter((i) => i.area === area)

  return (
    <section className="secao leis" id="leis" ref={alvo}>
      <div className="limite">
        <header className="leis__cabeca revelar">
          <p className="tarja">{leis.tarja}</p>
          <h2 className="titulo-secao">{leis.titulo}</h2>
          <p className="linha-fina">{leis.linhaFina}</p>
        </header>

        <div className="leis__filtro revelar" role="group" aria-label="Filtrar por área">
          {areas.map((a) => (
            <button
              type="button"
              key={a}
              className="leis__aba"
              aria-pressed={area === a}
              onClick={() => setArea(a)}
            >
              {a}
            </button>
          ))}
        </div>

        {/* Sem `.revelar` aqui: a lista é remontada a cada troca de aba, e o
            observador de rolagem só enxerga o que já existia. A entrada fica
            por conta de uma animação de CSS, que roda na montagem. */}
        <ol className="leis__lista" key={area}>
          {lista.map((l, i) => (
            <li className="leis__item" key={l.id} style={{ '--ordem': i }}>
              <p className="leis__id">{l.id}</p>
              <div className="leis__corpo">
                <h3 className="leis__titulo">{l.titulo}</h3>
                <p className="leis__texto">{l.texto}</p>
              </div>
              <p className="leis__area">{l.area}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
