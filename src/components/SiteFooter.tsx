const R = "https://www.rayadvertising.com";
const E = "https://rayadvertising.everflowclient.io";
const cols = [
  { title: "Products", links: [["Pay Per Call", `${R}/services#pay-per-call`], ["Lead Generation", `${R}/services#lead-generation`]] },
  { title: "Company", links: [["About Us", `${R}/about`], ["Careers", `${R}/careers`], ["Blog", `${R}/blog`], ["Contact Us", `${R}/contact`]] },
  { title: "Account", links: [["Advertiser Login", `${E}/`], ["Affiliate Login", `${E}/`], ["Advertiser Sign Up", `${E}/advertiser/signup`], ["Affiliate Sign Up", `${E}/affiliate/signup`]] },
  { title: "Legal", links: [["Privacy Policy", `${R}/privacy`], ["Terms & Conditions", `${R}/terms`], ["Cookie Policy", `${R}/cookies`]] },
];
const badges = [
  ["Top Pay Per Call Network", "/assets/offervault-badge-BIsiPI4C.webp"],
  ["uCompares Awards Winner, Best Pay Per Call Network 2026", "/images/trust-badges/ucompares-awards-2026.png"],
  ["Trustpilot", "/images/trust-badges/trustpilot.svg"],
  ["Inc. 5000", "/images/trust-badges/inc-5000.svg"],
  ["BBB Accredited Business", "/images/trust-badges/bbb.svg"],
  ["Clutch", "/images/trust-badges/clutch.svg"],
];
const social = [
  ["Facebook", "https://www.facebook.com/rayadvertisingllc", "M14 9h3V5h-3c-2.8 0-4 1.7-4 4v2H7v4h3v8h4v-8h3l1-4h-4V9.5c0-.3.2-.5.5-.5Z"],
  ["LinkedIn", "https://linkedin.com/company/rayadvertising", "M4 9h4v12H4zM6 3a2 2 0 1 1 0 4 2 2 0 0 1 0-4Zm4 6h4v1.7c.6-1 2-2 4-2 4 0 4.5 2.6 4.5 6V21h-4v-5.5c0-1.5 0-3.3-2-3.3s-2.4 1.6-2.4 3.2V21H10z"],
  ["X", "https://x.com/RayAdvertising", "M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.3-8.3L2 3h6.4l4.4 5.8Zm-1.1 16.2h1.7L7.4 4.7H5.6Z"],
  ["Instagram", "https://www.instagram.com/ray_advertising/", "M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0 8a3 3 0 1 1 0-6 3 3 0 0 1 0 6Zm5.2-9.4a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4ZM7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2Zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4Z"],
] as const;

export function SiteFooter() {
  return (
    <footer className="relative border-t bg-footer text-foreground">
      <div className="mx-auto max-w-[1200px] px-5 pb-16 pt-12 sm:px-6 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <a href={`${R}/`} aria-label="Ray Advertising home"><img src={`${R}/assets/ray-logo-site-BmwgloPU.webp`} alt="Ray Advertising" loading="lazy" width={154} height={64} className="h-16 w-auto max-w-[180px] object-contain" /></a>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted-foreground">High intent. High impact. Connecting real consumer demand with businesses ready to serve it.</p>
            <div className="mt-6 flex items-center gap-3">
              {social.map(([name, href, d]) => <a key={name} href={href} target="_blank" rel="noreferrer noopener" aria-label={`Ray Advertising on ${name}`} className={`social-${name.toLowerCase()} grid size-11 place-items-center rounded-full shadow-sm ring-1 ring-border transition hover:-translate-y-0.5`}><svg viewBox="0 0 24 24" className="size-5 fill-current" aria-hidden="true"><path d={d} /></svg></a>)}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4 lg:col-span-8">
            {cols.map((c) => <div key={c.title}><h2 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">{c.title}</h2><ul className="mt-3 space-y-1">{c.links.map(([label, href]) => <li key={label}><a href={href} {...(href?.startsWith(E) ? { target: "_blank", rel: "noreferrer noopener" } : {})} className="inline-flex min-h-9 items-center text-sm text-muted-foreground transition-colors hover:text-primary">{label}</a></li>)}</ul></div>)}
          </div>
        </div>
        <div className="mt-14 border-t pt-10">
          <p className="text-center text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">Trusted & recognized</p>
          <div aria-label="Trust and recognition badges" className="mt-7 flex flex-wrap items-center justify-center gap-x-10 gap-y-8">
            {badges.map(([alt, path]) => <img key={alt} src={`${R}${path}`} alt={alt} loading="lazy" width={150} height={56} className="h-12 w-auto max-w-[150px] object-contain sm:h-14" />)}
          </div>
        </div>
        <div className="mt-12 border-t pt-7 text-center text-xs text-muted-foreground">© 2026 RAY Advertising. All rights reserved.</div>
      </div>
    </footer>
  );
}
