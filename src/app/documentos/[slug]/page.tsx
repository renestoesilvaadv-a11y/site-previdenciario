import { notFound } from "next/navigation";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { listas } from "../listas";
import Lista from "./lista";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return listas.map(({slug}) => ({slug})); }
async function obter({params}: Props) {
  const {slug} = await params;
  return listas.find(l => l.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const l = await obter(props);
  return {title: l.titulo + " | Documentos | Silva Firma de Advocacia", description: l.resumo};
}
export default async function Pagina(props: Props) {
  const l = await obter(props);
  return <>
    <div className="print:hidden"><Header /></div>
    <Lista key={l.slug} lista={l} />
    <div className="print:hidden"><Footer /></div>
  </>;
}
