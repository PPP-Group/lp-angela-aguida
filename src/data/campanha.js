/* ============================================================================
   CAMPANHA · ANGELA ÁGUIDA PORTELLA · 11120
   ----------------------------------------------------------------------------
   Todo o texto da página mora aqui. Nenhum componente escreve conteúdo.

   Fonte primária deste arquivo:
     Landing_Page_Angela_Aguida_10-08-2026.docx  ("BRIEFING DE CONTEÚDO PARA
     LANDING PAGE", versão 2.0). O documento traz a transcrição da página
     inteira, seção por seção — é ele que manda no conteúdo.

   Fontes de apoio:
     · MARCA-ANGELA-AGUIDA.pdf e idv.ai ......... cores, marca, tipografia
     · VR | BRIEFING IDENTIDADE VISUAL .......... regras de nome e de cor
     · Plano de Trabalho Humanização ............ conceito, mote, regras
       inegociáveis de atribuição e de grafia
     · Formulário inicial + Diamante ............ biografia e voz

   REGRAS INEGOCIÁVEIS (Plano de Humanização, aba Sensibilidades):
     1. Grafia do nome: "Angela" sem circunflexo, sempre com "Águida Portella"
        junto. O logotipo aprovado escreve Angela. Existe uma ex-senadora
        "Ângela Portela" — o circunflexo colava a página na pessoa errada.
     2. Grafia do projeto: TEAMARR. Nunca variar.
     3. Projetos são estrutura da ALE-RR (Programa de Atendimento Comunitário).
        Linguagem sempre "idealizou e viabiliza", nunca "obra minha".
     4. Tião e Zenilda entram como valor herdado, nunca como sucessão.

   PENDÊNCIAS marcadas com string vazia mais abaixo: WhatsApp oficial, URLs de
   Facebook/YouTube/TikTok, disclaimer eleitoral, vídeos e depoimentos. Cada
   componente esconde o bloco enquanto o dado não chega.
   ========================================================================== */

export const identidade = {
  nome: 'Angela Águida Portella',
  nomeCurto: 'Angela Águida',
  cargo: 'Deputada Estadual',
  numero: '11120',
  /* Doc de conteúdo, item 8 e checklist: identificar como União Brasil /
     Federação União Progressista. O número 11120 é o do Progressistas, que
     compõe a mesma federação — ver README, seção de pendências. */
  partido: 'União Brasil',
  federacao: 'Federação União Progressista',
  federacaoLonga: 'Federação União Progressista (União Brasil + Progressistas)',
  estado: 'Roraima',
  slogan: 'É pra todos. É pra já.',
  conceito: 'Começou em casa.',
  metodo: 'Quem cuida não espera.',
  dominio: 'angelaaguidaportella.com.br',
  cnpj: '68.545.677/0001-49',
  instagram: 'https://www.instagram.com/deputadaangelaaguida/',
  arroba: '@deputadaangelaaguida',
  /* PENDENTE — inserir canais finais da campanha (doc, item 7). */
  whatsapp: '',
  facebook: '',
  youtube: '',
  tiktok: '',
}

/* A ordem das seções também é a ordem do menu.
   Os cinco itens e as cinco âncoras são os do documento (item 2 e item 9):
   #inicio • #sobre • #propostas • #conquistas • #contato */
export const secoes = [
  { id: 'inicio', rotulo: 'Início' },
  { id: 'sobre', rotulo: 'Sobre' },
  { id: 'propostas', rotulo: 'Propostas' },
  { id: 'conquistas', rotulo: 'Conquistas' },
  { id: 'contato', rotulo: 'Contato' },
]

