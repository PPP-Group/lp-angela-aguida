import { useEffect, useMemo } from 'react'
import { faixas, secoes } from './data/campanha.js'
import { iniciarRolagem } from './lib/rolagem.js'
import { useCalmo } from './lib/useCalmo.js'
import { useSecaoAtiva } from './lib/useSecaoAtiva.js'

import { Nav } from './components/Nav.jsx'
import { Faixa } from './components/Faixa.jsx'
import { Compartilhar } from './components/Compartilhar.jsx'
import { Rodape } from './components/Rodape.jsx'

import { Hero } from './components/hero/Hero.jsx'
import { Quem } from './components/quem/Quem.jsx'
import { Numeros } from './components/numeros/Numeros.jsx'
import { Teamarr } from './components/teamarr/Teamarr.jsx'
import { Bandeiras } from './components/bandeiras/Bandeiras.jsx'
import { Leis } from './components/leis/Leis.jsx'
import { Propostas } from './components/propostas/Propostas.jsx'
import { Galeria } from './components/galeria/Galeria.jsx'
import { Apoiar } from './components/apoiar/Apoiar.jsx'

/* A ordem da página é a ordem de uma conversa de porta em porta:

     quem é você -> o que você já fez -> qual é a sua obra ->
     no que você acredita -> o que virou papel -> o que vem agora ->
     me mostra -> leva junto

   A faixa rolante entra em toda troca de fundo. Ela é a emenda entre um
   cartaz e o outro, e é o que impede a página de virar pilha de blocos. */
export default function App() {
  const ids = useMemo(() => secoes.map((s) => s.id), [])
  const secaoAtiva = useSecaoAtiva(ids)
  const [calmo, alternarCalmo] = useCalmo()

  /* A rolagem suave é remontada quando o modo calmo muda: no calmo ela some. */
  useEffect(() => iniciarRolagem(), [calmo])

  return (
    <>
      <a className="pular" href="#quem">
        Pular para o conteúdo
      </a>

      <Nav secaoAtiva={secaoAtiva} calmo={calmo} alternarCalmo={alternarCalmo} />

      <main>
        <Hero />

        {/* Do cartaz para o papel. */}
        <Faixa frases={faixas.slogan} variante="magenta" />
        <Quem />

        {/* Do papel para o azul, onde ficam as provas. */}
        <Numeros />

        {/* Do azul para o magenta: a obra da vida dela. */}
        <Teamarr />

        <Faixa frases={faixas.cuidado} variante="papel" velocidade={40} />
        <Bandeiras />

        <Leis />

        {/* Da lista do que passou para o que ainda não. */}
        <Propostas />

        <Faixa frases={faixas.numero} variante="magenta" velocidade={28} />
        <Galeria />

        <Apoiar />
      </main>

      <Rodape />
      <Compartilhar />
    </>
  )
}
