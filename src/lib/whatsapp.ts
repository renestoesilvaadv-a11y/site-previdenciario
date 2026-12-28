export const origens = ["planejamento", "acidente", "inicio", "campanha", "calculadora", "contato", "escritorio", "outras"] as const;
export const posicoes = ["principal", "flutuante", "rodape", "resultado"] as const;
type Origem = typeof origens[number];
export type Posicao = typeof posicoes[number];

export function origemDaPagina(path: string): Origem {
  switch (path.replace(/\/$/, "")) {
    case "": return "inicio";
    case "/planejamento-previdenciario": return "planejamento";
    case "/auxilio-doenca-negado": return "campanha";
    case "/auxilio-acidente": return "acidente";
    case "/calculadora":
    case "/calculadora-previdenciaria": return "calculadora";
    case "/contato": return "contato";
    case "/escritorio": return "escritorio";
    default: return "outras";
  }
}

export function registrarClique(origem: Origem, posicao: Posicao) {
  window.gtag?.("event", "whatsapp_click", { origem, posicao });
  const url = "/api/cliques-whatsapp?origem=" + origem + "&posicao=" + posicao;
  void fetch(url, { method: "POST", keepalive: true, referrerPolicy: "no-referrer" }).catch(() => {});
}
