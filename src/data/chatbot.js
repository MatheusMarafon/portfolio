import { profile } from './profile';

export const chatbot = {
  title: 'Assistente',
  welcome: 'Olá! Escolha um assunto e eu respondo rapidamente.',
  hint: 'Escolha uma opção',
  options: [
    {
      label: 'Foco técnico',
      answer: 'Trabalho com Python e JavaScript/TypeScript, com bancos PostgreSQL. Na prática: back-end, interfaces em React e automações.',
    },
    {
      label: 'Experiência profissional',
      answer: 'Estágio em desenvolvimento full stack desde maio de 2025, corrigindo bugs e criando funcionalidades num sistema interno de operações de uma empresa de energia. Em 2027 passo a Júnior (CLT).',
    },
    {
      label: 'Projetos',
      answer: 'Os destaques são VeTech (TCC, em coautoria) e dois projetos próprios que idealizei e desenvolvi: PetConnect e Mapa Mental IA. Veja a seção Projetos para links e detalhes.',
    },
    {
      label: 'Contato',
      answer: `O caminho mais rápido é o e-mail ${profile.email}. Também dá para usar o formulário da seção Contato ou chamar no LinkedIn: ${profile.linkedin}`,
    },
  ],
};
