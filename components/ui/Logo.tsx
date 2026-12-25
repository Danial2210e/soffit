/** Two offset slabs and the light between them. */
export function Mark({ className = "h-7 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 28" className={className} aria-hidden>
      <path d="M0 6.5 7 3h29v5H0z" fill="currentColor" />
      <path d="M0 9.6h36" stroke="var(--color-lamp)" strokeWidth="1.8" />
      <path d="M27 12h5v13h-5zM4 20h20v5H4z" fill="currentColor" />
    </svg>
  );
}
export default function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <Mark />
      <span className="text-[1.45rem] font-medium leading-none tracking-[-0.045em]" style={{ fontStretch: "125%" }}>soffit</span>
    </span>
  );
}
