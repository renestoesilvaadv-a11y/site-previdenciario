import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Container } from "@/components/layout/container";
import { ContatoWhatsApp } from "@/components/contato-whatsapp";

export const metadata = {
  title: "Auxílio-doença negado pelo INSS | Silva Firma de Advocacia",
  description: "Entenda onde consultar a decisão do INSS e quais documentos separar para analisar um pedido de benefício por incapacidade temporária.",
};

export default function AuxilioDoencaNegado() {
  return <>
    <Header />
    <main className="bg-[#faf8f3] text-[#10283b]">
      <section className="bg-[#091e30] text-white">
        <Container className="py-12 lg:py-20">
          <h1 className="max-w-3xl font-serif text-4xl leading-tight sm:text-6xl">O INSS negou seu auxílio-doença?</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed">O primeiro passo é ler o motivo da decisão sobre o benefício por incapacidade temporária. Ele orienta quais documentos vale a pena reunir.</p>
          <div className="mt-7 flex flex-wrap items-center gap-5">
            <ContatoWhatsApp className="rounded-md bg-[#e5bd6b] px-5 py-3 font-semibold text-[#10283b]">Falar com o escritório</ContatoWhatsApp>
            <a href="#documentos" className="underline underline-offset-4">Quais documentos separar?</a>
          </div>
        </Container>
      </section>
      <Container className="grid gap-10 py-12 md:grid-cols-2">
        <section>
          <h2 className="font-serif text-3xl">Onde encontrar a decisão</h2>
          <p className="mt-4 leading-7">Entre no Meu INSS, abra “Consultar Pedidos” e localize o pedido correspondente. Em “Detalhar”, procure a opção “Baixar Processo”. Guarde a cópia e anote quando você recebeu a resposta.</p>
          <a className="mt-4 inline-block underline underline-offset-4" href="https://www.gov.br/pt-br/servicos/solicitar-copia-de-processo-no-inss">Consultar as orientações oficiais do INSS</a>
        </section>
        <section id="documentos">
          <h2 className="font-serif text-3xl">O que separar para a conversa</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 leading-7">
            <li>Comunicado da decisão e número do pedido.</li>
            <li>Atestados, relatórios e exames referentes ao período de afastamento.</li>
            <li>Descrição do seu trabalho e das tarefas que você teve dificuldade para realizar.</li>
            <li>Extrato de contribuições (CNIS), se disponível.</li>
          </ul>
        </section>
        <section className="border-t border-[#bc9e65] pt-6 md:col-span-2">
          <h2 className="font-serif text-3xl">Como funciona a análise</h2>
          <p className="mt-4 max-w-2xl leading-7">Um advogado examina a justificativa do INSS, as datas e os documentos do caso. Na conversa, explica quais caminhos podem ser avaliados e se há algum prazo que exige atenção.</p>
        </section>
      </Container>
    </main>
    <Footer />
  </>;
}
