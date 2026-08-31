# Angela Águida Portella 11120 · landing page

Campanha a Deputada Estadual por Roraima, 2026. **É pra todos. É pra já.**

```bash
npm install
npm run dev      # http://localhost:5178
npm run build    # gera dist/
npm run preview  # serve dist/ em http://localhost:4173
```

---

## De onde veio cada coisa

Nada foi inventado. O conteúdo da página segue o briefing aprovado; o material
visual saiu de `Docs/` e da imprensa oficial da ALE-RR.

**Fonte primária do conteúdo:** `Landing_Page_Angela_Aguida_10-08-2026.docx`
("BRIEFING DE CONTEÚDO PARA LANDING PAGE", v2.0). Ele traz a transcrição da
página inteira — headline, biografia, marcos, eixos de proposta, cards de
conquista, números, formulário e rodapé. É ele que manda em `src/data/campanha.js`.

| No site                    | Origem                                                            |
| -------------------------- | ----------------------------------------------------------------- |
| Logotipo (4 versões)       | `01. IDV Campanha/02. Peças/idv.ai`, exportado em SVG              |
| Paleta                     | `MARCA-ANGELA-AGUIDA.pdf`, página "Paleta de cores & tipografia"   |
| Fontes                     | `02. Peças/Saveur_Sans_Round.zip` + Montserrat (Google Fonts)      |
| Retrato recortado          | camada `ensaio.político` de `02. Peças/perfurado.psd`              |
| Grafismo de luz            | camada `Light` de `02. Peças/Bandeira com e sem foto.psd`          |
| Imagem de compartilhamento | `perfurado.psd` achatado e recortado em 1200×630                   |
| Fotos da galeria           | quadros dos vídeos de `Docs/Aprovados.zip`                         |
| Texto de todas as seções   | briefing de conteúdo de 10/08/2026 (transcrição da página)         |
| Biografia                  | briefing, seção 4 ("Quem sou eu — versão pronta")                   |
| Leis e projetos            | notícias da ALE-RR (uma fonte por item, em `src/data/campanha.js`) |
| Números do TEAMARR         | notícias da ALE-RR de janeiro/2025 e março/2026                    |

### Cores

As quatro do vetor da marca, em `src/styles/tokens.css`:

| Nome    | Hex       | Onde entra                                            |
| ------- | --------- | ----------------------------------------------------- |
| Magenta | `#FE00B0` | chamada do herói, número, faixa, contadores, rodapé   |
| Rosa    | `#DC00B0` | o eco da sobreposição, segundo plano da marca         |
| Cruz    | `#B300B0` | tudo que é magenta em tamanho de texto                |
| Azul    | `#0021B9` | a voz: texto de leitura, slogan, painel das provas    |

**Duas observações sobre a paleta, e o motivo de cada uma.**

O manual imprime três amostras e repete `#DC00B0` no rótulo das três — mas a
terceira é visivelmente azul. O `idv.ai` resolve: `#FF00B0`, `#DC00B0`,
`#B300B0` e `#0021B9`. Onde manual e vetor divergiram, valeu o vetor.

E o `#B300B0` não é uma cor nova: é o tom que o próprio logotipo produz onde
o "n" e o "g" se cruzam. Ele entra porque branco sobre magenta dá **3,60:1**,
que passa em corpo de cartaz (o mínimo é 3:1) e reprova em texto corrido (o
mínimo é 4,5:1). Sobre o `#B300B0` dá **5,93:1**. Daí a regra que vale na
página inteira: **magenta grita, cruz fala** — que é, por acaso, exatamente o
que o manual faz nos cartazes.

### Tipografia

- **Saveur Sans Round** — a fonte do logotipo. Títulos, botões, faixa, número.
  Atenção: é **unicase** — as minúsculas são desenhadas como maiúsculas. Por
  isso ela nunca aparece em parágrafo; `É pra todos.` sai `É PRA TODOS.`, que é
  como a campanha imprime mesmo.
- **Montserrat** — texto corrido, rótulos e dados.

Ambas servidas do próprio domínio, em `woff2` já reduzido para latim e
acentuação portuguesa. **70 KB no total.**

---

## A ideia

O manual da campanha não descreve um site, descreve cartazes — e o gesto que
define todos eles é **a sobreposição**: as letras de "Angela" se cruzam, e no
cruzamento nasce uma terceira cor. A página trata isso como gramática, não como
enfeite:

- os títulos ganham o eco deslocado da segunda chapa;
- os cinco ladrilhos do **11120** se sobrepõem na tira do herói;
- os seis cartões das causas invadem 2,5 rem do vizinho, e no encontro o
  `multiply` devolve o mesmo tom escuro — o argumento da seção virado imagem:
  onde dois se encontram, aparece um terceiro.

Uma peça faz o trabalho pesado por trás de tudo:

**O modo calmo.** O botão no menu corta movimento, textura, brilho e degradê.
Existe porque a obra da vida da deputada é um centro de acolhimento a pessoas
autistas — uma página que pisca e desliza contradiz isso. Quem chega com
`prefers-reduced-motion` ligado já entra no modo calmo, e a escolha fica salva.

---

## Estrutura

```
public/
  assets/          retrato, luz, og e a galeria em webp
  assets/galeria/  quadros dos vídeos aprovados
  fonts/           Saveur (4 pesos) + Montserrat variável
src/
  assets/          os quatro logotipos em svg
  components/      um diretório por seção
  data/campanha.js todo o texto da página, num arquivo só
  lib/             hooks: rolagem, revelar, contador, seção ativa, modo calmo
  styles/          tokens, base e uma folha por seção
lib-contato.js     recebedor do formulário, usado pelo server.js e pelo dev
scripts/
  shots.mjs        capturas por seção (desktop, mobile, calmo)
  estados.mjs      menu aberto, lupa da galeria
  checar.mjs       conferência automática antes de publicar
```

