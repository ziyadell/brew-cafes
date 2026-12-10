/** A tiny V60 dripping into a server — the loading state for locating & searching. */
export function BrewLoader({ label }: { label: string }) {
  return (
    <div role="status" aria-live="polite" className="flex items-center gap-4 text-espresso">
      <svg viewBox="0 0 48 64" className="h-14 w-10" aria-hidden>
        <path d="M6 6h36L28 26h-8L6 6Z" fill="none" stroke="#78936A" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M14 30h20" stroke="#78936A" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="24" cy="31" r="1.8" fill="#493329" style={{ animation: "drop 1.1s infinite ease-in" }} />
        <path d="M12 38h24l-2 22H14l-2-22Z" fill="none" stroke="#493329" strokeWidth="2.5" strokeLinejoin="round" />
        <rect x="14.5" y="44" width="19" height="14" fill="#80604B" style={{ transformOrigin: "24px 58px", animation: "fill 2.4s infinite alternate ease-in-out" }} />
      </svg>
      <span className="text-base">{label}</span>
    </div>
  );
}
