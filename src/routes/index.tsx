import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useMutation } from "@tanstack/react-query";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Printer, ShieldCheck, XCircle } from "lucide-react";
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
      <main id="main-content" className="flex-1 pt-20 sm:pt-24">
        <section className="bg-hero relative px-4 pb-20 pt-14 text-center text-foreground sm:pt-20">
          <div aria-hidden="true" className="portal-grid pointer-events-none absolute inset-0 opacity-60" /><div className="relative"><p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-primary">Employee Portal</p>
          <h1 className="mx-auto mt-4 max-w-3xl text-4xl font-semibold leading-[1.12] tracking-tight sm:text-5xl">Request Your<br /><span className="text-primary">Virtual Office ID</span></h1>
          <p className="mx-auto mt-4 max-w-lg text-[15px] leading-relaxed text-muted-foreground sm:text-base">Enter your employee ID to generate your verified Ray Advertising virtual office ID card.</p>
          <form onSubmit={submit} className="mx-auto mt-8 flex max-w-lg flex-col gap-3 rounded-2xl border bg-card p-3 shadow-sm sm:flex-row">
            <label htmlFor="emp" className="sr-only">Employee ID</label>
            <input ref={inputRef} id="emp" value={id} onChange={(e) => { setId(e.target.value); setInputError(false); }} placeholder="e.g. RA-1005" maxLength={40}
              aria-invalid={inputError} aria-describedby={inputError ? "employee-id-error" : undefined}
              className="h-12 min-w-0 flex-1 rounded-lg border bg-background px-4 font-mono text-sm text-foreground outline-hidden ring-primary/25 placeholder:text-muted-foreground focus:ring-3" />
            <Button type="submit" disabled={m.isPending} className="h-12 rounded-lg bg-primary px-6 font-semibold text-primary-foreground hover:bg-primary/90 disabled:opacity-60">
              {m.isPending ? "Verifying…" : "Get My ID"}
            </Button>
          </form>
          {inputError && <p id="employee-id-error" role="alert" className="mx-auto mt-3 max-w-lg text-sm text-destructive">Please enter your employee ID.</p>}
          <p className="mt-5 flex items-center justify-center gap-2 text-xs text-muted-foreground"><ShieldCheck className="size-4 text-primary" /> Your official Ray Advertising employee card.</p>
          </div>
        </section>

        <section ref={resultRef} tabIndex={-1} aria-label="Employee ID result" aria-live="polite" aria-busy={m.isPending} className="scroll-mt-8 px-4 pb-20 outline-none">
          {m.isError && <p role="alert" className="mx-auto max-w-md rounded-lg bg-card p-6 text-center shadow-lg">We couldn’t verify your ID right now. Please try again.</p>}
          {res && !res.found && (
            <div className="mx-auto flex max-w-md items-center gap-3 rounded-lg border bg-card p-6 shadow-lg">
              <XCircle className="size-8 shrink-0 text-destructive" />
              <p>No employee found with that ID. Check it and try again, or contact HR.</p>
            </div>
          )}
          {res?.found && (
            <div className="mx-auto max-w-md">
              <div id="id-card" className="relative mx-auto flex min-h-[542px] w-full max-w-[340px] flex-col overflow-hidden rounded-2xl bg-card text-card-foreground shadow-xl ring-1 ring-border">
                <div className="relative border-b bg-card px-6 pb-14 pt-5 text-foreground">
                  <div aria-hidden className="mx-auto mb-4 h-2.5 w-16 rounded-full bg-muted ring-1 ring-border" />
                  <div className="flex items-center justify-between">
                    <img src="https://www.rayadvertising.com/assets/ray-logo-site-BmwgloPU.webp" alt="Ray Advertising" width={96} height={40} className="h-10 w-auto" />
                    <span className="text-[9px] font-semibold uppercase tracking-[0.2em] opacity-80">Employee ID</span>
                  </div>
                </div>
                <div className="relative -mt-11 flex flex-col items-center px-6 pb-6 text-center">
                  <img src={res.employee.photo} alt={`Photo of ${res.employee.name}`} width={512} height={512} loading="lazy"
                    className="size-28 rounded-lg border-4 border-card object-cover shadow-sm ring-1 ring-border" />
                  <h2 className="mt-3 text-xl font-semibold uppercase leading-tight tracking-wide text-foreground">{res.employee.name}</h2>
                  <p className="mt-0.5 text-sm font-medium text-muted-foreground">{res.employee.title}</p>
                  <div className="mt-3 h-0.5 w-10 bg-teal" />
                  <dl className="mt-3 grid w-full grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-left text-xs">
                    {[["ID No", res.employee.id], ["Dept", res.employee.department], ["DOB", fmt(res.employee.dob)], ["Phone", res.employee.phone], ["Issued", fmt(res.issued)], ["Expires", fmt(res.employee.validUntil)]].map(([k, v]) => (
                      <div key={k} className="contents"><dt className="font-semibold uppercase text-muted-foreground">{k}</dt><dd className="font-medium text-foreground">: {v}</dd></div>
                    ))}
                  </dl>
                </div>
                <div className="mt-auto border-t bg-muted/50 px-6 pb-3 pt-3">
                  <div aria-hidden className="flex h-7 items-stretch justify-center gap-px">
                    {Array.from(res.verificationCode).flatMap((c, i) => { const n = c.charCodeAt(0); return [<span key={i + "a"} className="bg-foreground" style={{ width: (n % 3) + 1 }} />, <span key={i + "b"} style={{ width: ((n >> 2) % 2) + 1 }} />]; })}
                  </div>
                  <div className="mt-1 flex items-center justify-between text-[9px] text-muted-foreground">
                    <span className="flex items-center gap-1"><ShieldCheck className="size-3 text-verified-foreground" /> Verified employee</span>
                    <span className="font-mono">{res.verificationCode}</span>
                  </div>
                </div>
              </div>
              <WalletButtons onPick={(w) => setWalletNote(`${w} is not connected yet. Your company needs to finish wallet setup before you can add this ID. Use Print / Save ID for now.`)} />
              {walletNote && <p role="status" className="mt-3 text-center text-sm text-muted-foreground print:hidden">{walletNote}</p>}
              <button type="button" onClick={() => window.print()} className="mx-auto mt-4 flex items-center gap-2 rounded-lg border bg-card px-5 py-2.5 text-sm font-semibold text-foreground hover:bg-muted print:hidden">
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
