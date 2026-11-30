const R = "https://www.rayadvertising.com";
const cols = [
  { title: "Services", links: [["Pay Per Call", "/paypercall"], ["Lead Generation", "/leadgeneration"], ["Affiliate Marketing", "/affiliatenetwork"], ["Media Buying", "/mediabuying"]] },
  { title: "Company", links: [["About Us", "/about-us"], ["Contact Us", "/contact"], ["Careers", "/careers"], ["Blog", "/blog"]] },
  { title: "Join US", links: [["Advertisers", "/advertiser"], ["Affiliates", "/publisher"]] },
];
const social = [
  ["Facebook", "https://www.facebook.com/rayadvertisingllc", "M14 9h3V5h-3c-2.8 0-4 1.7-4 4v2H7v4h3v8h4v-8h3l1-4h-4V9.5c0-.3.2-.5.5-.5Z"],
  ["LinkedIn", "https://www.linkedin.com/company/rayadvertising/posts/?feedView=all", "M4 9h4v12H4zM6 3a2 2 0 1 1 0 4 2 2 0 0 1 0-4Zm4 6h4v1.7c.6-1 2-2 4-2 4 0 4.5 2.6 4.5 6V21h-4v-5.5c0-1.5 0-3.3-2-3.3s-2.4 1.6-2.4 3.2V21H10z"],
  ["X", "https://x.com/rayadvertising?lang=he&mx=2", "M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.3-8.3L2 3h6.4l4.4 5.8Zm-1.1 16.2h1.7L7.4 4.7H5.6Z"],
  ["Instagram", "https://www.instagram.com/ray_advertising/", "M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0 8a3 3 0 1 1 0-6 3 3 0 0 1 0 6Zm5.2-9.4a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4ZM7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2Zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4Z"],
] as const;

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-navy text-on-navy">
      <img src={`${R}/static/images/Assets/FooterBG.webp`} alt="" role="presentation" loading="lazy" className="absolute inset-0 size-full object-cover opacity-60" />
      <div className="relative mx-auto max-w-[1320px] px-4 pt-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          <div>
            <a href={`${R}/`} aria-label="Ray Advertising home">
              <img src={`${R}/static/images/Assets/Logo.webp`} alt="Logo" loading="lazy" width={369} height={228} className="w-40" />
            </a>
            <div className="mt-5 flex gap-3">
              {social.map(([name, href, d]) => (
                <a key={name} href={href} target="_blank" rel="noreferrer" aria-label={`Ray Advertising on ${name}`} className="grid size-9 place-items-center rounded-full bg-white-token/10 hover:bg-white-token/25">
                  <svg viewBox="0 0 24 24" className="size-4 fill-current"><path d={d} /></svg>
                </a>
              ))}
            </div>
          </div>
          {cols.map((c) => (
            <div key={c.title}>
              <h2 className="mb-4 text-lg font-bold">{c.title}</h2>
              <ul className="space-y-2">
                {c.links.map(([l, p]) => <li key={l}><a href={`${R}${p}`} className="opacity-90 hover:opacity-100 hover:underline">{l}</a></li>)}
              </ul>
            </div>
          ))}
          <div>
            <h2 className="mb-4 text-lg font-bold">USA Office:</h2>
            <p className="opacity-90">1267 Willis ST STE 200<br />Redding CA 96001 USA</p>
            <p className="mt-3"><a href="tel:+8888709196" className="hover:underline">(888) 870-9196</a></p>
            <p className="mt-3"><a href="mailto:contact@rayadvertising.com" className="hover:underline">contact@rayadvertising.com</a></p>
          </div>
        </div>
        <hr className="mt-10 border-white-token/20" />
        <div className="flex flex-wrap justify-center gap-6 py-5 text-sm">
          <a href={`${R}/privacypolicy`} className="hover:underline">Privacy Policy</a>
          <a href={`${R}/termsandconditions`} className="hover:underline">Terms and Conditions</a>
          <a href={`${R}/disclaimer`} className="hover:underline">Disclaimer</a>
        </div>
      </div>
      <div className="relative bg-navy-deep py-3 text-center text-sm">Copyright © 2026 RAY ADVERTISING | All rights reserved</div>
    </footer>
  );
}
