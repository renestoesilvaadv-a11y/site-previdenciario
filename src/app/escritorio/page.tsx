import { ContatoWhatsApp } from "@/components/contato-whatsapp";
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { Container } from '@/components/layout/container'
import { LocalizacaoEscritorio } from '@/components/localizacao-escritorio'
import { escritorio } from '@/lib/escritorio'

export const metadata = {
  title: 'Escritório de advocacia em São João da Boa Vista | Silva Firma',
  description: 'Conheça a localização e os canais de atendimento da Silva Firma de Advocacia em São João da Boa Vista (SP).',
  alternates: { canonical: escritorio.site + '/escritorio' },
}

export default function ContatoPage() {
  return (
    <>
      <Header />

      <main className="py-20">
        <Container className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-500">
              Escritório
            </p>

            <h1 className="mt-4 text-3xl font-semibold leading-tight text-zinc-950 lg:text-4xl">
              Escritório de advocacia previdenciária em São João da Boa Vista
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
                <p className="mt-1">Presencial e on-line</p>
              </div>
              <LocalizacaoEscritorio />
            </div>
          </div>

          <div className="rounded-[2rem] border border-zinc-200 bg-white p-8 shadow-sm">
            <ContatoWhatsApp className="inline-block rounded-full bg-zinc-900 px-6 py-3 font-semibold text-white">
              Falar com o escritório no WhatsApp
            </ContatoWhatsApp>
          </div>
        </Container>
      </main>

      <Footer />
    </>
  )
}