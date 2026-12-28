import { ContatoWhatsApp } from "@/components/contato-whatsapp";
import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Container } from "@/components/layout/container";
import { LocalizacaoEscritorio } from "@/components/localizacao-escritorio";
import { dadosEstruturadosEscritorio, escritorio } from "@/lib/escritorio";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Advocacia Previdenciária em São João da Boa Vista | Silva Firma",
  description: "Silva Firma de Advocacia: atendimento previdenciário presencial em São João da Boa Vista (SP) e online em todo o Brasil. Aposentadorias, INSS e BPC/LOAS.",
  alternates: { canonical: escritorio.site + "/" },
};


const situations = [
  {
    "title": "Quero planejar minha aposentadoria",
    "icon": "M4 5h16v16H4zM8 3v4m8-4v4M4 10h16M8 15l3 3 5-5",
    "links": [
      {
        "href": "/planejamento-previdenciario",
        "label": "Conhecer o planejamento previdenciário"
      },
      {
        "href": "/calculadora",
        "label": "Simular tempo de contribuição"
      },
      {
        "href": "/simulador-transicao",
        "label": "Comparar regras de aposentadoria"
      },
      {
        "href": "/calculadora-carencia",
        "label": "Contar meses de carência do INSS"
      },
      {
        "href": "/artigos/como-conferir-o-cnis",
        "label": "Conferir meu extrato do INSS (CNIS)"
      }
    ]
  },
  {
    "title": "Fiquei com sequelas de um acidente",
    "icon": "M9 3h6v6h6v6h-6v6H9v-6H3V9h6z",
    "links": [
      {
        "href": "/auxilio-acidente",
        "label": "Montar minha lista de documentos"
      },
      {
        "href": "/simulador-auxilio-acidente",
        "label": "Estimar o valor mensal e os atrasados"
      },
      {
        "href": "/artigos/auxilio-acidente-e-retorno-ao-trabalho",
        "label": "Entender o retorno ao trabalho"
      }
    ]
  },
  {
    "title": "O INSS negou meu pedido",
    "icon": "M6 3h9l4 4v14H6zM14 3v5h5M10 12l5 5m0-5-5 5",
    "links": [
      {
        "href": "/calculadora-periodo-de-graca",
        "label": "Conferir até quando mantive a qualidade de segurado"
      },
      {
        "href": "/auxilio-doenca-negado",
        "label": "Entender a negativa do auxílio-doença"
      },
      {
        "href": "/artigos/inss-negou-como-escrever-recurso-ordinario",
        "label": "Ler sobre o recurso ao INSS"
      }
    ]
  },
  {
    "title": "Recebi uma exigência do INSS",
    "icon": "M8 5H4v16h16V5h-4M8 3h8v5H8zM8 14l3 3 5-5",
    "links": [
      {
        "href": "/artigos/como-responder-exigencia-meu-inss",
        "label": "Como responder pelo Meu INSS"
      },
      {
        "href": "/artigos/como-baixar-copia-do-processo-no-meu-inss",
        "label": "Baixar uma cópia do processo"
      }
    ]
  },
  {
    "title": "Trabalhei no campo",
    "icon": "M12 22V10M12 16C5 16 3 12 3 7c6 0 9 4 9 9ZM12 12c0-7 4-9 9-9 0 6-3 9-9 9Z",
    "links": [
      {
        "href": "/artigos/como-organizar-documentos-do-trabalho-rural",
        "label": "Organizar as provas do trabalho rural"
      }
    ]
  },
  {
    "title": "Tenho dúvidas sobre o BPC/LOAS",
    "icon": "M3 11l9-8 9 8M5 10v11h14V10M9 21v-7h6v7",
    "links": [
      {
        "href": "/calculadora-bpc",
        "label": "Calcular a renda por pessoa para o BPC"
      },
      {
        "href": "/artigos/bpc-pessoa-com-deficiencia-cadastro-unico",
        "label": "Conferir o Cadastro Único da pessoa com deficiência"
      },
      {
        "href": "/artigos/bpc-dois-idosos-mesma-familia",
        "label": "BPC para dois idosos da mesma família"
      }
    ]
  },
  {
    "title": "Perdi um familiar",
    "icon": "M12 21C9 18 2 13 2 8a5 5 0 0 1 10-1 5 5 0 0 1 10 1c0 5-7 10-10 13Z",
    "links": [
      {
        "href": "/artigos/pensao-por-morte-urbana-documentos-da-familia",
        "label": "Documentos para pensão por morte urbana"
      },
      {
        "href": "/artigos/valor-aposentadoria-pendente-apos-falecimento",
        "label": "Consultar valores pendentes após o falecimento"
      }
    ]
  },
  {
    "title": "Quero conferir o valor do benefício",
    "icon": "M16 16l5 5M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0ZM7 8h6m-6 4h4",
    "links": [
      {
        "href": "/artigos/como-ler-carta-de-concessao-do-inss",
        "label": "Ler a carta de concessão"
      },
      {
        "href": "/artigos/beneficio-veio-menor-como-conferir-o-extrato",
        "label": "Verificar descontos no pagamento"
      }
    ]
  }
];