export const heroi = {
  chamada: ['É pra todos.', 'É pra já.'],
  conceito: 'Quem cuida não espera.',
  apoio:
    'Professora, pedagoga, mãe, avó e deputada estadual. Uma trajetória que começou no cuidado com as pessoas e transformou inclusão, saúde e oportunidades em trabalho por Roraima.',
  citacao:
    'Aprendi em casa que servir é uma missão. No mandato, transformei esse aprendizado em projetos, leis e oportunidades. Agora, quero continuar fazendo o cuidado chegar a todos.',
  acoes: [
    { texto: 'Conheça as propostas', href: '#propostas', tipo: 'cheio' },
    { texto: 'Faça parte', href: '#contato', tipo: 'vazado' },
  ],
}

/* As frases das faixas rolantes. Cada faixa costura uma troca de fundo. */
export const faixas = {
  slogan: ['É pra todos. É pra já.', '11120', 'Angela Águida Portella'],
  cuidado: ['Cuidar é pra já', 'Incluir é pra já', 'Acolher é pra já', 'Respeitar é pra já'],
  numero: ['11120', 'Deputada Estadual', '11120', 'Roraima'],
}

/* ---------------------------------------------------------------------------
   SOBRE — texto integral do documento, seção 4 ("Quem sou eu — versão pronta").
   Não reescrever sem passar pela campanha.
   ------------------------------------------------------------------------- */
export const quem = {
  tarja: 'Sobre',
  titulo: 'Começou em casa.',
  paragrafos: [
    'Sou Angela Águida Portella. Nasci em Santa Catarina, mas foi em Roraima que cresci, formei minha família e construí minha vida.',
    'Em Caracaraí, aprendi cedo com meus pais que a dificuldade do outro também diz respeito a nós. Nossa casa era ponto de apoio para pessoas do interior que vinham em busca de atendimento, documentos e oportunidades. Foi ali que aprendi que servir é estar presente.',
    'Sou pedagoga pela Universidade Federal de Roraima, pós-graduada em Gestão Financeira e mestre em Educação para a Saúde. Trabalhei como bancária e sou professora concursada do Estado. Hoje exerço meu quarto mandato como deputada estadual.',
    'Sou esposa, mãe de duas filhas e avó. O diagnóstico de autismo do meu neto aprofundou uma causa que transformou também o meu mandato: acolher famílias atípicas, ampliar acesso e fazer a inclusão acontecer dentro e fora da terapia.',
    'Ao longo da vida pública, esse compromisso se materializou em projetos e ações nas áreas de autismo, saúde da mulher, empreendedorismo feminino, educação, esporte, defesa civil e apoio às comunidades.',
    'É assim que entendo a política: como uma ferramenta para transformar direitos em vida real.',
  ],
  fichas: [
    { rotulo: 'Formação', valor: 'Pedagogia · UFRR' },
    { rotulo: 'Pós-graduação', valor: 'Gestão Financeira' },
    { rotulo: 'Mestrado', valor: 'Educação para a Saúde' },
    { rotulo: 'Profissão', valor: 'Professora concursada do Estado' },
  ],
}

/* Linha do tempo — marcos do documento, seção 4. */
export const trajetoria = {
  tarja: 'Trajetória',
  titulo: 'Uma trajetória de trabalho e presença.',
  itens: [
    {
      marco: 'Origem',
      texto:
        'Infância e adolescência ligadas a Caracaraí, à família, à escola, à igreja, ao esporte e à vida no interior.',
    },
    {
      marco: 'Casa de portas abertas',
      texto:
        'Cresceu acompanhando o trabalho social dos pais e ajudando pessoas que vinham do interior para Boa Vista em busca de atendimento e oportunidades.',
    },
    {
      marco: 'Educação e trabalho',
      texto:
        'Construiu sua formação na educação e uma trajetória profissional como bancária e professora concursada.',
    },
    { marco: '2011', texto: 'Início do primeiro mandato como deputada estadual.' },
    { marco: '2015', texto: 'Reeleição para o segundo mandato.' },
    { marco: '2019', texto: 'Início da terceira legislatura.' },
    {
      marco: '2023',
      texto: 'Início do quarto mandato, após receber 4.475 votos nas eleições de 2022.',
    },
  ],
}

