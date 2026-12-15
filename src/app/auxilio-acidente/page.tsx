import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Container } from "@/components/layout/container";
import { ContatoWhatsApp } from "@/components/contato-whatsapp";
import Guia from "./guia";

export const metadata = {
  title: "Auxílio-acidente do INSS | Guia de documentos | Silva Firma de Advocacia",
  description: "Entenda como uma sequela pode afetar o trabalho habitual. Organize documentos para a perícia com quatro perguntas, sem cadastro.",
};

const duvidas = [
  ["O acidente precisa ter ocorrido no trabalho?", "Não. Um acidente de trânsito, em casa ou no lazer também pode ser considerado. É preciso avaliar a cobertura na data do acidente e a redução permanente da capacidade para a atividade habitual."],
  ["Quem pode receber?", "O benefício é destinado a empregados, inclusive domésticos, trabalhadores avulsos e segurados especiais. Não há carência mínima. Se você estava sem emprego, é importante conferir a manutenção da qualidade de segurado e o vínculo anterior."],
  ["Posso continuar trabalhando?", "Sim. O auxílio-acidente tem natureza indenizatória e pode ser recebido junto com o salário. Em regra, não se acumula com aposentadoria."],
  ["Como faço o pedido?", "Ligue para a Central 135 do INSS. Guarde o protocolo e acompanhe o andamento no Meu INSS, em Consultar Pedidos. Para a perícia, reúna identificação, CPF e documentos médicos que mostrem a redução da capacidade para o trabalho."],
];

export default function AuxilioAcidente() {
  return <>
    <div className="print:hidden"><Header /></div>
    <main className="bg-[#faf8f3] text-[#10283b]">
      <section className="bg-[#091e30] text-white print:hidden">
        <Container className="py-12 lg:py-20">
          <p className="text-sm font-semibold tracking-widest text-[#edca89]">INSS · AUXÍLIO-ACIDENTE</p>
          <h1 className="mt-5 max-w-4xl font-serif text-4xl leading-tight sm:text-6xl">Voltou ao trabalho com limitações depois de um acidente?</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8">Mesmo trabalhando, você pode ter dúvidas sobre o esforço extra para cumprir as mesmas tarefas. Entenda o que o INSS avalia e monte sua lista de documentos em quatro perguntas.</p>
          <div className="mt-7 flex flex-wrap items-center gap-6">
            <a href="#guia" className="rounded bg-[#e7c27d] px-5 py-3 font-semibold text-[#10283b] hover:bg-[#f1ce85]">Montar minha lista de documentos</a>
            <Link href="/simulador-auxilio-acidente" className="underline underline-offset-4">Simular valor e atrasados</Link>
            <ContatoWhatsApp className="underline underline-offset-4">Contato pelo WhatsApp</ContatoWhatsApp>
          </div>
        </Container>
      </section>
      <Container className="grid items-start gap-10 py-12 lg:grid-cols-2 lg:gap-16 lg:py-16 print:block">
        <div className="space-y-5 text-lg leading-8 print:hidden">
          <h2 className="font-serif text-4xl leading-tight">O que mudou na sua rotina?</h2>
          <p>Depois que as lesões se estabilizam, a perícia avalia se ficou uma sequela permanente que reduziu a capacidade para o trabalho que você exercia na época do acidente.</p>
          <p>Imagine um pedreiro que fraturou o punho. Ele voltou à obra, mas precisa interromper o serviço várias vezes para conseguir segurar a colher de pedreiro. Descrever essa mudança ajuda a explicar o impacto da lesão.</p>
          <p className="border-l-2 border-[#bc9e65] pl-5">Pense em uma tarefa concreta. Como você a fazia antes? O que precisa adaptar hoje?</p>
        </div>
        <div><p className="hidden print:block">Silva Firma de Advocacia · Auxílio-acidente</p><Guia /></div>
      </Container>
      <section className="bg-white print:hidden">
        <Container className="py-12">
          <h2 className="mb-6 font-serif text-4xl">Dúvidas frequentes</h2>
          {duvidas.map(([pergunta,resposta]) => <details key={pergunta} className="border-t border-slate-200 py-5">
            <summary className="cursor-pointer text-lg font-semibold">{pergunta}</summary>
            <p className="mt-3 max-w-3xl leading-7">{resposta}</p>
          </details>)}
          <h2 className="mb-5 mt-10 font-serif text-3xl">Leituras complementares</h2>
          <div className="grid gap-4 underline underline-offset-4">
            <Link href="/artigos/auxilio-acidente-e-retorno-ao-trabalho">Voltei a trabalhar depois do acidente. O que vale observar?</Link>
            <Link href="/artigos/como-pedir-auxilio-acidente-no-inss">Como pedir auxílio-acidente pelo 135 e o que levar à perícia</Link>
            <a href="https://www.gov.br/pt-br/servicos/solicitar-auxilio-acidente">Orientações oficiais do INSS</a>
          </div>
          <p className="mt-8 text-sm">Conteúdo informativo de 15/12/2026. Atendimento em São João da Boa Vista (SP) e online em todo o Brasil.</p>
        </Container>
      </section>
    </main>
    <div className="print:hidden"><Footer /></div>
  </>;
}
