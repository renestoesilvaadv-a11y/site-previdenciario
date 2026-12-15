import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Container } from "@/components/layout/container";
import Simulador from "./simulador";

export const metadata = {
  title: "Calculadora de renda do BPC/LOAS 2026 | Silva Firma de Advocacia",
  description: "Simule a renda familiar por pessoa no pedido inicial de BPC, confira exclusões e entenda as despesas que dependem de comprovação.",
};

export default function Bpc() {
  return <>
    <Header />
    <main className="bg-[#faf8f3] text-[#10283b]">
      <section className="border-b-4 border-[#bc9e65] bg-[#091e30] text-white">
        <Container className="py-10 md:py-14">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#edca89]">Pedido inicial · Dezembro de 2026</p>
          <h1 className="mt-4 font-serif text-4xl sm:text-6xl">Calculadora de renda do BPC/LOAS</h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-stone-200">Veja como os rendimentos da família e as despesas comprováveis afetam a renda por pessoa. A simulação é feita no seu navegador, sem pedir nome ou CPF.</p>
        </Container>
      </section>
      <Container className="py-10">
        <Simulador />
        <div className="mt-10 grid gap-8 border-t border-[#bc9e65] pt-8 md:grid-cols-2">
          <div>
            <h2 className="font-serif text-3xl">Como interpretar a estimativa</h2>
            <p className="mt-4 leading-7">O INSS confere as informações do Cadastro Único e de outras bases oficiais. A concessão também depende da idade ou da avaliação da deficiência e dos demais requisitos. O resultado não confirma nem descarta o direito.</p>
            <p className="mt-3 leading-7">Use apenas para um novo pedido em dezembro de 2026. Revisões, manutenção do benefício, auxílio-inclusão e situações de acúmulo exigem análise própria. Se a pessoa que pede o BPC já recebe outro benefício, verifique a compatibilidade.</p>
            <p className="mt-3 leading-7">Inclua o Bolsa Família recebido no mês. Se houver opção formal pelo desligamento condicionado à concessão do BPC, confira o tratamento no requerimento. Não cancele benefícios com base nesta simulação.</p>
          </div>
          <div>
            <h2 className="font-serif text-3xl">Documentos e referências</h2>
            <div className="mt-4 grid gap-4 underline underline-offset-4">
              <Link href="/documentos/bpc-deficiencia">Lista de documentos para pessoa com deficiência</Link>
              <Link href="/documentos/bpc-idoso">Lista de documentos para pessoa idosa</Link>
              <a href="https://www.gov.br/mds/pt-br/acoes-e-programas/beneficio-de-prestacao-continuada-bpc/duvidas-frequentes">Ministério do Desenvolvimento Social · Grupo familiar e renda</a>
              <a href="https://www.gov.br/inss/pt-br/centrais-de-conteudo/legislacao/portarias-conjuntas/2025/ptcj34mds-inss.pdf">Portaria Conjunta MDS/INSS 34/2025 · Arts. 7º e 8º</a>
              <a href="https://www.legisweb.com.br/legislacao/?id=502235">Portaria Conjunta 45/2026 · Atualização do Anexo I</a>
              <a href="https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/decreto/d12797.htm">Decreto 12.797/2025 · Salário mínimo de 2026</a>
              <Link href="/calculadora">Simular tempo de contribuição para aposentadoria</Link>
            </div>
          </div>
        </div>
      </Container>
    </main>
    <Footer />
  </>;
}
