/* Capturas para revisão de design.
   Usa o Chrome já instalado na máquina; nada é baixado.

   Captura seção a seção, no tamanho real da janela. Página inteira não serve:
   o Chrome estica a janela para pegar tudo de uma vez, e aí qualquer altura em
   viewport passa a valer a altura do documento.

   Uso:  node scripts/shots.mjs [pasta]
   Env:  URL_ALVO, CHROME_PATH, SO=desktop|mobile|calmo */

import puppeteer from 'puppeteer-core'
import { mkdirSync } from 'node:fs'
import { join } from 'node:path'

const SAIDA = process.argv[2] ?? 'shots'
const URL = process.env.URL_ALVO ?? 'http://localhost:5178'
const CHROME =
  process.env.CHROME_PATH ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe'
const ALVO = process.env.SO ?? 'todos'

mkdirSync(SAIDA, { recursive: true })

const navegador = await puppeteer.launch({
  executablePath: CHROME,
  headless: 'new',
  args: ['--hide-scrollbars', '--disable-gpu', '--force-color-profile=srgb'],
})

const espera = (ms) => new Promise((r) => setTimeout(r, ms))

async function abrir(largura, altura) {
  const pagina = await navegador.newPage()
  await pagina.setViewport({ width: largura, height: altura, deviceScaleFactor: 1 })
  await pagina.goto(URL, { waitUntil: 'networkidle0' })
  await pagina.evaluate(() => document.fonts.ready)
  await espera(500)
  return pagina
}

const SECOES = ['inicio', 'sobre', 'trajetoria', 'galeria', 'propostas', 'conquistas', 'teamarr', 'numeros', 'leis', 'bandeiras', 'contato', 'apoiar']

async function percorrer(pagina, prefixo) {
  for (const [i, id] of SECOES.entries()) {
    await pagina.evaluate((alvo) => {
      const no = document.getElementById(alvo)
      if (no) no.scrollIntoView({ block: 'start', behavior: 'instant' })
    }, id)
    await espera(700)
    await pagina.screenshot({ path: join(SAIDA, `${prefixo}-${String(i).padStart(2, '0')}-${id}.png`) })
  }
  // e o rodapé
  await pagina.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
  await espera(700)
  await pagina.screenshot({ path: join(SAIDA, `${prefixo}-99-rodape.png`) })
}

if (ALVO === 'todos' || ALVO === 'desktop') {
  const p = await abrir(1440, 900)
  await percorrer(p, 'desktop')
  await p.close()
  console.log('desktop ok')
}

if (ALVO === 'todos' || ALVO === 'mobile') {
  const p = await abrir(390, 844)
  await percorrer(p, 'mobile')
  await p.close()
  console.log('mobile ok')
}

if (ALVO === 'calmo') {
  const p = await abrir(1440, 900)
  await p.evaluate(() => {
    localStorage.setItem('angela-modo-calmo', 'sim')
  })
  await p.reload({ waitUntil: 'networkidle0' })
  await espera(600)
  await percorrer(p, 'calmo')
  await p.close()
  console.log('calmo ok')
}

await navegador.close()
