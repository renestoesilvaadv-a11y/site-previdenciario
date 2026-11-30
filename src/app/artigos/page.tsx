import Link from "next/link";
import { Container } from "@/components/layout/container";
import { artigos, dataPorExtenso } from "./conteudo";

export const metadata = {
  title: "Artigos previdenciários | Silva Firma de Advocacia",
  description: "Leituras sobre auxílio-acidente, CNIS e trabalho rural, com exemplos práticos e fontes oficiais do INSS.",
};

export default function ArtigosPage() {
  return (
    <main className="bg-[#faf8f3] text-[#10283b]">
      <header className="border-b-4 border-[#bc9e65] bg-[#091e30] text-white">
        <Container className="py-12 md:py-20">
          <h1 className="font-serif text-5xl tracking-tight md:text-7xl">Artigos previdenciários</h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-stone-200">Entenda como conferir suas contribuições, reunir documentos e interpretar dúvidas do dia a dia sobre benefícios do INSS.</p>
        </Container>
      </header>
      <Container className="grid gap-7 py-12 md:grid-cols-3 md:py-16">
        {artigos.map(artigo => (
          <Link key={artigo.slug} href={`/artigos/${artigo.slug}`} className="group flex flex-col border-t-2 border-[#b59a63] pt-5">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#78551c]">{artigo.tema}</span>
            <h2 className="mt-4 font-serif text-3xl leading-tight group-hover:underline">{artigo.titulo}</h2>
            <p className="mt-3 flex-1 leading-7 text-slate-700">{artigo.resumo}</p>
            <p className="mb-4 mt-5 text-sm text-slate-600"><time dateTime={artigo.publicado}>{dataPorExtenso(artigo.publicado)}</time> · {artigo.minutos} min</p>
            <span className="font-semibold">Ler artigo <span aria-hidden="true">→</span></span>
          </Link>
        ))}
      </Container>
    </main>
  );
}
