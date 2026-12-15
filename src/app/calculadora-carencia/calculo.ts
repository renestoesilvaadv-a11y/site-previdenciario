export const beneficios = {
  temporaria: ["Auxílio por incapacidade temporária",12],
  permanente: ["Aposentadoria por incapacidade permanente",12],
  urbana: ["Aposentadoria por idade urbana",180],
  reclusao: ["Auxílio-reclusão",24],
  acidente: ["Auxílio-acidente",0],
  maternidade: ["Salário-maternidade",0],
  pensao: ["Pensão por morte",0],
} as const;
export type Beneficio=keyof typeof beneficios;
export type Periodo={de:string;ate:string;tipo:string};
export const novo=():Periodo=>({de:"",ate:"",tipo:"valido"});

function mes(s:string){
  if(!/^(19\d{2}|20\d{2})-(0[1-9]|1[0-2])$/.test(s) || s>"2026-12") throw Error("Confira os meses. Use o formato AAAA-MM, até dezembro de 2026.");
  return Number(s.slice(0,4))*12+Number(s.slice(5))-1;
}
export function contar(periodos:Periodo[],meta:number,retorno:string,corte:string){
  const fim=mes(corte);
  const marco=retorno?mes(retorno):0;
  if(marco>fim) throw Error("O reingresso deve ocorrer até o mês de corte.");
  const validos=new Set<number>(), pendentes=new Set<number>(), excluidos=new Set<number>();
  let repetidos=0;
  periodos.forEach(({de,ate,tipo},i)=>{
    const a=mes(de),b=mes(ate);
    if(a>b) throw Error("No período "+(i+1)+", o início deve vir antes do fim ou no mesmo mês.");
    if(b>fim) throw Error("O período "+(i+1)+" ultrapassa o mês de corte. Ajuste o fim do período.");
    for(let n=a;n<=b;n++){
      if(tipo==="valido"){
        if(validos.has(n)) repetidos++;
        validos.add(n);
      } else if(tipo==="pendente") pendentes.add(n);
      else excluidos.add(n);
    }
  });
  for(const n of validos){pendentes.delete(n);excluidos.delete(n);}
  for(const n of pendentes) excluidos.delete(n);
  const minimo=retorno?meta/2:0;
  const atuais=[...validos].filter(n=>n>=marco).length;
  const anteriores=validos.size-atuais;
  const liberar=Math.max(0,minimo-atuais);
  const faltam=Math.max(liberar,meta-validos.size,0);
  return {atuais,anteriores,minimo,liberar,faltam,considerados:liberar?atuais:validos.size,
    validos:validos.size,pendentes:pendentes.size,excluidos:excluidos.size,repetidos};
}
