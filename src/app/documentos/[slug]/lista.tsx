"use client";

import Link from "next/link";
import { useState } from "react";
import { Container } from "@/components/layout/container";
import { gerarPdf } from "./pdf";
import type { listas } from "../listas";

export default function Lista({lista}: {lista: (typeof listas)[number]}) {
  const [marcados, definir] = useState<number[]>([]);
  const [aviso, avisar] = useState("");
  const {titulo,slug,itens,fonte} = lista;
  const link = "https://www.silvafirmadeadvocacia.com.br/documentos/"+slug;
  async function copiar() {
    try {
      await navigator.clipboard.writeText(link);
      avisar("Link copiado.");
    } catch {
      avisar("Copie o endereço da página na barra do navegador.");
    }
  }
  function baixar() {
    const pdf = gerarPdf(titulo,itens,marcados,slug);
    const a = document.createElement("a");
    const url = URL.createObjectURL(new Blob([pdf], {type:"application/pdf"}));
    a.href = url;
    a.download = "documentos-"+slug+".pdf";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url),60000);
  }
  const botao = "cursor-pointer min-h-11 rounded border border-slate-400 px-4 py-2 text-center font-semibold hover:bg-stone-100";
  return <main className="bg-[#faf8f3] text-[#10283b] print:bg-white print:text-black">
    <style>{'@media print {body > a.fixed {display:none!important} @page {size:A4;margin:15mm}}'}</style>
    <Container className="py-10 print:p-0">
      <Link href="/documentos" className="underline underline-offset-4 print:hidden">← Central de Documentos</Link>
      <p className="hidden print:block">Silva Firma de Advocacia · Documentos</p>
      <h1 className="mt-6 font-serif text-4xl sm:text-5xl print:text-3xl">{titulo}</h1>
      <p className="mt-3 text-lg print:text-base">{lista.resumo}</p>
      <div className="mt-8 grid items-start gap-8 lg:grid-cols-[1fr_22rem] print:mt-4 print:block">
        <section className="border-t-4 border-[#bc9e65] bg-white px-5 py-3 shadow-sm sm:px-7 print:p-0 print:shadow-none">
          <div className="flex flex-wrap items-center justify-between gap-3 py-3">
            <p role="status" className="font-semibold">{marcados.length} de {itens.length} itens marcados</p>
            <button onClick={() => definir([])} disabled={!marcados.length} className="cursor-pointer py-2 underline disabled:text-slate-500 print:hidden">Limpar marcações</button>
          </div>
          {itens.map((texto,i) => <label key={texto} className="flex cursor-pointer items-start gap-4 border-t border-stone-200 py-4 leading-7 print:py-2 print:text-sm">
            <input className="mt-1 size-5 shrink-0 accent-[#10283b] print:hidden" type="checkbox" checked={marcados.includes(i)}
              onChange={() => definir(atuais => atuais.includes(i) ? atuais.filter(n => n !== i) : [...atuais,i])} />
            <span className="hidden print:inline">{marcados.includes(i) ? "[X]" : "[  ]"}</span>
            <span>{texto}</span>
          </label>)}
        </section>
        <aside className="grid gap-3 bg-white p-6 shadow-sm lg:sticky lg:top-6 print:hidden">
          <h2 className="font-serif text-2xl">Guardar ou compartilhar</h2>
          <p className="mb-2 text-sm leading-6">As marcações ficam nesta página até você sair. Baixe o PDF para guardar seu progresso. O link abre uma lista em branco.</p>
          <button onClick={baixar} className="min-h-12 cursor-pointer rounded bg-[#10283b] px-4 py-3 font-semibold text-white hover:bg-[#21435c]">Baixar PDF</button>
          <button className={botao} onClick={() => window.print()}>Imprimir lista</button>
          <button className={botao} onClick={copiar}>Copiar link</button>
          <a className={botao} href={"https://wa.me/?text="+encodeURIComponent("Documentos para "+titulo+"\n"+link)} target="_blank" rel="noopener noreferrer">Compartilhar no WhatsApp</a>
          <p role="status" className="text-sm">{aviso}</p>
        </aside>
      </div>
      <p className="mt-6 max-w-3xl leading-7 print:text-sm">Lista orientativa para a primeira conversa. Alguns itens podem não se aplicar ao seu caso. Confira as exigências no Meu INSS e nunca compartilhe senhas ou códigos de acesso.</p>
      <p className="mt-3 text-sm">15/12/2026 · <a href={fonte} className="underline underline-offset-4">Consultar orientações oficiais do INSS</a></p>
      <p className="mt-4 hidden text-sm print:block">{link}</p>
    </Container>
  </main>;
}
