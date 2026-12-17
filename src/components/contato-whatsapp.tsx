"use client";

import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";
import { origemDaPagina, registrarClique, type Posicao } from "@/lib/whatsapp";

const mensagens = {
  planejamento: "Olá, li a página de planejamento previdenciário e gostaria de saber como funciona o atendimento.",
  acidente: "Olá, li o guia de auxílio-acidente e gostaria de informações sobre o atendimento.",
  inicio: "Olá, vim pela página inicial do escritório e gostaria de agendar um atendimento.",
  campanha: "Olá, li a página sobre auxílio-doença negado e gostaria de conversar com o escritório.",
  calculadora: "Olá, vim pela calculadora previdenciária do site e gostaria de agendar um atendimento.",
  contato: "Olá, vim pela página de contato e gostaria de agendar um atendimento.",
  escritorio: "Olá, visitei a página do escritório e gostaria de agendar um atendimento.",
  outras: "Olá, vim pelo site e gostaria de agendar um atendimento.",
};

export function ContatoWhatsApp({ posicao = "principal", mensagem, ...props }: Omit<ComponentProps<"a">, "href" | "onClick"> & { posicao?: Posicao; mensagem?: string }) {
  const origem = origemDaPagina(usePathname());
  return <a {...props} href={`https://wa.me/5519982498548?text=${encodeURIComponent(mensagem ?? mensagens[origem])}`} onClick={() => registrarClique(origem, posicao)} />;
}
