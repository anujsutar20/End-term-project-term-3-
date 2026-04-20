import { useState } from 'react'
import CategoryBadge from './CategoryBadge.jsx'

export default function TaskCard({
  task,
  onToggleDone,
  onDelete,
  onSave,
  draggableProps,
}) {
  const [isEditing, setIsEditing] = useState(false)
  const [form, setForm] = useState({
    name: task.name,
    estimatedPomodoros: String(task.estimatedPomodoros),
    category: task.category,
  })

  const submit = (event) => {
    event.preventDefault()
    onSave(task.id, {
      name: form.name,
      estimatedPomodoros: Number(form.estimatedPomodoros),
      category: form.category,
    })
    setIsEditing(false)
  }

  return (
    <article
      className={`rounded-2xl border bg-white p-4 shadow-sm ${task.done ? 'border-green-200' : 'border-violet-100'}`}
      {...draggableProps}
    >
      {isEditing ? (
        <form className="space-y-3" onSubmit={submit}>
          <input
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            value={form.name}
            onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))}
            required
          />
          <div className="grid grid-cols-2 gap-3">
            <input
              type="number"
              min="1"
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
              value={form.estimatedPomodoros}
              onChange={(event) =>
                setForm((prev) => ({ ...prev, estimatedPomodoros: event.target.value }))
              }
              required
            />
            <select
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
              value={form.category}
              onChange={(event) =>
                setForm((prev) => ({ ...prev, category: event.target.value }))
              }
            >
              <option value="deep work">deep work</option>
              <option value="meeting">meeting</option>
              <option value="admin">admin</option>
            </select>
          </div>
          <div className="flex gap-2">
            <button className="rounded-lg bg-violet-600 px-3 py-2 text-sm text-white">
              Save
            </button>
            <button
              type="button"
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
              onClick={() => setIsEditing(false)}
            >
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <div className="space-y-3">
          <div className="flex items-start justify-between gap-3">
            <h3 className={`text-base font-semibold ${task.done ? 'text-green-700 line-through' : ''}`}>
              {task.name}
            </h3>
            <CategoryBadge category={task.category} />
          </div>
          <p className="text-sm text-slate-500">Estimated pomodoros: {task.estimatedPomodoros}</p>
          <div className="flex flex-wrap gap-2">
            <button
              className={`rounded-lg px-3 py-2 text-sm font-medium text-white ${task.done ? 'bg-slate-500' : 'bg-green-600'}`}
              onClick={() => onToggleDone(task)}
            >
              {task.done ? 'Mark Active' : 'Mark Done'}
            </button>
            <button
              className="rounded-lg border border-violet-300 px-3 py-2 text-sm text-violet-700"
              onClick={() => setIsEditing(true)}
            >
              Edit
            </button>
            <button
              className="rounded-lg border border-rose-300 px-3 py-2 text-sm text-rose-700"
              onClick={() => onDelete(task.id)}
            >
              Delete
            </button>
          </div>
        </div>
      )}
    </article>
  )
}
