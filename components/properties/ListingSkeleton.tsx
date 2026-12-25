export default function ListingSkeleton() {
  return (
    <div className="wrap pb-32 pt-32 lg:pt-40" role="status" aria-label="Loading homes">
      <div className="skeleton h-[clamp(3rem,7vw,7rem)] max-w-3xl" /><div className="skeleton mt-14 h-12" />
      <div className="mt-20 grid gap-8 lg:grid-cols-12">{["lg:col-span-7", "lg:col-span-5"].map((c) => <div key={c} className={c}><div className="skeleton h-[72vw] sm:h-[34rem]" /><div className="skeleton mt-5 h-8 w-1/2" /></div>)}</div>
    </div>
  );
}