const questions = [
  ["Meu pedido foi negado. Por onde começo?", "Separe a decisão do INSS e os documentos usados no pedido. A equipe pode analisar o motivo apresentado e orientar os próximos passos."],
  ["Preciso ir até o escritório?", "Você pode agendar atendimento presencial em São João da Boa Vista ou conversar com a equipe online de qualquer lugar do Brasil."],
  ["O que levar à primeira conversa?", "Se já fez um pedido, tenha em mãos o protocolo e a resposta do INSS. Para dúvidas sobre aposentadoria, o extrato do CNIS é um bom ponto de partida."],
];

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(dadosEstruturadosEscritorio).replace(/</g, "\\u003c") }} />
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
                <Link href="/ferramentas" className="py-2 underline decoration-[#c89f58] underline-offset-4">Ver todas as ferramentas</Link>
              </div>
            </div>
            <Image src="/silva-firma.jpg" alt="Silva Firma de Advocacia" width={640} height={641} priority sizes="(min-width: 1024px) 440px, 90vw" className="mx-auto aspect-[2.5] w-full max-w-[440px] rounded-sm border border-[#a98c52]/40 object-cover lg:aspect-square" />
          </Container>
        </section>
        <section id="areas" aria-labelledby="orientacao">
          <Container className="py-12 lg:py-16">
            <p className="text-sm font-semibold uppercase tracking-widest text-[#795b27]">Áreas de atuação</p>
            <h2 id="orientacao" className="mt-3 font-serif text-4xl sm:text-5xl">Como podemos ajudar você hoje?</h2>
            <p className="mt-4 text-lg text-slate-700">Escolha a situação mais próxima da sua para consultar um guia ou uma ferramenta.</p>
            <Link href="/triagem" className="mt-5 inline-block rounded-xl bg-[#10283b] px-5 py-4 font-semibold text-white hover:bg-slate-700">Qual benefício do INSS posso solicitar? →</Link>
            <div className="mt-8 grid gap-x-12 md:grid-cols-2">
              {situations.map(({ title, icon, links }) => (
                <article key={title} className="flex gap-4 border-t border-[#bc9e65] py-6">
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" className="mt-1 size-6 shrink-0 text-[#876326]">
                    <path d={icon} />
                  </svg>
                  <div className="min-w-0 flex-1">
                    <h3 className="mb-2 font-serif text-2xl leading-tight">{title}</h3>
                    {links.map(({ href, label }) => (
                      <Link key={href} href={href} className="group flex min-h-11 items-center justify-between gap-3 py-2 leading-6 underline decoration-[#bc9e65] underline-offset-4 hover:text-[#795b27] focus-visible:outline-2 focus-visible:outline-offset-2">
                        {label}<span aria-hidden="true" className="text-xl text-[#876326] motion-safe:transition-transform motion-safe:group-hover:translate-x-1">→</span>
                      </Link>
                    ))}
                  </div>
                </article>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[#bc9e65] pt-6">
              <p className="font-serif text-2xl">Sua dúvida é outra?</p>
              <Link href="/artigos" className="py-2 underline underline-offset-4">Ver todos os artigos</Link>
              <Link href="/contato" className="py-2 underline underline-offset-4">Falar com a equipe</Link>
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
              <Link href="/atendimento" className="block font-semibold underline underline-offset-4">Consultar guias por cidade →</Link>
              <div className="mt-5 border-t border-stone-300 pt-5"><LocalizacaoEscritorio /></div>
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
