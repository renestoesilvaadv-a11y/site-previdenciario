import { cidades, raiz } from "./cidades";
export default function sitemap() {
  return [{url:raiz}, ...cidades.map(c=>({url:raiz+"/"+c.slug}))];
}
