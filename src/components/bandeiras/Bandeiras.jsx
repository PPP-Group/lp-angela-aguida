import { bandeiras } from '../../data/campanha.js'
import { useRevelar } from '../../lib/useRevelar.js'

/* As seis causas. Os cartões se sobrepõem de propósito: cada um encosta no
   vizinho e, no encontro, a cor escurece — é o mesmo cruzamento das letras
   do logotipo, agora em escala de layout.

   Sem numeração 01/02/03: estas causas não são etapas, são simultâneas. */
export function Bandeiras() {
  const alvo = useRevelar()

  return (
    <section className="secao bandeiras" id="bandeiras" ref={alvo}>
      <div className="limite">
        <header className="bandeiras__cabeca revelar">
          <p className="tarja">{bandeiras.tarja}</p>
          <h2 className="titulo-secao">{bandeiras.titulo}</h2>
          <p className="linha-fina">{bandeiras.linhaFina}</p>
        </header>

        {/* O `revelar` fica na grade inteira, e não em cada cartão: a animação
            usa `translate`, que cria contexto de empilhamento — e um cartão em
            contexto próprio para de blendar com o vizinho. */}
        <ul className="bandeiras__grade revelar">
          {bandeiras.itens.map((b, i) => (
            <li
              className={`bandeiras__item bandeiras__item--${b.marca}`}
              key={b.chave}
              style={{ '--ordem': i }}
            >
              {/* A chapa é um elemento de verdade, e não um ::before: o cartão
                  precisa continuar sem `position`, senão o Chrome isola o grupo
                  e o multiply para de enxergar o cartão vizinho. */}
              <span className="bandeiras__chapa" aria-hidden="true" />
              <div className="bandeiras__conteudo">
                <h3 className="bandeiras__nome">{b.nome}</h3>
                <p className="bandeiras__resumo">{b.resumo}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
