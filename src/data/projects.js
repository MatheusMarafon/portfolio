// Campos opcionais (contribution, result, image) ficam null quando não há informação
// confirmada. O componente só renderiza o que existir. Os cards são só texto e tags (sem prints).

export const featuredProjects = [
  {
    id: 'vetech',
    title: 'VeTech',
    kind: 'Projeto de conclusão de curso · coautoria',
    problem: 'Sistema de gestão para clínicas veterinárias, com versões web e mobile e apoio de IA.',
    contribution: 'Design de UI/UX e front-end das interfaces web e mobile.',
    stack: ['Python', 'JavaScript', 'PostgreSQL'], // TODO(pendência): confirmar stack final (FastAPI/Django? React Native?)
    result: null, // TODO(pendência)
    image: null,
    repo: 'https://github.com/MatheusMarafon/VeTech',
    live: null,
  },
  {
    id: 'petconnect',
    title: 'PetConnect',
    kind: 'Projeto próprio · aplicação web',
    problem: 'Plataforma de passeios para pets, com agendamento, avaliações e mensagens.',
    contribution: 'Projeto próprio: idealizei e desenvolvi a aplicação, do agendamento de passeios às avaliações e à troca de mensagens.',
    stack: ['TypeScript', 'Python', 'Docker'],
    result: null,
    image: null,
    repo: 'https://github.com/MatheusMarafon/PetConnect',
    live: 'https://pet-connect-nu.vercel.app',
  },
  {
    id: 'mapa-mental-ia',
    title: 'Mapa Mental IA',
    kind: 'Projeto próprio · ferramenta de estudo',
    problem: 'Gera mapas mentais visuais a partir de um texto, usando a API do Gemini.',
    contribution: 'Projeto próprio: idealizei e desenvolvi a ferramenta, incluindo a integração com a API do Gemini que transforma o texto em mapa mental.',
    stack: ['JavaScript', 'Gemini API'],
    result: null,
    image: null,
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
];
