import { useEffect, useMemo, useState } from 'react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import StatCard from '../components/StatCard.jsx'
import TimerRing from '../components/TimerRing.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import useTasks from '../hooks/useTasks.js'
import { fetchSessions } from '../services/sessionService.js'

export default function Dashboard({ liveTimer }) {
  const { currentUser } = useAuth()
  const { tasks } = useTasks()
  const [sessions, setSessions] = useState([])

  useEffect(() => {
    if (!currentUser?.uid) return
    fetchSessions(currentUser.uid).then(setSessions).catch(() => setSessions([]))
  }, [currentUser?.uid])

  const todayIso = new Date().toISOString().slice(0, 10)
  const todaySessions = useMemo(
    () => sessions.filter((s) => s.completedAt?.slice(0, 10) === todayIso),
    [sessions, todayIso],
  )

  const stats = useMemo(() => {
    const deepMinutes = todaySessions
      .filter((session) => session.category === 'deep work')
      .reduce((sum, session) => sum + (session.durationMinutes || 0), 0)
    const streak = sessions.length > 0 ? 1 : 0
    return {
      deepHours: (deepMinutes / 60).toFixed(1),
      tasksDone: tasks.filter((task) => task.done).length,
      streak,
    }
  }, [sessions, tasks, todaySessions])

  const categoryData = useMemo(() => {
    const map = todaySessions.reduce(
      (acc, session) => {
        acc[session.category] += session.durationMinutes || 0
        return acc
      },
      { 'deep work': 0, meeting: 0, admin: 0 },
    )
    return Object.entries(map).map(([category, minutes]) => ({ category, minutes }))
  }, [todaySessions])

  return (
    <section className="space-y-6">
      <header>
        <h2 className="text-2xl font-bold text-violet-800">
          Welcome back{currentUser?.email ? `, ${currentUser.email.split('@')[0]}` : ''}.
        </h2>
        <p className="text-slate-600">Protect your deep work hours with intentional planning.</p>
      </header>

      <div className="grid gap-4 md:grid-cols-3">
        <StatCard title="Deep work hours" value={stats.deepHours} highlight="violet" />
        <StatCard title="Tasks done" value={stats.tasksDone} highlight="green" />
        <StatCard title="Streak" value={`${stats.streak} day`} highlight="amber" />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <article className="rounded-2xl border border-violet-100 bg-white p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-800">Live session</h3>
          <p className="text-sm text-slate-500">
            {liveTimer.isRunning ? 'Focus in progress' : 'Timer is idle'}
          </p>
          <div className="mt-4 flex justify-center">
            <TimerRing
              remainingSeconds={liveTimer.remainingSeconds}
              totalSeconds={liveTimer.mode === 'focus' ? 25 * 60 : 5 * 60}
              mode={liveTimer.mode}
            />
          </div>
        </article>

        <article className="rounded-2xl border border-violet-100 bg-white p-6 shadow-sm">
          <h3 className="mb-3 text-lg font-semibold text-slate-800">Time by category</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="category" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="minutes" fill="#7c3aed" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </article>
      </div>
    </section>
  )
}