Para revisar, com o `npm run dev` rodando:

```bash
node scripts/shots.mjs shots
```

```bash
node scripts/checar.mjs
```

O `checar.mjs` falha com código 1 se houver erro de console, imagem sem `alt`,
controle sem nome acessível ou link de menu apontando para seção inexistente.

---

## Deploy no EasyPanel (VPS Hostinger)

**Build Method: Nixpacks.** O fluxo é automático:

1. `npm ci`
2. `npm run build` — compila para `dist/`
3. `npm start` — sobe o [server.js](server.js), que serve `dist/` com gzip,
   cache longo nos ativos com hash, cache curto no HTML e fallback de SPA.

Depois de publicar, confirme que o servidor está mesmo servindo `dist/`:

```bash
curl -s https://www.angelaaguidaportella.com.br/ | grep '<script'
```

Deve aparecer `src="/assets/index-<hash>.js"`. Se aparecer `src="/src/main.jsx"`,
o build não subiu.

---

## Antes de publicar

Nove pendências. As duas primeiras são bloqueantes.

1. **Licença da Saveur Sans Round.** A fonte chegou no pacote da campanha dentro
   de um zip baixado de um agregador (`www.dfonts.org.url` veio junto). É fonte
   comercial. Confirme a licença web com a Kimmy Design antes de subir. Sem
   licença, a substituição menos dolorosa é a **Poppins** — mesma cintura
   geométrica arredondada, e é livre. Troque só `--font-marca` em
   `src/styles/tokens.css`.

2. **Direito de imagem das fotos da galeria.** As dez imagens são quadros dos
   vídeos de `Docs/Aprovados.zip`. Aparecem pessoas identificáveis, **incluindo
   crianças**. Os vídeos já foram publicados pelo mandato, mas publicação
   anterior não é a mesma coisa que autorização de uso em peça eleitoral.
   Confirme se há autorização de uso de imagem assinada para cada pessoa — em
   especial para as crianças atendidas no TEAMARR. Não havendo, troque por
   fotos da produção. Os arquivos estão em `public/assets/galeria/`.

3. **Canais oficiais.** `identidade.whatsapp`, `.facebook`, `.youtube` e
   `.tiktok` em `src/data/campanha.js` estão vazios — o briefing os marca como
   pendentes. Enquanto vazios, os botões e ícones correspondentes não são
   renderizados, e o flutuante do celular segue como botão de repasse. Basta
   colar as URLs para tudo aparecer.

4. **Número de leis.** "Onze leis de autoria" veio do perfil da ALE-RR. A lista
   detalhada traz oito itens, os que têm número de lei ou de projeto
   confirmado. Se a campanha tiver as outras três, é só acrescentar em
   `leis.itens`.

5. **Domínio e redes.** `index.html`, `sitemap.xml`, `robots.txt` e
   `identidade` em `src/data/campanha.js` usam `angelaaguidaportella.com.br` e
   o Instagram `@deputadaangelaaguida`. Confirme os dois.

6. **Disclaimer eleitoral.** `rodape.disclaimer` em `src/data/campanha.js` está
   vazio: o briefing marca a redação como pendente no jurídico da campanha.
   Enquanto vazio, a linha não é impressa — texto legal inventado é pior do que
   texto legal ausente. O CNPJ `68.545.677/0001-49` já está no rodapé.

7. **Partido, federação e número.** O rodapé identifica
   `União Brasil • Federação União Progressista (União Brasil + Progressistas)`,
   como manda o checklist do briefing. Mas o número **11120** é prefixo do
   Progressistas (11), não do União Brasil (44) — e o próprio briefing tem um
   `44120` solto na lista de ativos do herói, que destoa de todo o resto do
   documento. Confirme com a prestação de contas qual é a legenda de registro
   antes de publicar, e ajuste `identidade.partido` e `rodape.legal`.

8. **Vídeos e depoimentos.** Os três roteiros de vídeo estão em `videos.itens`
   sem `url`, e `depoimentos.itens` está vazio. As duas seções só são montadas
   quando houver dado — cole os links e as falas autorizadas para elas
   aparecerem. Depoimento entra só com autorização de uso assinada.

9. **Formulário de contato e LGPD.** O `POST /api/contato` grava cada envio em
   `dados/contatos.jsonl` (configurável por `CONTATO_ARQUIVO`; aponte para um
   volume persistente no EasyPanel). O arquivo guarda nome, município e contato
   de eleitores: defina acesso restrito e prazo de retenção. O texto de
   consentimento em `contato.formulario.consentimento` é **provisório** —
   substitua pela redação do jurídico eleitoral antes de publicar. Havendo CRM,
   troque `contato.formulario.endpoint` e desligue a gravação local.

---

## Acessibilidade

O público desta página vai de quem tem dezessete anos e chegou pelo Instagram a
quem tem setenta e oito e abriu o link que o filho mandou no WhatsApp. As
decisões que saem disso:

- corpo de texto em **18px**, e não desce daí;
- alvo de toque mínimo de **44px** em todo botão, tecla e aba;
- foco de teclado sempre visível, e um "pular para o conteúdo" no topo;
- contraste medido, não estimado — a tabela está em `tokens.css`;
- `prefers-reduced-motion` respeitado, e o modo calmo por cima disso;
- a galeria abre, anda e fecha por teclado (setas e `Esc`).
