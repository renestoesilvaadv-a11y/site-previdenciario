import { ContatoWhatsApp } from "@/components/contato-whatsapp";
import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Container } from "@/components/layout/container";


const services = [
  ["Aposentadorias", "Conferimos os períodos de trabalho e as contribuições registrados no CNIS para orientar o pedido de aposentadoria, inclusive de quem trabalhou no campo."],
  ["Benefícios por incapacidade", "Orientamos sobre os documentos médicos e profissionais para pedidos de auxílio-doença e aposentadoria por incapacidade permanente."],
  ["BPC/LOAS", "Analisamos a composição familiar, o Cadastro Único e a documentação da pessoa idosa ou com deficiência."],
  ["Auxílio-acidente", "Avaliamos o histórico do acidente, as sequelas e as repercussões na atividade profissional."],
  ["Pensão por morte", "Orientamos os dependentes sobre a documentação do vínculo familiar e o histórico previdenciário da pessoa falecida."],
  ["Revisão e planejamento", "Conferimos a carta de concessão de quem já recebe benefício e estudamos cenários para quem está planejando a aposentadoria."],
];

const questions = [
  ["Meu pedido foi negado. Por onde começo?", "Separe a decisão do INSS e os documentos usados no pedido. A equipe pode analisar o motivo apresentado e orientar os próximos passos."],
  ["Preciso ir até o escritório?", "Você pode agendar atendimento presencial em São João da Boa Vista ou conversar com a equipe online de qualquer lugar do Brasil."],
  ["O que levar à primeira conversa?", "Se já fez um pedido, tenha em mãos o protocolo e a resposta do INSS. Para dúvidas sobre aposentadoria, o extrato do CNIS é um bom ponto de partida."],
];

export default function Home() {
  return (
    <>
      <Header />
      <main className="bg-[#faf8f3] text-[#10283b]">
        <section className="overflow-hidden bg-[#091e30] text-white">
          <Container className="grid items-center gap-6 py-10 sm:py-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12 lg:py-16">
            <div>
              <h1 className="max-w-2xl font-serif text-[clamp(2.65rem,5vw,4.5rem)] leading-[1.05] tracking-tight">
                Advocacia previdenciária em São João da Boa Vista
              </h1>
              <p className="mt-6 max-w-lg text-lg leading-relaxed text-stone-200">
                Orientação sobre aposentadorias, benefícios por incapacidade e BPC/LOAS. Atendimento presencial em São João da Boa Vista e online em todo o Brasil.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                <ContatoWhatsApp className="rounded-md bg-[#e5bd6b] px-5 py-3 font-semibold text-[#10283b] hover:bg-[#f1ce85]">Falar com o escritório no WhatsApp</ContatoWhatsApp>
                <Link href="/calculadora" className="py-2 underline decoration-[#c89f58] underline-offset-4">Simular tempo de contribuição</Link>
              </div>
            </div>
            <Image src="/silva-firma.jpg" alt="Silva Firma de Advocacia" width={640} height={641} priority sizes="(min-width: 1024px) 440px, 90vw" className="mx-auto aspect-[2.5] w-full max-w-[440px] rounded-sm border border-[#a98c52]/40 object-cover lg:aspect-square" />
          </Container>
        </section>
        <section id="areas">
          <Container className="py-14 lg:py-20">
            <h2 className="font-serif text-4xl">Áreas de atuação</h2>
            <div className="mt-8 grid gap-x-10 gap-y-7 md:grid-cols-2 lg:grid-cols-3">
              {services.map(([title, description]) => (
                <article key={title} className="border-t border-[#bc9e65] pt-5">
                  <h3 className="font-serif text-2xl">{title}</h3>
                  <p className="mt-3 leading-7 text-slate-700">{description}</p>
                  {title === "Auxílio-acidente" && <Link className="mt-3 inline-block underline underline-offset-4" href="/auxilio-acidente">Ver guia e documentos para auxílio-acidente</Link>}
                  {title === "Benefícios por incapacidade" && <Link className="mt-3 inline-block underline underline-offset-4" href="/auxilio-doenca-negado">Orientações para quem teve o pedido negado</Link>}
                </article>
              ))}
            </div>
          </Container>
        </section>
        <section id="sobre" className="border-y border-stone-300 bg-[#f0ece3]">
          <Container className="grid gap-5 py-12 md:grid-cols-[1fr_2fr]">
            <h2 className="font-serif text-4xl">O escritório</h2>
            <div className="max-w-2xl space-y-3 leading-7">
              <p>A Silva Firma de Advocacia atende em São João da Boa Vista, no interior de São Paulo. Na primeira conversa, você fala com um advogado sobre sua rotina de trabalho, suas contribuições ou a decisão que recebeu do INSS.</p>
              <p>A partir dessa conversa, indicamos quais documentos reunir e explicamos as alternativas para o seu caso.</p>
              <Link href="/contato" className="inline-block font-semibold underline underline-offset-4">Agendar atendimento</Link>
            </div>
          </Container>
        </section>

        <section id="equipe" aria-labelledby="titulo-equipe">
          <Container className="py-14 lg:py-20">
            <h2 id="titulo-equipe" className="font-serif text-4xl">Nossa equipe</h2>
            <div className="mt-8 grid gap-7 md:grid-cols-3">
              {[
                ["Mateus Claudino", "Bacharel em Direito", "Pós-graduado em Direito Previdenciário."],
                ["Lucas Colozzo", "Advogado · OAB/SP 544.757", "Especialista em Direito Previdenciário e Direito da Saúde."],
                ["Lucas Gabriel", "Advogado · OAB/SP 520.465", "Especialista em Direito Previdenciário e Direito da Saúde."],
              ].map(([nome, cargo, formacao]) => (
                <article key={nome} className="border-t border-[#bc9e65] pt-5">
                  <h3 className="font-serif text-2xl">{nome}</h3>
                  <p className="mt-2 font-medium">{cargo}</p>
                  <p className="mt-2 text-slate-700">{formacao}</p>
                </article>
              ))}
            </div>
          </Container>
        </section>
        <section id="faq">
          <Container className="grid gap-6 py-14 lg:grid-cols-[1fr_2fr] lg:py-20">
            <h2 className="font-serif text-4xl">Dúvidas frequentes</h2>
            <div>{questions.map(([question, answer]) => (
              <details key={question} className="border-b border-stone-300 py-4 first:border-t">
                <summary className="cursor-pointer font-semibold">{question}</summary>
                <p className="mt-3 max-w-2xl leading-7 text-slate-700">{answer}</p>
              </details>
            ))}</div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
