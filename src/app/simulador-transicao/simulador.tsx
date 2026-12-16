"use client";

import { useState } from "react";
import Link from "next/link";
import { comparar, duracao } from "./calculo";

const campo = "block mt-2 w-full min-w-0 rounded-lg border border-slate-400 bg-white p-3 text-base font-normal focus:outline-2 focus:outline-blue-800";
function Periodo({ id, titulo }: { id: string; titulo: string }) {
  return <fieldset className="grid grid-cols-2 gap-3">
    <legend className="mb-1 font-semibold">{titulo}</legend>
    {["Anos","Meses","Dias"].map((unidade,i) => <label key={unidade} className={i ? "text-sm" : "col-span-2 text-sm"}>{unidade}
      <input className={campo} type="number" name={id+i} min={0} max={[90,11,29][i]} required defaultValue={i ? 0 : undefined} inputMode="numeric" />
    </label>)}
  </fieldset>;
}

function data(m: number) {
  return String(m % 12 + 1).padStart(2,"0") + "/" + Math.floor(m/12);
}

export default function Simulador() {
  const [resultado, definir] = useState<{base:number; linhas:ReturnType<typeof comparar>; aviso:boolean; saldo:number} | null>(null);
  const [erro, alertar] = useState("");
  function limpar() { definir(null); alertar(""); }
  return <div className="grid items-start gap-8 lg:grid-cols-[2fr_3fr]">
    <form className="min-w-0 space-y-5 rounded-2xl border border-stone-300 bg-white p-5 sm:p-7" onChange={limpar} onReset={limpar} onSubmit={e => {
      e.preventDefault();
      limpar();
      const f = new FormData(e.currentTarget);
      const num = (k:string) => Number(f.get(k));
      const periodo = (k:string) => num(k+0)*12 + num(k+1) + num(k+2)/30;
      const hoje = new Date().toLocaleDateString("pt-BR",{timeZone:"America/Sao_Paulo"}).split("/").map(Number);
      const base = hoje[2]*12 + hoje[1]-1;
      const [ano,mes] = String(f.get("nascimento")).split("-").map(Number);
      const nasc = ano*12+mes-1, reforma = 2019*12+10;
      const antes = periodo("antes"), total = periodo("total"), car = num("carencia");
      const mulher = f.get("sexo")==="F";
      if (!ano || !mes || nasc >= reforma || base-nasc > 120*12 || antes > reforma-nasc || total > base-nasc || car > base-nasc+1) return alertar("Confira o nascimento e os períodos informados. Esta simulação é para quem já era filiado na reforma.");
      if (total < antes || total-antes > base-reforma+1) return alertar("O total atual deve incluir o tempo da reforma. Confira se o acréscimo cabe entre novembro de 2019 e hoje.");
      definir({base, linhas:comparar(mulher,nasc,antes,total,car,base), aviso:antes >= (mulher ? 360 : 420), saldo:Math.max(0,180-car)});
    }}>
      <h2 className="font-serif text-2xl">Seu histórico no INSS</h2>
      <label className="block font-semibold">Sexo para aplicação da regra
        <select className={campo} required name="sexo" defaultValue=""><option value="">Selecione</option><option value="F">Mulher</option><option value="M">Homem</option></select>
      </label>
      <label className="block min-w-0 font-semibold">Mês e ano de nascimento<input className={campo} type="month" required name="nascimento" placeholder="AAAA-MM" pattern="[0-9]{4}-(0[1-9]|1[0-2])" /></label>
      <Periodo id="antes" titulo="Contribuição até 13/11/2019" />
      <Periodo id="total" titulo="Contribuição total até hoje, incluindo o período anterior" />
      <label className="block font-semibold">Meses válidos de carência até hoje<input className={campo} type="number" required name="carencia" min="0" inputMode="numeric" /></label>
      <p className="text-sm">Conte cada mês uma vez. <Link className="underline" target="_blank" href="/calculadora-carencia">Conferir carência em outra aba</Link></p>
      <label className="flex items-start gap-3"><input className="mt-1 size-5 shrink-0" type="checkbox" required />Já tinha filiação ao INSS até 13/11/2019.</label>
      {erro && <p role="alert" className="text-red-800">{erro}</p>}
      <button className="w-full cursor-pointer rounded-xl bg-[#10283b] p-4 font-semibold text-white hover:bg-slate-700">Comparar regras</button>
      <button type="reset" className="w-full cursor-pointer underline">Limpar dados</button>
    </form>
    <section aria-live="polite" className="space-y-5">
      {resultado ? <>
        <div className="rounded-2xl bg-[#10283b] p-6 text-white">
          <p className="text-sm uppercase tracking-widest text-[#edca89]">Primeira previsão entre as regras simuladas</p>
          <h2 className="my-3 font-serif text-4xl">{data(resultado.base + (resultado.linhas[0].prazo ?? 0))}</h2>
          <p>{resultado.linhas.filter(r=>r.prazo===resultado.linhas[0].prazo).map(r=>r.nome).join(" • ")}</p>
          <p className="mt-4 text-sm">Base em {data(resultado.base)} · {resultado.saldo ? "Carência restante de " + duracao(resultado.saldo) : "Carência informada de pelo menos 180 meses"}. A data mais próxima pode ter valor de benefício menor.</p>
        </div>
        {resultado.aviso && <p className="rounded-lg bg-amber-100 p-4">Você já informou tempo suficiente para avaliar direito adquirido antes da reforma. Confira essa hipótese separadamente.</p>}
        {resultado.linhas.map(r=><article key={r.nome} className="rounded-xl border border-stone-300 bg-white p-5">
          <div className="flex flex-wrap justify-between gap-2"><h3 className="text-lg font-semibold">{r.nome}</h3><strong className="text-teal-800">{r.prazo===null ? "Sem projeção" : data(resultado.base+r.prazo)}</strong></div>
          {r.prazo!==null && <p className="my-1">{r.prazo ? "Prazo estimado de " + duracao(r.prazo) : "Requisitos estimados até o fim deste mês"}</p>}
          <p className="text-sm leading-6 text-slate-600">{r.detalhe}</p>
        </article>)}
        <Link href="/planejamento-previdenciario" className="block font-semibold underline">Como avaliar a melhor data para pedir a aposentadoria →</Link>
      </> : <div className="rounded-2xl bg-[#10283b] p-7 text-white">
        <h2 className="font-serif text-3xl text-[#edca89]">Quando posso me aposentar?</h2>
        <p className="my-4 leading-7">Veja lado a lado a data e o prazo estimados pelas regras de pontos, idade mínima progressiva, idade urbana e pedágios de 50% e 100%.</p>
        <p className="leading-7">Separe dois totais de contribuição. O primeiro mostra quanto faltava na reforma e determina os pedágios. O segundo inclui tudo que você acumulou até hoje.</p>
        <Link target="_blank" className="mt-5 block underline" href="/calculadora">Estimar tempo de contribuição em outra aba →</Link>
      </div>}
      <h2 className="font-serif text-2xl">Como interpretar as datas</h2>
      <p>A projeção supõe uma contribuição válida por mês a partir do próximo mês e carência de 180 meses. Os limites de pontos e idade mudam conforme o ano projetado. O cálculo usa meses completos de idade no fim do mês e aproxima dias de contribuição em frações de 30 dias.</p>
      <p>Use apenas períodos válidos para as regras simuladas. Contribuições reduzidas sem complementação podem exigir análise. A contagem oficial em dias pode mudar o mês previsto ou o enquadramento no pedágio. Confira o CNIS e a simulação no Meu INSS.</p>
    </section>
  </div>;
}
