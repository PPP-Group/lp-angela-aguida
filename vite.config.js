import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwind from '@tailwindcss/vite'
import { arquivoPadrao, receber } from './lib-contato.js'

/* O mesmo endpoint do server.js, montado no servidor de desenvolvimento. Sem
   ele, o formulário de contato só funcionaria depois do build — e formulário
   que não se testa no dev é formulário que quebra em produção. */
function contatoNoDev() {
  const arquivo = arquivoPadrao(fileURLToPath(new URL('.', import.meta.url)))

  return {
    name: 'contato-dev',
    configureServer(servidor) {
      servidor.middlewares.use('/api/contato', (req, res, seguir) => {
        if (req.method !== 'POST') return seguir()
        receber(req, res, arquivo)
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwind(), contatoNoDev()],
  server: { port: 5178, open: false },
  build: { assetsInlineLimit: 2048 },
})
