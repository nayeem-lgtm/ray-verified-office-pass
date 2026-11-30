import { useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";

const R = "https://www.rayadvertising.com";
type Item = { label: string; href?: string; children?: { label: string; href: string }[] };
const NAV: Item[] = [
  { label: "About", href: `${R}/about-us` },
  { label: "Services", children: [
    { label: "Pay Per Call", href: `${R}/paypercall` },
    { label: "Lead Generation", href: `${R}/leadgeneration` },
    { label: "Affiliate Network", href: `${R}/affiliatenetwork` },
    { label: "Media Buying", href: `${R}/mediabuying` },
  ] },
  { label: "Events", href: `${R}/events` },
  { label: "Company", children: [
    { label: "Careers", href: `${R}/careers` },
    { label: "Contact Us", href: `${R}/contact` },
  ] },
  { label: "Blog", href: `${R}/blog` },
];
const GET_STARTED = [
  { label: "Publisher", href: `${R}/publisher` },
  { label: "Advertiser", href: `${R}/advertiser` },
];

function Dropdown({ label, items, button }: { label: string; items: { label: string; href: string }[]; button?: boolean }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative" onMouseLeave={() => setOpen(false)}>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        onMouseEnter={() => setOpen(true)}
        className={button
          ? "flex items-center gap-2 rounded-md bg-white-token px-5 py-3 font-semibold text-navy"
          : "flex items-center gap-1 py-2 font-semibold text-on-navy"}
      >
        {label} <ChevronDown className="size-4" />
      </button>
      {open && (
        <ul className="absolute right-0 z-50 min-w-48 rounded-md border bg-popover py-2 shadow-lg">
          {items.map((i) => (
            <li key={i.href}>
              <a href={i.href} className="block px-4 py-2 text-sm text-popover-foreground hover:bg-muted">{i.label}</a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function SiteHeader() {
  const [mobile, setMobile] = useState(false);
  return (
    <header className="bg-navy">
      <div className="mx-auto flex max-w-[1320px] items-center justify-between px-4 py-3">
        <a href={`${R}/`} aria-label="Ray Advertising home">
          <img src={`${R}/static/images/Assets/Logo-118.webp`} alt="Ray Advertising" width={118} height={80} className="h-16 w-auto" />
        </a>
        <nav className="hidden items-center gap-9 lg:flex" aria-label="Main">
          {NAV.map((n) => n.children
            ? <Dropdown key={n.label} label={n.label} items={n.children} />
            : <a key={n.label} href={n.href} className="font-semibold text-on-navy hover:opacity-80">{n.label}</a>)}
          <Dropdown label="Get Started" items={GET_STARTED} button />
        </nav>
        <button type="button" className="text-on-navy lg:hidden" aria-label="Toggle menu" onClick={() => setMobile((m) => !m)}>
          {mobile ? <X /> : <Menu />}
        </button>
      </div>
      {mobile && (
        <nav className="space-y-1 px-4 pb-4 lg:hidden" aria-label="Mobile">
          {[...NAV.flatMap((n) => n.children ?? [{ label: n.label, href: n.href! }]), ...GET_STARTED].map((i) => (
            <a key={i.href} href={i.href} className="block py-2 font-semibold text-on-navy">{i.label}</a>
          ))}
        </nav>
      )}
    </header>
  );
}
