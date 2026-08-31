import { numeros } from '../../data/campanha.js'
import { useContador } from '../../lib/useContador.js'
import { useRevelar } from '../../lib/useRevelar.js'

/* Painel azul: é onde ficam as provas. Cada número tem nota de rodapé — um
   número sem procedência é propaganda, com procedência é currículo. */
function Ficha({ item }) {
  const [valor, no] = useContador(item.valor)

  return (
    <li className="numeros__item revelar" ref={no}>
      <p className="numeros__valor">
        {item.prefixo && <span className="numeros__afixo">{item.prefixo}</span>}
        <span className="numeros__digitos">{valor.toLocaleString('pt-BR')}</span>
        {item.sufixo && <span className="numeros__afixo">{item.sufixo}</span>}
      </p>
      <p className="numeros__rotulo">{item.rotulo}</p>
      <p className="numeros__nota">{item.nota}</p>
    </li>
  )
}

export function Numeros() {
  const alvo = useRevelar()

  return (
    <section className="secao numeros sobre-cor" id="numeros" ref={alvo}>
      <div className="limite">
        <header className="numeros__cabeca revelar">
          <p className="tarja">{numeros.tarja}</p>
          <h2 className="titulo-secao">{numeros.titulo}</h2>
        </header>

        <ul className="numeros__grade">
          {numeros.itens.map((item) => (
            <Ficha item={item} key={`${item.valor}-${item.rotulo}`} />
          ))}
        </ul>
      </div>
    </section>
  )
}
