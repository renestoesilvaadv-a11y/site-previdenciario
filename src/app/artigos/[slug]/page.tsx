import Link from "next/link";
import { notFound } from "next/navigation";
import { ContatoWhatsApp } from "@/components/contato-whatsapp";
import { artigos, dataPorExtenso } from "../conteudo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return artigos.map(({ slug }) => ({ slug }));
}

export const dynamicParams = false;

async function obterArtigo({ params }: Props) {
  const { slug } = await params;
  return artigos.find(artigo => artigo.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const artigo = await obterArtigo(props);
  return { title: artigo.titulo + " | Silva Firma de Advocacia", description: artigo.resumo };
}

export default async function ArtigoPage(props: Props) {
  const artigo = await obterArtigo(props);
  return (
    <main className="bg-[#faf8f3] px-6 py-10 text-[#10283b] md:py-16">
      <article className="mx-auto max-w-[44rem]">
        <Link href="/artigos" className="underline underline-offset-4">← Todos os artigos</Link>
        <header className="my-8 border-y border-[#bc9e65] py-7">
          <p className="text-sm font-semibold text-[#78551c]">{artigo.tema}</p>
          <h1 className="mt-3 font-serif text-4xl leading-tight md:text-5xl">{artigo.titulo}</h1>
          <p className="mt-4 text-lg leading-8">{artigo.resumo}</p>
          <p className="mt-4 text-sm text-slate-600"><time dateTime={artigo.publicado}>{dataPorExtenso(artigo.publicado)}</time> · {artigo.minutos} min de leitura</p>
        </header>
        {artigo.secoes.map(([titulo, texto]) => (
          <section key={titulo} className="my-8">
            <h2 className="font-serif text-3xl">{titulo}</h2>
            <p className="mt-3 text-lg leading-8 text-slate-700">{texto}</p>
          </section>
        ))}
        {artigo.slug === "perdi-emprego-periodo-de-graca-inss" && <Link href="/calculadora-periodo-de-graca" className="mb-8 inline-block rounded bg-[#10283b] px-5 py-3 font-semibold text-white">Simular meu período de graça</Link>}
        <aside className="border-t border-stone-300 pt-6">
          <h2 className="font-semibold">Fonte oficial</h2>
          <a href={artigo.url} className="mt-1 inline-block underline underline-offset-4">{artigo.fonte}</a>
        </aside>
        <ContatoWhatsApp className="mt-8 inline-block rounded-md bg-[#10283b] px-5 py-3 font-semibold text-white">Falar com o escritório</ContatoWhatsApp>
      </article>
    </main>
  );
}
