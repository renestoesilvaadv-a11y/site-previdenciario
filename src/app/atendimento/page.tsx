import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Container } from "@/components/layout/container";
import { Footer } from "@/components/layout/footer";
import { cidades, raiz } from "./cidades";

export const metadata = {
  title: "Atendimento previdenciário em São Paulo e Minas Gerais | Silva Firma",
  description: "Guias regionais sobre INSS, aposentadoria, incapacidade, pensão e BPC. Atendimento online e presencial com agendamento em São João da Boa Vista.",
  alternates: { canonical: raiz }
};

export default function Atendimento() {
  return <>
    <Header />
    <main className="bg-[#faf8f3] text-[#10283b]">
      <section className="border-b-4 border-[#bc9e65] bg-[#091e30] text-white">
        <Container className="py-12">
          <p className="text-sm uppercase tracking-widest text-[#edca89]">São Paulo e Minas Gerais</p>
          <h1 className="my-4 font-serif text-4xl sm:text-5xl">Atendimento previdenciário por cidade</h1>
          <p className="max-w-3xl text-lg leading-8">Escolha sua cidade para consultar um guia e referências locais. Oferecemos atendimento online e presencial. As consultas presenciais são agendadas no escritório em São João da Boa Vista (SP).</p>
        </Container>
      </section>
      <Container className="py-10">
        <div className="grid gap-5 md:grid-cols-2">
          {cidades.map(c=><Link key={c.slug} href={"/atendimento/"+c.slug} className="group rounded-xl border border-stone-300 bg-white p-6 hover:border-[#a98c52]">
            <p className="text-sm font-semibold text-[#795b27]">{c.uf} · Online e presencial</p>
            <h2 className="my-3 font-serif text-3xl group-hover:underline">{c.nome} →</h2>
            <p>{c.tema}</p>
          </Link>)}
          <Link href="/triagem" className="rounded-xl bg-[#10283b] p-6 text-white">
            <p className="text-sm text-[#edca89]">Todas as cidades</p>
            <h2 className="my-3 font-serif text-3xl">Outro assunto ou município?</h2>
            <p>Começar a triagem previdenciária →</p>
          </Link>
        </div>
        <Link className="mt-8 inline-block font-semibold underline" href="/contato">Agendar atendimento com o escritório →</Link>
      </Container>
    </main>
    <Footer />
  </>;
}
