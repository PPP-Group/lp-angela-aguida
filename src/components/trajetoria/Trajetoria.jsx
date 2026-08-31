import { trajetoria } from '../../data/campanha.js'
import { useRevelar } from '../../lib/useRevelar.js'

/* A linha do tempo pedida no briefing (seção 4, "marcos para componente
   visual"). Sete marcos: três sem data, que são fases da vida, e quatro com
   ano, que são mandatos.

   O desenho é uma coluna com um fio à esquerda e um ponto por marco. Vale para
   celular e para desktop sem virar duas coisas diferentes — linha do tempo
   deitada quebra em tela estreita e obriga a rolagem lateral, que é o oposto
   do que esta página quer. */
export function Trajetoria() {
  const alvo = useRevelar()

  return (
    <section className="secao trajetoria" id="trajetoria" ref={alvo}>
      <div className="limite">
        <header className="trajetoria__cabeca revelar">
          <p className="tarja">{trajetoria.tarja}</p>
          <h2 className="titulo-secao">{trajetoria.titulo}</h2>
        </header>

        <ol className="trajetoria__linha">
          {trajetoria.itens.map((item) => (
            <li className="trajetoria__marco revelar" key={item.marco}>
              <p className="trajetoria__rotulo">{item.marco}</p>
              <p className="trajetoria__texto">{item.texto}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
