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
const social = [["LinkedIn", "https://linkedin.com/company/rayadvertising", "M216,24H40A16,16,0,0,0,24,40V216a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V40A16,16,0,0,0,216,24ZM96,176a8,8,0,0,1-16,0V112a8,8,0,0,1,16,0ZM88,96a12,12,0,1,1,12-12A12,12,0,0,1,88,96Zm96,80a8,8,0,0,1-16,0V140a20,20,0,0,0-40,0v36a8,8,0,0,1-16,0V112a8,8,0,0,1,15.79-1.78A36,36,0,0,1,184,140Z"], ["Facebook", "https://www.facebook.com/rayadvertisingllc", "M232,128a104.16,104.16,0,0,1-91.55,103.26,4,4,0,0,1-4.45-4V152h24a8,8,0,0,0,8-8.53,8.17,8.17,0,0,0-8.25-7.47H136V112a16,16,0,0,1,16-16h16a8,8,0,0,0,8-8.53A8.17,8.17,0,0,0,167.73,80H152a32,32,0,0,0-32,32v24H96a8,8,0,0,0-8,8.53A8.17,8.17,0,0,0,96.27,152H120v75.28a4,4,0,0,1-4.44,4A104.15,104.15,0,0,1,24.07,124.09c2-54,45.74-97.9,99.78-100A104.12,104.12,0,0,1,232,128Z"], ["Instagram", "https://www.instagram.com/ray_advertising/", "M176,24H80A56.06,56.06,0,0,0,24,80v96a56.06,56.06,0,0,0,56,56h96a56.06,56.06,0,0,0,56-56V80A56.06,56.06,0,0,0,176,24ZM128,176a48,48,0,1,1,48-48A48.05,48.05,0,0,1,128,176Zm60-96a12,12,0,1,1,12-12A12,12,0,0,1,188,80Zm-28,48a32,32,0,1,1-32-32A32,32,0,0,1,160,128Z"], ["X", "https://x.com/RayAdvertising", "M215,219.85a8,8,0,0,1-7,4.15H160a8,8,0,0,1-6.75-3.71l-40.49-63.63L53.92,221.38a8,8,0,0,1-11.84-10.76l61.77-68L41.25,44.3A8,8,0,0,1,48,32H96a8,8,0,0,1,6.75,3.71l40.49,63.63,58.84-64.72a8,8,0,0,1,11.84,10.76l-61.77,67.95,62.6,98.38A8,8,0,0,1,215,219.85Z"]] as const;

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t bg-footer text-foreground">
      <div aria-hidden="true" className="footer-rule pointer-events-none absolute inset-x-0 top-0 h-px" />
      <div className="mx-auto max-w-[1200px] px-5 pb-28 pt-12 sm:px-6 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <a href={`${R}/`} aria-label="Ray Advertising home"><img src={`${R}/assets/ray-logo-site-BmwgloPU.webp`} alt="Ray Advertising" loading="lazy" width={154} height={64} className="h-16 w-auto max-w-[180px] object-contain" /></a>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted-foreground">High intent. High impact. Connecting real consumer demand with businesses ready to serve it.</p>
            <div className="mt-6 flex items-center gap-3">
              {social.map(([name, href, d]) => <a key={name} href={href} target="_blank" rel="noreferrer noopener" aria-label={`Ray Advertising on ${name}`} className={`social-${name.toLowerCase()} grid size-11 place-items-center rounded-full shadow-sm ring-1 ring-border transition hover:-translate-y-0.5`}><svg viewBox="0 0 256 256" className="size-6 fill-current" aria-hidden="true"><path d={d} /></svg></a>)}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4 lg:col-span-8">
            {cols.map((c) => <div key={c.title}><h2 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-nav-muted">{c.title}</h2><ul className="mt-3 space-y-1">{c.links.map(([label, href]) => <li key={label}><a href={href} {...(href?.startsWith(E) ? { target: "_blank", rel: "noreferrer noopener" } : {})} className="inline-flex min-h-9 items-center text-sm text-muted-foreground transition-colors hover:text-primary">{label}</a></li>)}</ul></div>)}
          </div>
        </div>
        <div className="mt-14 border-t pt-10">
          <p className="text-center text-[11px] font-semibold uppercase tracking-[0.18em] text-nav-muted">Trusted & recognized</p>
          <div aria-label="Trust and recognition badges" className="mt-7 flex flex-wrap items-center justify-center gap-x-10 gap-y-8 sm:gap-x-14">
            {badges.map(([alt, path]) => <img key={alt} src={`${R}${path}`} alt={alt} loading="lazy" width={150} height={56} className="h-12 w-auto max-w-[150px] object-contain sm:h-14" />)}
          </div>
        </div>
        <div className="mt-12 border-t pt-7 text-center text-xs text-nav-muted">© 2026 RAY Advertising. All rights reserved.</div>
      </div>
    </footer>
  );
}
