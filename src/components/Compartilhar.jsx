import { useEffect, useState } from 'react'
import { apoiar, identidade } from '../data/campanha.js'

/* A barra fixa do celular. Aparece depois do herói e some quando a seção de
   apoio entra — não faz sentido oferecer o botão duas vezes na mesma tela.

   No desktop não existe: lá o convite de repasse já está no fim da página, e
   uma barra grudada na base só rouba altura de leitura. */
export function Compartilhar() {
  const [mostrar, setMostrar] = useState(false)

  useEffect(() => {
    const fim = document.getElementById('apoiar')

    const decidir = () => {
      const passouDoHeroi = window.scrollY > window.innerHeight * 0.9
      const chegouNoFim = fim ? fim.getBoundingClientRect().top < window.innerHeight * 0.85 : false
      setMostrar(passouDoHeroi && !chegouNoFim)
    }

    decidir()
    window.addEventListener('scroll', decidir, { passive: true })
    window.addEventListener('resize', decidir)
    return () => {
      window.removeEventListener('scroll', decidir)
      window.removeEventListener('resize', decidir)
    }
  }, [])

  const endereco = typeof window === 'undefined' ? `https://${identidade.dominio}/` : window.location.href
  const recado = `${apoiar.mensagem} ${endereco}`

  return (
    <div className="compartilhar" data-mostrar={mostrar ? 'sim' : 'nao'} aria-hidden={!mostrar}>
      <a
        className="compartilhar__zap"
        href={`https://wa.me/?text=${encodeURIComponent(recado)}`}
        target="_blank"
        rel="noreferrer"
        tabIndex={mostrar ? 0 : -1}
      >
        Mandar no WhatsApp
      </a>
    </div>
  )
}
