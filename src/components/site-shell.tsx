import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { areas, formatDate, getArea, type Article } from "@/lib/content";
import logoReverse from "@/assets/brand-logo-reverse.svg";

const FIRM_NAME = "FUJII ADVOCACIA & CONSULTORIA JURÍDICA";

export function SiteHeader() {
  return (
    <header className="border-b border-border bg-background/95 backdrop-blur sticky top-0 z-20">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-5">
        <Link to="/" aria-label={`${FIRM_NAME} — página inicial`} className="flex items-center gap-3 min-w-0">
          <img src={logoReverse} alt={FIRM_NAME} width={1335} height={321} decoding="async" className="block h-14 w-auto max-w-[70vw] shrink-0 object-contain [filter:brightness(1.18)_contrast(1.12)_drop-shadow(0_0_12px_rgba(201,162,75,0.35))] md:h-[4.5rem]" />
        </Link>
        <nav className="flex items-center gap-3 text-sm shrink-0">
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
    <footer className="mt-24 border-t border-[#c9a24b]/30 bg-[#07090d] text-[#f5efe3]">
      <div className="gold-rule" />
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 md:grid-cols-3">
        <div>
          <img src={logoReverse} alt={FIRM_NAME} width={1335} height={321} loading="lazy" decoding="async" className="block h-auto w-full max-w-[22rem] object-contain [filter:brightness(1.18)_contrast(1.12)_drop-shadow(0_0_14px_rgba(201,162,75,0.35))]" />


          <p className="mt-4 text-sm opacity-70"><span className="inline-flex flex-wrap items-baseline gap-x-2"><span className="whitespace-nowrap">Dr. Domingos D. S. Fujii</span><span className="whitespace-nowrap">- Advogado -</span><span className="whitespace-nowrap">OAB/MT n.° 38237/O</span></span></p>
        </div>
        <div className="text-sm opacity-80 space-y-1">
          <a className="mb-3 inline-flex min-h-11 items-center rounded-full bg-[#c9a24b] px-5 font-semibold text-[#14100a]" href="https://wa.me/5565992348575" target="_blank" rel="noopener noreferrer">Agendar no WhatsApp</a><p>WhatsApp: (65) 9 9234-8575</p>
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
