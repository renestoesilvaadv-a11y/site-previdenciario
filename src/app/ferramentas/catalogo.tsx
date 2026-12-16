"use client";

import Link from "next/link";
import { useState } from "react";

export type Recurso = [tema:string, tipo:string, titulo:string, texto:string, href:string, termos:string];
const simbolos: Record<string,string> = {
  Calculadora: "M5 2h14v20H5z M8 6h8v3H8z M8 13h.5m3.3 0h.5m3.2 0h.5 M8 17h.5m3.3 0h.5m3.2 0h.5",
  Simulador: "M3 4v16h18 M6 15l5-6 4 3 6-8 M16 4h5v5",
  Documentos: "M5 3h14v18H5z M8 9l1.5 1.5L12 7m2 2h2 M8 15l1.5 1.5L12 13m2 2h2",
  Triagem: "M12 22a10 10 0 1 1 0-20 10 10 0 1 1 0 20 M16 8l-2 6-6 2 2-6z"
};
const normal = (s:string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g," ").trim();

export default function Catalogo({recursos}:{recursos:Recurso[]}) {
  const [filtro, filtrar] = useState("Todas");
  const [busca, buscar] = useState("");
  const [copia, informar] = useState("");
  const termos = normal(busca).split(" ");
  const triagem: Recurso = ["Orientação","Triagem","Qual benefício posso solicitar?","Veja critérios gerais e documentos em duas perguntas.","/triagem","INSS"];
  const lista = normal(busca) ? [triagem,...recursos] : recursos;
  const encontrados = lista.filter(([tema,tipo,...resto]) => {
    const indice = normal([tema,tipo,...resto].join(" "));
    return (filtro==="Todas" || filtro===tipo || filtro===tema) && termos.every(t=>indice.includes(t));
  });
  async function copiar() {
    const url = window.location.origin + "/ferramentas";
    try { await navigator.clipboard.writeText(url); informar("Link copiado"); }
    catch { informar("Copie este endereço — " + url); }
  }
  return <section aria-label="Catálogo de ferramentas">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <h2 className="font-serif text-3xl">Encontre uma ferramenta</h2>
      <button onClick={copiar} className="flex cursor-pointer items-center gap-2 py-2 font-semibold text-[#74521c] hover:underline">
        <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M10 14l4-4m-6 1-3 3a4 4 0 0 0 6 6l3-3m2-4 3-3a4 4 0 0 0-6-6l-3 3"/></svg>
        Copiar link da central
      </button>
    </div>
    <p role="status" className="break-words text-sm text-teal-800">{copia}</p>
    <label className="mt-5 flex items-center gap-3 rounded-xl border border-stone-400 bg-white px-4 focus-within:ring-2 focus-within:ring-[#93733e]">
      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>
      <input type="search" autoComplete="off" className="min-w-0 flex-1 py-4 outline-none" aria-label="Buscar ferramenta ou benefício" placeholder="Buscar por benefício ou assunto" value={busca} onChange={e=>buscar(e.target.value)} />
    </label>
    <div role="group" aria-label="Filtrar ferramentas" className="my-5 flex flex-wrap gap-2">
      {["Todas","Calculadoras","Simuladores","Documentos","Aposentadoria","BPC/LOAS","Acidente","Contribuições"].map(nome=>{
        const chave = nome==="Calculadoras" ? "Calculadora" : nome==="Simuladores" ? "Simulador" : nome;
        return <button key={nome} aria-pressed={filtro===chave} onClick={()=>filtrar(chave)} className="min-h-11 cursor-pointer rounded-full border border-stone-300 px-4 text-sm font-medium hover:border-[#93733e] aria-pressed:border-[#10283b] aria-pressed:bg-[#10283b] aria-pressed:text-white">{nome}</button>;
      })}
    </div>
    <div className="mb-4 flex items-center justify-between gap-3 text-sm">
      <p role="status">{encontrados.length} {encontrados.length===1 ? "resultado" : "resultados"}</p>
      {(busca || filtro!=="Todas") && <button onClick={()=>{filtrar("Todas");buscar("")}} className="cursor-pointer py-2 font-semibold underline">Limpar filtros</button>}
    </div>
    {!encontrados.length && <p className="rounded-xl border border-stone-300 bg-white p-6">Tente outro termo, limpe os filtros ou <Link href="/triagem" className="underline">comece pela triagem</Link>.</p>}
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {encontrados.map(([,tipo,titulo,texto,href])=>
        <Link key={href} href={href} prefetch={false} className="group flex flex-col rounded-xl border border-stone-200 bg-white p-6 shadow-sm transition hover:border-[#bc9e65] hover:shadow-md focus-visible:outline-2">
          <div className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-wider text-[#785721]">
            <svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" className="size-10 shrink-0 rounded-lg bg-[#f7f1e4] p-2"><path d={simbolos[tipo]}/></svg>
            {tipo}
          </div>
          <h3 className="font-serif text-2xl leading-tight">{titulo}</h3>
          <p className="mb-5 mt-2 grow leading-6 text-slate-600">{texto}</p>
          <div className="flex items-center justify-between border-t border-stone-200 pt-4 text-sm font-semibold group-hover:underline">{tipo==="Documentos" ? "Abrir lista" : "Abrir " + tipo.toLowerCase()}<span aria-hidden="true" className="text-xl text-[#785721]">→</span></div>
        </Link>)}
    </div>
  </section>;
}
