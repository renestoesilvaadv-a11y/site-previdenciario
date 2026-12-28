import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/layout/header";
import { Container } from "@/components/layout/container";
import { Footer } from "@/components/layout/footer";
import { ContatoWhatsApp } from "@/components/contato-whatsapp";
import { cidades, raiz } from "../cidades";
import { LocalizacaoEscritorio } from "@/components/localizacao-escritorio";

type Props = {params: Promise<{slug:string}>};
export const dynamicParams = false;
export function generateStaticParams() { return cidades.map(({slug})=>({slug})); }

async function cidade({params}:Props) {
  const {slug} = await params;
  return cidades.find(c=>c.slug===slug) ?? notFound();
}

export async function generateMetadata(props:Props) {
  const c = await cidade(props);
  const title = c.slug === "sao-joao-da-boa-vista-sp"
    ? "Advogado previdenciário em São João da Boa Vista (SP) | Silva Firma"
    : "Advocacia previdenciária para " + c.nome + " (" + c.uf + ") | Silva Firma";
  const description = "Atendimento online e presencial para moradores de " + c.nome + ". Consultas presenciais em São João da Boa Vista (SP). " + c.tema + ".";
  const url = raiz + "/" + c.slug;
  return {title,description,alternates:{canonical:url},openGraph:{title,description,url,locale:"pt_BR",type:"article"}};
}

export default async function Pagina(props:Props) {
  const c = await cidade(props);
  return <>
    <Header />
    <main className="bg-[#faf8f3] text-[#10283b]">
      <section className="border-b-4 border-[#bc9e65] bg-[#091e30] text-white">
        <Container className="py-10 md:py-14">
          <Link href="/atendimento" className="text-sm text-[#edca89] underline underline-offset-4">← Guias por cidade</Link>
          <h1 className="mt-6 max-w-4xl font-serif text-4xl leading-tight sm:text-5xl">Atendimento previdenciário para quem mora em {c.nome} · {c.uf}</h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-stone-200">Atendimento online e presencial. Você pode conversar com a equipe pela internet ou agendar uma consulta no escritório em São João da Boa Vista (SP).</p>
        </Container>
      </section>
      <Container className="grid items-start gap-10 py-12 lg:grid-cols-[1.7fr_1fr]">
        <article className="space-y-6 leading-7">
          <p className="text-sm font-semibold uppercase tracking-wider text-[#795b27]">{c.tema}</p>
          <h2 className="font-serif text-3xl leading-tight sm:text-4xl">{c.pergunta}</h2>
          <p>{c.intro}</p>
          <ol className="divide-y divide-stone-300 border-y border-stone-300">
            {c.passos.map((p,i)=><li className="flex gap-5 py-5" key={p}><span aria-hidden="true" className="font-serif text-2xl text-[#795b27]">0{i+1}</span><span>{p}</span></li>)}
          </ol>
          <h3 className="font-serif text-2xl">{c.duvida}</h3>
          <p>{c.resposta}</p>
          <div className="flex flex-wrap gap-5 font-semibold underline underline-offset-4">
            <Link href={c.href}>{c.acao} →</Link>
            <Link href={"/documentos/"+c.lista}>Lista de documentos →</Link>
            {c.slug==="guaxupe-mg" && <Link href="/documentos/bpc-idoso">BPC da pessoa idosa →</Link>}
          </div>
          <p className="text-sm text-slate-600">Guia informativo. Os documentos necessários variam conforme o histórico de cada pessoa.</p>
        </article>
        <aside className="space-y-6">
          <section className="rounded-xl border border-stone-200 border-t-4 border-t-[#bc9e65] bg-white p-6">
            <h2 className="font-serif text-2xl">{c.local}</h2>
            <p className="my-4 leading-7">{c.orientacao}</p>
            <a href={c.url} target="_blank" rel="noreferrer" className="font-semibold underline underline-offset-4">{c.fonte} ↗</a>
          </section>
          {c.slug === "sao-joao-da-boa-vista-sp" && (
            <div className="rounded-xl border border-stone-200 bg-white p-6"><LocalizacaoEscritorio /></div>
          )}
          <section className="rounded-xl bg-[#10283b] p-6 text-white">
            <h2 className="font-serif text-2xl">Atendimento com o escritório</h2>
            <p className="my-4 leading-7">Ao agendar, diga se prefere atendimento online ou presencial e informe o assunto da consulta. Não envie sua senha gov.br.</p>
            <ContatoWhatsApp target="_blank" rel="noreferrer" className="inline-block rounded-lg bg-[#edca89] px-5 py-3 font-semibold text-[#10283b]">Conversar pelo WhatsApp ↗</ContatoWhatsApp>
          </section>
          <Link href="/triagem" className="block font-semibold underline underline-offset-4">Tenho dúvida sobre outro benefício →</Link>
          <Link href="/ferramentas" className="block underline underline-offset-4">Ver calculadoras e documentos →</Link>
        </aside>
      </Container>
    </main>
    <Footer />
  </>;
}
