"use client";

import { useState } from "react";
import { ContatoWhatsApp } from "@/components/contato-whatsapp";

const opcoes = [
  ["Online", "De qualquer lugar do Brasil", "M3 4h18v12H3z M8 20h8 M12 16v4"],
  ["Presencial", "São João da Boa Vista (SP)", "M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0 M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0"]
];

export default function Agendamento() {
  const [modo, selecionar] = useState("");
  const mensagem = "Olá! Gostaria de agendar um atendimento" + (modo ? " " + modo.toLowerCase() : "") + ". Quais horários estão disponíveis?";
  return <section className="min-w-0 rounded-2xl border-t-4 border-[#bc9e65] bg-white p-5 text-[#10283b] shadow-xl sm:p-8">
    <fieldset>
      <legend className="mb-5 font-serif text-2xl sm:text-3xl">Como prefere ser atendido?</legend>
      <div className="grid gap-3 sm:grid-cols-2">
        {opcoes.map(([nome,local,icone])=><label key={nome} className="flex cursor-pointer items-start gap-3 rounded-xl border border-stone-300 p-4 hover:border-[#a58449] has-checked:border-[#927238] has-checked:bg-[#faf6ec] focus-within:ring-2 focus-within:ring-blue-700 sm:flex-col">
          <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6 shrink-0 text-[#856323]" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round"><path d={icone}/></svg>
          <span className="flex w-full flex-1 items-start justify-between gap-2">
            <span><strong className="block">{nome}</strong><span className="mt-1 block text-sm text-slate-600">{local}</span></span>
            <input className="mt-1 size-4 shrink-0 accent-[#10283b]" name="modalidade" type="radio" checked={modo===nome} value={nome} onChange={()=>selecionar(nome)} />
          </span>
        </label>)}
      </div>
    </fieldset>
    <p className="mb-2 mt-6 text-sm font-semibold">Sua mensagem no WhatsApp</p>
    <p aria-live="polite" className="rounded-xl bg-[#f4f5f5] p-4 leading-6 text-slate-700">{mensagem}</p>
    <ContatoWhatsApp mensagem={mensagem} target="_blank" rel="noopener noreferrer" className="mt-5 flex min-h-14 items-center justify-center gap-3 rounded-xl bg-emerald-800 px-4 py-3 text-center font-semibold text-white hover:bg-emerald-900">Abrir WhatsApp <span aria-hidden="true">↗</span></ContatoWhatsApp>
    <p className="mt-3 text-center text-sm text-slate-600">Você pode editar a mensagem antes de enviar.</p>
  </section>;
}
