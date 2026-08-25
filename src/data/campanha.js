/* ============================================================================
   CAMPANHA · ÂNGELA ÁGUIDA PORTELLA · 11120
   ----------------------------------------------------------------------------
   Todo o texto da página mora aqui. Nenhum componente escreve conteúdo.

   Procedência de cada bloco:
     · identidade, slogan, número .... manual MARCA-ANGELA-AGUIDA.pdf
     · biografia ..................... perfil oficial na ALE-RR e Wikipédia
     · leis e projetos ............... notícias da ALE-RR (fonte em cada item)
     · TEAMARR ....................... notícias da ALE-RR (2025 e 2026)
     · compromissos .................. REDIGIDOS a partir do histórico dela.
                                       NÃO são texto oficial de campanha.
                                       Precisam de aprovação antes de publicar.
   ========================================================================== */

export const identidade = {
  nome: 'Ângela Águida Portella',
  nomeCurto: 'Ângela Águida',
  cargo: 'Deputada Estadual',
  numero: '11120',
  partido: 'PP',
  partidoNome: 'Progressistas',
  estado: 'Roraima',
  slogan: 'É pra todos. É pra já.',
  dominio: 'angelaaguidaportella.com.br',
  cnpj: '68.545.677/0001-49',
  instagram: 'https://www.instagram.com/deputadaangelaaguida/',
  arroba: '@deputadaangelaaguida',
}

/* A ordem das seções também é a ordem do menu. */
export const secoes = [
  { id: 'quem', rotulo: 'Quem é' },
  { id: 'numeros', rotulo: 'Números' },
  { id: 'teamarr', rotulo: 'TEAMARR' },
  { id: 'bandeiras', rotulo: 'Causas' },
  { id: 'leis', rotulo: 'Virou lei' },
  { id: 'propostas', rotulo: 'É pra já' },
  { id: 'galeria', rotulo: 'No corre' },
  { id: 'apoiar', rotulo: 'Apoiar' },
]

export const heroi = {
  chamada: ['É pra todos.', 'É pra já.'],
  apoio:
    'Quarto mandato na Assembleia Legislativa de Roraima. Pedagoga, mãe, avó — e a deputada que tirou o TEAMARR do papel.',
  acoes: [
    { texto: 'Ver o que já virou lei', href: '#leis', tipo: 'cheio' },
    { texto: 'Ver as causas', href: '#bandeiras', tipo: 'vazado' },
  ],
}

/* As frases das faixas rolantes. Cada faixa costura uma troca de fundo. */
export const faixas = {
  slogan: ['É pra todos. É pra já.', '11120', 'Ângela Águida Portella'],
  cuidado: ['Cuidar é pra já', 'Incluir é pra já', 'Acolher é pra já', 'Respeitar é pra já'],
  numero: ['11120', 'Deputada Estadual', '11120', 'Roraima'],
}

export const quem = {
  tarja: 'Quem é a Ângela',
  titulo: 'Nasceu em Caçador. Virou gente de Roraima.',
  paragrafos: [
    'Ângela Águida Portella nasceu em Caçador, em Santa Catarina, no dia 12 de fevereiro de 1969. Mora em Roraima há mais de 30 anos — tempo suficiente para o estado deixar de ser destino e virar casa.',
    'Antes da política, trabalhou em banco e passou em concurso como professora da rede estadual. É pedagoga formada pela Universidade Federal de Roraima, pós-graduada em Gestão Financeira e mestre em Educação para a Saúde.',
    'É filha de Tião Portella e Zenilda Maria Portella, os dois ex-deputados. O trabalho que ela faz hoje na Assembleia começou na mesa da casa dos pais.',
    'É casada, mãe de duas filhas e avó de um neto. Está no quarto mandato como deputada estadual, eleito em 2022 com 4.475 votos.',
  ],
  fichas: [
    { rotulo: 'Formação', valor: 'Pedagogia · UFRR' },
    { rotulo: 'Pós-graduação', valor: 'Gestão Financeira' },
    { rotulo: 'Mestrado', valor: 'Educação para a Saúde' },
    { rotulo: 'Profissão', valor: 'Professora concursada do Estado' },
  ],
}

