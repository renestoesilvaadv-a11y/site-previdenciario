export const tipos = {
  trabalho: ["Fim do emprego ou de outra atividade obrigatória", "Último mês da atividade coberta pelo RGPS",12],
  beneficio: ["Fim do auxílio por incapacidade temporária", "Mês da cessação do auxílio por incapacidade",12],
  maternidade: ["Fim do salário-maternidade de segurada obrigatória", "Último mês do salário-maternidade",12],
  facultativo: ["Interrupção de contribuições como facultativo", "Última competência válida como facultativo",6],
  prisao: ["Saída da prisão de segurado detido ou recluso", "Mês do livramento",12],
  militar: ["Licenciamento do serviço militar obrigatório", "Mês do licenciamento",3],
  segregacao: ["Fim de segregação compulsória por doença", "Mês em que a segregação terminou",12],
} as const;
export type Tipo = keyof typeof tipos;
export const br = (iso:string) => iso.split("-").reverse().join("/");
const iso = (d:Date)=>d.toISOString().slice(0,10);

// Datas bancárias móveis próximas do dia 15 entre 2020 e 2030.
// Carnaval, Sexta-feira da Paixão e Corpus Christi.
const moveis = new Set(["2021-02-15","2021-02-16","2022-04-15","2022-06-16",
  "2025-04-18","2025-06-19","2026-02-16","2026-02-17","2028-06-15","2030-04-19"]);
function fechado(d:Date) {
  return d.getUTCDay()===0 || d.getUTCDay()===6 ||
    iso(d).endsWith("-11-15") || moveis.has(iso(d));
}
export function calcular(tipo:Tipo, mes:string, historico:string, desemprego:boolean) {
  if(!/^202[0-6]-(0[1-9]|1[0-2])$/.test(mes)) throw Error("Selecione um mês entre janeiro de 2020 e dezembro de 2026.");
  const [ano,m] = mes.split("-").map(Number);
  const extra = tipo==="trabalho" || tipo==="beneficio" || tipo==="maternidade";
  const porTempo = extra && (historico==="atual" || historico==="anterior");
  const porDesemprego = extra && desemprego;
  const base = tipos[tipo][2];
  function periodo(prazo:number) {
    const dia = (offset:number,n:number)=>new Date(Date.UTC(ano,m-1+offset,n));
    const vencimento=dia(prazo+2,15);
    while(fechado(vencimento)) vencimento.setUTCDate(vencimento.getUTCDate()+1);
    return {prazo,inicio:iso(dia(1,1)),fim:iso(dia(prazo+1,0)),
      competencia:iso(dia(prazo+1,1)).slice(0,7),ultimo:iso(vencimento),
      perda:iso(new Date(vencimento.getTime()+86400000)), prorrogado:vencimento.getUTCDate()!==15};
  }
  const semTempo=base+(porDesemprego?12:0);
  return {base,porTempo,porDesemprego,principal:periodo(semTempo+(porTempo?12:0)),
    anterior:extra && historico==="anterior" ? periodo(semTempo) : null,
    simples:porTempo || porDesemprego ? periodo(base) : null};
}
