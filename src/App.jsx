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
import { Trajetoria } from './components/trajetoria/Trajetoria.jsx'
import { Galeria } from './components/galeria/Galeria.jsx'
import { Videos } from './components/videos/Videos.jsx'
import { Depoimentos } from './components/depoimentos/Depoimentos.jsx'
import { Propostas } from './components/propostas/Propostas.jsx'
import { Conquistas } from './components/conquistas/Conquistas.jsx'
import { Teamarr } from './components/teamarr/Teamarr.jsx'
import { Numeros } from './components/numeros/Numeros.jsx'
import { Leis } from './components/leis/Leis.jsx'
import { Bandeiras } from './components/bandeiras/Bandeiras.jsx'
import { Contato } from './components/contato/Contato.jsx'
import { Apoiar } from './components/apoiar/Apoiar.jsx'

/* A ordem da página é a do briefing aprovado (seção 2, MAPA DA LANDING PAGE):

     INÍCIO -> SOBRE -> PROPOSTAS -> CONQUISTAS -> CONTATO -> RODAPÉ

   Cada uma das cinco âncoras do menu abre um bloco, e o bloco pode ter mais de
   uma seção dentro:

     SOBRE ....... biografia, linha do tempo, galeria, vídeos, depoimentos
     CONQUISTAS .. as seis entregas, o TEAMARR, os números, as leis, as causas
     CONTATO ..... formulário e canais, seguido do convite de repasse

   A faixa rolante entra em toda troca de fundo. Ela é a emenda entre um cartaz
   e o outro, e é o que impede a página de virar pilha de blocos. */
export default function App() {
  const ids = useMemo(() => secoes.map((s) => s.id), [])
  const secaoAtiva = useSecaoAtiva(ids)
  const [calmo, alternarCalmo] = useCalmo()

  /* A rolagem suave é remontada quando o modo calmo muda: no calmo ela some. */
  useEffect(() => iniciarRolagem(), [calmo])

  return (
    <>
      <a className="pular" href="#sobre">
        Pular para o conteúdo
      </a>

      <Nav secaoAtiva={secaoAtiva} calmo={calmo} alternarCalmo={alternarCalmo} />

      <main>
        <Hero />

        {/* Do cartaz para o papel. */}
        <Faixa frases={faixas.slogan} variante="magenta" />

        {/* SOBRE */}
        <Quem />
        <Trajetoria />
        <Galeria />
        <Videos />
        <Depoimentos />

        <Faixa frases={faixas.cuidado} variante="papel" velocidade={40} />

        {/* PROPOSTAS — painel azul. */}
        <Propostas />

        {/* CONQUISTAS — a prova, do geral ao documento. */}
        <Conquistas />
        <Teamarr />
        <Numeros />
        <Leis />
        <Bandeiras />

        <Faixa frases={faixas.numero} variante="magenta" velocidade={28} />

        {/* CONTATO / PARTICIPE */}
        <Contato />
        <Apoiar />
      </main>

      <Rodape />
      <Compartilhar />
    </>
  )
}
