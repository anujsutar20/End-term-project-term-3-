export default function Spinner({ label = 'Loading...' }) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-violet-200 bg-white p-4 text-violet-700 shadow-sm">
      <div className="h-5 w-5 animate-spin rounded-full border-2 border-violet-300 border-t-violet-700" />
      <span className="text-sm font-medium">{label}</span>
    </div>
  )
}
