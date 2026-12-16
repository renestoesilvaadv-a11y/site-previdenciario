import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Container } from "@/components/layout/container";
import { listas } from "../documentos/listas";
import Catalogo, { type Recurso } from "./catalogo";

export const metadata = {
  title: "Ferramentas previdenciárias | Silva Firma de Advocacia",
  description: "Encontre a triagem do INSS, simuladores de aposentadoria e auxílio-acidente, calculadoras de BPC e carência e listas de documentos por benefício.",
};

const recursos: Recurso[] = [
  ["Aposentadoria", "Calculadora", "Tempo de contribuição", "Some os períodos trabalhados e veja uma estimativa do tempo acumulado no INSS.", "/calculadora", "vínculos CNIS carteira"],
  ["Aposentadoria", "Simulador", "Regras de transição", "Compare cinco regras e veja em que mês você pode atingir os requisitos de cada uma.", "/simulador-transicao", "pedágio pontos idade reforma quando aposentar"],
  ["Contribuições", "Calculadora", "Carência do INSS", "Conte os meses válidos para o benefício e confira o que muda ao voltar a contribuir.", "/calculadora-carencia", "reingresso recolhimento auxílio doença maternidade"],
  ["Contribuições", "Calculadora", "Período de graça", "Estime até quando você mantém a qualidade de segurado depois de parar de contribuir.", "/calculadora-periodo-de-graca", "desemprego demissão proteção"],
  ["Acidente", "Simulador", "Auxílio-acidente", "Estime o valor mensal e os atrasados a partir dos dados do benefício.", "/simulador-auxilio-acidente", "sequela indenização"],
  ["BPC/LOAS", "Calculadora", "Renda familiar por pessoa", "Calcule a renda por integrante da família e confira o que considerar no pedido de BPC.", "/calculadora-bpc", "idoso deficiência cadúnico"],
  ...listas.map(({titulo,resumo,slug}): Recurso => [
    slug.startsWith("aposentadoria") ? "Aposentadoria" : slug.startsWith("bpc") ? "BPC/LOAS" : slug === "auxilio-acidente" ? "Acidente" : "Outros benefícios",
    "Documentos", titulo, resumo, "/documentos/" + slug,
    "lista checklist pdf " + (slug === "incapacidade-temporaria" ? "auxílio doença afastamento perícia" : "")
  ]),
];

export default function Ferramentas() {
  return <>
    <Header />
    <main className="bg-[#faf8f3] text-[#10283b]">
      <section className="border-b-4 border-[#bc9e65] bg-[#091e30] text-white">
        <Container className="grid items-center gap-7 py-10 md:grid-cols-[3fr_2fr] md:py-14">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#edca89]">INSS e BPC · Acesso gratuito</p>
            <h1 className="my-4 font-serif text-4xl leading-[1.08] sm:text-6xl">Ferramentas previdenciárias</h1>
            <p className="max-w-lg text-lg leading-7 text-stone-200">Simule datas e valores, confira suas contribuições e organize os documentos do pedido.</p>
          </div>
          <Link href="/triagem" className="group rounded-xl border border-[#bc9e65]/60 bg-white/5 p-6 transition hover:bg-white/10 sm:p-8">
            <span className="font-serif text-2xl sm:text-3xl">Qual benefício posso solicitar?</span>
            <span className="my-3 block leading-6 text-stone-200">Responda a duas perguntas para descobrir o que avaliar no seu caso.</span>
            <span className="font-semibold text-[#edca89] group-hover:underline">Começar triagem →</span>
          </Link>
        </Container>
      </section>
      <Container className="py-9 md:py-12">
        <Catalogo recursos={recursos} />
        <aside className="mt-10 flex flex-wrap items-center justify-between gap-5 border-t border-stone-300 pt-7">
          <p className="max-w-2xl leading-7 text-slate-700">As simulações são estimativas e dependem dos dados informados. Para conferir o histórico oficial, consulte o <a className="underline" href="https://meu.inss.gov.br/">Meu INSS</a>.</p>
          <Link className="font-semibold underline underline-offset-4" href="/contato">Falar com a equipe →</Link>
        </aside>
      </Container>
    </main>
    <Footer />
  </>;
}
