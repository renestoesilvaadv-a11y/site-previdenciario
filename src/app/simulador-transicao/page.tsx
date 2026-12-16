import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Container } from "@/components/layout/container";
import Simulador from "./simulador";

export const metadata = {
  title: "Simulador das regras de transição do INSS | Silva Firma de Advocacia",
  description: "Compare cinco regras de transição da aposentadoria do INSS e estime o mês e o tempo restante para cada modalidade.",
};

export default function Pagina() {
  return <>
    <Header />
    <main className="bg-[#faf8f3] text-[#10283b]">
      <section className="border-b-4 border-[#bc9e65] bg-[#091e30] text-white">
        <Container className="py-11">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#edca89]">INSS · Regras gerais de dezembro de 2026</p>
          <h1 className="mt-4 font-serif text-4xl sm:text-6xl">Simulador das regras de transição</h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-stone-200">Para quem já era filiado ao INSS até 13 de novembro de 2019. Compare cinco caminhos para a aposentadoria urbana comum. Seus dados ficam no navegador.</p>
        </Container>
      </section>
      <Container className="py-10">
        <Simulador />
        <aside className="mt-10 space-y-4 border-t border-stone-300 pt-6 leading-7">
          <p>Simulação educativa do RGPS. Não consulta o CNIS, calcula valores ou confirma o direito ao benefício. Ficam fora da comparação o direito adquirido, regimes próprios e as regras específicas de professores, trabalhadores rurais, pessoas com deficiência e atividades especiais.</p>
          <div className="flex flex-wrap gap-5 underline">
            <a href="https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc103.htm">EC 103/2019 · arts. 15 a 18 e 20</a>
            <a href="https://www.gov.br/inss/pt-br/noticias/noticias/regras-de-transicao-mudam-os-requisitos-para-aposentadoria-em-2026/">INSS · Regras de 2026</a>
            <a href="https://meu.inss.gov.br/">Meu INSS</a>
          </div>
        </aside>
      </Container>
    </main>
    <Footer />
  </>;
}
