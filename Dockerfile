# ==============================================================================
# ÂNGELA ÁGUIDA PORTELLA 11120 · build de produção
# ------------------------------------------------------------------------------
# Duas etapas. A primeira compila com Node, que é o que o Vite precisa. A
# segunda só serve os arquivos — a imagem final não leva npm nem node_modules.
# ==============================================================================

FROM node:20-alpine AS build
WORKDIR /app

# O manifesto primeiro: assim o cache do Docker só reinstala dependências
# quando package*.json muda, e não a cada alteração de código.
COPY package.json package-lock.json ./
RUN npm ci

COPY . .
RUN npm run build

FROM node:20-alpine AS servidor
WORKDIR /app
ENV NODE_ENV=production PORT=3000

COPY --from=build /app/dist ./dist
COPY server.js ./

EXPOSE 3000
CMD ["node", "server.js"]
