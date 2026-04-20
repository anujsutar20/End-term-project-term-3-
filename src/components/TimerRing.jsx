export default function TimerRing({
  remainingSeconds,
  totalSeconds,
  mode,
}) {
  const size = 180
  const strokeWidth = 12
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const progress = remainingSeconds / totalSeconds
  const offset = circumference * (1 - progress)
  const color = mode === 'focus' ? '#7c3aed' : '#0ea5e9'

  const minutes = Math.floor(remainingSeconds / 60)
  const seconds = String(remainingSeconds % 60).padStart(2, '0')

  return (
    <div className="relative flex items-center justify-center">
      <svg width={size} height={size}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="#e9d5ff"
          strokeWidth={strokeWidth}
          fill="none"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={color}
          strokeWidth={strokeWidth}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </svg>
      <div className="absolute text-center">
        <p className="text-sm uppercase tracking-[0.2em] text-slate-500">{mode}</p>
        <p className="text-3xl font-bold text-slate-900">
          {minutes}:{seconds}
        </p>
      </div>
    </div>
  )
}
