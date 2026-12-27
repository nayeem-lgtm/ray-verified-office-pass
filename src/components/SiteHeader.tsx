import { useEffect, useState } from "react";
import { ChevronDown, Menu, Phone, X } from "lucide-react";

const R = "https://www.rayadvertising.com";
const NAV = [
  { label: "About", href: `${R}/about` },
  { label: "Services", href: `${R}/services` },
  { label: "Verticals", children: [
    { label: "Insurance", href: `${R}/verticals/insurance` },
    { label: "Home Services", href: `${R}/verticals/home-services` },
    { label: "Finance", href: `${R}/verticals/finance` },
    { label: "Nutra", href: `${R}/verticals/nutra` },
    { label: "Ecommerce", href: `${R}/verticals/ecommerce` },
    { label: "Sweepstakes", href: `${R}/verticals/sweepstakes` },
    { label: "Other", href: `${R}/verticals/other` },
  ] },
  { label: "Resources", children: [
    { label: "Careers", href: `${R}/careers` },
    { label: "Blog", href: `${R}/blog` },
  ] },
  { label: "Contact Us", href: `${R}/contact` },
];

function Dropdown({ label, items, mobile = false }: { label: string; items: { label: string; href: string }[]; mobile?: boolean }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative" onMouseLeave={() => { if (!mobile) setOpen(false); }} onKeyDown={(e) => { if (e.key === "Escape") setOpen(false); }} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}>
      <button type="button" aria-expanded={open} aria-haspopup={!mobile ? true : undefined} onClick={() => setOpen((value) => !value)} className={mobile ? "flex w-full items-center justify-between rounded-xl px-4 py-3 text-sm text-foreground hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring" : "flex items-center gap-1 rounded-full px-4 py-1.5 text-sm text-nav-muted transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"}>
        {label}<ChevronDown className={`size-3 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && <div className={mobile ? "ml-2 border-l pl-2 py-1" : `absolute left-1/2 top-full z-50 -translate-x-1/2 pt-3 ${label === "Resources" ? "w-48" : "w-60"}`}><ul className={mobile ? "" : "rounded-2xl border bg-nav-surface/95 p-1.5 shadow-xl backdrop-blur-xl"}>
        {items.map((i) => <li key={i.href}><a href={i.href} className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring">{i.label}<ChevronDown aria-hidden="true" className="size-3 -rotate-90 text-primary" /></a></li>)}
      </ul></div>}
    </div>
  );
}

export function SiteHeader() {
  const [mobile, setMobile] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 20);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <header className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${scrolled || mobile ? "border-border bg-background/95 backdrop-blur-md" : "border-transparent"}`}>
      <div className="relative mx-auto flex h-20 max-w-[1400px] items-center justify-between px-5 sm:h-24 sm:px-6 lg:px-12">
        <a href={`${R}/`} aria-label="Ray Advertising home"><img src={`${R}/assets/ray-logo-site-BmwgloPU.webp`} alt="Ray Advertising" width={135} height={56} className="h-11 w-auto max-w-[110px] object-contain sm:h-14 sm:max-w-[135px]" /></a>
        <nav className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 items-center gap-1 rounded-full border bg-nav-surface/80 px-2 py-1.5 backdrop-blur-md xl:flex" aria-label="Main">
          {NAV.map((n) => n.children ? <Dropdown key={n.label} label={n.label} items={n.children} /> : <a key={n.label} href={n.href} className="rounded-full px-4 py-1.5 text-sm text-nav-muted transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring">{n.label}</a>)}
        </nav>
        <a href="tel:+18888709196" aria-label="Call RAY Advertising at (888) 870-9196" className="group hidden h-12 items-center gap-3 rounded-full border border-call/50 bg-call/12 py-1 pl-1 pr-5 backdrop-blur-md transition-colors hover:border-call hover:bg-call/20 focus-visible:ring-2 focus-visible:ring-ring xl:flex">
          <span className="grid size-10 shrink-0 place-items-center rounded-full bg-call text-call-foreground shadow-sm transition-transform group-hover:rotate-12"><Phone className="size-4 fill-current" /></span>
          <span className="whitespace-nowrap leading-tight"><span className="flex items-center gap-1.5 font-mono text-[9.6px] font-medium uppercase tracking-[0.18em] text-primary"><span className="size-1 rounded-full bg-call" />Line open</span><span className="text-sm font-semibold tabular-nums text-foreground">(888) 870-9196</span></span>
          <span aria-hidden="true" className="flex h-5 items-end gap-[3px]">{[6, 11, 16, 8].map((height) => <span key={height} className="w-[3px] rounded-full bg-call/80" style={{ height }} />)}</span>
        </a>
        <button type="button" className="grid size-10 place-items-center rounded-full border bg-nav-surface/80 text-foreground backdrop-blur-md focus-visible:ring-2 focus-visible:ring-ring xl:hidden" aria-label={mobile ? "Close menu" : "Open menu"} aria-expanded={mobile} aria-controls="mobile-navigation" onClick={() => setMobile((m) => !m)}>{mobile ? <X className="size-5" /> : <Menu className="size-5" />}</button>
      </div>
      {mobile && <nav id="mobile-navigation" className="mx-4 mb-4 max-h-[calc(100dvh-110px)] overflow-y-auto rounded-2xl border bg-nav-surface/95 p-2 shadow-xl backdrop-blur-xl xl:hidden" aria-label="Mobile" onKeyDown={(e) => { if (e.key === "Escape") setMobile(false); }}>
        {NAV.map((n) => n.children ? <Dropdown key={n.label} label={n.label} items={n.children} mobile /> : <a key={n.label} href={n.href} className="block rounded-xl px-4 py-3 text-sm text-foreground hover:bg-muted">{n.label}</a>)}
        <a href="tel:+18888709196" className="mt-2 flex items-center justify-center gap-2 rounded-xl border border-call/50 bg-call/15 px-4 py-3.5 text-sm font-semibold text-foreground"><Phone className="size-4 text-primary" />(888) 870-9196</a>
      </nav>}
    </header>
  );
}
