export function SolutionEyebrow({
  children,
  dark = false,
}: {
  children: React.ReactNode;
  dark?: boolean;
}) {
  return (
    <span
      className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-wide ${dark ? "border-white/30 text-white/80" : "border-border text-primary"}`}
    >
      {children}
    </span>
  );
}
