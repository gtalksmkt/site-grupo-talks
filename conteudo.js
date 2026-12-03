/* =====================================================================
   CONTEÚDO DO SITE GRUPO TALKS
   Tudo o que aparece no site sai daqui. Para trocar um texto, edite
   este arquivo (ou use a tela "Editar banners" do próprio site).
   Imagens ficam em /img e entram SEM TEXTO: o nome do produto, o selo,
   o subtítulo e o botão são texto do site e se adaptam ao celular.
   O que está entre colchetes, ex.: [PREÇO], ainda precisa ser preenchido.
   ===================================================================== */

window.SITE = {
  whatsapp: '5585998302705',
  portalAluno: 'https://gtalksmkt.github.io/portal-aluno/',
  instagram: {
    grupo: 'https://instagram.com/grupotalks',
    emergency: 'https://instagram.com/emergencytalks',
    ped: 'https://instagram.com/pedtalks',
    intensive: 'https://instagram.com/intensivetalks',
    clinic: 'https://instagram.com/clinictalks'
  },

  /* ---------- Marcas ---------- */
  brands: [
    { id: 'emergency', name: 'Emergency Talks', short: 'Emergency', tone: 'red', color: '#F51627',
      area: 'Medicina de Emergência',
      pitch: 'Da sala vermelha à prova de título. Preparatório TEME, POCUS, choque e atualização contínua para quem vive o pronto-socorro.' },
    { id: 'intensive', name: 'Intensive Talks', short: 'Intensive', tone: 'green', color: '#92FF29',
      area: 'Medicina Intensiva',
      pitch: 'Terapia intensiva de verdade, feita por quem está na UTI. Preparatório TEMI com conteúdo de UTI real, simulados e mentoria.' },
    { id: 'ped', name: 'Ped Talks', short: 'Ped', tone: 'blue', color: '#0074F2',
      area: 'Pediatria',
      pitch: 'Pediatria com didática e acolhimento. Preparatório TEP e cursos de emergências pediátricas.' },
    { id: 'clinic', name: 'Clinic Talks', short: 'Clinic', tone: 'lime', color: '#EAFF29',
      area: 'Clínica Médica',
      pitch: 'Clínica médica direto ao ponto, para a prova e para o ambulatório. Novos cursos em breve.' }
  ],

  /* ---------- Banners da página inicial ----------
     image: foto para computador (paisagem, sem texto)
     imageMobile: foto para celular (opcional; se vazio, usa a mesma com o foco abaixo)
     focus: ponto da foto que nunca pode ser cortado, em % (x y)
     side: lado do texto no computador (left ou right)
     shade: quanto escurecer a foto atrás do texto (0 a 100)             */
  banners: [
    { id: 'b-teme', active: true, brand: 'emergency', tone: 'red',
      eyebrow: 'Inscrições abertas', title: 'Preparatório TEME 2027',
      subtitle: 'Aulas, banco de questões, simulados e flashcards para chegar pronto à prova de título de Medicina de Emergência.',
      cta: 'Conhecer o curso', link: '#/curso/teme-2027', cta2: 'Falar com a central', link2: 'whatsapp',
      image: 'img/teme-1.jpg', imageMobile: '', focus: '62% 40%', side: 'left', shade: 70 },
    { id: 'b-atualiza', active: true, brand: 'emergency', tone: 'dark',
      eyebrow: 'Novo', title: 'Atualiza Talks ME', logo: 'img/atualiza-logo-branca.png',
      subtitle: 'Toda segunda, o que mudou nas diretrizes e o que muda na sua conduta no plantão.',
      cta: 'Quero me atualizar', link: '#/curso/atualiza', cta2: '', link2: '',
      image: 'img/atualiza.jpg', imageMobile: 'img/atualiza-m.jpg', focus: '70% 50%', side: 'left', shade: 55 },
    { id: 'b-tep', active: true, brand: 'ped', tone: 'blue',
      eyebrow: 'Ped Talks', title: 'Preparatório TEP',
      subtitle: 'O título de especialista em Pediatria com quem vive a pediatria de verdade.',
      cta: 'Ver o preparatório', link: '#/curso/tep', cta2: '', link2: '',
      image: 'img/ped-2-exame.webp', imageMobile: '', focus: '55% 45%', side: 'left', shade: 60 },
    { id: 'b-pocus', active: true, brand: 'emergency', tone: 'purple',
      eyebrow: 'Presencial · São Paulo', title: 'The Big Pocus',
      subtitle: 'Dois dias de ultrassom à beira do leito com prática em modelo. 05 e 06 de março.',
      cta: 'Garantir minha vaga', link: '#/curso/big-pocus', cta2: '', link2: '',
      image: 'img/galeria-8.webp', imageMobile: 'img/pocus-2.jpg', focus: '50% 50%', side: 'left', shade: 65 }
  ],

  /* ---------- Cursos ----------
     kind: prep (prova de título) · online · presencial · gratuito
     wordmark: texto grande do card (como no portal do aluno)              */
  courses: [
    /* ----- Preparatório TEME (3 versões) ----- */
    { id: 'teme-master', brand: 'emergency', kind: 'prep', tone: 'red', featured: true, wordmark: 'Masterclass', name: 'TEME 2027 Masterclass',
      tagline: 'Revisão concentrada para a reta final',
      image: 'img/teme-2.jpg', focus: '50% 45%', badge: 'Reta final',
      desc: 'Revisão concentrada dos temas que mais caem no TEME, para a reta final ou para quem já estudou e quer afiar.',
      includes: ['Aulas de revisão por tema', 'Questões comentadas', 'Resumos para baixar'],
      forWho: ['Quem está na reta final da prova', 'Quem já estudou e quer revisar'],
      format: 'Online', price: 'R$ 11.741,25', installments: '6x de R$ 1.956,88', cta: 'Quero me inscrever', link: 'https://emergencytalks.com.br/?add-to-cart=26595' },
    { id: 'teme-2027', brand: 'emergency', kind: 'prep', tone: 'red', featured: true, wordmark: 'TEME', name: 'TEME 2027 Intensivo',
      tagline: 'Aulas, questões e simulados para o título',
      image: 'img/teme-1.jpg', focus: '62% 40%', badge: 'Mais procurado',
      desc: 'O preparatório completo para a prova de título de Medicina de Emergência: aulas por semana, banco de questões comentadas, simulados no formato da prova e flashcards com revisão espaçada.',
      includes: ['Aulas semanais com liberação programada', 'Banco de questões comentadas', 'Simulados no formato da prova', 'Flashcards com revisão espaçada', 'Material de apoio para baixar', 'Relatório mensal de desempenho'],
      forWho: ['Emergencistas que vão fazer a prova de título', 'Médicos com tempo de atuação em PS', 'Residentes de Medicina de Emergência'],
      format: 'Online', price: 'R$ 8.802,60', installments: '6x de R$ 1.467,10', cta: 'Quero me inscrever', link: 'https://emergencytalks.com.br/?add-to-cart=26591' },
    { id: 'teme-premium', brand: 'emergency', kind: 'prep', tone: 'gold', premium: true, featured: true, wordmark: 'Premium', name: 'TEME 2027 Premium',
      tagline: 'Preparatório completo + pós-graduação',
      image: 'img/galeria-1.webp', focus: '50% 40%', badge: 'Inclui pós-graduação',
      desc: 'Tudo do TEME 2027 Intensivo com acompanhamento próximo: mentorias ao vivo, simulados exclusivos e certificado de pós-graduação.',
      includes: ['Tudo do TEME 2027 Intensivo', 'Mentorias ao vivo', 'Simulados exclusivos Premium', 'Certificado de pós-graduação', 'Atendimento dedicado'],
      forWho: ['Quem quer alguém junto até o dia da prova', 'Quem também busca a pós-graduação'],
      format: 'Online + encontros', price: 'Sob consulta', installments: '', cta: 'Falar com a central', link: 'whatsapp' },

    /* ----- Outros preparatórios ----- */
    { id: 'tep', brand: 'ped', kind: 'prep', tone: 'blue', featured: true, wordmark: 'TEP', name: 'Preparatório TEP',
      tagline: 'Título de Especialista em Pediatria',
      image: 'img/ped-2-exame.webp', focus: '55% 45%', badge: 'Lote promocional',
      desc: 'Preparatório para o título de especialista em Pediatria, com professoras que vivem a pediatria de verdade.',
      includes: ['Aulas por tema', 'Banco de questões comentadas', 'Simulados', 'Material de apoio'],
      forWho: ['Pediatras que vão fazer a prova de título', 'Residentes de Pediatria'],
      format: 'Online', price: 'R$ 2.799,90', installments: '6x de R$ 466,65', cta: 'Quero me inscrever', link: 'https://emergencytalks.com.br/?add-to-cart=28089' },
    { id: 'temi-2027', brand: 'intensive', kind: 'prep', tone: 'green', featured: true, wordmark: 'TEMI', name: 'Preparatório TEMI 2027',
      tagline: 'Título de Especialista em Medicina Intensiva',
      image: 'img/blog/insuficiencia-respiratoria.jpg', focus: '50% 45%', badge: '',
      desc: 'Preparatório completo para a prova de título de Medicina Intensiva, com conteúdo de UTI real, simulados e mentoria.',
      includes: ['Aulas semanais', 'Banco de questões comentadas', 'Simulados', 'Flashcards', 'Material de apoio'],
      forWho: ['Intensivistas que vão fazer a prova de título', 'Residentes de Medicina Intensiva'],
      format: 'Online', price: 'R$ 13.856,70', installments: '6x de R$ 2.309,45', cta: 'Quero me inscrever', link: 'https://emergencytalks.com.br/produto/temi/' },

    /* ----- Presencial ----- */
    { id: 'big-pocus', brand: 'emergency', kind: 'presencial', tone: 'purple', featured: true, wordmark: 'The Big Pocus', name: 'The Big Pocus',
      tagline: 'Presencial · São Paulo · 05 e 06/03',
      image: 'img/galeria-8.webp', focus: '50% 50%', badge: 'Presencial',
      desc: 'Imersão de dois dias em ultrassom à beira do leito, em São Paulo, com estações práticas em modelo e casos reais.',
      includes: ['Dois dias de prática', 'Estações em modelo vivo', 'Casos reais discutidos', 'Certificado'],
      forWho: ['Emergencistas e intensivistas', 'Quem quer decidir na hora com imagem'],
      format: 'Presencial', price: 'R$ 2.799,90', installments: '6x de R$ 466,65', cta: 'Garantir minha vaga', link: 'https://emergencytalks.com.br/?add-to-cart=28097' },

    /* ----- Online ----- */
    { id: 'atualiza', brand: 'emergency', kind: 'online', tone: 'red', featured: true, wordmark: 'Atualiza', name: 'Atualiza Talks ME',
      logo: 'img/atualiza-logo-branca.png', logoDark: 'img/atualiza-logo-preta.png',
      buy: [{ label: 'Sou médico', link: 'https://emergencytalks.com.br/?add-to-cart=28058' }, { label: 'Sou residente', link: 'https://emergencytalks.com.br/?add-to-cart=28157' }],
      tagline: 'Toda segunda, o que mudou na emergência',
      image: 'img/atualiza.jpg', imageMobile: 'img/atualiza-m.jpg', focus: '70% 50%', badge: 'Novo',
      desc: 'Toda segunda-feira, uma aula curta sobre o que mudou nas diretrizes e no que isso muda a sua conduta.',
      includes: ['Aula nova toda segunda', 'Resumo em PDF de cada tema', 'Acesso pelo portal do aluno e pelo celular'],
      forWho: ['Plantonistas de PS e UPA', 'Emergencistas já titulados'],
      format: 'Online', price: 'R$ 99,90 no 1º mês', installments: '', cta: 'Quero me inscrever', link: 'https://emergencytalks.com.br/produto/atualiza-talks/' },
    { id: 'emerg-ped', brand: 'ped', kind: 'online', tone: 'green', wordmark: 'Emergências Pediátricas', name: 'Emergências Pediátricas',
      tagline: 'A criança grave no pronto-socorro',
      image: 'img/ped-1-estetoscopio.webp', focus: '50% 50%', badge: '',
      desc: 'As principais emergências pediátricas, do reconhecimento da criança grave à conduta no pronto-socorro.',
      includes: ['Aulas gravadas', 'Casos clínicos', 'Material de apoio', 'Certificado'],
      forWho: ['Pediatras', 'Plantonistas que atendem criança'],
      format: 'Online', price: 'R$ 899,90', installments: '', cta: 'Quero me inscrever', link: 'https://emergencytalks.com.br/?add-to-cart=18527' },
    { id: 'choque', brand: 'emergency', kind: 'online', tone: 'wine', wordmark: 'Choque', name: 'Choque',
      tagline: 'Do reconhecimento ao manejo, com Dr. Khalil Feitosa',
      image: 'img/teme-4.jpg', focus: '50% 40%', badge: '',
      desc: 'Choque explicado do zero ao avançado: reconhecimento, tipos, ressuscitação e drogas vasoativas.',
      includes: ['Aulas gravadas', 'Casos clínicos', 'Certificado'],
      forWho: ['Plantonistas', 'Residentes de emergência e UTI'],
      format: 'Online', price: 'R$ 599,90', installments: '', cta: 'Quero me inscrever', link: 'https://emergencytalks.com.br/?add-to-cart=11440' },
    { id: 'pocus-cardio', brand: 'emergency', kind: 'online', tone: 'blue', wordmark: 'POCUS Cardio', name: 'Emergency POCUS Cardio',
      tagline: 'Ultrassom do coração à beira do leito',
      image: 'img/blog/sca.jpg', focus: '50% 45%', badge: '',
      desc: 'Ultrassom cardíaco point-of-care para a emergência: as janelas, os achados e o que muda na conduta.',
      includes: ['Aulas gravadas', 'Banco de imagens comentadas', 'Certificado'],
      forWho: ['Emergencistas', 'Intensivistas', 'Residentes'],
      format: 'Online', price: 'R$ 899,90', installments: '', cta: 'Quero me inscrever', link: 'https://emergencytalks.com.br/?add-to-cart=11069' },
    { id: 'pocus-20', brand: 'emergency', kind: 'online', tone: 'purple', wordmark: 'POCUS 2.0', name: 'Emergency POCUS 2.0',
      tagline: 'O ultrassom que muda a conduta no PS',
      image: 'img/pocus-2.jpg', focus: '50% 50%', badge: '',
      desc: 'O ultrassom que muda a conduta no PS, no seu ritmo, com vídeos de exames reais.',
      includes: ['Aulas gravadas', 'Banco de imagens comentadas', 'Certificado'],
      forWho: ['Plantonistas', 'Residentes'],
      format: 'Online', price: 'R$ 899,90', installments: '', cta: 'Quero me inscrever', link: 'https://emergencytalks.com.br/?add-to-cart=21908' },

    /* ----- Gratuito (pouco divulgado: fora dos destaques e do quiz) ----- */
    { id: 'emergency-class', brand: 'emergency', kind: 'gratuito', tone: 'dark', quiz: false, wordmark: 'Emergency Class', name: 'Emergency Class',
      tagline: 'Aulas abertas de emergência',
      image: 'img/teme-3.jpg', focus: '50% 45%', badge: 'Grátis',
      desc: 'Aulas abertas e gratuitas com os professores da Emergency Talks.',
      includes: ['Aulas gratuitas', 'Certificado de participação'],
      forWho: ['Estudantes e médicos de qualquer fase'],
      format: 'Online', price: 'Gratuito', installments: '', cta: 'Assistir grátis', link: '[LINK DAS AULAS]' }
  ],

  /* ---------- Promoções ---------- */
  promos: [
    { id: 'p-tep', brand: 'ped', course: 'tep', label: 'Lote promocional', title: 'Preparatório TEP no 1º lote',
      text: '1º lote: 6x de R$ 466,65 sem juros. O valor sobe a cada lote.', ends: '2026-12-15T23:59:00', code: '' },
    { id: 'p-atualiza', brand: 'emergency', course: 'atualiza', label: 'Condição de lançamento', title: 'Atualiza Talks ME',
      text: 'Adesão de R$ 99,90 no primeiro mês. Depois, R$ 299,90/mês (residentes: R$ 199,90).', ends: '', code: '' },
    { id: 'p-pocus', brand: 'emergency', course: 'big-pocus', label: 'Últimas vagas', title: 'The Big Pocus · São Paulo',
      text: 'Em até 6x de R$ 466,65. Turma com número limitado de estações por aluno.', ends: '', code: '' }
  ],

  /* ---------- Lives abertas ---------- */
  lives: [
    { id: 'l1', brand: 'emergency', date: '2026-12-09T19:30:00', title: 'Sepse em 2027: o que muda no seu plantão', host: '[PROFESSOR]', link: '[LINK DA LIVE]', image: 'img/blog/sepse.jpg' },
    { id: 'l2', brand: 'ped', date: '2026-12-11T20:00:00', title: 'Como estudar para o TEP trabalhando', host: '[PROFESSORA]', link: '[LINK DA LIVE]', image: 'img/professoras.jpg' },
    { id: 'l3', brand: 'intensive', date: '2026-12-16T19:00:00', title: 'Ventilação mecânica: as questões que mais caem no TEMI', host: '[PROFESSOR]', link: '[LINK DA LIVE]', image: 'img/blog/insuficiencia-respiratoria.jpg' },
    { id: 'l4', brand: 'emergency', date: '2026-12-18T19:30:00', title: 'POCUS cardíaco: as 4 janelas que salvam o plantão', host: '[PROFESSOR]', link: '[LINK DA LIVE]', image: 'img/blog/sca.jpg' },
    { id: 'g1', brand: 'ped', date: '2026-11-18T19:30:00', title: 'Lançamento do Preparatório TEP', host: 'Ped Talks', link: '[LINK DA GRAVAÇÃO]', image: 'img/ped-3-perfil.webp' },
    { id: 'g2', brand: 'emergency', date: '2026-11-25T19:00:00', title: 'Atualiza Talks ME ao vivo do CBMEDE', host: 'Emergency Talks', link: '[LINK DA GRAVAÇÃO]', image: 'img/atualiza-corredor.webp' }
  ],

  /* ---------- Blog ---------- */
  categories: ['Prova de título', 'Plantão', 'Carreira', 'Novidades'],
  posts: [
    { slug: 'cronograma-teme-2027', brand: 'emergency', category: 'Prova de título', featured: true,
      title: 'Como montar o seu cronograma para o TEME 2027 sem largar o plantão',
      excerpt: 'Um método simples para dividir a semana entre aulas, questões e revisão, mesmo com escala cheia.',
      image: 'img/teme-5.jpg', author: '[AUTOR]', date: '2026-11-28', read: 6,
      body: [
        ['p', 'Quem estuda para a prova de título de Medicina de Emergência quase nunca tem a semana livre. O plantão não espera, e o cronograma precisa caber na vida real, não o contrário.'],
        ['h', '1. Comece pelo calendário, não pelo conteúdo'],
        ['p', 'Antes de listar temas, marque na agenda os plantões fixos das próximas semanas. O que sobrar é o seu tempo real de estudo. Planejar em cima dele evita a frustração de um cronograma impossível.'],
        ['h', '2. Blocos curtos e fixos'],
        ['p', 'Blocos de 50 minutos, sempre no mesmo horário, rendem mais do que maratonas no dia de folga. Depois do plantão noturno, troque aula nova por questões ou flashcards: exige menos e mantém o ritmo.'],
        ['h', '3. Questões desde a primeira semana'],
        ['p', 'Não deixe as questões para o fim. Resolver questões do tema que você acabou de estudar mostra o que a prova cobra e o que ficou para trás.'],
        ['q', 'O melhor cronograma é o que você consegue cumprir na semana mais difícil do mês.'],
        ['h', '4. Revisão programada'],
        ['p', 'Reserve um bloco por semana só para revisar. No Preparatório TEME, os flashcards com revisão espaçada fazem essa conta por você.']
      ] },
    { slug: 'tep-o-que-mais-cai', brand: 'ped', category: 'Prova de título',
      title: 'TEP: como identificar os temas que mais caem',
      excerpt: 'Um jeito prático de usar provas anteriores para priorizar o estudo da prova de Pediatria.',
      image: 'img/ped-3-perfil.webp', author: '[AUTORA]', date: '2026-11-24', read: 5,
      body: [
        ['p', 'Provas anteriores são o melhor mapa do que a banca valoriza. O segredo é usá-las para decidir prioridade, não só para treinar.'],
        ['h', 'Faça um inventário por tema'],
        ['p', 'Liste as questões das últimas provas por grande área e conte quantas vezes cada tema aparece. Os temas que se repetem entram primeiro no seu cronograma.'],
        ['h', 'Estude o que a questão pede, não o capítulo inteiro'],
        ['p', 'Leia os comentários das questões e anote o ponto exato cobrado. É ele que você precisa dominar.']
      ] },
    { slug: 'via-aerea-checklist', brand: 'emergency', category: 'Plantão',
      title: 'Via aérea no pronto-socorro: por que usar checklist',
      excerpt: 'Checklists reduzem esquecimentos em momentos de pressão. Veja como montar o da sua equipe.',
      image: 'img/blog/via-aerea.jpg', author: '[AUTOR]', date: '2026-11-20', read: 4,
      body: [
        ['p', 'Em situações de alta pressão, até equipes experientes esquecem etapas simples. O checklist existe para tirar da memória o que pode ser lido.'],
        ['h', 'Curto e visível'],
        ['p', 'Um bom checklist cabe em uma folha, fica pendurado na sala de emergência e é lido em voz alta antes do procedimento.'],
        ['h', 'Feito pela equipe'],
        ['p', 'Construa o checklist com a sua equipe e com o protocolo da sua instituição. Quem participa da construção usa mais.']
      ] },
    { slug: 'temi-ventilacao', brand: 'intensive', category: 'Prova de título',
      title: 'TEMI: como estudar ventilação mecânica para a prova',
      excerpt: 'Do conceito à questão: um roteiro para não travar nos cálculos e nas curvas.',
      image: 'img/blog/insuficiencia-respiratoria.jpg', author: '[AUTOR]', date: '2026-11-14', read: 5,
      body: [
        ['p', 'Ventilação mecânica assusta pela quantidade de números, mas a prova costuma cobrar raciocínio, não decoreba.'],
        ['h', 'Entenda antes de decorar'],
        ['p', 'Domine os conceitos de complacência e resistência antes de partir para as curvas. Com eles, a maioria das questões se resolve por lógica.']
      ] },
    { slug: 'carreira-emergencista', brand: 'grupo', category: 'Carreira',
      title: 'Título de especialista: o que muda na sua carreira',
      excerpt: 'RQE, mercado e remuneração: por que o título vale o esforço.',
      image: 'img/medico-certificado.jpg', author: '[AUTOR]', date: '2026-11-08', read: 4,
      body: [
        ['p', 'O título de especialista abre portas: registro de qualificação de especialista (RQE), concursos, coordenação e mais reconhecimento no mercado.'],
        ['h', 'Um investimento de médio prazo'],
        ['p', 'A preparação leva meses, mas o retorno acompanha toda a carreira.']
      ] },
    { slug: 'atualiza-no-cbmede', brand: 'emergency', category: 'Novidades',
      title: 'Atualiza Talks ME foi lançado no CBMEDE 2026',
      excerpt: 'O novo produto de atualização contínua da Emergency Talks chegou. Veja como funciona.',
      image: 'img/atualiza-corredor.webp', author: 'Grupo Talks', date: '2026-11-26', read: 3,
      body: [
        ['p', 'O Atualiza Talks ME foi apresentado no estande do Grupo Talks no CBMEDE 2026, no Rio de Janeiro.'],
        ['h', 'Como funciona'],
        ['p', 'Toda segunda-feira, uma aula curta sobre o que mudou nas diretrizes de emergência e no que isso muda a conduta no plantão.']
      ] }
  ],

  /* ---------- Quiz "Qual curso é a sua cara?" ----------
     Cada resposta soma pontos (score) para os cursos pelo id.            */
  quiz: [
    { q: 'Em que fase da carreira você está?', opts: [
      { t: 'Recém-formado(a)', s: 'até 2 anos de formado', score: { 'pocus-20': 2, 'choque': 2, 'emerg-ped': 1, 'atualiza': 1 } },
      { t: 'Residente', s: 'em qualquer especialidade', score: { 'teme-2027': 1, 'temi-2027': 1, 'tep': 1, 'pocus-20': 1, 'pocus-cardio': 1 } },
      { t: 'Médico(a) em atuação', s: 'PS, UTI ou pediatria', score: { 'teme-2027': 1, 'temi-2027': 1, 'atualiza': 2, 'big-pocus': 1 } },
      { t: 'Já sou especialista', s: 'quero me manter atualizado', score: { 'atualiza': 3, 'pocus-cardio': 1, 'big-pocus': 1 } } ] },
    { q: 'Qual área faz seu coração acelerar?', opts: [
      { t: 'Emergência', s: 'sala vermelha, trauma, PS', score: { 'teme-2027': 3, 'teme-premium': 2, 'teme-master': 2, 'atualiza': 2, 'choque': 2 } },
      { t: 'Terapia intensiva', s: 'UTI e paciente crítico', score: { 'temi-2027': 4, 'choque': 2, 'pocus-cardio': 1 } },
      { t: 'Pediatria', s: 'criança é comigo', score: { 'tep': 4, 'emerg-ped': 4 } },
      { t: 'Ultrassom', s: 'decidir com imagem à beira do leito', score: { 'big-pocus': 3, 'pocus-20': 3, 'pocus-cardio': 3 } } ] },
    { q: 'Qual é o seu objetivo agora?', opts: [
      { t: 'Passar na prova de título', s: 'TEME, TEMI ou TEP', score: { 'teme-2027': 3, 'teme-premium': 2, 'teme-master': 2, 'temi-2027': 3, 'tep': 3 } },
      { t: 'Me atualizar', s: 'saber o que mudou nas condutas', score: { 'atualiza': 4, 'choque': 1 } },
      { t: 'Ganhar prática', s: 'mão na massa', score: { 'big-pocus': 4, 'pocus-20': 2, 'pocus-cardio': 2 } },
      { t: 'Dominar um tema', s: 'ir a fundo em um assunto', score: { 'choque': 3, 'emerg-ped': 3, 'pocus-cardio': 2, 'pocus-20': 2 } } ] },
    { q: 'Como você prefere estudar?', opts: [
      { t: 'Online, no meu ritmo', s: 'entre um plantão e outro', score: { 'teme-2027': 1, 'temi-2027': 1, 'tep': 1, 'atualiza': 2, 'pocus-20': 2, 'pocus-cardio': 1, 'choque': 1, 'emerg-ped': 1 } },
      { t: 'Presencial', s: 'imersão e prática ao vivo', score: { 'big-pocus': 5 } },
      { t: 'Online com encontros', s: 'e acompanhamento de perto', score: { 'teme-premium': 3 } } ] },
    { q: 'Quanto acompanhamento você quer?', opts: [
      { t: 'Mentoria próxima', s: 'alguém comigo até a prova', score: { 'teme-premium': 5, 'temi-2027': 1 } },
      { t: 'Material completo', s: 'aulas, questões e simulados', score: { 'teme-2027': 2, 'temi-2027': 2, 'tep': 2 } },
      { t: 'Algo curto e direto', s: 'revisão ou tema específico', score: { 'teme-master': 3, 'choque': 2, 'atualiza': 2, 'pocus-20': 1, 'emerg-ped': 1 } } ] }
  ],

  /* ---------- Quem somos ---------- */
  about: {
    title: 'Educação médica feita por quem está no plantão',
    text: 'O Grupo Talks reúne quatro marcas de educação médica, cada uma dedicada a uma especialidade. Nossos professores atuam no pronto-socorro, na UTI, na pediatria e na clínica, e ensinam o que funciona na prova e na beira do leito.',
    numbers: [
      { n: '+4.000', l: 'alunos impactados' },
      { n: '+350', l: 'horas de aulas gravadas' },
      { n: '21', l: 'estados visitados com nossos cursos presenciais' },
      { n: 'Nº 1', l: 'liderança absoluta na prova do TEME' }
    ]
  },

  /* ---------- Depoimentos de alunos ----------
     EXEMPLOS para mostrar o formato. Trocar pelos depoimentos reais, com autorização do aluno.
     photo: foto do aluno (opcional; sem foto aparecem as iniciais)
     video: link do vídeo do depoimento (opcional; mostra o botão "Ver vídeo")            */
  testimonials: [
    { name: '[NOME DO ALUNO]', role: 'Aprovado no TEME', course: 'teme-2027', photo: '', video: '',
      text: 'Estudei trabalhando em escala cheia e consegui manter o ritmo. Os simulados no formato da prova fizeram toda a diferença no dia.' },
    { name: '[NOME DA ALUNA]', role: 'Aluna do TEME Premium', course: 'teme-premium', photo: '', video: '[LINK DO VÍDEO]',
      text: 'A mentoria foi o que me segurou nos meses mais difíceis. Eu sabia exatamente o que estudar em cada semana.' },
    { name: '[NOME DA ALUNA]', role: 'Aprovada no TEP', course: 'tep', photo: '', video: '',
      text: 'As professoras explicam com uma calma que faz o conteúdo ficar. As questões comentadas mostraram onde eu errava.' },
    { name: '[NOME DO ALUNO]', role: 'Aprovado no TEMI', course: 'temi-2027', photo: '', video: '',
      text: 'Conteúdo de UTI de verdade, aplicado. Usei o que aprendi no preparatório no plantão da mesma semana.' },
    { name: '[NOME DO ALUNO]', role: 'Participou do The Big Pocus', course: 'big-pocus', photo: '', video: '[LINK DO VÍDEO]',
      text: 'Dois dias de prática que valeram por meses de leitura. Voltei para o plantão usando o ultrassom com segurança.' },
    { name: '[NOME DA ALUNA]', role: 'Aluna do Atualiza Talks ME', course: 'atualiza', photo: '', video: '',
      text: 'Toda segunda eu chego no plantão sabendo o que mudou. É curto, direto e cabe na minha rotina.' }
  ]
};
