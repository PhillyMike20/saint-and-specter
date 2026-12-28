export function FanTreatmentBadge({
  className = "",
  title,
}: {
  className?: string;
  title?: string;
}) {
  return (
    <span
      title={title}
      className={`tracked inline-flex items-center bg-obsidian/80 px-2 py-1 text-xs text-gold-bright ${className}`}
    >
      Fan Treatment
    </span>
  );
}
