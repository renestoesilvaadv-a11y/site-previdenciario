"use client";

import { useRef, useState } from "react";
import { ContatoWhatsApp } from "@/components/contato-whatsapp";

const perguntas = [
  ["Como você trabalhava na época do acidente?", "Com carteira assinada, inclusive no trabalho doméstico", "Como trabalhador avulso ou segurado especial rural", "Por conta própria, como MEI ou contribuinte facultativo", "Estava sem trabalho ou tenho dúvida"],
  ["Em que fase está a recuperação?", "O quadro já se estabilizou", "Ainda estou em recuperação", "Não sei dizer"],
  ["O que mudou nas tarefas do trabalho da época?", "Preciso de mais esforço ou adaptação", "Não consigo mais realizar algumas tarefas", "Não percebi mudança", "Ainda não consegui avaliar"],
  ["Você recebeu algum comunicado do INSS sobre o acidente?", "Sim, sobre concessão ou encerramento de benefício", "Sim, meu pedido foi negado", "Não ou não tenho certeza"],
];

function documentos([v, fase, tarefa, inss]: number[]) {
  return [
    "Documento oficial com foto e CPF. Anote a data do acidente e a atividade que exercia.",
    ["Carteira de trabalho e extrato de contribuições (CNIS) para conferir o vínculo na data do acidente.",
    "Comprovantes do trabalho avulso ou da atividade rural e extrato do CNIS.",
    "CNIS e comprovantes de eventuais vínculos simultâneos. A contribuição exclusiva como individual, MEI ou facultativo não dá cobertura para esse benefício.",
    "CNIS, data da última contribuição e comprovantes do último vínculo para verificar se a cobertura se manteve."][v],
    ["Relatório médico sobre as sequelas permanentes, exames e registros da alta, se houver.",
    "Atestados atuais, exames e plano de tratamento. Se ainda não consegue trabalhar, vale esclarecer a diferença entre incapacidade temporária e sequela permanente.",
    "Prontuário e relatório médico sobre a evolução da lesão e a previsão de recuperação."][fase],
    ["Liste as tarefas que passaram a exigir mais esforço. Anote adaptações, pausas ou mudanças de ritmo.",
    "Descreva as tarefas que deixou de fazer e reúna registros de mudança de função, se houver.",
    "Confira se há alguma limitação documentada. A lesão, por si só, não demonstra redução da capacidade de trabalho.",
    "Leve uma descrição da função exercida e converse com o profissional de saúde sobre as limitações observadas."][tarefa],
    ["Carta de concessão ou de cessação e resultado da perícia anterior.",
    "Comunicado de indeferimento, data em que recebeu a decisão e cópia do processo administrativo.",
    "Se houve pedido anterior, consulte ‘Consultar Pedidos’ no Meu INSS e guarde o protocolo."][inss],
  ];
}

export default function Guia() {
  const [respostas, definir] = useState<number[]>([]);
  const titulo = useRef<HTMLHeadingElement>(null);
  const i = respostas.length;
  const fim = i === perguntas.length;
  function mudar(novas: number[]) {
    definir(novas);
    requestAnimationFrame(() => titulo.current?.focus());
  }
  return <section id="guia" className="scroll-mt-24 border-t-4 border-[#bc9e65] bg-white p-6 shadow-sm sm:p-9 print:shadow-none">
    <p className="text-sm font-bold tracking-widest text-[#755729]">{fim ? "GUIA CONCLUÍDO" : "PERGUNTA " + (i+1) + " DE " + perguntas.length}</p>
    <h2 ref={titulo} tabIndex={-1} className="mt-4 scroll-mt-24 font-serif text-3xl leading-tight outline-none" aria-live="polite">{fim ? "O que separar para a análise" : perguntas[i][0]}</h2>
    {fim ? <>
      <ul className="my-5 list-disc space-y-3 pl-5 leading-7">{documentos(respostas).map(d => <li key={d}>{d}</li>)}</ul>
      <p className="text-sm">Lista orientativa. O resultado não confirma nem exclui o direito ao benefício.</p>
      <div className="mt-6 flex flex-wrap items-center gap-5 print:hidden">
        <button className="cursor-pointer rounded bg-[#10283b] px-5 py-3 text-white" onClick={() => window.print()}>Imprimir ou salvar em PDF</button>
        <ContatoWhatsApp posicao="resultado" className="underline underline-offset-4">Conversar pelo WhatsApp</ContatoWhatsApp>
      </div>
    </> : <div className="my-5 grid gap-3">{perguntas[i].slice(1).map((opcao, n) =>
      <button key={opcao} className="cursor-pointer rounded border border-slate-300 px-4 py-3 text-left leading-6 hover:border-[#9a783f] hover:bg-[#faf8f3] focus-visible:outline-2" onClick={() => mudar([...respostas,n])}>{opcao}</button>
    )}</div>}
    {i > 0 && <div className="mt-6 flex gap-6 print:hidden"><button className="cursor-pointer underline" onClick={() => mudar(respostas.slice(0,-1))}>Voltar</button>
      {i > 1 && <button className="cursor-pointer underline" onClick={() => mudar([])}>Recomeçar</button>}</div>}
    <p className="mt-5 border-t border-slate-200 pt-4 text-sm leading-6 text-slate-600">As respostas ficam nesta página e não são enviadas ao escritório nem incluídas no WhatsApp.</p>
  </section>;
}
