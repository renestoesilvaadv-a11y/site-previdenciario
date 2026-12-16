"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ContatoWhatsApp } from "@/components/contato-whatsapp";
import { temas, fontes } from "./temas";

export default function Triagem() {
  const [caminho, setCaminho] = useState<number[]>([]);
  const titulo = useRef<HTMLHeadingElement>(null);
  const tema = temas[caminho[0]];
  const resultado = tema?.opcoes[caminho[1]];
  const opcoes = tema ? tema.opcoes.map(o => o[0]) : temas.map(t => t.nome);
  function mudar(proximo:number[]) {
    setCaminho(proximo);
    requestAnimationFrame(() => {
      titulo.current?.focus({preventScroll:true});
      titulo.current?.scrollIntoView({block:"start"});
    });
  }
  return <section className="mx-auto max-w-4xl rounded-2xl border border-stone-300 bg-white p-5 shadow-sm sm:p-9">
    <div className="flex items-center justify-between gap-3 text-sm font-semibold text-[#775822]">
      <span>{resultado ? "Orientação inicial" : "Pergunta " + (caminho.length+1) + " de 2"}</span>
      {tema && <button className="cursor-pointer py-2 underline" onClick={()=>mudar(caminho.slice(0,-1))}>← Voltar</button>}
    </div>
    <div aria-hidden="true" className="my-4 flex gap-2">{[0,1,2].map(i=><span key={i} className={"h-1 flex-1 rounded-full " + (i<=caminho.length ? "bg-[#aa8646]" : "bg-stone-200")} />)}</div>
    <h2 ref={titulo} tabIndex={-1} className="mb-6 scroll-mt-32 font-serif text-3xl outline-none sm:text-4xl">{resultado?.[1] ?? tema?.pergunta ?? "Qual situação mais se aproxima da sua?"}</h2>
    {!resultado ? <div className={"grid gap-3 " + (tema ? "" : "sm:grid-cols-2")}>
      {opcoes.map((o,i)=><button key={o} onClick={()=>mudar([...caminho,i])} className="flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-stone-300 p-5 text-left font-semibold hover:border-[#aa8646] hover:bg-[#faf8f3] focus-visible:outline-2 focus-visible:outline-blue-800">{o}<span aria-hidden="true" className="text-xl text-[#775822]">→</span></button>)}
    </div> : <div className="space-y-6 leading-7">
      <p>{resultado[2]}</p>
      <div className="rounded-xl bg-[#f8f6ef] p-5">
        <h3 className="mb-3 font-semibold">Documentos para começar</h3>
        <ul className="list-disc space-y-2 pl-5 marker:text-[#967335]">{resultado[3].map(d=><li key={d}>{d}</li>)}</ul>
      </div>
      <div className="flex flex-wrap items-center gap-5">
        <Link prefetch={false} className="rounded-xl bg-[#10283b] px-5 py-3 font-semibold text-white" href={resultado[4]}>{resultado[5]} →</Link>
        <a className="underline underline-offset-4" href={fontes[resultado[6]]} target="_blank" rel="noreferrer">Consultar fonte oficial ↗</a>
      </div>
      <div className="border-t border-stone-200 pt-5">
        <h3 className="font-semibold">Quer conversar sobre seu caso?</h3>
        <p className="my-2 text-sm">O WhatsApp abre com uma mensagem genérica. Suas respostas ficam fora da mensagem. Nunca compartilhe sua senha gov.br.</p>
        <ContatoWhatsApp posicao="resultado" target="_blank" rel="noreferrer" className="inline-block py-2 font-semibold text-emerald-800 underline underline-offset-4">Falar com o escritório pelo WhatsApp ↗</ContatoWhatsApp>
      </div>
    </div>}
    <div className="mt-6 flex flex-wrap justify-between gap-4 border-t border-stone-200 pt-5">
      {tema && <button className="cursor-pointer font-semibold underline" onClick={()=>mudar([])}>Recomeçar</button>}
      <Link href="/contato" className="underline">Minha situação é outra</Link>
    </div>
  </section>;
}
