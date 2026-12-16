export function Logo() {
  return (
    <div className="flex items-center gap-2.5">
      <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden>
        <rect width="32" height="32" rx="8" fill="#1F4D3A" />
        <rect x="7" y="8" width="18" height="3.5" rx="1.75" fill="#fff" />
        <rect x="7" y="14.25" width="11" height="3.5" rx="1.75" fill="#fff" />
        <circle cx="22.5" cy="16" r="2.25" fill="#C8553D" />
        <rect x="7" y="20.5" width="18" height="3.5" rx="1.75" fill="#fff" />
      </svg>
      <div className="leading-tight">
        <div className="text-base font-semibold tracking-tight text-brand">
          Threadline
        </div>
        <div className="text-[9px] font-medium uppercase tracking-[0.1em] text-muted">
          Impact Intelligence
        </div>
      </div>
    </div>
  );
}
