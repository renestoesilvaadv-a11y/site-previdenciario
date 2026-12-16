import Image from 'next/image'
import Link from 'next/link'
import { Container } from './container'

export function Header() {
  return (
    <header className="border-b border-stone-300 bg-[#faf8f3] text-[#10283b]">
      <Container className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-4">
        <Link href="/" className="flex items-center gap-3">
          <Image src="/favicon.ico" unoptimized width={40} height={40} alt="" className="rounded-sm" />
          <span className="font-serif text-xl">Silva Firma de Advocacia</span>
        </Link>
        <nav aria-label="Menu principal" className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
          <Link href="/#areas">Áreas de atuação</Link>
          <Link href="/#sobre">O escritório</Link>
          <Link href="/#equipe">Equipe</Link>
          <Link href="/ferramentas">Ferramentas</Link>
          <Link href="/calculadora">Calculadora</Link>
          <Link href="/documentos">Documentos</Link>
          <Link href="/artigos">Artigos</Link>
          <Link href="/contato">Contato</Link>
        </nav>
      </Container>
    </header>
  )
}
