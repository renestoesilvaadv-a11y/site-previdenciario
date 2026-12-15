import { Container } from "@/components/layout/container";
import { artigos, dataPorExtenso } from "./conteudo";
import { Biblioteca } from "./biblioteca";

export const metadata = {
  title: "Biblioteca previdenciária | Silva Firma de Advocacia",
  description: "Pesquise artigos por benefício ou assunto. Encontre orientações sobre aposentadoria, auxílio-acidente, BPC, pensão por morte e pedidos no Meu INSS.",
};

const grupos: [string, RegExp][] = [
  ["Aposentadorias", /aposentadoria|previdencia internacional|servidor publico/],
  ["Auxílio-acidente", /auxilio acidente/],
  ["Incapacidade", /incapacidade|reabilitacao|auxilio doenca|acidente de trabalho/],
  ["BPC/LOAS", /\bbpc\b|loas|beneficio assistencial/],
  ["Pensão por morte", /pensao por morte/],
  ["Planejamento e CNIS", /planejamento|cnis|contribuicoes ao inss|qualidade de segurado|servidor publico/],
  ["Família e maternidade", /familia|maternidade|pensao por morte/],
  ["Pedidos e recursos", /pedidos ao inss|recurso|meu inss|exigencia|como pedir/],
  ["Documentos e pagamentos", /documentos|pagamento|beneficio concedido|consignado|imposto de renda|certificado|extrato|ppp|aposentadoria pendente/],
];

function normalizar(valor: string) {
  return valor.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ");
}

export default function ArtigosPage() {
  const catalogo = artigos.map(({ publicado, slug, tema, titulo, resumo, minutos }) => {
    const assunto = normalizar(tema + " " + slug);
    const categorias = grupos.filter(([, regra]) => regra.test(assunto)).map(([nome]) => nome);
    if (!categorias.length) categorias.push("Outros assuntos");
    const sinonimos = [
      categorias.includes("BPC/LOAS") ? "bpc loas assistencial" : "",
      assunto.includes("incapacidade") ? "auxilio doenca" : "",
      assunto.includes("deficiencia") ? "pcd" : "",
    ];
    return {
      publicado, slug, tema, titulo, resumo, minutos, categorias, data: dataPorExtenso(publicado),
      indice: normalizar([tema, titulo, resumo, slug, ...sinonimos].join(" ")),
    };
  });
  const categorias = [...grupos.map(([nome]) => nome), "Outros assuntos"]
    .filter(nome => catalogo.some(a => a.categorias.includes(nome)));

  return (
    <main className="bg-[#faf8f3] text-[#10283b]">
      <header className="border-b-4 border-[#bc9e65] bg-[#091e30] text-white">
        <Container className="pt-12 pb-20 md:pt-16 md:pb-24">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#edca89]">Artigos e orientações</p>
          <h1 className="mt-4 font-serif text-4xl tracking-tight sm:text-6xl lg:text-7xl">Biblioteca previdenciária</h1>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-stone-200">Encontre orientações sobre benefícios, documentos e pedidos ao INSS. Pesquise por palavra ou escolha um assunto.</p>
        </Container>
      </header>
      <Container className="pb-16">
        <Biblioteca artigos={catalogo} categorias={categorias} />
      </Container>
    </main>
  );
}
