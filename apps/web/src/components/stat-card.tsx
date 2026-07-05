export function StatCard({ label, value, delta }: { label: string; value: string; delta?: string }) {
  return (
    <div className="rounded-lg border border-ink/10 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-white/10">
      <p className="text-sm text-ink/60 dark:text-linen/60">{label}</p>
      <p className="mt-2 text-2xl font-semibold">{value}</p>
      {delta ? <p className="mt-2 text-sm font-medium text-mint">{delta}</p> : null}
    </div>
  );
}
