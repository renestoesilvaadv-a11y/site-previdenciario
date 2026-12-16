import Link from "next/link";
import { ContatoWhatsApp } from "@/components/contato-whatsapp";
import { Header } from '@/components/layout/header'
import { Container } from '@/components/layout/container'

export default function ContatoPage() {
  return (
    <>
      <Header />

      <main className="py-20">
        <Container className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-500">
              Contato
            </p>

            <h1 className="mt-4 text-3xl font-semibold leading-tight text-zinc-950 lg:text-4xl">
              Entre em contato para orientação jurídica ou análise individual do caso.
            </h1>

            <p className="mt-6 text-lg leading-8 text-zinc-600">
              Fale com a equipe pelo WhatsApp para agendar seu atendimento.
            </p>

            <div className="mt-10 space-y-5 text-zinc-600">
              <div>
                <p className="text-sm font-semibold uppercase tracking-wide text-zinc-900">
                  Telefone
                </p>
                <p className="mt-1">(19) 98249-8548</p>
              </div>


              <div>
                <p className="text-sm font-semibold uppercase tracking-wide text-zinc-900">
                  Atendimento
                </p>
                <p className="mt-1">Presencial em São João da Boa Vista (SP) e online em todo o Brasil.</p>
                <Link href="/atendimento" className="mt-3 inline-block underline underline-offset-4">Consultar guias por cidade →</Link>
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] border border-zinc-200 bg-white p-8 shadow-sm">
            <ContatoWhatsApp className="inline-block rounded-full bg-zinc-900 px-6 py-3 font-semibold text-white">
              Falar com o escritório no WhatsApp
            </ContatoWhatsApp>
          </div>
        </Container>
      </main>
    </>
  )
}