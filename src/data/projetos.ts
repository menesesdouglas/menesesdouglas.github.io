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