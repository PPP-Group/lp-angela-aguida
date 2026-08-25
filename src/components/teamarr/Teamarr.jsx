import { teamarr } from '../../data/campanha.js'
import { Luz } from '../Luz.jsx'
import { useRevelar } from '../../lib/useRevelar.js'

/* A seção mais importante da página, e a única que ganha painel magenta
   inteiro. O TEAMARR é o que separa esta candidatura de uma lista de boas
   intenções: existe, tem endereço, tem horário e tem fila.

   As duas barras do antes/depois são a mesma informação dita duas vezes —
   número e comprimento — porque quem lê rápido pega a barra e quem lê devagar
   pega o número. */
function Barra({ rotulo, antes, depois, unidade }) {
  const proporcao = Math.round((antes / depois) * 100)

  return (
    <div className="teamarr__barra">
      <p className="teamarr__barra-rotulo">{rotulo}</p>

      <div className="teamarr__barra-trilho">
        <span className="teamarr__barra-antes" style={{ '--largura': `${proporcao}%` }}>
          <b>{antes.toLocaleString('pt-BR')}</b>
        </span>
        <span className="teamarr__barra-depois">
          <b>
            {depois.toLocaleString('pt-BR')}
            {depois >= 1000 ? '+' : ''}
          </b>
        </span>
      </div>

      <p className="teamarr__barra-nota">
        {unidade} · de {antes} em 2020 para mais de {depois.toLocaleString('pt-BR')} hoje
      </p>
    </div>
  )
}

export function Teamarr() {
  const alvo = useRevelar()

  return (
    <section className="secao teamarr sobre-cor grao" id="teamarr" ref={alvo}>
      <Luz posicao="topo" escala={1.3} opacidade={0.28} />

      <div className="limite teamarr__interior">
        <header className="teamarr__cabeca revelar">
          <p className="tarja">{teamarr.tarja}</p>
          <h2 className="teamarr__titulo sobrepor" data-eco={teamarr.titulo}>
            {teamarr.titulo}
          </h2>
          <p className="teamarr__linha-fina">{teamarr.linhaFina}</p>
        </header>

        <div className="teamarr__corpo revelar">
          {teamarr.texto.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        <div className="teamarr__crescimento revelar">
          <Barra
            rotulo="Crianças acompanhadas"
            antes={teamarr.antesDepois.antes.criancas}
            depois={teamarr.antesDepois.depois.criancas}
            unidade="Crianças e adolescentes"
          />
          <Barra
            rotulo="Profissionais na equipe"
            antes={teamarr.antesDepois.antes.equipe}
            depois={teamarr.antesDepois.depois.equipe}
            unidade="Equipe multidisciplinar"
          />
        </div>

        <ul className="teamarr__unidades revelar">
          {teamarr.unidades.map((u) => (
            <li key={u.nome}>
              <h3>{u.nome}</h3>
              <p className="teamarr__endereco">{u.endereco}</p>
              <p className="teamarr__horario">{u.horario}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
