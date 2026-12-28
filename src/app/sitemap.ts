import type { MetadataRoute } from "next";
import { artigos } from "./artigos/conteudo";
import { cidades, raiz } from "./atendimento/cidades";

const origin = "https://www.silvafirmadeadvocacia.com.br";
const pages = [
  "/",
  "/artigos",
  "/atendimento",
  "/ferramentas",
  "/calculadora",
  "/calculadora-previdenciaria",
  "/calculadora-bpc",
  "/calculadora-carencia",
  "/calculadora-periodo-de-graca",
  "/simulador-transicao",
  "/simulador-auxilio-acidente",
  "/triagem",
  "/documentos",
  "/escritorio",
  "/contato",
  "/areas-de-atuacao",
  "/planejamento-previdenciario",
  "/auxilio-acidente",
  "/auxilio-doenca-negado",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...pages.map(path => ({ url: origin + path })),
    ...cidades.map(({ slug }) => ({ url: raiz + "/" + slug })),
    ...artigos.map(({ slug }) => ({ url: origin + "/artigos/" + slug })),
  ];
}
