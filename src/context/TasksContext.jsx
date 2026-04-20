import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'
import {
  createTask,
  deleteTask as removeTask,
  fetchTasks,
  updateTask,
} from '../services/taskService.js'
import { useAuth } from './AuthContext.jsx'

const TasksContext = createContext(null)

export function TasksProvider({ children }) {
  const { currentUser } = useAuth()
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const loadTasks = useCallback(async () => {
    if (!currentUser?.uid) {
      setTasks([])
      return
    }
    setLoading(true)
    setError('')
    try {
      const data = await fetchTasks(currentUser.uid)
      setTasks(data)
    } catch (err) {
      setError(err.message || 'Failed to load tasks')
    } finally {
      setLoading(false)
    }
  }, [currentUser?.uid])

  useEffect(() => {
    loadTasks()
  }, [loadTasks])

  const addTask = useCallback(
    async (payload) => {
      if (!currentUser?.uid) return
      setError('')
      try {
        await createTask(currentUser.uid, payload)
        await loadTasks()
      } catch (err) {
        const message = err.message || 'Failed to add task'
        setError(message)
        throw new Error(message)
      }
    },
    [currentUser?.uid, loadTasks],
  )

  const editTask = useCallback(
    async (taskId, payload) => {
      setError('')
      try {
        await updateTask(taskId, payload)
        await loadTasks()
      } catch (err) {
        const message = err.message || 'Failed to update task'
        setError(message)
        throw new Error(message)
      }
    },
    [loadTasks],
  )

  const deleteTask = useCallback(
    async (taskId) => {
      setError('')
      try {
        await removeTask(taskId)
        await loadTasks()
      } catch (err) {
        const message = err.message || 'Failed to delete task'
        setError(message)
        throw new Error(message)
      }
    },
    [loadTasks],
  )

  const reorderTasks = useCallback(
    async (orderedTasks) => {
      setError('')
      try {
        const updates = orderedTasks.map((task, index) =>
          updateTask(task.id, { order: index }),
        )
        await Promise.all(updates)
        await loadTasks()
      } catch (err) {
        const message = err.message || 'Failed to reorder tasks'
        setError(message)
        throw new Error(message)
      }
    },
    [loadTasks],
  )

  const value = useMemo(
    () => ({
      tasks,
      loading,
      error,
      addTask,
      editTask,
      deleteTask,
      reorderTasks,
      refresh: loadTasks,
    }),
    [tasks, loading, error, addTask, editTask, deleteTask, reorderTasks, loadTasks],
  )

  return <TasksContext.Provider value={value}>{children}</TasksContext.Provider>
}

export function useTasksContext() {
  const context = useContext(TasksContext)
  if (!context) {
    throw new Error('useTasksContext must be used inside TasksProvider')
  }
  return context
}
