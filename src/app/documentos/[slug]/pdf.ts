// PDF A4 com fontes padrão e texto WinAnsi em hexadecimal. O fluxo em ASCII
// permite calcular os deslocamentos em bytes sem dependências externas.
export function gerarPdf(titulo: string, itens: string[], marcados: number[], slug: string) {
  const azul = "0.04 0.12 0.19";
  const ouro = "0.82 0.67 0.40";
  let fluxo = azul+" rg 0 705 595 137 re f\n"+ouro+" rg 0 701 595 4 re f\n";
  function texto(x: number, y: number, t: string, tamanho = 11, fonte = 1, cor = azul) {
    const hex = Array.from(t, c => c.charCodeAt(0).toString(16).padStart(2,"0")).join("");
    fluxo += cor+" rg BT /F"+fonte+" "+tamanho+" Tf "+x+" "+y+" Td <"+hex+"> Tj ET\n";
  }
  texto(42,800,"SILVA FIRMA DE ADVOCACIA   /   DOCUMENTOS",11,2,ouro);
  texto(42,754,titulo,25,2,"1 1 1");
  texto(42,723,"Preparação para o atendimento   |   "+marcados.length+" de "+itens.length+" itens marcados",11,1,"1 1 1");
  let y = 659;
  itens.forEach((item,i) => {
    fluxo += azul+" RG 1 w 43 "+(y-2)+" 12 12 re S\n";
    if (marcados.includes(i)) fluxo += "2 w 45 "+(y+4)+" m 49 "+y+" l 54 "+(y+8)+" l S\n";
    let linha = "";
    for (const palavra of item.split(" ")) {
      if (linha.length + palavra.length > 74) {
        texto(68,y,linha); y -= 16; linha = "";
      }
      linha += (linha ? " " : "") + palavra;
    }
    texto(68,y,linha);
    y -= 33;
  });
  texto(42,193,"Anotações",12,2);
  fluxo += "0.78 0.78 0.78 RG 0.7 w 42 165 m 553 165 l S 42 139 m 553 139 l S\n";
  texto(42,109,"Lista orientativa. Confira as exigências do seu pedido no Meu INSS.",10);
  texto(42,92,"Não compartilhe senhas ou códigos de acesso. Edição de 15/12/2026.",10);
  texto(42,62,"São João da Boa Vista - SP   |   WhatsApp (19) 98249-8548",10,2);
  texto(42,45,"www.silvafirmadeadvocacia.com.br/documentos/"+slug,10);
  const objetos = [
    "/Type /Catalog /Pages 2 0 R",
    "/Type /Pages /Kids [3 0 R] /Count 1",
    "/Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R",
    "/Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding",
    "/Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding",
  ];
  let pdf = "%PDF-1.4\n";
  const offsets: number[] = [];
  [...objetos.map(o => "<< "+o+" >>"), "<< /Length "+fluxo.length+" >>\nstream\n"+fluxo+"endstream"].forEach((o,i) => {
    offsets.push(pdf.length);
    pdf += (i+1)+" 0 obj\n"+o+"\nendobj\n";
  });
  const inicio = pdf.length;
  pdf += "xref\n0 7\n0000000000 65535 f \n";
  for (const n of offsets) pdf += String(n).padStart(10,"0")+" 00000 n \n";
  return pdf+"trailer\n<< /Size 7 /Root 1 0 R >>\nstartxref\n"+inicio+"\n%%EOF\n";
}
