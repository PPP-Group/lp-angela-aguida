import { identidade, rodape } from '../data/campanha.js'
import { Marca } from './Marca.jsx'

/* O rodapé fecha com o slogan em corpo de cartaz e, logo abaixo, a linha legal
   exigida pela legislação eleitoral. As duas coisas na mesma tela de propósito:
   é a campanha assinando o que disse. */
export function Rodape() {
  return (
    <footer className="rodape sobre-cor">
      <div className="limite rodape__interior">
        <p className="rodape__grito">{rodape.grito}</p>

        <div className="rodape__linha">
          <Marca variante="numeroBranca" altura="clamp(5rem, 12vw, 8rem)" />

          <div className="rodape__contato">
            <a href={identidade.instagram} target="_blank" rel="noreferrer">
              {identidade.arroba}
            </a>
            <a href={`https://www.${identidade.dominio}/`}>{identidade.dominio}</a>
          </div>
        </div>

        <div className="rodape__legal">
          {rodape.legal.map((l) => (
            <p key={l}>{l}</p>
          ))}
          <p className="rodape__aviso">{rodape.aviso}</p>
        </div>
      </div>
    </footer>
  )
}