export const numeros = {
  tarja: 'O mandato em números',
  titulo: 'Não é promessa. Já aconteceu.',
  itens: [
    { valor: 4, sufixo: 'º', rotulo: 'mandato na Assembleia', nota: 'Eleita em 2010, 2014, 2018 e 2022' },
    { valor: 11, rotulo: 'leis de autoria dela', nota: 'Aprovadas e em vigor em Roraima' },
    { valor: 1000, prefixo: '+', rotulo: 'crianças no TEAMARR', nota: 'Começou com 250, em 2020' },
    { valor: 70, prefixo: '+', rotulo: 'profissionais na equipe', nota: 'Começou com 16' },
    { valor: 2, rotulo: 'unidades do TEAMARR', nota: 'São Francisco e Jardim Tropical' },
    { valor: 30, prefixo: '+', rotulo: 'anos morando em Roraima', nota: 'Chegou ainda jovem e ficou' },
  ],
}

export const teamarr = {
  tarja: 'A obra da vida dela',
  titulo: 'TEAMARR',
  linhaFina: 'Centro de Acolhimento ao Autista',
  texto: [
    'O TEAMARR integra o Programa de Atendimento Comunitário da Assembleia Legislativa de Roraima, presidido pela deputada Ângela Águida Portella. Ela é a criadora do centro.',
    'Lá dentro tem psicologia, psicopedagogia, fisioterapia, nutrição, terapia ocupacional, pediatra e neurologista. Tem também acolhimento para as famílias, que costumam chegar exaustas de bater em porta errada.',
  ],
  antesDepois: {
    antes: { ano: '2020', equipe: 16, criancas: 250 },
    depois: { ano: 'Hoje', equipe: 70, criancas: 1000 },
  },
  unidades: [
    {
      nome: 'Unidade São Francisco',
      endereco: 'Av. Santos Dumont, 1.193 — São Francisco, Boa Vista',
      horario: 'Segunda a sexta, das 8h às 18h',
    },
    {
      nome: 'Unidade Zona Oeste',
      endereco: 'Rua Dorvalina Pessoa da Silva, 456 — Jardim Tropical, Boa Vista',
      horario: 'Inaugurada em março de 2026',
    },
  ],
}

/* `marca` alterna entre as duas cores que a grade cruza. Duas, e não três:
   é o cruzamento delas que produz a terceira, e é ele que dá o desenho. */
export const bandeiras = {
  tarja: 'As causas',
  titulo: 'Sempre as mesmas seis.',
  linhaFina:
    'Não são temas de campanha. São as comissões que ela presidiu, as leis que assinou e as portas em que bateu nos últimos quinze anos.',
  itens: [
    {
      chave: 'autismo',
      nome: 'Autismo e inclusão',
      resumo:
        'Criou o TEAMARR. Levou o diagnóstico de TEA para adultos e idosos, que ficavam de fora. Propôs sala de acolhimento sensorial na universidade.',
      marca: 'cruz',
    },
    {
      chave: 'idoso',
      nome: 'Pessoa idosa',
      resumo:
        'Presidiu a Comissão de Defesa dos Direitos da Pessoa com Deficiência e do Idoso. Autora do Junho Violeta e da Farmácia Solidária do Idoso.',
      marca: 'azul',
    },
    {
      chave: 'mulher',
      nome: 'Mulher',
      resumo:
        'Semana de conscientização sobre violência contra a mulher nas escolas públicas. Programa de autonomia financeira para mães solo.',
      marca: 'cruz',
    },
    {
      chave: 'crianca',
      nome: 'Criança e adolescente',
      resumo:
        'Vice-presidente da comissão da Criança e do Adolescente. Dia e Semana Estadual da Prematuridade. Dia do Aleitamento Materno.',
      marca: 'azul',
    },
    {
      chave: 'saude',
      nome: 'Saúde',
      resumo:
        'Mestre em Educação para a Saúde. Trabalha diagnóstico precoce, acesso a medicamento e cuidado continuado — não campanha de uma semana.',
      marca: 'cruz',
    },
    {
      chave: 'educacao',
      nome: 'Educação',
      resumo:
        'Professora concursada da rede estadual. Escola que acolhe quem é diferente é a pauta: selo para escolas que integram pessoas com autismo.',
      marca: 'azul',
    },
  ],
}

