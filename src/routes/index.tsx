import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useMutation } from "@tanstack/react-query";
import { useState, type FormEvent } from "react";
import { BadgeCheck, Printer, ShieldCheck, Wallet, XCircle } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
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
const initials = (n: string) => n.split(" ").map((p) => p[0] ?? "").join("").slice(0, 2);

function Index() {
  const [id, setId] = useState("");
  const [walletNote, setWalletNote] = useState<string | null>(null);
  const lookup = useServerFn(lookupEmployee);
  const m = useMutation({ mutationFn: (employeeId: string) => lookup({ data: { employeeId } }) });
  const submit = (e: FormEvent) => { e.preventDefault(); setWalletNote(null); if (id.trim()) m.mutate(id.trim()); };
  const res = m.data;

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
            <input id="emp" value={id} onChange={(e) => setId(e.target.value)} placeholder="e.g. RAY-1001" maxLength={40}
              className="h-12 flex-1 rounded-md bg-white-token px-4 text-navy outline-hidden ring-teal focus:ring-3" />
            <button type="submit" disabled={m.isPending} className="h-12 rounded-md bg-teal px-6 font-semibold text-navy disabled:opacity-60">
              {m.isPending ? "Verifying…" : "Get My ID"}
            </button>
          </form>
        </section>

        <section className="-mt-12 px-4 pb-20">
          {m.isError && <p className="mx-auto max-w-md rounded-lg bg-card p-6 text-center shadow-lg">Something went wrong. Please try again.</p>}
          {res && !res.found && (
            <div className="mx-auto flex max-w-md items-center gap-3 rounded-lg border bg-card p-6 shadow-lg">
              <XCircle className="size-8 shrink-0 text-destructive" />
              <p>No employee found with that ID. Check it and try again, or contact HR.</p>
            </div>
          )}
          {res?.found && (
            <div className="mx-auto max-w-sm">
              <div id="id-card" className="overflow-hidden rounded-2xl bg-card shadow-2xl ring-1 ring-border">
                <div className="bg-hero px-6 py-5 text-center">
                  <img src="https://www.rayadvertising.com/static/images/Assets/Logo-118.webp" alt="Ray Advertising" className="mx-auto h-12" />
                  <p className="mt-2 text-xs font-semibold uppercase tracking-[0.25em] text-on-navy">Virtual Office ID</p>
                </div>
                <div className="px-6 pb-6 text-center">
                  <div className="mx-auto -mt-0 mt-5 grid size-24 place-items-center rounded-full bg-navy text-3xl font-bold text-on-navy ring-4 ring-teal">{initials(res.employee.name)}</div>
                  <h2 className="mt-4 text-2xl font-bold text-navy">{res.employee.name}</h2>
                  <p className="text-muted-foreground">{res.employee.title}</p>
                  <span className="mt-3 inline-flex items-center gap-1 rounded-full bg-verified px-3 py-1 text-sm font-semibold text-verified-foreground">
                    <BadgeCheck className="size-4" /> Verified Employee
                  </span>
                  <dl className="mt-5 grid grid-cols-2 gap-3 text-left text-sm">
                    {[["Employee ID", res.employee.id], ["Department", res.employee.department], ["Office", res.employee.office], ["Joined", fmt(res.employee.joined)], ["Issued", fmt(res.issued)], ["Valid Until", fmt(res.employee.validUntil)]].map(([k, v]) => (
                      <div key={k} className="rounded-md bg-muted p-2"><dt className="text-xs text-muted-foreground">{k}</dt><dd className="font-semibold text-navy">{v}</dd></div>
                    ))}
                  </dl>
                  <div className="mt-5 flex items-center justify-center gap-2 border-t pt-4 text-xs text-muted-foreground">
                    <ShieldCheck className="size-4 text-teal" /> Verification code: <span className="font-mono font-semibold text-navy">{res.verificationCode}</span>
                  </div>
                </div>
              </div>
              <div className="mt-5 grid gap-3 print:hidden sm:grid-cols-2">
                {(["Apple Wallet", "Google Wallet"] as const).map((w) => (
                  <button key={w} type="button" onClick={() => setWalletNote(`${w} passes are coming soon. Use Print / Save ID for now.`)}
                    className="flex items-center justify-center gap-2 rounded-xl bg-wallet px-4 py-3 text-sm font-semibold text-on-navy">
                    <Wallet className="size-5" /> Add to {w}
                  </button>
                ))}
              </div>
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
