import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Container } from "@/components/layout/container";
import { ContatoWhatsApp } from "@/components/contato-whatsapp";

export const metadata = {
  title: "Planejamento previdenciário | Silva Firma de Advocacia",
  description: "Veja como conferir o CNIS, comparar cenários de aposentadoria e organizar seus próximos passos. Conheça as etapas e um exemplo fictício de relatório.",
};

const etapas = [
  ["Conversa inicial", "Você conta onde trabalhou, como contribui hoje e o que deseja decidir. A equipe identifica os documentos necessários e combina o escopo da análise com você."],
  ["Conferência do histórico", "Comparamos o extrato do INSS com as carteiras de trabalho e os comprovantes disponíveis. Separamos os períodos confirmados daqueles que ainda precisam de prova."],
  ["Comparação de cenários", "Avaliamos as regras aplicáveis, as possíveis datas de aposentadoria e as estimativas de valor conforme o histórico e as hipóteses de contribuição futura."],
  ["Relatório e conversa de entrega", "Explicamos as diferenças entre as alternativas e organizamos uma sequência de providências. Você pode esclarecer dúvidas antes de decidir como seguir."],
];

export default function Planejamento() {
  return <>
    <Header />
    <main className="bg-[#faf8f3] text-[#10283b]">
      <section className="border-b-4 border-[#bc9e65] bg-[#091e30] text-white">
        <Container className="grid items-center gap-10 py-12 lg:grid-cols-[1.5fr_1fr] lg:gap-20 lg:py-20">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-[#edca89]">Planejamento previdenciário</p>
            <h1 className="mt-5 font-serif text-4xl leading-[1.1] tracking-tight sm:text-6xl">Quando faz sentido pedir sua aposentadoria?</h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-stone-200">Antes de escolher uma data, vale conferir se todo o seu trabalho aparece no extrato do INSS. O planejamento ajuda a comparar o que muda se você corrigir um vínculo ou continuar contribuindo.</p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <a href="#exemplo" className="rounded bg-[#e5bd6b] px-5 py-3 font-semibold text-[#10283b] hover:bg-[#f1ce85]">Ver exemplo de relatório</a>
              <Link href="/calculadora" className="py-2 underline decoration-[#edca89] underline-offset-4">Simular tempo de contribuição</Link>
            </div>
          </div>
          <div className="border-l-2 border-[#bc9e65] pl-6 lg:pl-9">
            <h2 className="font-serif text-3xl">O que você recebe</h2>
            <ul className="mt-4 divide-y divide-white/20 leading-7 text-stone-100">
              <li className="py-3">Histórico de contribuições com as pendências identificadas</li>
              <li className="py-3">Comparação de datas e valores estimados, com as condições de cada cenário</li>
              <li className="py-3">Lista de documentos e próximos passos em ordem de prioridade</li>
            </ul>
            <ContatoWhatsApp className="mt-5 inline-block font-semibold text-[#edca89] underline underline-offset-4">Perguntar sobre o atendimento pelo WhatsApp</ContatoWhatsApp>
          </div>
        </Container>
      </section>
      <section id="exemplo">
        <Container className="grid items-start gap-8 py-14 lg:grid-cols-[2fr_3fr] lg:gap-16 lg:py-20">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-[#795b27]">Exemplo fictício</p>
            <h2 className="mt-4 font-serif text-4xl leading-tight">Um ano de trabalho ficou fora do extrato. O que muda?</h2>
            <p className="mt-5 text-lg leading-8">Helena comparou sua carteira de trabalho com o Cadastro Nacional de Informações Sociais (CNIS). O emprego que teve durante todo o ano de 2008 não aparece no extrato.</p>
            <p className="mt-4 leading-7 text-slate-700">Neste exemplo, o ano inteiro está fora da contagem e não coincide com outro emprego. O relatório separa o tempo já registrado do que ainda depende de reconhecimento.</p>
            <Link className="mt-5 inline-block underline underline-offset-4" href="/artigos/como-conferir-o-cnis">Como conferir um emprego no CNIS</Link>
          </div>
          <article className="border-t-4 border-[#bc9e65] bg-white p-6 shadow-sm sm:p-9">
            <h3 className="font-serif text-3xl">Trecho do relatório de Helena</h3>
            <p className="mt-2 text-sm text-slate-600">Tempo de contribuição em 30/11/2026 · Dados fictícios</p>
            <dl className="my-6 grid gap-5 border-y border-stone-200 py-6 sm:grid-cols-2">
              <div><dt className="text-sm font-semibold">Pelo extrato atual</dt><dd className="mt-2 font-serif text-2xl">24 anos e 4 meses</dd></div>
              <div><dt className="text-sm font-semibold">Se o INSS reconhecer 2008</dt><dd className="mt-2 font-serif text-2xl text-[#78551c]">25 anos e 4 meses</dd></div>
            </dl>
            <p className="leading-7"><strong>Primeira providência.</strong> Separar a carteira com as anotações de admissão e saída e conferir se há contracheques ou termo de rescisão desse vínculo.</p>
            <details className="mt-5 border-t border-stone-200 pt-4">
              <summary className="cursor-pointer font-semibold leading-7">Isso antecipa a aposentadoria em um ano?</summary>
              <p className="mt-3 leading-7">Não necessariamente. A diferença é de 12 meses na contagem. Para estimar uma data, ainda é preciso verificar a idade, a carência e os requisitos da regra aplicável. Para estimar o valor, também é necessário conferir as remunerações.</p>
            </details>
          </article>
        </Container>
      </section>
      <section className="bg-white">
        <Container className="py-14">
          <h2 className="font-serif text-4xl">Como funciona o atendimento</h2>
          <ol className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {etapas.map(([titulo, texto], i) => <li key={titulo} className="border-t border-[#bc9e65] pt-4">
              <span aria-hidden="true" className="text-sm font-semibold tracking-widest text-[#795b27]">0{i+1}</span>
              <h3 className="mt-3 font-serif text-2xl">{titulo}</h3>
              <p className="mt-3 leading-7 text-slate-700">{texto}</p>
            </li>)}
          </ol>
        </Container>
      </section>
      <Container className="grid gap-8 py-14 md:grid-cols-2 md:gap-16">
        <div>
          <h2 className="font-serif text-3xl">O que separar para a primeira conversa?</h2>
          <p className="mt-4 leading-7">Se tiver à mão, reúna o CNIS atualizado, as carteiras de trabalho e os comprovantes de contribuições pagas por conta própria. Anote os períodos sobre os quais tem dúvidas. Não envie senhas ou códigos de acesso.</p>
          <p className="mt-4 leading-7">Atendimento presencial em São João da Boa Vista (SP) e online em todo o Brasil.</p>
          <ContatoWhatsApp posicao="resultado" className="mt-6 inline-block rounded bg-[#10283b] px-5 py-3 font-semibold text-white hover:bg-[#21435c]">Falar com a equipe pelo WhatsApp</ContatoWhatsApp>
        </div>
        <div>
          <h2 className="font-serif text-3xl">Quer começar por uma simulação?</h2>
          <p className="mt-4 leading-7">A calculadora do escritório estima o tempo com base nos períodos que você informar. Ela não confere seus documentos nem garante a concessão do benefício.</p>
          <Link href="/calculadora" className="mt-5 inline-block font-semibold underline underline-offset-4">Abrir a calculadora do escritório</Link>
          <p className="mt-5"><a className="underline underline-offset-4" href="https://www.gov.br/inss/pt-br/noticias/aposentadoria-o-que-pode-ser-conferido-no-meu-inss-antes-de-fazer-o-pedido/">Orientações oficiais do INSS antes de fazer o pedido</a></p>
        </div>
      </Container>
    </main>
    <Footer />
  </>;
}
