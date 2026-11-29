export type StatusProjeto = "em-dev" | "planejamento" | "concluido";

export interface DetalheSecao {
  titulo: string;
  paragrafos: string[];
}

export interface Projeto {
  slug: string;
  titulo: string;
  subtitulo: string;
  status: StatusProjeto;
  categoria: string;
  resumo: string;
  stack: string[];
  linkGithub: string | null;
  linkDemo: string | null;
  destaque: boolean;
  detalhes: DetalheSecao[];
}

export const projetos: Projeto[] = [
  {
    slug: "task-tracker-cli",
    titulo: "Task Tracker CLI",
    subtitulo: "Gerenciador de tarefas em linha de comando",
    status: "concluido",
    categoria: "Backend · CLI",
    resumo:
      "Aplicação CLI em Python para gerenciamento de tarefas com persistência em JSON. Suporte a adicionar, listar, atualizar, marcar como concluída e deletar tarefas. Projeto para consolidar fundamentos de Python, manipulação de arquivos e argumentos de linha de comando.",
    stack: ["Python", "CLI", "JSON"],
    linkGithub: "https://github.com/menesesdouglas/Task-Tracker-CLI-Python",
    linkDemo: null,
    destaque: true,
    detalhes: [],
  },
  {
    slug: "lexicon-engineer",
    titulo: "Lexicon Engineer",
    subtitulo: "Web book de vocabulário e definições",
    status: "concluido",
    categoria: "Frontend · Web Book",
    resumo:
      "Livro web interativo para consulta de definições, sinônimos e exemplos de uso de palavras. Interface limpa e responsiva, focada em leitura e usabilidade.",
    stack: ["JavaScript", "HTML", "CSS", "API"],
    linkGithub: null,
    linkDemo: "https://lexiconengineer.vercel.app/",
    destaque: false,
    detalhes: [],
  },
  {
    slug: "dal-barber",
    titulo: "DaL Barber",
    subtitulo: "Landing page para barbearia",
    status: "concluido",
    categoria: "Frontend · Fundamentos",
    resumo:
      "Landing page responsiva para uma barbearia de pequeno porte. Primeiro projeto de ciclo completo — da ideia à publicação — focado em consolidar fundamentos de HTML, CSS, JavaScript e design responsivo.",
    stack: ["HTML", "CSS", "JavaScript"],
    linkGithub: null,
    linkDemo: "https://lp-dalbarber.vercel.app/",
    destaque: false,
    detalhes: [],
  },
];