/* Cada item aqui tem número de lei ou de projeto. Se não tiver, não entra. */
export const leis = {
  tarja: 'O que virou lei',
  titulo: 'Papel assinado.',
  linhaFina: 'Onze leis de autoria dela estão em vigor em Roraima. Estas são as principais.',
  itens: [
    {
      id: 'Lei 1.550/2021',
      titulo: 'Junho Violeta',
      texto:
        'Institui o Dia Estadual de Conscientização da Violência contra a Pessoa Idosa e a campanha Junho Violeta, de enfrentamento aos maus-tratos.',
      area: 'Pessoa idosa',
    },
    {
      id: 'Lei 1.228',
      titulo: 'Dia e Semana da Prematuridade',
      texto:
        'Cria o Dia Estadual da Prematuridade, em 13 de setembro, e a Semana da Prematuridade, com ações de enfrentamento ao parto prematuro e assistência aos bebês e às famílias.',
      area: 'Criança',
    },
    {
      id: 'Lei 1.413',
      titulo: 'Dia do Aleitamento Materno',
      texto: 'Institui o Dia Estadual do Aleitamento Materno, em 1º de agosto.',
      area: 'Criança',
    },
    {
      id: 'PL 173/2025',
      titulo: 'Diagnóstico de autismo em adultos e idosos',
      texto:
        'Cria a Política Estadual de Incentivo ao Diagnóstico do Transtorno do Espectro Autista em adultos e idosos, com equipe multidisciplinar contínua e capacitação de servidores.',
      area: 'Autismo',
    },
    {
      id: 'PL 132/2025',
      titulo: 'Farmácia Solidária do Idoso',
      texto:
        'Institui o programa que recolhe e redistribui medicamentos, de graça, para pessoas idosas em situação de vulnerabilidade social.',
      area: 'Pessoa idosa',
    },
    {
      id: 'PL 084/2025',
      titulo: 'Sala de acolhimento sensorial no ensino superior',
      texto:
        'Cria salas de acolhimento sensorial para pessoas com Transtorno do Espectro Autista nas instituições de ensino superior do estado.',
      area: 'Autismo',
    },
    {
      id: 'PL 121/2023',
      titulo: 'Autonomia financeira das mães solo',
      texto:
        'Incentiva a entrada de mães solo no mercado de trabalho para garantir autonomia financeira. Aprovado com 18 votos favoráveis.',
      area: 'Mulher',
    },
    {
      id: 'PL 52/2018',
      titulo: 'Semana contra a violência à mulher nas escolas',
      texto:
        'Institui a Semana Estadual de Conscientização sobre a Violência contra a Mulher nas escolas públicas, na primeira semana de setembro.',
      area: 'Mulher',
    },
  ],
}

/* ⚠ CONTEÚDO A APROVAR
   Estes compromissos foram redigidos a partir do histórico documentado da
   deputada. Não saíram de um programa de governo oficial. Revise com a
   campanha antes de publicar. */
