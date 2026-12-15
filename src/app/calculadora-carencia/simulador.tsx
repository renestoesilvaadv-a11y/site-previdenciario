"use client";

import { useState } from "react";
import { beneficios, contar, novo, type Beneficio, type Periodo } from "./calculo";

const campo="mt-2 block min-h-12 w-full min-w-0 max-w-full rounded border border-slate-400 bg-white px-3 font-normal";
const mes={type:"month",required:true,min:"1900-01",max:"2026-12",placeholder:"AAAA-MM",className:campo};
const meses=(n:number)=>n+(n===1?" mês":" meses");

export default function Simulador(){
  const [beneficio,benef]=useState<Beneficio>("temporaria");
  const [causa,motivo]=useState("comum");
  const [perda,perdeu]=useState(false);
  const [retorno,volta]=useState("");
  const [corte,ate]=useState("2026-12");
  const [lista,definir]=useState<Periodo[]>([novo()]);
  const [r,resultado]=useState<ReturnType<typeof contar>>();
  const [erro,avisar]=useState("");
  const incapaz=beneficio==="temporaria" || beneficio==="permanente";
  const meta=beneficios[beneficio][1];
  const dispensa=!meta || (incapaz && causa!=="comum");
  const reingresso=perda && (incapaz || beneficio==="reclusao");
  function limpar(){resultado(undefined);avisar("");}
  function iniciar(exemplo:boolean){
    limpar();benef("temporaria");motivo("comum");perdeu(exemplo);
    volta(exemplo?"2026-01":"");ate(exemplo?"2026-05":"2026-12");
    definir(exemplo?[{de:"2020-01",ate:"2020-12",tipo:"valido"},{de:"2026-01",ate:"2026-05",tipo:"valido"}]:[novo()]);
  }
  function editar(i:number,dados:Partial<Periodo>){
    definir(lista.map((p,n)=>i===n?{...p,...dados}:p));
  }
  return <div className="grid items-start gap-8 lg:grid-cols-2">
    <form className="min-w-0 space-y-5" autoComplete="off" onChange={limpar} onSubmit={e=>{
      e.preventDefault();
      if(dispensa)return;
      try{
        resultado(contar(lista,meta,reingresso?retorno:"",corte));avisar("");
        requestAnimationFrame(()=>document.getElementById("resumo-carencia")?.focus());
      }catch(error){resultado(undefined);avisar(error instanceof Error?error.message:"Confira os períodos.");}
    }}>
      <label className="block font-semibold">Qual benefício deseja consultar?
        <select className={campo} value={beneficio} onChange={e=>{benef(e.target.value as Beneficio);motivo("comum");perdeu(false);volta("");}}>
          {(Object.keys(beneficios) as Beneficio[]).map(b=><option key={b} value={b}>{beneficios[b][0]}</option>)}
        </select>
      </label>
      {incapaz && <label className="block font-semibold">O que causou a incapacidade?
        <select className={campo} value={causa} onChange={e=>motivo(e.target.value)}>
          <option value="comum">Doença comum ou causa ainda em análise</option>
          <option value="acidente">Acidente de qualquer natureza</option>
          <option value="trabalho">Doença profissional ou do trabalho</option>
          <option value="lista">Doença da lista oficial após a filiação</option>
        </select>
      </label>}
      {!dispensa && <>
        <label className="block font-semibold">Último mês a considerar<input {...mes} value={corte} onChange={e=>ate(e.target.value)}/></label>
        <p className="text-sm leading-6">Use apenas competências que possam contar até a data analisada. Se houver dúvida sobre o mês do evento, marque-o como pendente.</p>
        {(incapaz || beneficio==="reclusao") && <>
          <label className="flex items-start gap-3 font-semibold"><input type="checkbox" className="mt-1 size-5 shrink-0 accent-[#10283b]" checked={perda} onChange={e=>perdeu(e.target.checked)}/>Houve perda da qualidade de segurado e depois nova filiação</label>
          {perda && <label className="block font-semibold">Mês do último reingresso<input {...mes} max={corte || mes.max} value={retorno} onChange={e=>volta(e.target.value)}/></label>}
          <a className="block underline underline-offset-4" href="/calculadora-periodo-de-graca" target="_blank" rel="noopener noreferrer">Conferir se houve perda da qualidade em outra aba</a>
        </>}
        <h2 className="font-serif text-3xl">Períodos de contribuição</h2>
        <p className="leading-7">Separe os intervalos sem lacunas e com a mesma situação. Para um mês isolado, repita o mês nos dois campos. Meses simultâneos contam uma só vez.</p>
        {lista.map((p,i)=><fieldset key={i} className="min-w-0 rounded border border-stone-300 bg-white px-4 pb-5">
          <legend className="rounded bg-[#10283b] px-3 py-1.5 font-semibold text-white">Período {i+1}</legend>
          <div className="my-4 grid gap-3 sm:grid-cols-2">
            <label className="min-w-0 font-semibold">Início<input {...mes} value={p.de} onChange={e=>editar(i,{de:e.target.value})}/></label>
            <label className="min-w-0 font-semibold">Fim<input {...mes} value={p.ate} onChange={e=>editar(i,{ate:e.target.value})}/></label>
          </div>
          <label className="block font-semibold">Situação dos meses
            <select className={campo} value={p.tipo} onChange={e=>editar(i,{tipo:e.target.value})}>
              <option value="valido">Válidos para carência</option>
              <option value="pendente">Em atraso ou pendentes de análise</option>
              <option value="fora">Não contam para carência</option>
            </select>
          </label>
          {lista.length>1 && <button type="button" className="mt-4 cursor-pointer underline" onClick={()=>{limpar();definir(lista.filter((_,n)=>i!==n))}}>Remover período {i+1}</button>}
        </fieldset>)}
        <button type="button" className="cursor-pointer rounded border border-slate-400 px-4 py-3 font-semibold" onClick={()=>{limpar();definir([...lista,novo()])}}>+ Adicionar período</button>
        {erro && <p className="font-semibold text-red-800" role="alert">{erro}</p>}
        <button type="submit" className="w-full cursor-pointer rounded bg-[#10283b] px-4 py-4 font-semibold text-white hover:bg-[#21435c]">Calcular carência</button>
      </>}
      <div className="flex flex-wrap justify-between gap-3">
        <button type="button" className="cursor-pointer py-2 underline underline-offset-4" onClick={()=>iniciar(true)}>Exemplo de reingresso por incapacidade</button>
        <button type="button" className="cursor-pointer py-2 underline underline-offset-4" onClick={()=>iniciar(false)}>Limpar dados</button>
      </div>
    </form>
    <section id="resumo-carencia" tabIndex={-1} aria-live="polite" className="min-w-0 scroll-mt-6 space-y-4 border-t-4 border-[#bc9e65] bg-white p-6 shadow-sm lg:sticky lg:top-5">
      <h2 className="font-serif text-3xl">{beneficios[beneficio][0]}</h2>
      {dispensa ? <>
        <p className="text-xl font-semibold">{incapaz?"Possível dispensa de carência":"Sem carência mínima na regra atual"}</p>
        <p className="leading-7">{incapaz ? "Se a hipótese indicada for comprovada, a exigência de 12 meses pode ser dispensada. É preciso verificar a qualidade de segurado, a incapacidade e o enquadramento da causa. Confira a lista oficial abaixo." :
          beneficio==="pensao" ? "Ainda é preciso comprovar a dependência e a situação previdenciária da pessoa falecida. O número de contribuições pode influenciar a duração da pensão do cônjuge ou companheiro." :
          beneficio==="maternidade" ? "A dispensa vale para todas as categorias. Confira a qualidade de segurado e os documentos que comprovam o fato gerador." :
          "Confira a categoria coberta, a qualidade de segurado na data do acidente e a existência de sequela permanente que reduza a capacidade para o trabalho habitual."}</p>
      </> : r ? <>
        <p className="text-2xl font-semibold">{r.faltam ? (r.faltam===1?"Falta ":"Faltam ")+meses(r.faltam) : "Carência atingida na simulação"}</p>
        <dl className="divide-y divide-stone-200">
          {[["Carência exigida",meta],["Meses válidos informados",r.validos],...(reingresso?[["Antes do reingresso",r.anteriores],["Desde o reingresso",r.atuais],["Mínimo após reingresso",r.minimo]]:[]),["Considerados agora",r.considerados],["Pendentes de análise",r.pendentes],["Fora da carência",r.excluidos],["Repetições removidas",r.repetidos]].map(([k,v])=><div key={k} className="flex justify-between gap-3 py-2"><dt>{k}</dt><dd className="font-semibold">{v}</dd></div>)}
        </dl>
        {reingresso && <p className="bg-[#f5f0e6] p-4 leading-7">{r.liberar ? "Para aproveitar os meses anteriores, ainda é preciso completar "+meses(r.liberar)+" após a nova filiação. A estimativa acima já considera o aproveitamento quando o mínimo for alcançado." : "O mínimo após o reingresso foi atingido. Os meses válidos anteriores entraram no total."}</p>}
        {r.pendentes>0 && <p>Os meses pendentes ficaram fora da conta até a conferência dos comprovantes.</p>}
        <p className="text-sm leading-6">Se um mês aparece em mais de uma situação, prevalece o vínculo válido. O resultado depende da classificação informada e não confirma o direito ao benefício.</p>
      </> : <>
        <p className="text-4xl font-semibold">{meses(meta)}</p>
        <p className="leading-7">Carência da regra geral. {reingresso?"Para aproveitar meses anteriores, o mínimo após o reingresso é de "+meses(meta/2)+". ":""}Informe os períodos ao lado ou use o exemplo para testar.</p>
      </>}
    </section>
  </div>;
}
