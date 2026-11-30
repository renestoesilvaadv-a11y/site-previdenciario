import { origens, posicoes } from "@/lib/whatsapp";

export function POST(request: Request) {
  const { searchParams } = new URL(request.url);
  const origem = origens.find(item => item === searchParams.get("origem"));
  const posicao = posicoes.find(item => item === searchParams.get("posicao"));
  if (!origem || !posicao) return new Response(null, { status: 400 });
  console.info(JSON.stringify({ evento: "clique_whatsapp", origem, posicao }));
  return new Response(null, { status: 204 });
}
