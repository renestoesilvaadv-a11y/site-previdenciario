export const escritorio = {
  nome: "Silva Firma de Advocacia",
  site: "https://www.silvafirmadeadvocacia.com.br",
  telefone: "(19) 98249-8548",
  telefoneE164: "+5519982498548",
  endereco: "Rua Prudente de Moraes, 457 – Centro",
  cidade: "São João da Boa Vista",
  uf: "SP",
  cep: "13870-050",
  mapa: "https://maps.app.goo.gl/AeWGbbjQJpQ1n3zd6?g_st=ic",
  horario: "Segunda a sexta, das 8h às 17h",
} as const;

export const dadosEstruturadosEscritorio = {
  "@context": "https://schema.org",
  "@type": "LegalService",
  "@id": escritorio.site + "/#escritorio",
  name: escritorio.nome,
  url: escritorio.site,
  description: "Advocacia previdenciária em São João da Boa Vista (SP), com atendimento presencial e online em todo o Brasil.",
  telephone: escritorio.telefoneE164,
  address: {
    "@type": "PostalAddress",
    streetAddress: escritorio.endereco,
    addressLocality: escritorio.cidade,
    addressRegion: escritorio.uf,
    postalCode: escritorio.cep,
    addressCountry: "BR",
  },
  hasMap: escritorio.mapa,
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "08:00",
    closes: "17:00",
  },
  areaServed: { "@type": "Country", name: "Brasil" },
};