/* ---------------------------------------------------------------------------
   PROPOSTAS — os cinco eixos do documento, seção 5. Verbos compatíveis com o
   mandato estadual: defender, propor, fiscalizar, articular, destinar emendas
   e viabilizar recursos.
   ------------------------------------------------------------------------- */
export const propostas = {
  tarja: 'Propostas',
  titulo: 'Compromissos para fazer mais por Roraima.',
  linhaFina:
    'Meu compromisso é continuar transformando escuta em ação, defendendo políticas públicas, destinando recursos e articulando soluções para que direitos e oportunidades cheguem às pessoas.',
  itens: [
    {
      titulo: 'Autismo e inclusão em todos os espaços',
      mote: 'Cuidar da pessoa autista é cuidar da família inteira.',
      pontos: [
        'Fortalecer o acesso a diagnóstico, atendimento multiprofissional e orientação às famílias em todas as fases da vida.',
        'Defender inclusão também fora da terapia: na escola, no esporte, na saúde, no turismo, no lazer e nos serviços públicos.',
        'Ampliar a capacitação para atendimento humanizado de pessoas autistas e com deficiência.',
        'Destinar e articular recursos para políticas públicas que reduzam barreiras e ampliem autonomia.',
      ],
    },
    {
      titulo: 'Saúde e cuidado com as mulheres',
      mote: 'Cuidar de quem cuida.',
      pontos: [
        'Priorizar recursos para prevenção, exames e cuidado integral da saúde da mulher.',
        'Fortalecer o atendimento a mães atípicas e mulheres em situação de vulnerabilidade.',
        'Apoiar saúde bucal humanizada e acessível para pessoas com deficiência e autistas.',
      ],
    },
    {
      titulo: 'Mulheres, empreendedorismo e renda',
      mote: 'Transformar habilidade em oportunidade.',
      pontos: [
        'Ampliar qualificação profissional, oficinas e formação para mulheres que querem gerar renda.',
        'Fortalecer espaços de comercialização, economia criativa, artesanato e produção local.',
        'Levar oportunidades e parcerias também aos municípios do interior.',
      ],
    },
    {
      titulo: 'Educação, juventude e esporte',
      mote: 'Oportunidade também se constrói aprendendo, convivendo e participando.',
      pontos: [
        'Apoiar esporte, reforço escolar e projetos que integrem crianças com e sem deficiência.',
        'Fortalecer iniciativas de cidadania, primeiros socorros, educação sanitária e preparação para o trabalho.',
        'Destinar recursos para projetos conectados à realidade de cada comunidade.',
      ],
    },
    {
      titulo: 'Interior, comunidades e proteção',
      mote: 'Presença onde a distância não pode virar abandono.',
      pontos: [
        'Manter presença nos municípios, ouvindo demandas e articulando recursos para quem está longe da capital.',
        'Fortalecer associações e redes locais que já prestam atendimento social às comunidades.',
        'Apoiar Defesa Civil, brigadistas, primeiros socorros e estruturas de prevenção e resposta a emergências.',
      ],
    },
  ],
  chamada: {
    texto: 'Conheça o trabalho que já existe e veja por que é possível fazer mais por Roraima.',
    href: '#conquistas',
    rotulo: 'Ver as conquistas',
  },
}

/* ---------------------------------------------------------------------------
   CONQUISTAS — cards do documento, seção 6. A redação de cada card é a do
   documento, inclusive a atribuição institucional ("idealizou e viabilizou",
   "com recursos de emenda parlamentar"), que é regra jurídica, não estilo.
   ------------------------------------------------------------------------- */
