import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Container } from "@/components/layout/container";
import Simulador from "./simulador";

export const metadata = {
  title: "Calculadora de carência do INSS | Silva Firma de Advocacia",
  description: "Conte meses de carência, confira o efeito do reingresso e identifique contribuições em atraso que precisam de análise.",
};

export default function Pagina() {
  return <>
    <Header />
    <main className="bg-[#faf8f3] text-[#10283b]">
      <section className="border-b-4 border-[#bc9e65] bg-[#091e30] text-white">
        <Container className="py-11">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#edca89]">INSS · Regras gerais de dezembro de 2026</p>
          <h1 className="mt-4 font-serif text-4xl sm:text-6xl">Calculadora de carência previdenciária</h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-stone-200">Quantos meses contam para o benefício? Confira o histórico de contribuições e veja o que muda se houve perda da qualidade de segurado. A simulação acontece no seu navegador, sem cadastro.</p>
        </Container>
      </section>
      <Container className="py-10">
        <Simulador />
        <div className="mt-10 grid gap-9 border-t border-[#bc9e65] pt-8 md:grid-cols-2">
          <section className="space-y-4 leading-7">
            <h2 className="font-serif text-3xl">Como classificar cada mês</h2>
            <p>Competência é o mês a que a contribuição se refere. Use o extrato do INSS (CNIS) e os comprovantes. Informe somente meses que podiam contar na data do fato gerador, como o início da incapacidade ou a prisão. Um pagamento posterior não garante cobertura retroativa.</p>
            <p>Para quem recolhe por conta própria, como facultativo, MEI ou contribuinte individual responsável pelo pagamento, a primeira contribuição em dia é um marco. Em regra, recolhimentos atrasados de competências anteriores a ela não contam para carência. Após perda da qualidade, verifique a nova contribuição em dia.</p>
            <p>Nos demais atrasos, confira a categoria, a data de pagamento e se houve perda da qualidade. Até confirmar, marque o intervalo como pendente. Em vínculo de emprego, a falta de recolhimento pela empresa exige conferir o vínculo e a remuneração, sem excluir automaticamente o mês.</p>
            <p>Confira separadamente valores abaixo do mínimo, períodos de benefício por incapacidade, atividade rural, regras de transição e fatos geradores antigos. A ferramenta não lê o CNIS nem valida as contribuições.</p>
          </section>
          <section className="space-y-4 leading-7">
            <h2 className="font-serif text-3xl">Carência e proteção do INSS</h2>
            <p>A carência mede os meses exigidos. A qualidade de segurado indica se a pessoa está protegida na data relevante. É possível voltar a ter essa proteção e ainda precisar de contribuições para cumprir a carência.</p>
            <p>Na regra geral após a perda, são necessários ao menos seis meses novos para aproveitar o histórico nos benefícios por incapacidade e doze para o auxílio-reclusão. Também é preciso atingir o total exigido. Para a aposentadoria por idade urbana, a calculadora usa a regra geral de 180 meses e não avalia idade nem tempo mínimo de contribuição.</p>
            <div className="grid gap-3 underline underline-offset-4">
              <Link href="/calculadora-periodo-de-graca">Verificar a data de perda da qualidade de segurado</Link>
              <Link href="/artigos/como-conferir-o-cnis">Como conferir o CNIS</Link>
              <Link href="/contato">Falar com a equipe</Link>
              <a href="https://www.planalto.gov.br/ccivil_03/leis/l8213compilado.htm#art24">Lei 8.213/1991 · Arts. 24 a 27-A</a>
              <a href="https://www.gov.br/inss/pt-br/direitos-e-deveres/beneficios-por-incapacidade/auxilio-por-incapacidade-temporaria">INSS · Hipóteses de dispensa e lista de doenças</a>
              <a href="https://www.gov.br/inss/pt-br/direitos-e-deveres/salario-maternidade/salario-maternidade">INSS · Salário-maternidade</a>
              <a href="https://www.gov.br/inss/pt-br/noticias/inss-tempo-de-contribuicao-nao-garante-cumprimento-de-carencia">INSS · Recolhimentos e carência</a>
            </div>
          </section>
        </div>
      </Container>
    </main>
    <Footer />
  </>;
}
