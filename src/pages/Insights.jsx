import { useEffect, useMemo, useState } from 'react'
import {
  Bar,
  BarChart,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import Spinner from '../components/Spinner.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { fetchSessions } from '../services/sessionService.js'

const COLORS = ['#7c3aed', '#0ea5e9', '#f59e0b']
const dayLabels = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

export default function Insights() {
  const { currentUser } = useAuth()
  const [sessions, setSessions] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!currentUser?.uid) return
    setLoading(true)
    fetchSessions(currentUser.uid)
      .then(setSessions)
      .finally(() => setLoading(false))
  }, [currentUser?.uid])

  const weeklyData = useMemo(() => {
    const now = new Date()
    const weekStart = new Date(now)
    weekStart.setDate(now.getDate() - 6)
    const arr = Array.from({ length: 7 }).map((_, index) => {
      const day = new Date(weekStart)
      day.setDate(weekStart.getDate() + index)
      const dayIso = day.toISOString().slice(0, 10)
      const minutes = sessions
        .filter(
          (session) =>
            session.category === 'deep work' &&
            session.completedAt?.slice(0, 10) === dayIso,
        )
        .reduce((sum, session) => sum + (session.durationMinutes || 0), 0)
      return { day: dayLabels[day.getDay()], hours: Number((minutes / 60).toFixed(1)) }
    })
    return arr
  }, [sessions])

  const categoryData = useMemo(() => {
    const totals = sessions.reduce(
      (acc, session) => {
        acc[session.category] += session.durationMinutes || 0
        return acc
      },
      { 'deep work': 0, meeting: 0, admin: 0 },
    )
    return Object.entries(totals).map(([name, value]) => ({ name, value }))
  }, [sessions])

  const streak = useMemo(() => {
    let count = 0
    const activeDays = new Set(sessions.map((session) => session.completedAt?.slice(0, 10)))
    const cursor = new Date()
    while (activeDays.has(cursor.toISOString().slice(0, 10))) {
      count += 1
      cursor.setDate(cursor.getDate() - 1)
    }
    return count
  }, [sessions])

  if (loading) {
    return <Spinner label="Loading insights..." />
  }

  return (
    <section className="space-y-6">
      <header>
        <h2 className="text-2xl font-bold text-violet-800">Insights</h2>
        <p className="text-slate-600">Review your focus trends and category distribution.</p>
      </header>

      <div className="rounded-2xl border border-violet-100 bg-white p-6 shadow-sm">
        <h3 className="mb-3 text-lg font-semibold text-slate-800">Weekly deep work hours</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={weeklyData}>
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="hours" fill="#7c3aed" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <article className="rounded-2xl border border-violet-100 bg-white p-6 shadow-sm">
          <h3 className="mb-3 text-lg font-semibold text-slate-800">Category breakdown</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={categoryData} dataKey="value" nameKey="name" outerRadius={90}>
                  {categoryData.map((entry, index) => (
                    <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </article>

        <article className="rounded-2xl border border-violet-100 bg-white p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-800">Current streak</h3>
          <p className="mt-2 text-4xl font-bold text-violet-700">{streak} days</p>
          <p className="mt-3 text-sm text-slate-600">
            Consecutive days with at least one completed focus session.
          </p>
        </article>
      </div>
    </section>
  )
}
