import { useState } from "react";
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

function Dropdown({ label, items }: { label: string; items: { label: string; href: string }[] }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative" onMouseLeave={() => setOpen(false)} onKeyDown={(e) => { if (e.key === "Escape") setOpen(false); }} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}>
      <button type="button" aria-expanded={open} onClick={() => setOpen(true)} onMouseEnter={() => setOpen(true)} className="flex items-center gap-1 rounded-full px-4 py-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground">
        {label}<ChevronDown className="size-3" />
      </button>
      {open && <div className="absolute left-1/2 top-full z-50 w-60 -translate-x-1/2 pt-3"><ul className="rounded-2xl border bg-popover p-1.5 shadow-xl">
        {items.map((i) => <li key={i.href}><a href={i.href} className="block rounded-xl px-3 py-2.5 text-sm text-popover-foreground hover:bg-muted">{i.label}</a></li>)}
      </ul></div>}
    </div>
  );
}

export function SiteHeader() {
  const [mobile, setMobile] = useState(false);
  return (
    <header className="relative z-50 border-b border-border/60 bg-background/90">
      <div className="relative mx-auto flex h-20 max-w-[1400px] items-center justify-between px-5 sm:h-24 sm:px-6 lg:px-12">
        <a href={`${R}/`} aria-label="Ray Advertising home"><img src={`${R}/assets/ray-logo-site-BmwgloPU.webp`} alt="Ray Advertising" width={135} height={56} className="h-11 w-auto max-w-[110px] object-contain sm:h-14 sm:max-w-[135px]" /></a>
        <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center rounded-full border bg-muted/80 px-2 py-1.5 lg:flex" aria-label="Main">
          {NAV.map((n) => n.children ? <Dropdown key={n.label} label={n.label} items={n.children} /> : <a key={n.label} href={n.href} className="rounded-full px-4 py-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground">{n.label}</a>)}
        </nav>
        <a href="tel:+18888709196" aria-label="Call RAY Advertising at (888) 870-9196" className="hidden h-12 items-center gap-3 rounded-full border border-primary/30 bg-primary/10 py-1 pl-1 pr-5 lg:flex">
          <span className="grid size-10 place-items-center rounded-full bg-primary text-primary-foreground"><Phone className="size-4" /></span>
          <span className="leading-tight"><span className="block font-mono text-[9px] uppercase tracking-widest text-primary">• Line open</span><span className="text-sm font-semibold text-foreground">(888) 870-9196</span></span>
        </a>
        <button type="button" className="grid size-10 place-items-center rounded-full border bg-muted text-foreground lg:hidden" aria-label="Toggle menu" aria-expanded={mobile} onClick={() => setMobile((m) => !m)}>{mobile ? <X className="size-5" /> : <Menu className="size-5" />}</button>
      </div>
      {mobile && <nav className="mx-4 mb-4 rounded-2xl border bg-card p-2 lg:hidden" aria-label="Mobile">
        {NAV.map((n) => n.children ? <div key={n.label}><Dropdown label={n.label} items={n.children} /></div> : <a key={n.label} href={n.href} className="block rounded-xl px-4 py-3 text-sm text-foreground hover:bg-muted">{n.label}</a>)}
        <a href="tel:+18888709196" className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-primary/10 px-4 py-3 text-sm font-semibold text-primary"><Phone className="size-4" />(888) 870-9196</a>
      </nav>}
    </header>
  );
}
