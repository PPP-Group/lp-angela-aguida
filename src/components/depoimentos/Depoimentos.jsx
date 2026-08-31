import { depoimentos } from '../../data/campanha.js'
import { useRevelar } from '../../lib/useRevelar.js'

/* Apoios e depoimentos. Regra do briefing e do plano de humanização: só falas
   reais e espontâneas, com autorização de uso e relação concreta com o
   trabalho. Nada de depoimento ensaiado.

   Enquanto não houver autorização assinada, `depoimentos.itens` fica vazio e a
   seção não é montada. */
export function Depoimentos() {
  const alvo = useRevelar()

  if (depoimentos.itens.length === 0) return null

  return (
    <section className="secao depoimentos" id="depoimentos" ref={alvo}>
      <div className="limite">
        <header className="depoimentos__cabeca revelar">
          <p className="tarja">{depoimentos.tarja}</p>
          <h2 className="titulo-secao">{depoimentos.titulo}</h2>
        </header>

        <ul className="depoimentos__grade">
          {depoimentos.itens.map((d) => (
            <li className="depoimentos__item revelar" key={d.autor}>
              <blockquote className="depoimentos__fala">
                <p>{d.fala}</p>
              </blockquote>
              <p className="depoimentos__autor">
                {d.autor}
                {d.contexto && <span>{d.contexto}</span>}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
