import { escritorio } from "@/lib/escritorio";

export function LocalizacaoEscritorio() {
  return (
    <section className="space-y-3" aria-label="Localização do escritório">
      <h2 className="font-serif text-2xl">Onde fica o escritório?</h2>
      <address className="not-italic leading-7">
        {escritorio.nome}<br />
        {escritorio.endereco}<br />
        {escritorio.cidade} – {escritorio.uf}, CEP {escritorio.cep}
      </address>
      <p className="text-sm leading-6">Horário habitual: {escritorio.horario}. Confirme o agendamento e o funcionamento em feriados e recessos antes de sair.</p>
      <a href={escritorio.mapa} target="_blank" rel="noopener noreferrer" className="inline-block font-semibold underline underline-offset-4">Ver localização no Google Maps ↗</a>
    </section>
  );
}
