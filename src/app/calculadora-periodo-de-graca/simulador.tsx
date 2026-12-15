"use client";

import { useState } from "react";
import { calcular, br, tipos, type Tipo } from "./calculo";

const campo="mt-2 block min-h-12 w-full min-w-0 max-w-full rounded border border-slate-400 bg-white px-3 font-normal";
const nomes=["Janeiro","Fevereiro","Março","Abril","Maio","Junho","Julho","Agosto","Setembro","Outubro","Novembro","Dezembro"];

export default function Simulador(){
  const [tipo,setTipo]=useState<Tipo>("trabalho");
  const [mes,setMes]=useState("");
  const [ano,setAno]=useState("");
  const [historico,setHistorico]=useState("nao");
  const [desemprego,setDesemprego]=useState(false);
  const [evento,setEvento]=useState("");
  const [r,setR]=useState<ReturnType<typeof calcular>>();
  const [erro,setErro]=useState("");
  const extra=tipo==="trabalho" || tipo==="beneficio" || tipo==="maternidade";
  const p=r?.principal;
  function limpar(){ setErro("");setR(undefined); }
  function iniciar(exemplo:boolean){
    limpar();setTipo("trabalho");setMes(exemplo?"12":"");setAno(exemplo?"2023":"");
    setHistorico(exemplo?"anterior":"nao");setDesemprego(exemplo);setEvento(exemplo?"2026-05-10":"");
  }
  function comparar(inicio:string,perda:string){
    if(!evento) return "";
    if(evento<inicio) return "A data indicada é anterior ao período simulado.";
    return evento<perda ? "A data está dentro do período de proteção estimado." : "A data é igual ou posterior à perda estimada.";
  }
  return <div className="grid items-start gap-8 lg:grid-cols-2">
    <form className="min-w-0 space-y-5" autoComplete="off" onChange={limpar} onSubmit={e=>{
      e.preventDefault();
      try{
        setR(calcular(tipo,ano+"-"+mes,historico,desemprego));
        setErro("");
        requestAnimationFrame(()=>document.getElementById("datas-graca")?.focus());
      }catch{setErro("Confira o mês e o ano de referência.");}
    }}>
      <h2 className="font-serif text-3xl">Qual foi a última situação?</h2>
      <label className="block font-semibold">Motivo da interrupção
        <select className={campo} value={tipo} onChange={e=>{setTipo(e.target.value as Tipo);setHistorico("nao");setDesemprego(false);setMes("");setAno("");}}>
          {(Object.keys(tipos) as Tipo[]).map(t=><option value={t} key={t}>{tipos[t][0]}</option>)}
        </select>
      </label>
      <fieldset className="min-w-0">
        <legend className="font-semibold">{tipos[tipo][1]}</legend>
        <div className="grid grid-cols-2 gap-3">
          <select aria-label="Mês de referência" required value={mes} onChange={e=>setMes(e.target.value)} className={campo}>
            <option value="">Mês</option>{nomes.map((n,i)=><option key={n} value={String(i+1).padStart(2,"0")}>{n}</option>)}
          </select>
          <select aria-label="Ano de referência" required value={ano} onChange={e=>setAno(e.target.value)} className={campo}>
            <option value="">Ano</option>{[2026,2025,2024,2023,2022,2021,2020].map(a=><option key={a}>{a}</option>)}
          </select>
        </div>
      </fieldset>
      {tipo==="trabalho" && <p className="text-sm leading-6">Use o mês em que o trabalho terminou. Receber a última parcela do seguro-desemprego não reinicia a contagem.</p>}
      {tipo==="facultativo" && <p className="text-sm leading-6">Escolha o mês a que a contribuição corresponde. Se trabalhou antes, confira também o prazo do vínculo obrigatório.</p>}
      {extra && <div className="space-y-4 border-y border-[#bc9e65] py-5">
        <h3 className="font-serif text-2xl">Possíveis prorrogações</h3>
        <label className="block font-semibold">Já completou mais de 120 contribuições mensais sem uma interrupção que causasse perda da qualidade?
          <select className={campo} value={historico} onChange={e=>setHistorico(e.target.value)}>
            <option value="nao">Não ou ainda não conferi</option>
            <option value="atual">Sim, no período atual</option>
            <option value="anterior">Sim, antes de uma perda e novo ingresso</option>
          </select>
        </label>
        <p className="text-sm leading-6">Mais de 120 significa pelo menos 121 meses. Uma pausa curta que mantenha a qualidade não zera a contagem. Confira o histórico no CNIS.</p>
        <label className="flex items-start gap-3 font-semibold">
          <input className="mt-1 size-5 shrink-0 accent-[#10283b]" type="checkbox" checked={desemprego} onChange={e=>setDesemprego(e.target.checked)}/>
          Simular mais 12 meses por desemprego involuntário comprovável
        </label>
        <p className="text-sm leading-6">Exemplos de prova incluem seguro-desemprego e registro no Sine. Outros meios são possíveis. Só a falta de anotações na carteira ou no CNIS é insuficiente. Para autônomos, confira a prova de cessação involuntária da atividade.</p>
      </div>}
      <label className="block font-semibold">Data que deseja comparar (opcional)
        <input className={campo} type="date" value={evento} onChange={e=>setEvento(e.target.value)} min="1900-01-01" max="2099-12-31"/>
      </label>
      <p className="text-sm leading-6">Por exemplo, a data de início da incapacidade ou do falecimento. O comparativo considera só a posição da data no calendário.</p>
      {erro && <p role="alert">{erro}</p>}
      <button type="submit" className="w-full cursor-pointer rounded bg-[#10283b] px-5 py-4 font-semibold text-white hover:bg-[#21435c]">Calcular período de graça</button>
      <div className="flex flex-wrap justify-between gap-3">
        <button type="button" className="cursor-pointer py-2 underline underline-offset-4" onClick={()=>iniciar(true)}>Usar exemplo fictício</button>
        <button type="button" className="cursor-pointer py-2 underline underline-offset-4" onClick={()=>iniciar(false)}>Limpar dados</button>
      </div>
    </form>
    <section id="datas-graca" tabIndex={-1} aria-live="polite" className="min-w-0 scroll-mt-5 space-y-4 border-t-4 border-[#bc9e65] bg-white p-6 shadow-sm sm:p-8">
      {r && p ? <>
        <h2 className="font-serif text-3xl">Perda estimada da qualidade de segurado</h2>
        <p className="text-4xl font-semibold">{br(p.perda)}</p>
        <p className="leading-7">Último dia estimado de proteção <strong>{br(p.ultimo)}</strong>.</p>
        {r.anterior && <p className="font-semibold">Cenário com a prorrogação reconhecida pelo STJ no Tema 1.352.</p>}
        {evento && <p className="bg-[#f5f0e6] p-4 leading-7"><strong>{br(evento)}</strong> · {comparar(p.inicio,p.perda)}</p>}
        <h3 className="font-serif text-2xl">Como chegamos à data</h3>
        <p>{r.base} meses de base{r.porTempo?" + 12 pelo histórico":""}{r.porDesemprego?" + 12 por desemprego":""}.</p>
        <dl className="divide-y divide-stone-200">
          {[["Início da contagem",br(p.inicio)],["Fim dos "+p.prazo+" meses",br(p.fim)],["Competência seguinte",br(p.competencia)],["Vencimento de referência",br(p.ultimo)]].map(([k,v])=><div className="flex flex-wrap justify-between gap-2 py-3" key={k}><dt>{k}</dt><dd className="font-semibold">{v}</dd></div>)}
        </dl>
        {p.prorrogado && <p className="text-sm leading-6">O dia 15 não é útil no calendário bancário considerado. O vencimento foi deslocado para o primeiro dia útil seguinte.</p>}
        {r.anterior && <div className="space-y-2 border-l-2 border-[#bc9e65] pl-4 leading-7">
          <h3 className="font-semibold">Se o INSS exigir nova contagem</h3>
          <p>Sem reaproveitar as contribuições anteriores à perda, o prazo seria de {r.anterior.prazo} meses, com perda em <strong>{br(r.anterior.perda)}</strong>. {comparar(p.inicio,r.anterior.perda)}</p>
          <p>A IN 128, art. 184, § 4º, prevê nova contagem. O Tema 1.352 do STJ reconhece a preservação da extensão já adquirida após reingresso. Confira o histórico e a decisão administrativa.</p>
        </div>}
        {r.simples && (!r.anterior || r.porDesemprego) && <p>Sem nenhuma prorrogação, a perda estimada seria em <strong>{br(r.simples.perda)}</strong>.</p>}
        <p className="text-sm leading-6">Estimativa sujeita à conferência do CNIS, das provas e dos feriados locais. Não use esta data isoladamente para decidir quando voltar a contribuir.</p>
      </> : <>
        <h2 className="font-serif text-3xl">Prazo básico</h2>
        <p className="text-4xl font-semibold">{tipos[tipo][2]} meses</p>
        <p className="leading-7">{extra?"Com as duas prorrogações, a simulação pode chegar a 36 meses. ":""}O fim do prazo em meses e a perda da qualidade ocorrem em datas diferentes. Preencha os campos para ver as duas.</p>
      </>}
    </section>
  </div>;
}
