import { useState } from 'react'
import { contato, identidade } from '../../data/campanha.js'
import { useRevelar } from '../../lib/useRevelar.js'

/* CONTATO / PARTICIPE — seção 7 do briefing.

   Campos exatamente os pedidos: nome, município, contato (WhatsApp ou e-mail,
   ao menos um), assunto, mensagem, caixa de voluntariado e consentimento.
   Nada além disso: o documento é explícito em não pedir campo que a equipe não
   vá usar.

   A validação é do navegador (`required`, `type`) mais uma checagem própria: o
   HTML sozinho não sabe dizer "um destes dois". Erros são anunciados por
   `role="alert"`, e o foco não é roubado de quem está digitando.

   O envio vai para `contato.formulario.endpoint`. O server.js de produção
   recebe, valida e grava em JSONL. Se a rede ou o servidor falhar, a mensagem
   de erro oferece o Instagram, que é o canal confirmado. */
export function Contato() {
  const alvo = useRevelar()
  const [estado, setEstado] = useState('parado') // parado | enviando | feito | erro
  const [aviso, setAviso] = useState('')

  const { formulario, canais } = contato

  /* As demais redes. O Instagram fica fora porque já tem botão próprio logo
     acima — repetir o mesmo link duas vezes na mesma coluna é ruído. A lista
     some inteira enquanto nenhuma das três URLs estiver preenchida. */
  const redes = [
    ['Facebook', identidade.facebook],
    ['YouTube', identidade.youtube],
    ['TikTok', identidade.tiktok],
  ].filter(([, url]) => url)

  const enviar = async (evento) => {
    evento.preventDefault()
    const dados = Object.fromEntries(new FormData(evento.currentTarget).entries())

    if (!dados.whatsapp && !dados.email) {
      setEstado('erro')
      setAviso('Informe pelo menos um contato: WhatsApp ou e-mail.')
      return
    }

    setEstado('enviando')
    setAviso('')

    try {
      const resposta = await fetch(formulario.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dados),
      })
      if (!resposta.ok) throw new Error(String(resposta.status))
      setEstado('feito')
      evento.target.reset()
    } catch {
      setEstado('erro')
      setAviso(formulario.erro)
    }
  }

  return (
    <section className="secao contato" id="contato" ref={alvo}>
      <div className="limite contato__grade">
        <div className="contato__texto revelar">
          <p className="tarja">{contato.tarja}</p>
          <h2 className="titulo-secao">{contato.titulo}</h2>
          <p className="linha-fina">{contato.linhaFina}</p>

          <ul className="contato__canais">
            {identidade.whatsapp && (
              <li>
                <a
                  className="botao botao--cheio"
                  href={identidade.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                >
                  {canais.whatsapp}
                </a>
              </li>
            )}
            <li>
              <a
                className="botao botao--vazado"
                href={identidade.instagram}
                target="_blank"
                rel="noreferrer"
              >
                {canais.instagram}
              </a>
            </li>
          </ul>

          {redes.length > 0 && (
            <ul className="contato__redes">
              {redes.map(([nome, url]) => (
                <li key={nome}>
                  <a href={url} target="_blank" rel="noreferrer">
                    {nome}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="contato__caixa revelar">
          <h3 className="contato__caixa-titulo">{formulario.titulo}</h3>

          {estado === 'feito' ? (
            /* Depois do envio, o documento pede confirmação e um caminho para
               seguir a campanha. */
            <div className="contato__feito" role="status">
              <p className="contato__feito-frase">{formulario.sucesso}</p>
              <a
                className="botao botao--cheio"
                href={identidade.instagram}
                target="_blank"
                rel="noreferrer"
              >
                Seguir {identidade.arroba}
              </a>
            </div>
          ) : (
            <form className="contato__form" onSubmit={enviar} noValidate={false}>
              <p className="campo">
                <label htmlFor="ct-nome">Nome completo</label>
                <input id="ct-nome" name="nome" type="text" autoComplete="name" required />
              </p>

              <p className="campo">
                <label htmlFor="ct-municipio">Município</label>
                <input id="ct-municipio" name="municipio" type="text" required />
              </p>

              <div className="contato__par">
                <p className="campo">
                  <label htmlFor="ct-zap">WhatsApp</label>
                  <input
                    id="ct-zap"
                    name="whatsapp"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder="(95) 90000-0000"
                  />
                </p>

                <p className="campo">
                  <label htmlFor="ct-email">E-mail</label>
                  <input id="ct-email" name="email" type="email" autoComplete="email" />
                </p>
              </div>
              <p className="campo__dica">Informe ao menos um dos dois.</p>

              <p className="campo">
                <label htmlFor="ct-assunto">Assunto</label>
                <select id="ct-assunto" name="assunto" required defaultValue="">
                  <option value="" disabled>
                    Escolha um assunto
                  </option>
                  {formulario.assuntos.map((a) => (
                    <option key={a} value={a}>
                      {a}
                    </option>
                  ))}
                </select>
              </p>

              <p className="campo">
                <label htmlFor="ct-mensagem">Mensagem</label>
                <textarea id="ct-mensagem" name="mensagem" rows={5} required />
              </p>

              <p className="campo campo--caixa">
                <input id="ct-voluntario" name="voluntario" type="checkbox" value="sim" />
                <label htmlFor="ct-voluntario">{formulario.voluntario}</label>
              </p>

              <p className="campo campo--caixa">
                <input id="ct-consentimento" name="consentimento" type="checkbox" value="sim" required />
                <label htmlFor="ct-consentimento">{formulario.consentimento}</label>
              </p>

              <button type="submit" className="botao botao--cheio" disabled={estado === 'enviando'}>
                {estado === 'enviando' ? formulario.enviando : formulario.enviar}
              </button>

              {aviso && (
                <p className="contato__aviso" role="alert">
                  {aviso}
                </p>
              )}
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
