import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useMutation } from "@tanstack/react-query";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { BadgeCheck, Printer, ShieldCheck, XCircle } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { WalletButtons } from "@/components/WalletButtons";
import { Button } from "@/components/ui/button";
import { lookupEmployee } from "@/lib/employees.functions";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Virtual Office ID | Ray Advertising" },
      { name: "description", content: "Ray Advertising employees: request your verified virtual office ID card with your employee ID." },
      { property: "og:title", content: "Virtual Office ID | Ray Advertising" },
      { property: "og:description", content: "Request your verified Ray Advertising virtual office ID card." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const fmt = (d: string) => new Date(d + "T00:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

function Index() {
  const [id, setId] = useState("");
  const [walletNote, setWalletNote] = useState<string | null>(null);
  const [inputError, setInputError] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const resultRef = useRef<HTMLElement>(null);
  const lookup = useServerFn(lookupEmployee);
  const m = useMutation({ mutationFn: (employeeId: string) => lookup({ data: { employeeId } }) });
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (m.isPending) return;
    setWalletNote(null);
    m.reset();
    const employeeId = id.trim();
    setInputError(!employeeId);
    if (!employeeId) {
      inputRef.current?.focus();
      return;
    }
    m.mutate(employeeId);
  };
  const res = m.data;
  useEffect(() => {
    if (!m.isSuccess && !m.isError) return;
    resultRef.current?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
      block: "start",
    });
    resultRef.current?.focus({ preventScroll: true });
  }, [m.isSuccess, m.isError, m.submittedAt]);

  return (
    <div className="flex min-h-screen flex-col bg-background font-sans">
      <SiteHeader />
      <main id="main-content" className="flex-1">
        <section className="bg-hero px-4 pb-24 pt-14 text-center text-on-navy">
          <p className="text-sm font-semibold uppercase tracking-widest text-teal">Employee Portal</p>
          <h1 className="mx-auto mt-3 max-w-3xl text-4xl font-bold md:text-5xl">Request Your Virtual Office ID</h1>
          <p className="mx-auto mt-4 max-w-xl text-lg opacity-90">Enter your employee ID to generate your verified Ray Advertising virtual office ID card.</p>
          <form onSubmit={submit} className="mx-auto mt-8 flex max-w-lg flex-col gap-3 sm:flex-row">
            <label htmlFor="emp" className="sr-only">Employee ID</label>
            <input ref={inputRef} id="emp" value={id} onChange={(e) => { setId(e.target.value); setInputError(false); }} placeholder="e.g. RAY-1001" maxLength={40}
              aria-invalid={inputError} aria-describedby={inputError ? "employee-id-error" : undefined}
              className="h-12 flex-1 rounded-md bg-white-token px-4 text-navy outline-hidden ring-teal focus:ring-3" />
            <Button type="submit" disabled={m.isPending} className="h-12 rounded-md bg-teal px-6 font-semibold text-navy hover:bg-teal/90 disabled:opacity-60">
              {m.isPending ? "Verifying…" : "Get My ID"}
            </Button>
          </form>
          {inputError && <p id="employee-id-error" role="alert" className="mx-auto mt-3 max-w-lg text-sm text-on-navy">Please enter your employee ID.</p>}
        </section>

        <section ref={resultRef} tabIndex={-1} aria-label="Employee ID result" aria-live="polite" aria-busy={m.isPending} className="-mt-12 scroll-mt-28 px-4 pb-20 outline-none">
          {m.isError && <p role="alert" className="mx-auto max-w-md rounded-lg bg-card p-6 text-center shadow-lg">We couldn’t verify your ID right now. Please try again.</p>}
          {res && !res.found && (
            <div className="mx-auto flex max-w-md items-center gap-3 rounded-lg border bg-card p-6 shadow-lg">
              <XCircle className="size-8 shrink-0 text-destructive" />
              <p>No employee found with that ID. Check it and try again, or contact HR.</p>
            </div>
          )}
          {res?.found && (
            <div className="mx-auto max-w-md">
              <div id="id-card" className="relative overflow-hidden rounded-[28px] bg-card-premium p-7 text-on-navy shadow-card-premium ring-1 ring-white-token/15">
                <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-teal/25 blur-3xl" />
                <div aria-hidden className="pointer-events-none absolute -bottom-28 -left-20 size-72 rounded-full bg-gold/15 blur-3xl" />
                <div aria-hidden className="sheen pointer-events-none absolute inset-0" />
                <div className="relative flex items-center justify-between">
                  <img src="https://www.rayadvertising.com/static/images/Assets/Logo-118.webp" alt="Ray Advertising" className="h-10" />
                  <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-gold">Virtual Office</span>
                </div>
                <div className="relative mt-8 flex items-center gap-5">
                  <div className="relative shrink-0">
                    <img
                      src={res.employee.photo}
                      alt={`Photo of ${res.employee.name}`}
                      width={1024}
                      height={1024}
                      loading="lazy"
                      className="size-20 shrink-0 rounded-2xl object-cover shadow-lg ring-2 ring-gold/60"
                    />
                    <span aria-hidden className="absolute -bottom-1.5 -right-1.5 grid size-6 place-items-center rounded-full bg-teal ring-2 ring-navy-deep">
                      <BadgeCheck className="size-3.5 text-navy" />
                    </span>
                  </div>
                  <div className="min-w-0">
                    <h2 className="truncate text-2xl font-bold">{res.employee.name}</h2>
                    <p className="truncate text-sm opacity-75">{res.employee.title}</p>
                    <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-teal/15 px-2.5 py-0.5 text-xs font-semibold text-teal ring-1 ring-teal/40">
                      <BadgeCheck className="size-3.5" /> Verified Employee
                    </span>
                  </div>
                </div>
                <dl className="relative mt-8 grid grid-cols-2 gap-x-6 gap-y-4 text-sm">
                  {[["Employee ID", res.employee.id], ["Department", res.employee.department], ["Office", res.employee.office], ["Member Since", fmt(res.employee.joined)], ["Issued", fmt(res.issued)], ["Valid Until", fmt(res.employee.validUntil)]].map(([k, v]) => (
                    <div key={k}><dt className="text-[10px] uppercase tracking-[0.2em] opacity-60">{k}</dt><dd className="mt-0.5 font-semibold">{v}</dd></div>
                  ))}
                </dl>
                <div className="relative mt-7 flex items-center justify-between border-t border-white-token/15 pt-4">
                  <div className="flex items-center gap-2 text-xs opacity-80"><ShieldCheck className="size-4 text-teal" /> Authenticated</div>
                  <span className="font-mono text-xs tracking-wider text-gold">{res.verificationCode}</span>
                </div>
              </div>
              <WalletButtons onPick={(w) => setWalletNote(`${w} passes are coming soon. Use Print / Save ID for now.`)} />
              {walletNote && <p role="status" className="mt-3 text-center text-sm text-muted-foreground print:hidden">{walletNote}</p>}
              <button type="button" onClick={() => window.print()} className="mx-auto mt-4 flex items-center gap-2 rounded-md bg-navy px-5 py-2.5 font-semibold text-on-navy print:hidden">
                <Printer className="size-4" /> Print / Save ID
              </button>
            </div>
          )}
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
