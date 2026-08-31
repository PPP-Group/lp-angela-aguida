/* Servidor de produção. Serve dist/ com gzip, cache longo nos ativos com hash
   e cache curto no HTML, e devolve index.html para qualquer rota — a página é
   uma só, mas links antigos não podem dar 404.

   Sem dependências: o EasyPanel roda `npm ci && npm run build && npm start`. */

import { createServer } from 'node:http'
import { createReadStream, existsSync, statSync } from 'node:fs'
import { extname, join, normalize } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createGzip } from 'node:zlib'
import { arquivoPadrao, receber } from './lib-contato.js'

const AQUI = fileURLToPath(new URL('.', import.meta.url))
const RAIZ = join(AQUI, 'dist')
const PORTA = process.env.PORT || 3000

/* Onde os envios do formulário de contato são gravados. Aponte
   CONTATO_ARQUIVO para um volume persistente — no EasyPanel o diretório do app
   é recriado a cada deploy. Detalhes e a nota de LGPD ficam em lib-contato.js. */
const CONTATO_ARQUIVO = arquivoPadrao(AQUI)

const TIPOS = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.png': 'image/png',
  '.woff2': 'font/woff2',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.ico': 'image/x-icon',
}

const COMPRIME = new Set(['.html', '.js', '.css', '.json', '.svg', '.xml', '.txt'])

createServer((req, res) => {
  const caminho = decodeURIComponent(new URL(req.url, 'http://x').pathname)

  if (caminho === '/api/contato') {
    receber(req, res, CONTATO_ARQUIVO)
    return
  }

  let arquivo = join(RAIZ, normalize(caminho))

  /* A única defesa contra `../` que importa: depois de normalizar e juntar, o
     caminho tem de continuar dentro de dist/. */
  if (!arquivo.startsWith(RAIZ)) {
    res.writeHead(403).end('Proibido')
    return
  }

  if (!existsSync(arquivo) || statSync(arquivo).isDirectory()) {
    arquivo = join(RAIZ, 'index.html')
  }

  const ext = extname(arquivo)
  const tipo = TIPOS[ext] ?? 'application/octet-stream'
  const comHash = /-[A-Za-z0-9_]{8,}\./.test(arquivo)

  const cabecalhos = {
    'Content-Type': tipo,
    'X-Content-Type-Options': 'nosniff',
    'Cache-Control': comHash
      ? 'public, max-age=31536000, immutable'
      : ext === '.html'
        ? 'public, max-age=0, must-revalidate'
        : 'public, max-age=86400',
  }

  const aceitaGzip = (req.headers['accept-encoding'] ?? '').includes('gzip')

  if (aceitaGzip && COMPRIME.has(ext)) {
    cabecalhos['Content-Encoding'] = 'gzip'
    cabecalhos.Vary = 'Accept-Encoding'
    res.writeHead(200, cabecalhos)
    createReadStream(arquivo).pipe(createGzip()).pipe(res)
    return
  }

  res.writeHead(200, cabecalhos)
  createReadStream(arquivo).pipe(res)
}).listen(PORTA, () => {
  console.log(`Servindo dist/ em http://localhost:${PORTA}`)
})
