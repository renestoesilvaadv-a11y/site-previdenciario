import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { listas } from "./listas";

export const metadata = {
  title: "Central de Documentos | Silva Firma de Advocacia",
  description: "Listas para organizar documentos de aposentadoria, BPC, pensão e benefícios do INSS. Marque os itens, imprima ou baixe em PDF.",
};

export default function Documentos() {
  return <>
    <Header />
    <main className="bg-[#faf8f3] text-[#10283b]">
      <section className="border-b-4 border-[#bc9e65] bg-[#091e30] text-white">
        <Container className="py-12 md:py-16">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#edca89]">Preparação para o atendimento</p>
          <h1 className="mt-4 font-serif text-4xl sm:text-6xl">Central de Documentos</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-stone-200">Escolha o benefício e marque o que já separou. Você pode imprimir a lista, baixar o PDF ou compartilhar o link com alguém da família.</p>
        </Container>
      </section>
      <Container className="py-12">
        <div className="grid gap-5 md:grid-cols-2">
          {listas.map(l => <Link key={l.slug} href={"/documentos/"+l.slug} className="group flex items-center justify-between gap-4 border-t-2 border-[#bc9e65] bg-white p-6 shadow-sm hover:bg-[#f5f0e6]">
            <div><h2 className="font-serif text-2xl group-hover:underline">{l.titulo}</h2>
            <p className="mt-2 leading-6 text-slate-700">{l.resumo}</p></div>
            <span aria-hidden="true" className="text-2xl text-[#78551c]">→</span>
          </Link>)}
        </div>
        <p className="mt-8 max-w-3xl leading-7">As listas ajudam a preparar a primeira conversa. Confira as exigências do seu pedido no Meu INSS. Se faltar algum documento, anote a dúvida para o atendimento.</p>
        <Link href="/contato" className="mt-4 inline-block font-semibold underline underline-offset-4">Falar com a equipe</Link>
      </Container>
    </main>
    <Footer />
  </>;
}
