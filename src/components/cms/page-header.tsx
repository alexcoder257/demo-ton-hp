export default function PageHeader({
  title,
  sub,
  extra,
}: {
  title: React.ReactNode;
  sub?: React.ReactNode;
  extra?: React.ReactNode;
}) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div className="min-w-0">
        <h1 className="text-2xl font-extrabold tracking-tight text-ink md:text-[28px]">{title}</h1>
        {sub && <p className="mt-1 max-w-3xl text-sm text-mut">{sub}</p>}
      </div>
      {extra && <div className="flex flex-wrap items-center gap-2">{extra}</div>}
    </div>
  );
}
