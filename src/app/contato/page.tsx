import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Container } from "@/components/layout/container";
import Agendamento from "./agendamento";
import { LocalizacaoEscritorio } from "@/components/localizacao-escritorio";
import { escritorio } from "@/lib/escritorio";

export const metadata = {
  title: "Contato e agendamento | Silva Firma de Advocacia",
  description: "Endereço, telefone e agendamento da Silva Firma de Advocacia em São João da Boa Vista (SP). Atendimento previdenciário presencial e online.",
  alternates: { canonical: escritorio.site + "/contato" },
};

export default function ContatoPage() {
  return <>
    <Header />
    <main className="bg-[#faf8f3] text-[#10283b]">
      <section className="border-b-4 border-[#bc9e65] bg-[radial-gradient(ellipse_at_top_right,#1c4056,#091e30_70%)] text-white">
        <Container className="grid items-center gap-8 py-9 sm:py-14 lg:grid-cols-2 lg:gap-16 lg:py-16">
          <div>
            <p className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#edca89]"><span className="h-px w-10 bg-current" />Contato</p>
            <h1 className="mt-5 max-w-lg font-serif text-4xl leading-[1.1] text-balance sm:text-6xl">Fale com a nossa equipe</h1>
            <p className="mt-5 max-w-md text-lg leading-8 text-stone-200">Agende uma conversa sobre aposentadoria, benefícios do INSS ou BPC. A equipe confirma o horário e orienta quais documentos separar.</p>
            <div className="mt-7 flex items-center gap-4">
              <svg aria-hidden="true" viewBox="0 0 24 24" className="size-12 rounded-full border border-[#bc9e65]/60 p-3 text-[#edca89]" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"><path d="M4 3h4l2 5-3 2c1 3 4 6 7 7l2-3 5 2v4c0 1-1 2-3 2C10 21 3 14 2 6c0-2 1-3 2-3Z"/></svg>
              <div><p className="text-sm text-stone-300">Telefone e WhatsApp</p><a className="text-2xl tracking-wide hover:underline" href="tel:+5519982498548">(19) 98249-8548</a></div>
            </div>
            <Link href="/atendimento" className="mt-6 inline-block text-[#edca89] underline underline-offset-4">Consultar guias por cidade →</Link>
          </div>
          <Agendamento />
        </Container>
      </section>
      <Container className="grid gap-7 py-10 md:grid-cols-3 md:gap-10 md:py-14">
        {[
          ["Por onde começar?", "Responda a duas perguntas para conhecer os benefícios que vale a pena avaliar.", "/triagem", "Fazer a triagem"],
          ["O que separar?", "Consulte a lista do seu benefício. Para o primeiro contato, basta informar o assunto.", "/documentos", "Ver documentos"]
        ].map(([titulo,texto,href,acao])=><section key={titulo} className="flex flex-col items-start">
          <h2 className="font-serif text-2xl">{titulo}</h2>
          <p className="my-3 grow leading-7 text-slate-700">{texto}</p>
          <Link className="font-semibold text-[#78551c] underline underline-offset-4" href={href}>{acao} →</Link>
        </section>)}
        <LocalizacaoEscritorio />
      </Container>
    </main>
    <Footer />
  </>;
}
