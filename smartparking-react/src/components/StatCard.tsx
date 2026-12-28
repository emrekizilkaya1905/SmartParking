type StatCardProps = {
  title: string
  value: string
  badge?: string
}

export default function StatCard({ title, value, badge }: StatCardProps) {
  return (
    <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <h3 className="text-sm font-medium text-slate-600">{title}</h3>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        {badge ? (
          <>
            <span className="rounded-lg bg-red-700 px-3 py-1 text-2xl font-bold text-white">
              {value}
            </span>
            <span className="text-sm font-semibold text-red-800">{badge}</span>
          </>
        ) : (
          <span className="text-3xl font-bold tracking-tight tabular-nums">{value}</span>
        )}
      </div>
    </article>
  )
}
