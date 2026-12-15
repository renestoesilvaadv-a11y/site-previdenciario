"use client";

import { useState } from "react";
import { mesBR, meses, reais, simular } from "./calculo";

const campo = "mt-2 block min-h-12 w-full min-w-0 max-w-full rounded border border-slate-400 bg-white px-3 font-normal";
export default function Simulador() {
  const [base,setBase] = useState("");
  const [modo,setModo] = useState("mensal");
  const [data,setData] = useState("");
  const [fim,setFim] = useState("2026-11");
  const [resultado,setResultado] = useState<ReturnType<typeof simular>>();
  const [erro,setErro] = useState("");
  const d = resultado?.detalhe;
  function limpar() { setResultado(undefined); setErro(""); }
  function exemplo(usar:boolean) {
    limpar(); setBase(usar?"2.400,00":""); setModo(usar?"cessacao":"mensal");
    setData(usar?"2025-12-31":""); setFim("2026-11");
  }
  return <div className="grid items-start gap-7 lg:grid-cols-2">
    <form className="min-w-0 space-y-5" autoComplete="off" onChange={limpar} onSubmit={e=>{
      e.preventDefault();
      try {
        setResultado(simular(base,modo,data,fim)); setErro("");
        requestAnimationFrame(()=>document.getElementById("estimativa")?.focus());
      } catch (error) { setResultado(undefined); setErro(error instanceof Error ? error.message : "Confira os campos."); }
    }}>
      <h2 className="font-serif text-3xl">Dados para a estimativa</h2>
      <label className="block font-semibold">O que deseja calcular?
        <select className={campo} value={modo} onChange={e=>{setModo(e.target.value);setData("")}}>
          <option value="mensal">Somente o valor mensal inicial</option>
          <option value="cessacao">Atrasados após o auxílio-doença</option>
          <option value="inicio">Atrasados com início já definido</option>
        </select>
      </label>
      <label className="block font-semibold">Salário de benefício inicial (R$)
        <input className={campo} required inputMode="decimal" maxLength={18} placeholder="Ex. 2.400,00" value={base} onChange={e=>setBase(e.target.value)} aria-describedby="base-ajuda"/>
      </label>
      <p id="base-ajuda" className="text-sm leading-6 text-slate-700">Use o salário de benefício na data de início do auxílio-acidente. Se houve auxílio-doença pela mesma causa, use a base dele já reajustada até essa data. Evite usar o salário do emprego, o depósito mensal ou uma base atualizada até hoje.</p>
      {modo!=="mensal" && <>
        <label className="block font-semibold">{modo==="cessacao"?"Último dia do auxílio-doença pela mesma lesão":"Data de início do auxílio-acidente"}
          <input className={campo} type="date" required min={modo==="cessacao"?"2020-12-31":"2021-01-01"} max={modo==="cessacao"?"2026-11-29":"2026-11-30"} value={data} onChange={e=>setData(e.target.value)}/>
        </label>
        <p className="text-sm leading-6">{modo==="cessacao"?"A contagem começa no dia seguinte à cessação.":"Use a data de início já conferida no seu caso."} A ferramenta cobre inícios de janeiro de 2021 a novembro de 2026.</p>
        <label className="block font-semibold">Último mês completo a incluir
          <select className={campo} value={fim} onChange={e=>setFim(e.target.value)}>
            {[...meses].reverse().map(m=><option key={m} value={m}>{mesBR(m)}</option>)}
          </select>
        </label>
        <p className="text-sm leading-6">Se já recebe o benefício, escolha o mês anterior ao primeiro pagamento regular. Considere apenas um período contínuo sem pagamentos.</p>
      </>}
      {erro && <p role="alert" className="font-semibold text-red-800">{erro}</p>}
      <button className="w-full cursor-pointer rounded bg-[#10283b] px-5 py-4 font-semibold text-white hover:bg-[#21435c]" type="submit">Calcular estimativa</button>
      <div className="flex flex-wrap justify-between gap-4">
        <button type="button" className="cursor-pointer py-2 underline underline-offset-4" onClick={()=>exemplo(true)}>Usar exemplo fictício</button>
        <button type="button" className="cursor-pointer py-2 underline underline-offset-4" onClick={()=>exemplo(false)}>Limpar dados</button>
      </div>
    </form>
    <section id="estimativa" tabIndex={-1} aria-live="polite" className="min-w-0 scroll-mt-5 border-t-4 border-[#bc9e65] bg-white p-5 shadow-sm sm:p-8">
      <h2 className="font-serif text-3xl">{resultado?"Parcela mensal inicial":"Como funciona a estimativa"}</h2>
      {!resultado ? <p className="mt-4 leading-7">A regra geral usa metade do salário de benefício. Para estimar atrasados, selecione uma das opções com data. O resultado separa parcelas mensais, reajustes e 13º proporcional.</p> : <>
        <p className="mt-3 break-words text-4xl font-semibold">{reais(resultado.inicial)}</p>
        <p className="mt-2 text-sm">50% do salário de benefício informado.</p>
        {!d && <p className="mt-5 leading-7">Este valor é uma estimativa para a regra geral de 2026. Para ver os reajustes e possíveis atrasados, escolha uma opção com data e calcule novamente.</p>}
        {d && <div className="mt-6 space-y-4">
          <p>Início em {d.inicio.split("-").reverse().join("/")} · Até {mesBR(d.fim)}</p>
          {d.corte && <p className="rounded bg-amber-50 p-3">Foram somados apenas os últimos 60 meses, desde {mesBR(d.corte)}. O período anterior foi usado para os reajustes.</p>}
          <dl className="divide-y divide-stone-200 border-y border-stone-200">
            {[["Mensalidade em "+mesBR(d.fim),d.mensal],["Parcelas acumuladas",d.parcelas],["13º proporcional estimado",d.abono]].map(([nome,v])=><div key={nome} className="flex flex-wrap justify-between gap-2 py-3"><dt>{nome}</dt><dd className="font-medium">{reais(Number(v))}</dd></div>)}
          </dl>
          <div className="bg-[#f5f0e6] p-4"><p>Total bruto simulado com 13º</p><p className="mt-1 text-3xl font-semibold">{reais(d.parcelas+d.abono)}</p></div>
          <p className="text-sm leading-6">Até 60 meses, sem juros, correção monetária dos atrasados, compensações ou análise da prescrição. Inclui a fração acumulada do 13º, mesmo que ainda não vencida.</p>
          <details>
            <summary className="cursor-pointer py-2 font-semibold underline underline-offset-4">Ver cálculo por ano</summary>
            {d.linhas.map(l=><div key={l.ano} className="mt-3 border-t border-stone-200 pt-3 leading-7">
              <h3 className="font-semibold">{l.ano} · {l.meses} {l.meses===1?"mês":"meses"}</h3>
              <p>{l.taxa?"Reajuste de "+(l.taxa/100).toFixed(2).replace(".",",")+"%":"Valor inicial"} · {reais(l.mensal)} por mês</p>
              <p>Parcelas de {reais(l.parcelas)} no total e 13º de {reais(l.abono)} ({l.avos}/12).</p>
            </div>)}
          </details>
        </div>}
      </>}
    </section>
  </div>;
}
