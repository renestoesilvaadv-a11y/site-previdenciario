"use client";

import Link from "next/link";
import { useState } from "react";

type Artigo = {
  slug: string;
  titulo: string;
  tema: string;
  resumo: string;
  publicado: string;
  data: string;
  minutos: number;
  categorias: string[];
  indice: string;
};

export function Biblioteca({ artigos, categorias }: { artigos: Artigo[]; categorias: string[] }) {
  const [busca, buscar] = useState("");
  const [categoria, selecionar] = useState("");
  const [ordem, ordenar] = useState("recentes");
  const termos = busca.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").split(/[^a-z0-9]+/).filter(Boolean);
  const encontrados = artigos.filter(a =>
    (!categoria || a.categorias.includes(categoria)) && termos.every(t => a.indice.includes(t))
  ).sort((a,b) => ordem === "titulo" ? a.titulo.localeCompare(b.titulo, "pt-BR")
    : ordem === "antigos" ? a.publicado.localeCompare(b.publicado) : b.publicado.localeCompare(a.publicado));

  function limpar() {
    buscar("");
    selecionar("");
    ordenar("recentes");
  }

  return <>
    <div role="search" aria-label="Pesquisar na biblioteca" className="relative -mt-8 rounded-lg border border-stone-200 bg-white p-5 shadow-sm md:p-7">
      <div className="grid gap-4 md:grid-cols-[1fr_14rem]">
        <label className="min-w-0 font-semibold">Pesquisar artigos
          <span className="relative mt-2 block">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true" className="absolute top-3.5 left-4 size-5 text-slate-600"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>
            <input type="search" value={busca} onChange={e => buscar(e.target.value)} placeholder="Ex. CNIS, perícia, rural" className="h-12 w-full rounded border border-slate-400 pr-3 pl-11 font-normal placeholder:text-slate-500 focus:outline-2" />
          </span>
        </label>
        <label className="font-semibold">Ordenar por
          <select value={ordem} onChange={e => ordenar(e.target.value)} className="mt-2 block h-12 w-full rounded border border-slate-400 bg-white px-3 font-normal">
            <option value="recentes">Mais recentes</option>
            <option value="antigos">Mais antigos</option>
            <option value="titulo">Título de A a Z</option>
          </select>
        </label>
      </div>
      <fieldset className="mt-5">
        <legend className="mb-3 font-semibold">Filtrar por assunto</legend>
        <div className="flex flex-wrap gap-2">
          {["", ...categorias].map(c => <button key={c} type="button" aria-pressed={categoria === c} onClick={() => selecionar(c)}
            className="min-h-11 cursor-pointer rounded-full border border-stone-300 px-4 py-2 text-sm font-medium hover:border-[#927036] focus-visible:outline-offset-2 aria-pressed:border-[#10283b] aria-pressed:bg-[#10283b] aria-pressed:text-white">{c || "Todos"}</button>)}
        </div>
      </fieldset>
    </div>
    <div className="my-7 flex flex-wrap items-center justify-between gap-2">
      <p role="status" aria-atomic="true" className="text-lg font-medium">{encontrados.length === 1 ? "1 artigo encontrado" : encontrados.length + " artigos encontrados"}</p>
      <button type="button" onClick={limpar} disabled={!busca && !categoria && ordem === "recentes"} className="min-h-11 cursor-pointer underline underline-offset-4 disabled:cursor-default disabled:text-slate-500">Limpar filtros</button>
    </div>
    {encontrados.length === 0 && <div className="border-t border-[#bc9e65] py-8">
      <h2 className="font-serif text-3xl">Tente outro termo ou assunto</h2>
      <p className="mt-3">Use uma palavra mais curta ou selecione “Todos” para ampliar a pesquisa.</p>
    </div>}
    <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
      {encontrados.map(a => <Link key={a.slug} href={"/artigos/" + a.slug} prefetch={false} className="group flex flex-col border-t-2 border-[#b59a63] pt-5 focus-visible:outline-offset-4">
        <span className="text-xs font-semibold uppercase tracking-widest text-[#78551c]">{a.tema}</span>
        <h2 className="mt-3 font-serif text-3xl leading-tight group-hover:underline">{a.titulo}</h2>
        <p className="mt-3 flex-1 leading-7 text-slate-700">{a.resumo}</p>
        <p className="mt-5 mb-3 text-sm text-slate-600"><time dateTime={a.publicado}>{a.data}</time> · {a.minutos} min</p>
        <span className="font-semibold">Ler artigo <span aria-hidden="true">→</span></span>
      </Link>)}
    </div>
  </>;
}