export const conquistas = {
  tarja: 'Conquistas',
  titulo: 'Servir é transformar. E resultado precisa chegar às pessoas.',
  itens: [
    {
      titulo: 'TEAMARR',
      texto:
        'Angela idealizou e viabilizou o fortalecimento do atendimento às famílias atípicas dentro da estrutura de programas sociais da Assembleia Legislativa de Roraima. O trabalho reúne acolhimento e acompanhamento multiprofissional para crianças, adolescentes e suas famílias.',
      eixo: 'Autismo e inclusão',
    },
    {
      titulo: 'Sorriso Bonito',
      texto:
        'Com recursos de emenda parlamentar, apoia atendimento odontológico gratuito e humanizado para pessoas autistas, com deficiência e em situação de vulnerabilidade.',
      eixo: 'Saúde',
    },
    {
      titulo: 'Saúde Integrativa da Mulher — SIM',
      texto:
        'Projeto viabilizado com emenda parlamentar para atendimento gratuito em diferentes especialidades e exames, com atenção a mães atípicas e mulheres em situação de vulnerabilidade.',
      eixo: 'Mulheres',
    },
    {
      titulo: 'Mulheres Empreendedoras + Feira do Coreto',
      texto:
        'Mais de 1.000 mulheres capacitadas em todo o Estado. A Feira do Coreto amplia esse caminho ao criar espaço para comercialização, geração de renda, cultura e valorização da economia local.',
      eixo: 'Renda',
    },
    {
      titulo: 'Juventude e educação cidadã',
      texto:
        'Capoeira na Escola, Sanitarista Mirim, Brigadista Mirim, Jovem Aprendiz, Saber para Salvar e apoio ao esporte conectam formação, cidadania e oportunidade para crianças e jovens.',
      eixo: 'Educação',
    },
    {
      titulo: 'Defesa Civil e saúde',
      texto:
        'A atuação inclui a lei que instituiu o serviço temporário de Brigadista da Defesa Civil e emenda que viabilizou laringe eletrônica para pacientes oncológicos na UNACON.',
      eixo: 'Proteção',
    },
  ],
}

/* Números do documento, seção 6 ("Números que podem virar blocos visuais").
   Cada nota é a leitura pública que o próprio documento sugere. */
export const numeros = {
  tarja: 'Trabalho em números',
  titulo: 'Não é promessa. Já aconteceu.',
  itens: [
    { valor: 4, sufixo: 'º', rotulo: 'mandato', nota: 'Experiência parlamentar construída desde 2011' },
    { valor: 4475, rotulo: 'votos em 2022', nota: 'Confiança renovada para o mandato 2023–2026' },
    {
      valor: 11,
      rotulo: 'leis aprovadas',
      nota: 'Antes do atual mandato, 11 leis de autoria de Angela já haviam sido aprovadas',
    },
    {
      valor: 1000,
      prefixo: '+',
      rotulo: 'mulheres',
      nota: 'Capacitadas pelo projeto Mulheres Empreendedoras em todo o Estado',
    },
    {
      valor: 200,
      prefixo: '+',
      rotulo: 'crianças e adolescentes',
      nota: 'Participantes do Capoeira na Escola em três escolas estaduais',
    },
    {
      valor: 514,
      rotulo: 'crianças e adolescentes',
      nota: 'Atendidos pelo Brigadista Mirim em Uiramutã, Amajari, Pacaraima, Normandia e Bonfim',
    },
    { valor: 43, rotulo: 'jovens', nota: 'Beneficiados pelo Jovem Aprendiz em Caracaraí' },
  ],
}

/* O TEAMARR ganha painel próprio porque é a propriedade de pauta da campanha.
   A redação segue a regra de atribuição: idealizou e viabiliza, dentro da
   estrutura da ALE-RR. */
