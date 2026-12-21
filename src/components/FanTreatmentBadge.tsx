export function FanTreatmentBadge({
  className = "",
}: {
  className?: string;
}) {
  return (
    <span
      className={`tracked inline-flex items-center bg-obsidian/80 px-2 py-1 text-xs text-gold-bright ${className}`}
    >
      Fan Treatment
    </span>
  );
}
