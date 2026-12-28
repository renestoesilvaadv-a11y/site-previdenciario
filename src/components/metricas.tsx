"use client";

import { useEffect, useState } from "react";

const id = "G-VY0NPHS28Z";
const storageKey = "silva:analytics:v1";
type Choice = "aceitar" | "recusar";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

function startAnalytics() {
  if (document.getElementById("silva-ga4")) return;
  window.dataLayer ??= [];
  window.gtag = function () {
    // gtag.js expects an Arguments object.
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  window.gtag("consent", "default", {
    analytics_storage: "granted", ad_storage: "denied",
    ad_user_data: "denied", ad_personalization: "denied",
  });
  window.gtag("js", new Date());
  window.gtag("config", id, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });
  const script = document.createElement("script");
  script.id = "silva-ga4";
  script.async = true;
  script.src = "https://www.googletagmanager.com/gtag/js?id=" + id;
  document.head.appendChild(script);
}

export function Metricas() {
  const [open, setOpen] = useState<boolean | null>(null);
  useEffect(() => {
    if (!["www.silvafirmadeadvocacia.com.br", "silvafirmadeadvocacia.com.br"].includes(location.hostname)) return;
    let saved = null;
    try { saved = localStorage.getItem(storageKey); } catch { /* storage disabled */ }
    if (saved === "aceitar") startAnalytics();
    const initial = saved !== "aceitar" && saved !== "recusar";
    const frame = requestAnimationFrame(() => setOpen(initial));
    return () => cancelAnimationFrame(frame);
  }, []);

  function choose(value: Choice) {
    try { localStorage.setItem(storageKey, value); } catch { /* session only */ }
    setOpen(false);
    if (value === "aceitar") startAnalytics();
    else if (document.getElementById("silva-ga4")) {
      Object.assign(window, { ["ga-disable-" + id]: true });
      for (const entry of document.cookie.split(";")) {
        const key = entry.trim().split("=")[0];
        if (key === "_ga" || key.startsWith("_ga_")) {
          for (const domain of ["", "; Domain=silvafirmadeadvocacia.com.br"]) {
            document.cookie = key + "=; Max-Age=0; Path=/" + domain;
          }
        }
      }
      location.reload();
    }
  }

  if (open === null) return null;
  if (!open) return (
    <div className="bg-white py-3 text-center text-xs text-slate-700">
      <button type="button" className="underline" onClick={() => setOpen(true)}>Preferências de cookies</button>
    </div>
  );
  const style = "rounded-md border border-slate-400 px-4 py-2 font-medium hover:bg-slate-100";
  return (
    <aside aria-label="Preferências de cookies" className="fixed bottom-20 left-4 right-4 z-50 max-h-[65vh] max-w-md overflow-auto rounded-xl border border-slate-200 bg-white p-5 text-sm text-slate-900 shadow-xl sm:bottom-5">
      <strong className="text-base">Cookies de análise</strong>
      <p className="my-3">Com sua autorização, usamos o Google Analytics para medir visitas, páginas acessadas e cliques no WhatsApp. Você pode mudar sua escolha no fim da página.</p>
      <div className="flex flex-wrap gap-3">
        <button type="button" className={style} onClick={() => choose("recusar")}>Recusar</button>
        <button type="button" className={style} onClick={() => choose("aceitar")}>Aceitar</button>
      </div>
    </aside>
  );
}