export const teamarr = {
  tarja: 'A propriedade de pauta',
  titulo: 'TEAMARR',
  linhaFina: 'Centro de Acolhimento ao Autista',
  texto: [
    'O TEAMARR integra o Programa de Atendimento Comunitário da Assembleia Legislativa de Roraima. Angela idealizou e viabiliza o centro, que hoje é a principal porta de entrada das famílias atípicas no estado.',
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
        'Idealizou e viabiliza o TEAMARR. Levou o diagnóstico de TEA para adultos e idosos, que ficavam de fora. Propôs sala de acolhimento sensorial na universidade.',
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

/* ---------------------------------------------------------------------------
   VÍDEOS — documento, seção 4. Os três roteiros já estão definidos; falta o
   link final de cada um. Enquanto `url` estiver vazio, a seção não é montada.
   ------------------------------------------------------------------------- */
export const videos = {
  tarja: 'Em vídeo',
  titulo: 'A história na voz dela.',
  itens: [
    { titulo: 'Começou em casa', resumo: 'Origem, família e valores.', url: '' },
    {
      titulo: 'Autismo',
      resumo: 'A experiência da família e a transformação dessa vivência em causa pública.',
      url: '',
    },
    {
      titulo: 'Prestação de contas',
      resumo: 'Inclusão, saúde, mulheres, juventude e oportunidades.',
      url: '',
    },
  ],
}

/* DEPOIMENTOS — documento, seção 4: só falas reais e espontâneas, com
   autorização de uso. Sem autorização assinada, o array fica vazio e a seção
   não aparece. */
export const depoimentos = {
  tarja: 'Quem viveu',
  titulo: 'A voz de quem foi atendido.',
  itens: [],
}

/* ---------------------------------------------------------------------------
   CONTATO / PARTICIPE — documento, seção 7.
   ------------------------------------------------------------------------- */
export const contato = {
  tarja: 'Contato / Participe',
  titulo: 'Política se faz ouvindo.',
  linhaFina:
    'Envie sua mensagem, conte o que sua comunidade precisa e participe desse movimento para fazer o cuidado chegar a todos.',
  formulario: {
    titulo: 'Fale com a campanha',
    /* Para onde o formulário envia. O servidor de produção (server.js) grava
       cada envio em JSONL. Trocar por endpoint de CRM quando houver. */
    endpoint: '/api/contato',
    assuntos: [
      'Autismo e inclusão',
      'Saúde',
      'Mulheres e renda',
      'Educação e esporte',
      'Interior',
      'Voluntariado',
      'Outros',
    ],
    voluntario: 'Quero ser voluntário',
    enviar: 'Enviar mensagem',
    enviando: 'Enviando…',
    /* ⚠ Texto provisório. Substituir pela redação validada pelo jurídico
       eleitoral / LGPD antes de publicar (doc, seção 7). */
    consentimento:
      'Autorizo o contato da campanha por telefone, WhatsApp ou e-mail e o tratamento dos meus dados exclusivamente para esta finalidade.',
    sucesso: 'Mensagem recebida. A equipe da campanha vai responder.',
    erro: 'Não foi possível enviar agora. Tente de novo ou fale pelo Instagram.',
  },
  canais: {
    voluntario: 'Quero fazer parte',
    /* Rótulos dos botões de canal. O link sai de `identidade`; canal sem link
       não é renderizado. */
    whatsapp: 'Falar no WhatsApp',
    instagram: 'Seguir no Instagram',
  },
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
    'Olha o trabalho da Deputada Estadual Angela Águida Portella, 11120. É pra todos. É pra já.',
}

export const rodape = {
  grito: 'É pra todos. É pra já.',
  legal: [
    'ANGELA ÁGUIDA PORTELLA · Deputada Estadual · Roraima · 11120',
    'União Brasil • Federação União Progressista (União Brasil + Progressistas)',
    'CAMPANHA ELEITORAL | ANGELA ÁGUIDA PORTELLA | CNPJ 68.545.677/0001-49',
  ],
  /* ⚠ PENDENTE — doc, seção 8: inserir a redação obrigatória validada pelo
     jurídico da campanha. Enquanto vazio, a linha não é renderizada. */
  disclaimer: '',
  aviso:
    'Conteúdo publicado sob responsabilidade da campanha. Imagens e informações de trabalho parlamentar da Assembleia Legislativa de Roraima.',
}
