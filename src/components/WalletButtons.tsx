import googleWalletBadge from "@/assets/google-wallet.svg.asset.json";

function AppleLogo() {
  return <svg viewBox="0 0 384 512" className="size-7 fill-current" aria-hidden="true"><path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"/></svg>;
}
export function WalletButtons({ onPick }: { onPick: (w: string) => void }) {
  const base = "flex h-[50px] w-[283px] max-w-full items-center justify-center rounded-full transition-shadow hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring";
  return (
    <div className="mx-auto mt-6 max-w-[340px] rounded-2xl border bg-card p-5 print:hidden">
      <p className="text-center font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">Your ID, always with you</p>
      <div className="mt-4 flex flex-col items-center gap-3">
        <button type="button" onClick={() => onPick("Apple Wallet")} className={`${base} gap-3 border border-wallet bg-wallet px-5 text-on-navy`} aria-label="Add to Apple Wallet">
          <AppleLogo />
          <span className="text-[17px] font-medium tracking-tight">Add to Apple Wallet</span>
        </button>
        <button type="button" onClick={() => onPick("Google Wallet")} className={base} aria-label="Add to Google Wallet">
          <img src={googleWalletBadge.url} alt="" width={283} height={50} className="h-auto w-full" />
        </button>
      </div>
      <p className="mt-4 text-center text-xs leading-relaxed text-muted-foreground">Wallet passes are not available yet.<br />Use Print / Save ID to keep a copy.</p>
    </div>
  );
}
