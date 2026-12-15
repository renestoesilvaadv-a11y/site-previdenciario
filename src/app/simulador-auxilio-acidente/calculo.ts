// Percentuais dos anexos I das portarias anuais, em pontos-base, por mês da DIB.
const indices: Record<number, number[]> = {
  2022:[1016,986,897,804,763,661,597,490,399,275,158,73],
  2023:[593,523,419,243,138,93,30,91,122,155,107,69],
  2024:[371,323,244,179,126,89,99,108,88,77,65,55],
  2025:[477,417,334,314,276,229,204,177,191,143,81,48],
  2026:[390,390,238,186,138,102,79,58,79,27,24,21],
};
const tetos = [643357,708722,750749,778602,815741,847555];
export const reais = (v:number) => (v/100).toLocaleString("pt-BR",{style:"currency",currency:"BRL"});
export const meses = Array.from({length:71},(_,i)=>new Date(Date.UTC(2021,i,1)).toISOString().slice(0,7));
export const mesBR = (s:string) => s.split("-").reverse().join("/");
export function simular(entrada:string, modo:string, data:string, fim:string) {
  const valor = entrada.trim().replace(/^R\$\s*/i,"");
  if (!/^(?:\d{1,7}(?:[.,]\d{1,2})?|\d{1,3}(?:\.\d{3}){1,2}(?:,\d{1,2})?)$/.test(valor)) throw Error("Confira o valor em reais. Exemplo válido — 2.400,00.");
  const base = Math.round(100*Number(valor.includes(",") || /\.\d{3}$/.test(valor) ? valor.replaceAll(".","").replace(",",".") : valor));
  if (base<=0) throw Error("Informe um salário de benefício maior que zero.");
  const inicial = Math.round(base/2);
  if (modo==="mensal") {
    if(base>tetos[5]) throw Error("Confira o valor. O teto do RGPS em 2026 é "+reais(tetos[5])+".");
    return {inicial};
  }
  const d = new Date(data+"T00:00:00Z");
  if(!Number.isFinite(d.getTime()) || d.toISOString().slice(0,10)!==data) throw Error("Confira a data informada.");
  if(modo==="cessacao") d.setUTCDate(d.getUTCDate()+1);
  const inicio=d.toISOString().slice(0,10);
  const primeiro=meses.indexOf(inicio.slice(0,7)), ultimo=meses.indexOf(fim);
  if(primeiro<0 || ultimo<primeiro) throw Error("O início precisa ficar entre janeiro de 2021 e o último mês selecionado. Confira as datas.");
  const ano=d.getUTCFullYear();
  if(base>tetos[ano-2021]) throw Error("O valor supera o teto de "+ano+" ("+reais(tetos[ano-2021])+"). Confira a base inicial.");
  const corte = Math.max(primeiro,ultimo-59);
  const linhas: {ano:number; mensal:number; parcelas:number; avos:number; abono:number; taxa:number; meses:number}[]=[];
  let mensal=inicial;
  for(let a=ano;a<=Number(fim.slice(0,4));a++){
    const taxa=a===ano ? 0 : indices[a][a===ano+1?d.getUTCMonth():0];
    mensal=Math.round(mensal*(10000+taxa)/10000);
    let parcelas=0, avos=0, quantidade=0;
    for(let m=0;m<12;m++){
      const pos=(a-2021)*12+m;
      if(pos<corte || pos>ultimo) continue;
      const dia=pos===primeiro?d.getUTCDate():1;
      const dias=Math.max(0,31-dia);
      parcelas+=Math.round(mensal*dias/30);
      if(dias>0) quantidade++;
      if(Math.max(30,new Date(Date.UTC(a,m+1,0)).getUTCDate())-dia+1>=15) avos++;
    }
    if(quantidade) linhas.push({ano:a,mensal,parcelas,avos,abono:Math.round(mensal*avos/12),taxa,meses:quantidade});
  }
  const parcelas=linhas.reduce((s,l)=>s+l.parcelas,0);
  const abono=linhas.reduce((s,l)=>s+l.abono,0);
  return {inicial,detalhe:{inicio,fim,mensal,linhas,parcelas,abono,corte:corte>primeiro?meses[corte]:""}};
}
