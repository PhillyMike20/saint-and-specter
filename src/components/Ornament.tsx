export function Star({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      <path d="M12 0 13.4 9 24 12 13.4 15 12 24 10.6 15 0 12 10.6 9Z" />
    </svg>
  );
}

export function Divider({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-4 text-gold/70 ${className}`}>
      <span className="rule-gold w-full max-w-40 flex-1" />
      <Star className="h-3 w-3 shrink-0" />
      <span className="rule-gold w-full max-w-40 flex-1" />
    </div>
  );
}
