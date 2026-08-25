/* Estados que não aparecem numa captura normal: o menu do celular aberto
   e a lupa da galeria.

   Uso: node scripts/estados.mjs [pasta] */

import puppeteer from 'puppeteer-core'
import { mkdirSync } from 'node:fs'
import { join } from 'node:path'

const SAIDA = process.argv[2] ?? 'shots'
const URL = process.env.URL_ALVO ?? 'http://localhost:5178'
const CHROME =
  process.env.CHROME_PATH ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe'

mkdirSync(SAIDA, { recursive: true })
const espera = (ms) => new Promise((r) => setTimeout(r, ms))

const navegador = await puppeteer.launch({
  executablePath: CHROME,
  headless: 'new',
  args: ['--hide-scrollbars', '--force-color-profile=srgb'],
})

async function abrir(largura, altura) {
  const p = await navegador.newPage()
  await p.setViewport({ width: largura, height: altura })
  await p.goto(URL, { waitUntil: 'networkidle0' })
  await p.evaluate(() => document.fonts.ready)
  await espera(400)
  return p
}

/* Menu do celular */
{
  const p = await abrir(390, 844)
  await p.click('.nav__gatilho')
  await espera(400)
  await p.screenshot({ path: join(SAIDA, 'estado-menu.png') })
  await p.close()
}

/* Lupa da galeria */
{
  const p = await abrir(1440, 900)
  await p.evaluate(() =>
    document.getElementById('galeria').scrollIntoView({ block: 'start', behavior: 'instant' }),
  )
  await espera(900)
  await p.click('.galeria__botao')
  await espera(500)
  await p.screenshot({ path: join(SAIDA, 'estado-lupa.png') })
  await p.close()
}

/* Menu do celular aberto no modo calmo, para conferir o contraste do botão */
{
  const p = await abrir(390, 844)
  await p.evaluate(() => localStorage.setItem('angela-modo-calmo', 'sim'))
  await p.reload({ waitUntil: 'networkidle0' })
  await espera(500)
  await p.screenshot({ path: join(SAIDA, 'estado-calmo-celular.png') })
  await p.close()
}

await navegador.close()
console.log('estados ok')
