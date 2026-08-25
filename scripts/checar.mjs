/* Conferência automática antes de publicar.
   Não substitui olhar a página; pega o que dá para pegar sem olhar.

   Uso: node scripts/checar.mjs          (contra o dev em 5178)
        URL_ALVO=http://localhost:4173 node scripts/checar.mjs */

import puppeteer from 'puppeteer-core'

const URL = process.env.URL_ALVO ?? 'http://localhost:5178'
const CHROME =
  process.env.CHROME_PATH ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe'

const navegador = await puppeteer.launch({ executablePath: CHROME, headless: 'new' })
const p = await navegador.newPage()
await p.setViewport({ width: 1440, height: 900 })

const erros = []
const avisos = []

p.on('console', (m) => {
  if (m.type() === 'error') erros.push(`console: ${m.text()}`)
})
p.on('pageerror', (e) => erros.push(`pageerror: ${e.message}`))

await p.goto(URL, { waitUntil: 'networkidle0' })
await p.evaluate(() => document.fonts.ready)

/* Faz a página inteira rolar uma vez, para que tudo que é preguiçoso carregue
   e todo `revelar` dispare antes da conferência. */
await p.evaluate(async () => {
  for (let y = 0; y < document.body.scrollHeight; y += 600) {
    window.scrollTo(0, y)
    await new Promise((r) => setTimeout(r, 40))
  }
  window.scrollTo(0, 0)
})
await new Promise((r) => setTimeout(r, 800))

const relatorio = await p.evaluate(() => {
  const saida = { erros: [], avisos: [], info: {} }

  saida.info.titulo = document.title
  saida.info.lang = document.documentElement.lang
  saida.info.descricao = document.querySelector('meta[name=description]')?.content?.length ?? 0

  const h1 = [...document.querySelectorAll('h1')]
  if (h1.length !== 1) saida.erros.push(`h1: encontrei ${h1.length}, precisa ser 1`)

  document.querySelectorAll('img').forEach((im) => {
    if (im.getAttribute('alt') === null) saida.erros.push(`img sem alt: ${im.src}`)
    if (!im.getAttribute('width') && !im.closest('.galeria__palco'))
      saida.avisos.push(`img sem width/height: ${im.src.split('/').pop()}`)
  })

  const nome = (el) =>
    (
      el.getAttribute('aria-label') ||
      el.textContent ||
      el.querySelector('img')?.alt ||
      ''
    ).trim()

  document.querySelectorAll('a, button').forEach((el) => {
    if (!nome(el)) saida.erros.push(`controle sem nome: <${el.tagName.toLowerCase()} class="${el.className}">`)
  })

  document.querySelectorAll('a[target=_blank]').forEach((a) => {
    if (!a.rel.includes('noreferrer')) saida.avisos.push(`link externo sem rel=noreferrer: ${a.href}`)
  })

  /* Alvo de toque: o mínimo confortável desta página é 44px. */
  document.querySelectorAll('button, a.botao, .leis__aba').forEach((el) => {
    const r = el.getBoundingClientRect()
    if (r.height && r.height < 44)
      saida.avisos.push(`alvo pequeno (${Math.round(r.height)}px): ${nome(el).slice(0, 30)}`)
  })

  /* Seções do menu precisam existir de verdade. */
  document.querySelectorAll('.nav__links a').forEach((a) => {
    const id = a.getAttribute('href').slice(1)
    if (!document.getElementById(id)) saida.erros.push(`menu aponta para #${id}, que não existe`)
  })

  saida.info.secoes = document.querySelectorAll('section[id]').length
  saida.info.imagens = document.querySelectorAll('img').length

  return saida
})

erros.push(...relatorio.erros)
avisos.push(...relatorio.avisos)

await navegador.close()

console.log('\n— informações —')
console.log(relatorio.info)

if (avisos.length) {
  console.log(`\n— ${avisos.length} aviso(s) —`)
  avisos.forEach((a) => console.log('  ·', a))
}

if (erros.length) {
  console.log(`\n— ${erros.length} erro(s) —`)
  erros.forEach((e) => console.log('  ✗', e))
  process.exit(1)
}

console.log('\nSem erros.')
