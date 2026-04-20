import { useEffect, useMemo, useState } from 'react'
import TimerRing from '../components/TimerRing.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import useTasks from '../hooks/useTasks.js'
import useTimer from '../hooks/useTimer.js'
import { logSession } from '../services/sessionService.js'

export default function FocusTimer({ onTimerStateChange }) {
  const { currentUser } = useAuth()
  const { tasks } = useTasks()
  const [selectedTaskId, setSelectedTaskId] = useState('')
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  const selectedTask = useMemo(
    () => tasks.find((task) => task.id === selectedTaskId),
    [tasks, selectedTaskId],
  )

  const timer = useTimer(async () => {
    if (!selectedTask || !currentUser?.uid) {
      setError('Select a task before completing a focus session.')
      return
    }
    try {
      await logSession(currentUser.uid, {
        taskId: selectedTask.id,
        taskName: selectedTask.name,
        category: selectedTask.category,
        durationMinutes: 25,
        completedAt: new Date().toISOString(),
      })
      setMessage(`Session logged for "${selectedTask.name}".`)
      setError('')
    } catch (err) {
      setError(err.message || 'Failed to log session')
    }
  })

  useEffect(() => {
    onTimerStateChange({
      mode: timer.mode,
      isRunning: timer.isRunning,
      remainingSeconds: timer.remainingSeconds,
      selectedTaskId,
    })
  }, [
    onTimerStateChange,
    selectedTaskId,
    timer.isRunning,
    timer.mode,
    timer.remainingSeconds,
  ])

  return (
    <section className="grid gap-6 lg:grid-cols-2">
      <article className="rounded-2xl border border-violet-100 bg-white p-6 shadow-sm">
        <h2 className="text-2xl font-bold text-violet-800">Focus Timer</h2>
        <p className="mb-6 text-slate-600">25 min focus, 5 min break.</p>
        <div className="flex justify-center">
          <TimerRing
            remainingSeconds={timer.remainingSeconds}
            totalSeconds={
              timer.mode === 'focus'
                ? timer.constants.FOCUS_SECONDS
                : timer.constants.BREAK_SECONDS
            }
            mode={timer.mode}
          />
        </div>
        <div className="mt-6 flex gap-3">
          <button
            className="rounded-lg bg-violet-600 px-4 py-2 font-medium text-white"
            onClick={timer.toggle}
          >
            {timer.isRunning ? 'Pause' : 'Start'}
          </button>
          <button
            className="rounded-lg border border-slate-300 px-4 py-2 font-medium text-slate-700"
            onClick={timer.reset}
          >
            Reset
          </button>
        </div>
      </article>

      <article className="rounded-2xl border border-violet-100 bg-white p-6 shadow-sm">
        <h3 className="text-lg font-semibold text-slate-800">Attach session to a task</h3>
        <select
          className="mt-3 w-full rounded-lg border border-slate-300 px-3 py-2"
          value={selectedTaskId}
          onChange={(event) => {
            setSelectedTaskId(event.target.value)
            setError('')
            setMessage('')
          }}
        >
          <option value="">Select task</option>
          {tasks
            .filter((task) => !task.done)
            .map((task) => (
              <option key={task.id} value={task.id}>
                {task.name} ({task.category})
              </option>
            ))}
        </select>
        <p className="mt-4 text-sm text-slate-600">
          Active task: {selectedTask ? selectedTask.name : 'No task selected'}
        </p>
        {message ? <p className="mt-2 text-sm text-green-700">{message}</p> : null}
        {error ? <p className="mt-2 text-sm text-rose-700">{error}</p> : null}
      </article>
    </section>
  )
}
