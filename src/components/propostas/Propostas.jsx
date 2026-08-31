import { propostas } from '../../data/campanha.js'
import { useRevelar } from '../../lib/useRevelar.js'

/* Os cinco eixos do briefing aprovado. Cada cartão abre com o mote — a frase
   curta que resume o eixo — e desce para os compromissos em lista, porque é
   assim que a pessoa varre a seção sem ler tudo.

   Os verbos são os que cabem no mandato estadual: defender, propor, fiscalizar,
   articular, destinar emenda e viabilizar recurso. Isso não é preferência de
   redação, é a regra do documento. */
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
              <p className="propostas__mote">{p.mote}</p>

              <ul className="propostas__pontos">
                {p.pontos.map((ponto) => (
                  <li key={ponto}>{ponto}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>

        {/* O fecho da seção é o convite do documento: sair da promessa e ir
            ver a prova que já existe. */}
        <div className="propostas__fecho revelar">
          <p className="propostas__chamada">{propostas.chamada.texto}</p>
          <a className="botao botao--cheio" href={propostas.chamada.href}>
            {propostas.chamada.rotulo}
          </a>
        </div>
      </div>
    </section>
  )
}
