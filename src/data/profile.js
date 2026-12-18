export const profile = {
  name: 'Matheus Marafon',
  role: 'Desenvolvedor Full Stack',
  status: 'Estágio em desenvolvimento full stack · Júnior (CLT) em 2027',
  tagline:
    'Corrijo bugs e entrego funcionalidades no sistema interno de operações de uma empresa do setor de energia.',
  location: 'Campinas, SP · Brasil',
  email: 'marafonmatheus1@gmail.com',
  github: 'https://github.com/MatheusMarafon',
  linkedin: 'https://www.linkedin.com/in/matheus-ribeiro-marafon-220953286/',
  formEndpoint: 'https://formspree.io/f/xrbyayjl',
  siteUrl: 'https://matheusmarafon.github.io/portfolio/',
  cvPath: 'assets/curriculo-matheus-marafon.pdf',
  about: [
    'Desde maio de 2025 faço estágio em desenvolvimento full stack numa empresa do setor de energia. No dia a dia, investigo e corrijo bugs e construo novas funcionalidades no sistema interno de operações.',
    'Curso Engenharia de Software na PUC-Campinas, em fase final, e hoje estudo inteligência artificial e agentes de IA. Montei um time de agentes que uso no desenvolvimento, cobrindo back-end, front-end, testes e segurança.',
    'Em 2027 passo de estágio para Desenvolvedor Full Stack Júnior (CLT). Busco um time técnico onde eu continue entregando com qualidade e crescendo como desenvolvedor.',
  ],
  now: [
    { label: 'Agora', title: 'Estágio em desenvolvimento full stack', sub: 'Desde mai/2025 · Setor de energia', highlight: true },
    { label: '2027', title: 'Desenvolvedor Full Stack Júnior', sub: 'Início como CLT' },
    { label: 'Formação', title: 'Engenharia de Software', sub: 'PUC-Campinas · reta final' },
  ],
};

// Links de contato: única fonte para topo, contato, rodapé e menu.
// `label` é o texto curto; `aria` e `title` descrevem o destino para leitores de tela e tooltip.
export const socials = [
  {
    id: 'github',
    label: 'GitHub',
    href: profile.github,
    aria: `Abrir o perfil de ${profile.name} no GitHub (nova aba)`,
    title: 'GitHub',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: profile.linkedin,
    aria: `Abrir o perfil de ${profile.name} no LinkedIn (nova aba)`,
    title: 'LinkedIn',
  },
  {
    id: 'email',
    label: 'E-mail',
    href: `mailto:${profile.email}`,
    aria: `Enviar e-mail para ${profile.email}`,
    title: profile.email,
  },
];

export const getSocial = (id) => socials.find((s) => s.id === id);
