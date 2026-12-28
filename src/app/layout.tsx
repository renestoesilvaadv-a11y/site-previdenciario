import { Metricas } from "@/components/metricas";
import { ContatoWhatsApp } from "@/components/contato-whatsapp";
import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Silva Firma de Advocacia | Direito Previdenciário",
  description: "Advocacia previdenciária em São João da Boa Vista e atendimento online em todo o Brasil.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className="bg-white text-zinc-900 antialiased">
        {children}

        <ContatoWhatsApp posicao="flutuante"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Falar com o escritório no WhatsApp"
          className="fixed bottom-4 right-4 z-50 grid size-12 place-items-center rounded-full border border-white/40 bg-emerald-800 text-white shadow-md hover:bg-emerald-900"
        >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 32 32"
              fill="currentColor"
              className="relative h-8 w-8"
            >
              <path d="M19.11 17.2c-.27-.13-1.58-.78-1.82-.87-.24-.09-.42-.13-.59.14-.17.27-.68.87-.83 1.05-.15.18-.31.2-.58.07-.27-.13-1.14-.42-2.17-1.34-.8-.71-1.34-1.59-1.5-1.86-.16-.27-.02-.41.11-.54.12-.12.27-.31.4-.47.13-.16.18-.27.27-.45.09-.18.04-.34-.02-.47-.07-.13-.59-1.43-.81-1.95-.21-.51-.43-.44-.59-.45h-.5c-.18 0-.47.07-.72.34-.25.27-.95.93-.95 2.27s.97 2.64 1.11 2.82c.13.18 1.9 2.89 4.6 4.05.64.28 1.14.45 1.53.57.64.2 1.22.17 1.68.1.51-.08 1.58-.65 1.8-1.28.22-.63.22-1.17.16-1.28-.07-.11-.24-.18-.51-.31Z" />
              <path d="M16.03 3.2c-7.03 0-12.74 5.68-12.74 12.68 0 2.24.59 4.43 1.71 6.35L3.2 28.8l6.74-1.77a12.85 12.85 0 0 0 6.09 1.55h.01c7.03 0 12.76-5.69 12.76-12.69 0-3.39-1.33-6.58-3.72-8.98A12.66 12.66 0 0 0 16.03 3.2Zm0 23.24h-.01a10.7 10.7 0 0 1-5.45-1.49l-.39-.23-4 .98 1.07-3.9-.25-.4a10.48 10.48 0 0 1-1.63-5.57c0-5.83 4.79-10.57 10.68-10.57 2.85 0 5.52 1.1 7.53 3.11a10.47 10.47 0 0 1 3.13 7.46c0 5.83-4.79 10.61-10.68 10.61Z" />
            </svg>

        </ContatoWhatsApp>
        <Metricas />
      </body>
    </html>
  );
}