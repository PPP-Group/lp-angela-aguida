/* A faixa rolante. É o adesivo de parachoque da campanha esticado na largura
   da tela: entra sempre que o fundo troca de cor, para que a página se leia
   como uma pilha de cartazes colados e não como blocos soltos.

   O conteúdo é duplicado e o segundo turno fica aria-hidden — quem usa leitor
   de tela ouve a frase uma vez, não duas. */
export function Faixa({ frases, variante = 'magenta', velocidade = 34 }) {
  const fila = [...frases, ...frases, ...frases]

  return (
    <div className={`faixa faixa--${variante}`} aria-label={frases.join('. ')}>
      <div className="faixa__trilho" style={{ '--duracao': `${velocidade}s` }}>
        {[0, 1].map((turno) => (
          <div className="faixa__turno" key={turno} aria-hidden={turno === 1 ? 'true' : undefined}>
            {fila.map((f, i) => (
              <span className="faixa__item" key={`${turno}-${i}`}>
                {f}
                <i className="faixa__ponto" aria-hidden="true" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
