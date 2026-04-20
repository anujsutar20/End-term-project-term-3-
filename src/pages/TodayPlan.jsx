import { useCallback, useState } from 'react'
import Spinner from '../components/Spinner.jsx'
import TaskCard from '../components/TaskCard.jsx'
import useTasks from '../hooks/useTasks.js'

const initialForm = {
  name: '',
  estimatedPomodoros: '1',
  category: 'deep work',
}

export default function TodayPlan() {
  const { tasks, loading, error, addTask, editTask, deleteTask, reorderTasks } = useTasks()
  const [form, setForm] = useState(initialForm)
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [draggingId, setDraggingId] = useState('')

  const onSubmit = async (event) => {
    event.preventDefault()
    setSubmitting(true)
    setSubmitError('')
    try {
      await addTask({
        name: form.name,
        estimatedPomodoros: Number(form.estimatedPomodoros),
        category: form.category,
        order: tasks.length,
      })
      setForm(initialForm)
    } catch (err) {
      setSubmitError(err.message || 'Failed to add task')
    } finally {
      setSubmitting(false)
    }
  }

  const onToggleDone = useCallback(
    async (task) => {
      await editTask(task.id, { done: !task.done })
    },
    [editTask],
  )

  const onSave = useCallback(
    async (taskId, payload) => {
      await editTask(taskId, payload)
    },
    [editTask],
  )

  const handleDrop = async (targetTaskId) => {
    if (!draggingId || draggingId === targetTaskId) return
    const sourceIndex = tasks.findIndex((task) => task.id === draggingId)
    const targetIndex = tasks.findIndex((task) => task.id === targetTaskId)
    if (sourceIndex < 0 || targetIndex < 0) return
    const reordered = [...tasks]
    const [moved] = reordered.splice(sourceIndex, 1)
    reordered.splice(targetIndex, 0, moved)
    await reorderTasks(reordered)
    setDraggingId('')
  }

  return (
    <section className="space-y-6">
      <header>
        <h2 className="text-2xl font-bold text-violet-800">Today&apos;s Plan</h2>
        <p className="text-slate-600">Prioritize deep work and keep your day intentional.</p>
      </header>

      <form
        className="grid gap-3 rounded-2xl border border-violet-100 bg-white p-4 shadow-sm md:grid-cols-4"
        onSubmit={onSubmit}
      >
        <input
          className="rounded-lg border border-slate-300 px-3 py-2"
          placeholder="Task name"
          value={form.name}
          onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))}
          required
        />
        <input
          type="number"
          min="1"
          className="rounded-lg border border-slate-300 px-3 py-2"
          value={form.estimatedPomodoros}
          onChange={(event) =>
            setForm((prev) => ({ ...prev, estimatedPomodoros: event.target.value }))
          }
          required
        />
        <select
          className="rounded-lg border border-slate-300 px-3 py-2"
          value={form.category}
          onChange={(event) => setForm((prev) => ({ ...prev, category: event.target.value }))}
        >
          <option value="deep work">deep work</option>
          <option value="meeting">meeting</option>
          <option value="admin">admin</option>
        </select>
        <button
          disabled={submitting}
          className="rounded-lg bg-violet-600 px-4 py-2 font-semibold text-white disabled:opacity-60"
        >
          {submitting ? 'Adding...' : 'Add Task'}
        </button>
      </form>

      {submitError ? <p className="text-sm text-rose-700">{submitError}</p> : null}
      {error ? <p className="text-sm text-rose-700">{error}</p> : null}
      {loading ? <Spinner label="Loading tasks..." /> : null}

      <div className="space-y-3">
        {tasks.map((task) => (
          <div
            key={task.id}
            onDragOver={(event) => event.preventDefault()}
            onDrop={() => handleDrop(task.id)}
          >
            <TaskCard
              task={task}
              onToggleDone={onToggleDone}
              onDelete={deleteTask}
              onSave={onSave}
              draggableProps={{
                draggable: true,
                onDragStart: () => setDraggingId(task.id),
              }}
            />
          </div>
        ))}
        {!loading && tasks.length === 0 ? (
          <p className="rounded-xl border border-dashed border-violet-200 p-4 text-slate-500">
            No tasks yet. Add your first deep work block.
          </p>
        ) : null}
      </div>
    </section>
  )
}
