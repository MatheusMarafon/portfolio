// Campos opcionais (contribution, result, image) ficam null quando não há informação
// confirmada. O componente só renderiza o que existir. Ver PENDENCIAS.md.

export const featuredProjects = [
  {
    id: 'vetech',
    title: 'VeTech',
    kind: 'Projeto de conclusão de curso · coautoria',
    problem: 'Sistema de gestão para clínicas veterinárias, com versões web e mobile e apoio de IA.',
    contribution: 'Design de UI/UX e front-end das interfaces web e mobile.',
    stack: ['Python', 'JavaScript', 'PostgreSQL'], // TODO(pendência): confirmar stack final (FastAPI/Django? React Native?)
    result: null, // TODO(pendência)
    image: null, // TODO(pendência): print da aplicação
    repo: 'https://github.com/MatheusMarafon/VeTech',
    live: null,
  },
  {
    id: 'petconnect',
    title: 'PetConnect',
    kind: 'Aplicação web',
    problem: 'Plataforma de passeios para pets, com agendamento, avaliações e mensagens.',
    contribution: null, // TODO(pendência)
    stack: ['TypeScript', 'Python', 'Docker'],
    result: null, // TODO(pendência)
    image: null, // TODO(pendência)
    repo: 'https://github.com/MatheusMarafon/PetConnect',
    live: 'https://pet-connect-nu.vercel.app',
  },
  {
    id: 'mapa-mental-ia',
    title: 'Mapa Mental IA',
    kind: 'Ferramenta de estudo',
    problem: 'Gera mapas mentais visuais a partir de um texto, usando a API do Gemini.',
    contribution: null, // TODO(pendência)
    stack: ['JavaScript', 'Gemini API'],
    result: null, // TODO(pendência)
    image: null, // TODO(pendência)
    repo: 'https://github.com/MatheusMarafon/mapa-mental-ia',
    live: 'https://mapa-mental-ia.vercel.app',
  },
];

export const otherProjects = [
  {
    id: 'bi-dashboard',
    title: 'BI & Analytics Dashboard',
    summary: 'Painel interativo com indicadores financeiros e de clientes.',
    stack: ['Python'],
    repo: 'https://github.com/MatheusMarafon/bi-analytics-dashboard',
  },
  {
    id: 'data-roadmap',
    title: 'Data Engineering Roadmap',
    summary: 'Estudo prático de pipelines ETL, modelagem, orquestração e nuvem.',
    stack: ['Python', 'Jupyter'],
    repo: 'https://github.com/MatheusMarafon/data-engineering-roadmap',
  },
  {
    id: 'bot-ccee',
    title: 'Bot de coleta CCEE',
    summary: 'Automação que coleta dados públicos do setor elétrico.',
    stack: ['Python', 'Selenium'],
    demo: 'demo_ccee.html', // demonstração simulada
    repo: null, // TODO(pendência): repositório retorna 404 (privado ou renomeado)
  },
  {
    id: 'extrator-faturas',
    title: 'Extrator de faturas em PDF',
    summary: 'Lê faturas em PDF não estruturadas e converte os dados para Excel ou banco.',
    stack: ['Python', 'Regex'],
    demo: 'demo_fatura.html',
    repo: null, // TODO(pendência): repositório retorna 404
  },
  {
    id: 'vba',
    title: 'Automação em VBA',
    summary: 'Scripts para manutenção, backup e otimização de bancos MS Access.',
    stack: ['VBA', 'SQL'],
    demo: 'demo_vba.html',
    repo: 'https://github.com/MatheusMarafon/automacao-vba',
  },
  {
    id: 'app-estudos',
    title: 'App de estudos',
    summary: 'Aplicação que cria flashcards a partir do desempenho do aluno.',
    stack: ['Django'],
    repo: 'https://github.com/MatheusMarafon/projeto-estudo',
  },
  {
    id: 'gestao-leads',
    title: 'Gestão de leads',
    summary: 'Landing page com simulador de custos para captação de leads.',
    stack: ['JavaScript'],
    repo: 'https://github.com/MatheusMarafon/sistema-gestao-port',
  },
];
