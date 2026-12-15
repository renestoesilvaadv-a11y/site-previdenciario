import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Container } from "@/components/layout/container";
import Simulador from "./simulador";

export const metadata = {
  title: "Calculadora de período de graça do INSS | Silva Firma de Advocacia",
  description: "Estime a data de perda da qualidade de segurado do INSS e veja como o desemprego e o histórico de contribuições podem alterar o prazo.",
};

export default function Pagina() {
  return <>
    <Header />
    <main className="bg-[#faf8f3] text-[#10283b]">
      <section className="border-b-4 border-[#bc9e65] bg-[#091e30] text-white">
        <Container className="py-11">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#edca89]">INSS · Qualidade de segurado</p>
          <h1 className="mt-4 font-serif text-4xl sm:text-6xl">Calculadora de período de graça</h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-stone-200">Por quanto tempo você continua protegido pelo INSS depois de parar de contribuir? Confira as datas e compare com o dia de um afastamento ou óbito. Os dados ficam no seu navegador.</p>
        </Container>
      </section>
      <Container className="py-10">
        <Simulador />
        <div className="mt-10 grid gap-9 border-t border-[#bc9e65] pt-8 md:grid-cols-2">
          <section className="space-y-4 leading-7">
            <h2 className="font-serif text-3xl">O que pode mudar a data?</h2>
            <p>A simulação pressupõe qualidade de segurado na origem e ausência de novo vínculo, recolhimento ou benefício posterior que altere a contagem. A carência e os demais requisitos precisam de análise separada.</p>
            <p>Durante o recebimento de benefício previdenciário pelo próprio segurado, em regra a qualidade é mantida. O auxílio-acidente é exceção. O BPC é assistencial e não gera essa proteção.</p>
            <p>Se passou de segurado obrigatório a facultativo durante o período de graça, simule também o vínculo obrigatório anterior. O prazo anterior pode ser mais favorável. Confira recolhimentos em atraso, competências abaixo do mínimo e mudanças de categoria no CNIS.</p>
            <details>
              <summary className="cursor-pointer font-semibold underline underline-offset-4">Como são contados os prazos?</summary>
              <p className="mt-3">A contagem parte do primeiro dia do mês seguinte ao marco indicado. Após o prazo em meses, considera-se o vencimento da contribuição referente ao mês seguinte ao seu término. Em regra, vence no dia 15 do mês subsequente, com ajuste para o primeiro dia útil bancário. A perda ocorre no dia seguinte, mesmo que seja fim de semana.</p>
              <p className="mt-3">O cálculo considera fins de semana, 15 de novembro e feriados bancários móveis próximos ao vencimento. Feriados locais, prorrogações excepcionais e mudanças futuras podem alterar a data. Confira o calendário aplicável antes de decidir quando recolher.</p>
            </details>
          </section>
          <section>
            <h2 className="font-serif text-3xl">Para conferir o seu caso</h2>
            <div className="mt-5 grid gap-4 underline underline-offset-4">
              <Link href="/calculadora-carencia">Calcular a carência após o reingresso</Link>
              <Link href="/artigos/perdi-emprego-periodo-de-graca-inss">Perdi o emprego. Por quanto tempo continuo protegido?</Link>
              <Link href="/artigos/como-conferir-o-cnis">Como conferir um vínculo no CNIS</Link>
              <Link href="/contato">Falar com o escritório</Link>
              <a href="https://www.planalto.gov.br/ccivil_03/leis/l8213compilado.htm#art15">Lei 8.213/1991 · Art. 15</a>
              <a href="https://portalin.inss.gov.br/portaria991">Portaria DIRBEN/INSS 991 · Arts. 45 a 57</a>
              <a href="https://www.cjf.jus.br/cjf/corregedoria-da-justica-federal/turma-nacional-de-uniformizacao/temas-representativos/tema-251">TNU · Tema 251 sobre o fim do auxílio-doença</a>
              {[1352,1360].map(n=><a key={n} href={"https://processo.stj.jus.br/repetitivos/temas_repetitivos/pesquisa.jsp?cod_tema_final="+n+"&cod_tema_inicial="+n+"&novaConsulta=true&tipo_pesquisa=T"}>STJ · Tema {n} sobre {n===1352?"a prorrogação após reingresso":"a prova do desemprego"}</a>)}
            </div>
            <p className="mt-6 text-sm">Referências consultadas em 15/12/2026.</p>
          </section>
        </div>
      </Container>
    </main>
    <Footer />
  </>;
}
