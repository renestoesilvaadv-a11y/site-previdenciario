export const artigos = [
  {
    slug: "auxilio-acidente-e-retorno-ao-trabalho",
    tema: "Auxílio-acidente",
    titulo: "Voltei a trabalhar depois do acidente. O que vale observar?",
    resumo: "A dificuldade que ficou pode aparecer em uma tarefa específica. Veja como descrever a rotina de trabalho e organizar os documentos para uma análise individual.",
    secoes: [
      ["Comece pela atividade que você exercia", "Pense em uma costureira que voltou a operar a máquina depois de fraturar o punho. Ela consegue costurar, mas precisa interromper o trabalho para descansar a mão quando corta tecidos grossos. Para entender o caso, importa saber o que ela fazia antes do acidente, qual movimento ficou limitado e como essa mudança afeta o serviço."],
      ["O que o INSS avalia", "O auxílio-acidente é um benefício de natureza indenizatória. A análise considera se, depois da consolidação das lesões, restou sequela permanente que reduza a capacidade para o trabalho habitualmente exercido. A volta ao emprego, por si só, não encerra essa questão. Também é preciso verificar a categoria previdenciária na época do acidente. O serviço oficial abrange empregados, inclusive domésticos, trabalhadores avulsos e segurados especiais."],
      ["Como organizar o relato", "Anote a data do acidente, sua ocupação naquela época e as tarefas que exigiam esforço, precisão ou repetição. Separe os registros do atendimento inicial, os relatórios médicos mais recentes e uma descrição das suas funções. Se antes você fazia sozinho uma tarefa que agora exige ajuda, registre qual era a tarefa e quando a dificuldade aparece. Esse detalhe ajuda a relacionar os documentos à sua rotina."],
    ],
    fonte: "Solicitar auxílio-acidente no INSS",
    url: "https://www.gov.br/pt-br/servicos/solicitar-auxilio-acidente",
  },
  {
    slug: "como-conferir-o-cnis",
    tema: "Planejamento previdenciário",
    titulo: "Como conferir um emprego no seu extrato do INSS",
    resumo: "Use um vínculo que você conhece bem para comparar as datas e os salários do CNIS com a carteira de trabalho e os holerites.",
    secoes: [
      ["Escolha o extrato com remunerações", "No Meu INSS, procure por “Extrato de Contribuição (CNIS)”. Para conferir tanto o período de um emprego quanto os valores registrados mês a mês, escolha a versão com relações previdenciárias e remunerações. Salve o arquivo com a data da consulta. Assim você sabe qual versão usou quando for retomar a conferência."],
      ["Faça a comparação mês a mês", "Comece pelo emprego do qual você tem mais documentos. Compare o nome da empresa, a admissão e o desligamento com a carteira de trabalho. Escolha então um mês para o qual você guardou o holerite. Localize a competência correspondente no extrato e confira a base de contribuição indicada no comprovante. O valor líquido depositado na conta pode incluir descontos e não serve, sozinho, para essa comparação."],
      ["Registre o que precisa ser esclarecido", "Imagine que você tenha um holerite de abril, mas o vínculo no extrato só comece em maio. Anote o mês, o nome do empregador e a diferença observada. Guarde o holerite e a página da carteira que registra a admissão. Uma lista objetiva permite avaliar cada divergência antes de estimar tempo de contribuição ou valor de aposentadoria."],
    ],
    fonte: "Emitir extrato de contribuição (CNIS)",
    url: "https://www.gov.br/pt-br/servicos/emitir-extrato-de-contribuicao-cnis",
  },
  {
    slug: "como-organizar-documentos-do-trabalho-rural",
    tema: "Aposentadoria rural",
    titulo: "Trabalho rural em família: como organizar os documentos por período",
    resumo: "Uma linha do tempo ajuda a relacionar cada documento ao local de trabalho, à atividade exercida e às pessoas que trabalhavam com você.",
    secoes: [
      ["Reconstrua a rotina antes de separar os papéis", "Em uma folha, divida sua história por propriedade ou localidade. Para cada período, anote o município, o que a família produzia, quem trabalhava junto e como usava a terra. Se houve mudança para a cidade, emprego com carteira assinada ou retorno ao campo, marque essas passagens. Quando uma data for aproximada, identifique a dúvida."],
      ["Ligue cada documento a um período", "Separe os documentos por ano. Uma nota de comercialização da produção, por exemplo, pode trazer a data, o nome do produtor e o local. Se estiver em nome de um familiar, anote quem é essa pessoa e qual era a relação de vocês com a atividade descrita. Guarde cópias legíveis de todas as páginas. O valor de cada registro depende do que ele demonstra em conjunto com os demais elementos do caso."],
      ["Prepare as informações da autodeclaração", "Para quem trabalhou como segurado especial, a autodeclaração rural reúne informações sobre a atividade exercida. Consulte as instruções do INSS e use a linha do tempo para conferir períodos e locais antes de preencher. Se uma data ou propriedade aparecer de forma diferente em dois documentos, separe ambos e identifique o ponto que precisa ser esclarecido."],
    ],
    fonte: "Autodeclaração rural do segurado especial",
    url: "https://www.gov.br/inss/pt-br/saiba-mais/rural/autodeclaracao-rural",
  },
].map(artigo => ({
  ...artigo,
  publicado: "2026-11-30",
  minutos: Math.ceil([artigo.resumo, ...artigo.secoes.flat()].join(" ").split(/\s+/).length / 180),
}));

export function dataPorExtenso(data: string) {
  return new Intl.DateTimeFormat("pt-BR", { dateStyle: "long", timeZone: "UTC" }).format(new Date(data));
}
