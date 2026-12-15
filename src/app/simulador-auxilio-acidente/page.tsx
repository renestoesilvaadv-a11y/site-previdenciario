import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import Simulador from "./simulador";

export const metadata = {
  title: "Simulador de auxílio-acidente e atrasados | Silva Firma de Advocacia",
  description: "Estime o valor mensal do auxílio-acidente do INSS e consulte a evolução anual das parcelas e do 13º proporcional.",
};

export default function Pagina() {
  return <>
    <Header />
    <main className="bg-[#faf8f3] text-[#10283b]">
      <section className="border-b-4 border-[#bc9e65] bg-[#091e30] text-white">
        <Container className="py-12">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#edca89]">INSS · Dezembro de 2026</p>
          <h1 className="mt-4 font-serif text-4xl tracking-tight sm:text-6xl">Simulador de auxílio-acidente</h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-stone-200">Estime a parcela mensal e, se souber a data de início, veja como os possíveis atrasados se distribuem por ano. Os dados ficam no seu navegador.</p>
        </Container>
      </section>
      <Container className="py-10">
        <Simulador />
        <div className="mt-10 grid gap-10 border-t border-[#bc9e65] pt-8 md:grid-cols-2">
          <div className="space-y-4 leading-7">
            <h2 className="font-serif text-3xl">Como ler a simulação</h2>
            <p>Na regra geral, a parcela inicial corresponde a 50% do salário de benefício. Se houve auxílio por incapacidade temporária pela mesma lesão, o início considerado é o dia seguinte ao encerramento. Sem benefício anterior, confirme o termo inicial antes de calcular. A data do acidente, por si só, não define o início.</p>
            <p>O cálculo pressupõe direito contínuo, sem aposentadoria, suspensões, pagamentos anteriores ou compensações. Se o auxílio por incapacidade foi reaberto pela mesma causa, o período precisa ser revisto.</p>
            <p>O limite de 60 competências é um recorte para simulação. A prescrição de cinco anos depende dos marcos do caso, inclusive requerimento e ação judicial. O resultado não determina o direito nem o crédito a receber.</p>
            <details>
              <summary className="cursor-pointer font-semibold underline underline-offset-4">Critérios de cálculo e referências</summary>
              <div className="mt-4 space-y-3">
                <p>O primeiro mês usa a convenção de 30 dias, sem parcela diária para o dia 31. Para o 13º, cada mês com pelo menos 15 dias conta 1/12, incluindo o dia 31 e considerando fevereiro com 30 dias. O abono proporcional pode ainda não ter vencido.</p>
                <p>Reajustes em janeiro conforme o mês de início no primeiro reajuste e o índice integral nos seguintes. Foram usados os anexos I das Portarias Interministeriais 12/2022, 26/2023, 2/2024, 6/2025 e 13/2026. Arredondamento em centavos por parcela.</p>
                <div className="grid gap-3 underline underline-offset-4">
                  <a href="https://www.planalto.gov.br/ccivil_03/leis/l8213cons.htm#art86">Lei 8.213/1991 · Art. 86</a>
                  <a href="https://processo.stj.jus.br/repetitivos/temas_repetitivos/pesquisa.jsp?cod_tema_final=862&cod_tema_inicial=862&novaConsulta=true&tipo_pesquisa=T">STJ · Tema 862</a>
                  <a href="https://portalin.inss.gov.br/portaria992">INSS · Portaria 992, arts. 161 e 162</a>
                </div>
              </div>
            </details>
          </div>
          <div>
            <h2 className="font-serif text-3xl">Como conferir os dados</h2>
            <p className="mt-4 leading-7">Separe a carta de concessão, a memória de cálculo e o comunicado de cessação. Se tiver apenas o valor depositado na conta, confira a base com a equipe antes de simular.</p>
            <div className="mt-6 grid gap-4 font-medium underline underline-offset-4">
              <Link href="/artigos/como-ler-carta-de-concessao-do-inss">Como ler a carta de concessão</Link>
              <Link href="/auxilio-acidente#guia">Montar minha lista de documentos</Link>
              <Link href="/auxilio-acidente">Entender os requisitos do auxílio-acidente</Link>
              <Link href="/contato">Falar com o escritório</Link>
            </div>
          </div>
        </div>
      </Container>
    </main>
    <Footer />
  </>;
}
