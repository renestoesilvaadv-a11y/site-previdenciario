
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Container } from "@/components/layout/container";
import Triagem from "./triagem";

export const metadata = {
  title: "Qual benefício do INSS posso solicitar? | Silva Firma de Advocacia",
  description: "Responda duas perguntas e veja benefícios para avaliar, critérios gerais e documentos para organizar seu pedido ao INSS ou de BPC.",
};

export default function Pagina() {
  return <>
    <Header />
    <main className="bg-[#faf8f3] text-[#10283b]">
      <section className="border-b-4 border-[#bc9e65] bg-[#091e30] text-white">
        <Container className="py-11">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#edca89]">Triagem previdenciária · INSS e BPC</p>
          <h1 className="mt-4 font-serif text-4xl sm:text-6xl">Qual benefício do INSS posso solicitar?</h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-stone-200">Responda duas perguntas para conhecer um benefício que vale a pena avaliar e os documentos que podem ajudar. Sem cadastro. As respostas ficam no navegador.</p>
        </Container>
      </section>
      <Container className="py-10">
        <Triagem />
        <p className="mx-auto mt-6 max-w-4xl text-sm leading-6 text-slate-700">Esta orientação é informativa. Não confirma nem exclui direitos e não envia um pedido ao INSS. Se mais de uma situação se aplicar, refaça a triagem para cada uma. Para serviços oficiais, acesse o <a className="underline" href="https://meu.inss.gov.br/">Meu INSS</a> ou ligue 135.</p>
      </Container>
    </main>
    <Footer />
  </>;
}
