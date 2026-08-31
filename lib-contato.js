/* ============================================================================
   RECEBEDOR DO FORMULÁRIO DE CONTATO
   ----------------------------------------------------------------------------
   Um só handler, usado em dois lugares: pelo server.js em produção e pelo
   plugin de dev do vite.config.js. Existe separado justamente para que o
   formulário se comporte igual nos dois — formulário que só funciona em
   produção é formulário que ninguém testa.

   Grava um JSON por linha. A equipe abre em planilha sem ferramenta nenhuma.

   ⚠ LGPD: o arquivo guarda nome, município e contato de eleitores. Acesso
   restrito, retenção definida e base legal de consentimento — a caixa marcada
   no formulário. Quando houver CRM, troque `contato.formulario.endpoint` em
   src/data/campanha.js e desligue esta gravação.
   ========================================================================== */

import { appendFileSync, mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'

const LIMITE = 8 * 1024 /* bytes: mensagem longa cabe, despejo não */

export function arquivoPadrao(raiz) {
  return process.env.CONTATO_ARQUIVO || join(raiz, 'dados', 'contatos.jsonl')
}

/* Valida e normaliza. Devolve `{ registro }` ou `{ erro, status }`. */
export function validar(dados) {
  const texto = (v) => (typeof v === 'string' ? v.trim().slice(0, 2000) : '')

  const registro = {
    recebidoEm: new Date().toISOString(),
    nome: texto(dados.nome),
    municipio: texto(dados.municipio),
    whatsapp: texto(dados.whatsapp),
    email: texto(dados.email),
    assunto: texto(dados.assunto),
    mensagem: texto(dados.mensagem),
    voluntario: dados.voluntario === 'sim',
    consentimento: dados.consentimento === 'sim',
  }

  const faltando =
    !registro.nome ||
    !registro.municipio ||
    !registro.assunto ||
    !registro.mensagem ||
    !registro.consentimento ||
    (!registro.whatsapp && !registro.email)

  if (faltando) return { erro: 'Campos obrigatórios faltando', status: 422 }
  return { registro }
}

export function gravar(registro, arquivo) {
  mkdirSync(dirname(arquivo), { recursive: true })
  appendFileSync(arquivo, `${JSON.stringify(registro)}\n`, 'utf8')
}

/* Handler de node:http puro — serve para o servidor de produção e para o
   middleware de dev do Vite, que expõe a mesma dupla (req, res). */
export function receber(req, res, arquivo) {
  if (req.method !== 'POST') {
    res.writeHead(405, { Allow: 'POST' }).end('Método não permitido')
    return
  }

  let corpo = ''
  let excedeu = false

  req.on('data', (pedaco) => {
    corpo += pedaco
    if (corpo.length > LIMITE) {
      excedeu = true
      req.destroy()
    }
  })

  req.on('close', () => {
    if (excedeu && !res.writableEnded) res.writeHead(413).end('Mensagem grande demais')
  })

  req.on('end', () => {
    if (excedeu) return

    const responder = (status, corpoResposta) => {
      res.writeHead(status, { 'Content-Type': 'application/json' })
      res.end(JSON.stringify(corpoResposta))
    }

    let dados
    try {
      dados = JSON.parse(corpo)
    } catch {
      responder(400, { erro: 'JSON inválido' })
      return
    }

    const { registro, erro, status } = validar(dados)
    if (erro) {
      responder(status, { erro })
      return
    }

    try {
      gravar(registro, arquivo)
    } catch (falha) {
      console.error('Falha ao gravar contato:', falha.message)
      responder(500, { erro: 'Falha ao gravar' })
      return
    }

    responder(201, { ok: true })
  })
}