export const propostas = {
  tarja: 'É pra já',
  titulo: 'O que vem agora.',
  linhaFina:
    'Cada compromisso abaixo é a continuação de um trabalho que já existe — não uma ideia nova de véspera de eleição.',
  itens: [
    {
      titulo: 'TEAMARR em todo o estado',
      texto:
        'Levar o modelo das duas unidades de Boa Vista para o interior de Roraima, começando pelos municípios onde a família hoje precisa viajar para conseguir terapia.',
      base: 'Base: as unidades São Francisco e Jardim Tropical',
    },
    {
      titulo: 'Diagnóstico que não demora anos',
      texto:
        'Fazer a Política Estadual de Diagnóstico de TEA sair do papel com equipe multidisciplinar fixa e servidor capacitado para identificar e encaminhar.',
      base: 'Base: PL 173/2025',
    },
    {
      titulo: 'Farmácia Solidária funcionando',
      texto:
        'Instalar pontos de coleta e entrega de medicamento em bairro e em município do interior, para que a lei chegue a quem não tem como comprar.',
      base: 'Base: PL 132/2025',
    },
    {
      titulo: 'Escola que acolhe',
      texto:
        'Ampliar o selo das escolas que integram pessoas com autismo e formar professor da rede para receber criança atípica em sala comum.',
      base: 'Base: professora concursada da rede estadual',
    },
    {
      titulo: 'Mãe solo com renda',
      texto:
        'Tirar do papel o programa de autonomia financeira: qualificação, crédito e vaga de trabalho para quem cria filho sozinha.',
      base: 'Base: PL 121/2023',
    },
    {
      titulo: 'Cuidado com quem envelhece',
      texto:
        'Ampliar o Junho Violeta para o ano inteiro, com canal de denúncia e acompanhamento das famílias que cuidam de pessoa idosa em casa.',
      base: 'Base: Lei 1.550/2021',
    },
  ],
}


export const galeria = {
  tarja: 'No corre',
  titulo: 'O mandato acontece fora do gabinete.',
  itens: [
    { arquivo: 'teamarr-acolhida', texto: 'Conversa com mãe e filha no TEAMARR, no Dia Mundial de Conscientização sobre o Autismo' },
    { arquivo: 'teamarr-crianca', texto: 'Atendimento na sala de terapia do Centro de Acolhimento ao Autista' },
    { arquivo: 'feira-do-coreto', texto: 'Feira do Coreto, em Boa Vista' },
    { arquivo: 'teamarr-familia', texto: 'Famílias atípicas atendidas pelo TEAMARR' },
    { arquivo: 'angela-conversa', texto: 'Gravação do Dia das Mães com a equipe' },
    { arquivo: 'turistea', texto: 'Capacitação do TURISTEA, turismo acessível para pessoas autistas' },
    { arquivo: 'jornada-inclusao', texto: 'Jornada de Inclusão, com atendimento a crianças atípicas' },
    { arquivo: 'teamarr-camiseta', texto: 'Visita do mandato ao interior, no ALERR Ponta a Ponta' },
    { arquivo: 'teamarr-sala', texto: 'Brinquedoteca do TEAMARR' },
    { arquivo: 'escola-alto-alegre', texto: 'Escola em Alto Alegre, durante o ALERR Ponta a Ponta' },
  ],
}

export const apoiar = {
  tarja: 'Chegou até aqui',
  titulo: 'Agora leva junto.',
  linhaFina:
    'Campanha de deputada estadual não se ganha com outdoor. Ganha com gente falando com gente. Manda esta página para três pessoas.',
  acoes: [
    {
      chave: 'whatsapp',
      titulo: 'Mandar no WhatsApp',
      texto: 'Abre o WhatsApp com a mensagem pronta. É só escolher para quem.',
    },
    {
      chave: 'copiar',
      titulo: 'Copiar o link',
      texto: 'Para colar no grupo da família, do trabalho, da igreja.',
    },
    {
      chave: 'instagram',
      titulo: 'Seguir no Instagram',
      texto: 'É lá que o mandato conta o dia a dia.',
    },
  ],
  mensagem:
    'Olha o trabalho da Deputada Estadual Ângela Águida Portella, 11120. É pra todos. É pra já.',
}

export const rodape = {
  grito: 'É pra todos. É pra já.',
  legal: [
    'ANGELA ÁGUIDA PORTELLA · Deputada Estadual · 11120 · PP',
    'CAMPANHA ELEITORAL | ANGELA ÁGUIDA PORTELLA | CNPJ 68.545.677/0001-49 | PP',
  ],
  aviso:
    'Conteúdo publicado sob responsabilidade da campanha. Imagens e informações de trabalho parlamentar da Assembleia Legislativa de Roraima.',
}
