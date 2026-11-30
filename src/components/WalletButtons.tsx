function AppleLogo() {
  return <svg viewBox="0 0 384 512" className="size-7 fill-current" aria-hidden="true"><path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"/></svg>;
}
function GoogleWalletLogo() {
  return (
    <svg viewBox="0 0 48 48" className="size-7" aria-hidden="true">
      <rect x="4" y="8" width="40" height="12" rx="4" fill="#EA4335" />
      <rect x="4" y="14" width="40" height="12" rx="4" fill="#FBBC04" />
      <rect x="4" y="20" width="40" height="12" rx="4" fill="#34A853" />
      <path d="M4 28a4 4 0 0 1 4-4h8l4 5h8l4-5h8a4 4 0 0 1 4 4v8a6 6 0 0 1-6 6H10a6 6 0 0 1-6-6Z" fill="#4285F4" />
    </svg>
  );
}

export function WalletButtons({ onPick }: { onPick: (w: string) => void }) {
  const base = "group flex h-14 items-center justify-center gap-3 rounded-2xl bg-wallet px-5 text-on-navy shadow-wallet ring-1 ring-white-token/15 transition hover:-translate-y-0.5 hover:ring-white-token/35";
  return (
    <div className="mt-6 grid gap-3 print:hidden sm:grid-cols-2">
      <button type="button" onClick={() => onPick("Apple Wallet")} className={base} aria-label="Add to Apple Wallet">
        <AppleLogo />
        <span className="text-left leading-tight"><span className="block text-[11px] opacity-80">Add to</span><span className="block text-lg font-semibold tracking-tight">Apple Wallet</span></span>
      </button>
      <button type="button" onClick={() => onPick("Google Wallet")} className={base} aria-label="Add to Google Wallet">
        <GoogleWalletLogo />
        <span className="text-left leading-tight"><span className="block text-[11px] opacity-80">Add to</span><span className="block text-lg font-semibold tracking-tight">Google Wallet</span></span>
      </button>
    </div>
  );
}
