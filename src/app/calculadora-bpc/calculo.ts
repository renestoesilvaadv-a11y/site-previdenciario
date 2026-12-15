export const minimo = 162100;
export const limite = minimo / 4;
export const gastos: [string, number][] = [
  ["Medicamentos",5600], ["Consultas e tratamentos médicos",11000],
  ["Fraldas",12000], ["Alimentação especial",14700], ["Centro-Dia do SUAS",4000]
];

export function pessoa() {
  return {renda:"", previdencia:"", especial:false, bpc:false, isenta:""};
}
export type Pessoa = ReturnType<typeof pessoa>;

export function centavos(entrada: string) {
  const valor = entrada.trim().replace(/^R\$\s*/i,"");
  if (!entrada.trim()) return 0;
  if (!/^(?:\d{1,9}(?:[.,]\d{1,2})?|\d{1,3}(?:\.\d{3}){1,2}(?:,\d{1,2})?)$/.test(valor)) return NaN;
  const normal = valor.includes(",") || /\.\d{3}$/.test(valor) ? valor.replaceAll(".","").replace(",",".") : valor;
  return Math.round(Number(normal)*100);
}

export function calcular(pessoas: Pessoa[], despesas: number[]) {
  let bruta=0, excluida=0;
  pessoas.forEach((p,i) => {
    const beneficio = centavos(p.previdencia);
    const outroBpc = i>0 && p.bpc ? minimo : 0;
    const isenta = centavos(p.isenta);
    bruta += centavos(p.renda)+beneficio+outroBpc+isenta;
    excluida += outroBpc+isenta+(i>0 && p.especial && beneficio<=minimo ? beneficio : 0);
  });
  const deducao = gastos.reduce((total,[,v],i)=>total+(despesas.includes(i)?v:0),0);
  const liquida = Math.max(0,bruta-excluida-deducao);
  return {bruta,excluida,deducao:Math.min(deducao,bruta-excluida),liquida,media:liquida/pessoas.length,dentro:liquida<=limite*pessoas.length};
}
