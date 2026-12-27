import { Link } from "@tanstack/react-router";
import { MessageCircle } from "lucide-react";
import type { ReactNode } from "react";
import { areas, formatDate, getArea, type Article } from "@/lib/content";
import logoReverse from "@/assets/brand-logo-reverse.svg";

const FIRM_NAME = "FUJII ADVOCACIA & CONSULTORIA JURÍDICA";
const WHATSAPP_LINK =
  "https://wa.me/5565992348575?text=" +
  encodeURIComponent("Olá! Gostaria de agendar um atendimento com a Fujii Advocacia & Consultoria Jurídica.");
const CHAT_LINK = "https://www.fujiiadvogados.com.br/#chat";

function WhatsappIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.28-1.38a9.9 9.9 0 0 0 4.76 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 1.82c2.16 0 4.19.84 5.72 2.37a8.04 8.04 0 0 1 2.37 5.72c0 4.46-3.63 8.09-8.09 8.09a8.1 8.1 0 0 1-4.13-1.13l-.3-.18-3.13.82.84-3.05-.2-.31a8.03 8.03 0 0 1-1.23-4.24c0-4.46 3.63-8.09 8.15-8.09Zm-2.5 4.06c-.18 0-.47.07-.72.34-.25.27-.95.93-.95 2.26s.98 2.62 1.11 2.8c.14.18 1.9 2.9 4.61 3.96.64.28 1.14.44 1.53.56.64.2 1.23.17 1.69.11.52-.08 1.59-.65 1.81-1.28.22-.63.22-1.17.16-1.28-.07-.11-.25-.18-.52-.31-.27-.14-1.59-.79-1.84-.88-.25-.09-.43-.14-.61.14-.18.27-.7.88-.86 1.06-.16.18-.32.2-.59.07-.27-.14-1.13-.42-2.16-1.33-.8-.71-1.34-1.59-1.5-1.86-.16-.27-.02-.42.12-.55.12-.12.27-.32.4-.48.14-.16.18-.27.27-.45.09-.18.05-.34-.02-.48-.07-.14-.6-1.47-.83-2.01-.22-.53-.44-.46-.6-.47h-.5Z" />
    </svg>
  );
}

export function SiteHeader() {
  return (
    <header className="border-b border-border bg-background/95 backdrop-blur sticky top-0 z-20">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-5 py-5">
        <Link to="/" aria-label={`${FIRM_NAME} — página inicial`} className="order-1 flex items-center gap-3 min-w-0">
          <img src={logoReverse} alt={FIRM_NAME} width={1335} height={321} decoding="async" className="block h-14 w-auto max-w-[70vw] shrink-0 object-contain [filter:drop-shadow(0_0_12px_rgba(168,123,60,0.35))] md:h-[4.5rem]" />
        </Link>
        {/* WhatsApp e Chat no topo, lado a lado e sempre visíveis (sem flutuante inferior) */}
        <div className="order-3 flex w-full items-center justify-center gap-2 sm:order-2 sm:w-auto">
          <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" aria-label="Conversar no WhatsApp +55 (65) 99234-8575 (abre em nova aba)" title="WhatsApp (65) 99234-8575" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#a87b3c]/60 bg-[#07090d] px-4 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#a87b3c]/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a87b3c]">
            <WhatsappIcon className="h-5 w-5 shrink-0 text-[#25D366] [filter:drop-shadow(0_0_1px_rgba(0,0,0,0.7))]" />
            WhatsApp
          </a>
          <a href={CHAT_LINK} aria-label="Abrir chat de atendimento do site" title="Chat do site" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#a87b3c]/60 bg-[#07090d] px-4 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#a87b3c]/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a87b3c]">
            <MessageCircle className="h-5 w-5 shrink-0 text-white" aria-hidden="true" />
            Chat
          </a>
        </div>
        <nav className="order-2 flex items-center gap-3 text-sm shrink-0 sm:order-3">
          <Link to="/" className="text-muted-foreground hover:text-foreground" activeProps={{ className: "text-foreground" }} activeOptions={{ exact: true }}>Início</Link>
          <Link to="/biblioteca" className="text-muted-foreground hover:text-foreground" activeProps={{ className: "text-foreground" }}>Biblioteca</Link>
        </nav>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-6xl gap-6 overflow-x-auto px-5 py-2.5 text-xs uppercase tracking-[0.18em]">
          {areas.map((a) => (
            <Link key={a.slug} to="/area/$slug" params={{ slug: a.slug }} className="shrink-0 text-muted-foreground hover:text-gold-deep" activeProps={{ className: "text-gold-deep" }}>
              {a.short}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-[#a87b3c]/30 bg-[#07090d] text-[#f5efe3]">
      <div className="gold-rule" />
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 md:grid-cols-3">
        <div>
          <img src={logoReverse} alt={FIRM_NAME} width={1335} height={321} loading="lazy" decoding="async" className="block h-auto w-full max-w-[22rem] object-contain [filter:drop-shadow(0_0_14px_rgba(168,123,60,0.35))]" />


          <p className="mt-4 text-sm opacity-70"><span className="inline-flex flex-wrap items-baseline gap-x-2"><span className="whitespace-nowrap">Dr. Domingos D. S. Fujii</span><span className="whitespace-nowrap">- Advogado -</span><span className="whitespace-nowrap">OAB/MT n.° 38237/O</span></span></p>
        </div>
        <div className="text-sm opacity-80 space-y-1">
          <p className="text-white">WhatsApp: (65) 9 9234-8575</p>
          <p>atendimento@fujiiadvogados.com.br</p>
          <p>@fujiiadvogados</p>
          <a className="block underline" href="https://www.fujiiadvogados.com.br">Site institucional Fujii ↗</a>
          <Link className="block underline" to="/admin">Administração editorial</Link>
        </div>
        <p className="text-xs opacity-60 leading-relaxed">
          Conteúdo de caráter informativo e acadêmico. Não substitui a consulta a um advogado para a análise do caso concreto.
        </p>
      </div>
    </footer>
  );
}

export function Page({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  );
}

export function ArticleCard({ article, large }: { article: Article; large?: boolean }) {
  const area = getArea(article.area);
  return (
    <Link to="/artigo/$slug" params={{ slug: article.slug }} className="group block border-t border-border pt-5">
      <div className="flex items-center gap-3">
        <span className="eyebrow">{area?.name}</span>
        <span className="text-xs text-muted-foreground">· {article.type}</span>
      </div>
      <h3 className={`mt-3 text-foreground group-hover:text-gold-deep transition-colors leading-tight ${large ? "text-4xl md:text-5xl" : "text-2xl"}`}>
        {article.title}
      </h3>
      <p className="mt-3 text-muted-foreground">{article.excerpt}</p>
      <p className="mt-4 text-xs text-muted-foreground">{formatDate(article.date)} · {article.readMinutes} min de leitura</p>
    </Link>
  );
}
