"use client";

import { useState } from "react";
import { calcular, centavos, gastos, limite, minimo, pessoa, type Pessoa } from "./calculo";

const moeda = new Intl.NumberFormat("pt-BR",{style:"currency",currency:"BRL"});
const reais = (valor: number) => moeda.format(valor/100);
const campos = [
  ["renda","Renda bruta que entra no cálculo"],
  ["previdencia","Um benefício previdenciário, se houver"],
  ["isenta","Estágio supervisionado, aprendizagem ou verba de barragem"],
] as const;

export default function Simulador() {
  const [grupo, definir] = useState<Pessoa[]>([pessoa()]);
  const [despesas, marcar] = useState<number[]>([]);
  const [pronto, mostrar] = useState(false);
  function alterar(i: number, dados: Partial<Pessoa>) {
    mostrar(false);
    definir(grupo.map((p,n)=>n===i ? {...p,...dados} : p));
  }
  function iniciar(exemplo: boolean) {
    definir(exemplo ? [{...pessoa(),renda:"0"},{...pessoa(),renda:"800",previdencia:"1.621,00",especial:true}] : [pessoa()]);
    marcar([]);
    mostrar(false);
  }
  const r = calcular(grupo,despesas);
  const valido = Number.isFinite(r.bruta);
  const total = limite*grupo.length;
  const botao = "cursor-pointer rounded border border-slate-400 bg-white px-4 py-3 font-semibold hover:bg-stone-100";
  return <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_23rem]">
    <form className="min-w-0" autoComplete="off" onSubmit={e=>{
      e.preventDefault();
      if (!valido) return;
      mostrar(true);
      requestAnimationFrame(()=>document.getElementById("resultado-bpc")?.focus());
    }}>
      <h2 className="font-serif text-3xl">1. Quem faz parte da família?</h2>
      <p className="mt-3 leading-7">Inclua quem pede o BPC e, se morarem na mesma casa, cônjuge ou companheiro, pais, padrasto ou madrasta na ausência do respectivo genitor, irmãos, filhos e enteados solteiros e menores sob tutela. Inclua também quem não tem renda.</p>
      <details className="mt-3 leading-7">
        <summary className="cursor-pointer font-semibold underline underline-offset-4">Quem fica fora da contagem?</summary>
        <p className="mt-2">Avós, tios, primos e outros moradores não entram apenas por morar juntos. Para irmãos, filhos e enteados, deixe fora quem é casado, vive em união estável, é divorciado, separado de fato ou viúvo. Acolhimento institucional e representação legal merecem conferência específica.</p>
      </details>
      <div className="my-5 flex flex-wrap gap-3">
        <button type="button" className={botao} onClick={()=>iniciar(true)}>Usar exemplo fictício</button>
        <button type="button" className="cursor-pointer p-2 underline underline-offset-4" onClick={()=>iniciar(false)}>Limpar tudo</button>
      </div>
      <h2 className="font-serif text-3xl">2. Quanto cada pessoa recebe?</h2>
      <p className="my-4 leading-7">Informe os valores mensais em reais, sem repetir rendas. No primeiro campo, some salários brutos, bicos, pensão alimentícia, aluguéis, Bolsa Família e outras rendas comuns. Digite 0 se não houver. Os demais campos são opcionais.</p>
      <p className="mb-5 text-sm leading-6">Separe no campo previdenciário apenas um benefício do titular que possa ser excluído. Se houver mais, some os demais à renda comum. Em caso de dúvida sobre qual indicar, confira com a equipe. Verbas de barragem abrangem apenas auxílio financeiro temporário ou indenização por danos decorrentes de rompimento ou colapso de barragem.</p>
      {grupo.map((p,i)=><fieldset key={i} className="mb-5 min-w-0 rounded border border-stone-300 bg-white px-5 pb-5">
        <legend className="rounded bg-[#10283b] px-3 py-1.5 font-semibold text-white">{i===0 ? "Pessoa que solicita o BPC" : "Familiar "+i}</legend>
        {i>0 && <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <label className="flex items-center gap-3"><input type="checkbox" className="size-5 shrink-0" checked={p.bpc} onChange={e=>alterar(i,{bpc:e.target.checked,previdencia:"",especial:false})}/>Recebe outro BPC ({reais(minimo)})</label>
          <button type="button" className="cursor-pointer py-2 underline" onClick={()=>{mostrar(false);definir(grupo.filter((_,n)=>n!==i))}}>Remover familiar {i}</button>
        </div>}
        {campos.map(([campo,rotulo])=>{
          if (campo==="previdencia" && p.bpc) return null;
          const erro = !Number.isFinite(centavos(p[campo])) || (campo==="renda" && p.renda!=="" && !p.renda.trim());
          return <div key={campo} className="mt-4">
            <label className="block font-medium">{rotulo}
              <input type="text" inputMode="decimal" maxLength={18} required={campo==="renda"} pattern={campo==="renda" ? ".*\\S.*" : undefined} placeholder="0,00" aria-invalid={erro} value={p[campo]} onChange={e=>alterar(i,{[campo]:e.target.value})} className="mt-1 block min-h-11 w-full rounded border border-slate-400 px-3 py-2 font-normal aria-invalid:border-red-700"/>
            </label>
            {erro && <p className="mt-1 text-sm text-red-800">Informe um valor positivo ou zero, como 1.200,50.</p>}
            {campo==="previdencia" && i>0 && <>
              <label className="mt-3 flex items-start gap-3"><input type="checkbox" className="mt-1 size-5 shrink-0" checked={p.especial} onChange={e=>alterar(i,{especial:e.target.checked})}/>Este familiar tem 65 anos ou mais ou é pessoa com deficiência.</label>
              {p.especial && centavos(p.previdencia)>minimo && <p className="mt-2 text-sm font-semibold">Acima de um salário mínimo, o valor integral entra na conta.</p>}
            </>}
          </div>;
        })}
      </fieldset>)}
      <button type="button" className={botao} onClick={()=>{mostrar(false);definir([...grupo,pessoa()])}}>+ Adicionar familiar</button>
      <h2 className="mt-9 font-serif text-3xl">3. Há despesas dedutíveis?</h2>
      <p className="mt-3 leading-7">Marque somente gastos contínuos e necessários de quem pede o BPC, com necessidade e indisponibilidade pelo SUS ou SUAS comprovadas. Para saúde, reúna documentação médica e prova da negativa ou falta de oferta gratuita. Para Centro-Dia, comprove a necessidade do serviço e a falta de atendimento.</p>
      <div className="my-4 divide-y divide-stone-200 rounded bg-white px-5">
        {gastos.map(([nome,v],i)=><label key={nome} className="flex cursor-pointer items-center gap-3 py-4">
          <input type="checkbox" className="size-5 shrink-0" checked={despesas.includes(i)} onChange={()=>{mostrar(false);marcar(despesas.includes(i)?despesas.filter(n=>n!==i):[...despesas,i])}}/>
          <span className="flex-1">{nome}</span><span>{reais(v)}</span>
        </label>)}
      </div>
      <p className="text-sm leading-6">Cada categoria usa uma vez o valor padrão do Anexo I atualizado. Gastos superiores exigem análise dos recibos dos 12 meses anteriores ou desde o nascimento, para menores de um ano.</p>
      <button type="submit" disabled={!valido} className="mt-6 w-full cursor-pointer rounded bg-[#10283b] px-5 py-4 text-lg font-semibold text-white disabled:opacity-50">Calcular renda por pessoa</button>
    </form>
    <aside id="resultado-bpc" tabIndex={-1} aria-live="polite" className="scroll-mt-6 border-t-4 border-[#bc9e65] bg-white p-6 shadow-sm lg:sticky lg:top-5">
      <h2 className="font-serif text-3xl">{pronto ? "Renda por pessoa" : "Referência de 2026"}</h2>
      <p className="mt-3 text-4xl font-semibold">{reais(pronto ? r.media : limite)}</p>
      {pronto ? <>
        <p className="mt-3 font-semibold">{r.dentro ? "Dentro da referência de renda" : "Acima da referência de renda"} de {reais(limite)} por pessoa.</p>
        <dl className="my-5 divide-y divide-stone-200">
          {[["Pessoas",grupo.length],["Renda bruta",reais(r.bruta)],["Rendas excluídas",reais(r.excluida)],["Despesas abatidas",reais(r.deducao)],["Renda considerada",reais(r.liquida)],["Limite do grupo",reais(total)]].map(([k,v])=><div key={k} className="flex flex-wrap justify-between gap-2 py-2"><dt>{k}</dt><dd className="font-semibold">{v}</dd></div>)}
        </dl>
        <p className="text-sm leading-6">A comparação usa o total do grupo antes do arredondamento da média. O desconto é limitado à renda disponível. A estimativa não decide a concessão do BPC.</p>
      </> : <p className="mt-3 leading-7">Por pessoa ao mês, equivalente a ¼ do salário mínimo de {reais(minimo)}. Preencha a renda de cada pessoa e clique em calcular.</p>}
      <p className="mt-4 border-t border-stone-200 pt-4 text-sm leading-6">A conta exclui outro BPC, estágio supervisionado, aprendizagem e verbas de barragem indicadas. Para cada familiar de 65 anos ou mais ou com deficiência, pode excluir um benefício previdenciário de até um mínimo, conforme orientação do MDS.</p>
    </aside>
  </div>;
}
