export default function StatCard({ title, value, highlight = 'violet' }) {
  const colors = {
    violet: 'border-violet-200 bg-violet-50 text-violet-700',
    green: 'border-green-200 bg-green-50 text-green-700',
    amber: 'border-amber-200 bg-amber-50 text-amber-700',
  }
  return (
    <article className={`rounded-2xl border p-4 shadow-sm ${colors[highlight]}`}>
      <p className="text-xs uppercase tracking-wider">{title}</p>
      <p className="mt-2 text-2xl font-semibold">{value}</p>
    </article>
  )
}
