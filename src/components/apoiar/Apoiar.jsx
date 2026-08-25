import { useState } from 'react'
import { apoiar, identidade } from '../../data/campanha.js'
import { useRevelar } from '../../lib/useRevelar.js'

/* O fim da página é um pedido, não um formulário. Campanha de deputada estadual
   se decide no grupo de WhatsApp da família, então o botão que importa é o de
   repassar — e ele leva a mensagem pronta, porque quase ninguém escreve a
   própria. */
export function Apoiar() {
  const alvo = useRevelar()
  const [copiado, setCopiado] = useState(false)

  const endereco = typeof window === 'undefined' ? `https://${identidade.dominio}/` : window.location.href
  const recado = `${apoiar.mensagem} ${endereco}`

  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(endereco)
      setCopiado(true)
      setTimeout(() => setCopiado(false), 2600)
    } catch {
      window.prompt('Copie o endereço da página:', endereco)
    }
  }

  return (
    <section className="secao apoiar sobre-cor grao" id="apoiar" ref={alvo}>
      <div className="limite apoiar__interior">
        <header className="apoiar__cabeca revelar">
          <p className="tarja">{apoiar.tarja}</p>
          <h2 className="titulo-secao">{apoiar.titulo}</h2>
          <p className="linha-fina">{apoiar.linhaFina}</p>
        </header>

        <ul className="apoiar__grade revelar">
          <li className="apoiar__cartao">
            <h3>{apoiar.acoes[0].titulo}</h3>
            <p>{apoiar.acoes[0].texto}</p>
            <a
              className="botao botao--cheio"
              href={`https://wa.me/?text=${encodeURIComponent(recado)}`}
              target="_blank"
              rel="noreferrer"
            >
              Abrir o WhatsApp
            </a>
          </li>

          <li className="apoiar__cartao">
            <h3>{apoiar.acoes[1].titulo}</h3>
            <p>{apoiar.acoes[1].texto}</p>
            <button type="button" className="botao botao--vazado" onClick={copiar}>
              {copiado ? 'Link copiado' : 'Copiar o link'}
            </button>
          </li>

          <li className="apoiar__cartao">
            <h3>{apoiar.acoes[2].titulo}</h3>
            <p>{apoiar.acoes[2].texto}</p>
            <a
              className="botao botao--vazado"
              href={identidade.instagram}
              target="_blank"
              rel="noreferrer"
            >
              {identidade.arroba}
            </a>
          </li>
        </ul>
      </div>
    </section>
  )
}
