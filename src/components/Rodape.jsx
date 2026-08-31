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
            {[
              [identidade.arroba, identidade.instagram],
              ['Facebook', identidade.facebook],
              ['YouTube', identidade.youtube],
              ['TikTok', identidade.tiktok],
            ]
              .filter(([, url]) => url)
              .map(([nome, url]) => (
                <a key={nome} href={url} target="_blank" rel="noreferrer">
                  {nome}
                </a>
              ))}
            <a href={`https://www.${identidade.dominio}/`}>{identidade.dominio}</a>
          </div>
        </div>

        <div className="rodape__legal">
          {rodape.legal.map((l) => (
            <p key={l}>{l}</p>
          ))}
          {/* O disclaimer eleitoral só sai daqui quando o jurídico entregar a
              redação. Enquanto `rodape.disclaimer` for vazio, nada é impresso —
              texto legal inventado é pior do que texto legal ausente. */}
          {rodape.disclaimer && <p className="rodape__disclaimer">{rodape.disclaimer}</p>}
          <p className="rodape__aviso">{rodape.aviso}</p>
        </div>
      </div>
    </footer>
  )
}
