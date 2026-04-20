const categoryStyles = {
  'deep work': 'bg-violet-100 text-violet-700',
  meeting: 'bg-sky-100 text-sky-700',
  admin: 'bg-amber-100 text-amber-700',
}

export default function CategoryBadge({ category }) {
  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide ${categoryStyles[category] ?? 'bg-slate-100 text-slate-700'}`}
    >
      {category}
    </span>
  )
}
