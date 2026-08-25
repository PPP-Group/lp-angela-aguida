/* O grafismo da campanha: a luz rosa que atravessa a bandeira e os cartazes.
   Saiu da camada "Light" do PSD oficial, não foi inventada aqui.

   Fica sempre atrás de tudo, sem custo de interação, e some inteira no modo
   calmo — é a parte da página que existe só para brilhar. */
export function Luz({ posicao = 'direita', escala = 1, opacidade = 0.9 }) {
  return (
    <img
      className={`luz luz--${posicao}`}
      src="/assets/luz.webp"
      width="1400"
      height="1703"
      alt=""
      aria-hidden="true"
      loading="lazy"
      decoding="async"
      style={{ '--escala': escala, '--opacidade': opacidade }}
    />
  )
}
