import { useCallback, useEffect, useRef, useState } from 'react'

const FOCUS_SECONDS = 25 * 60
const BREAK_SECONDS = 5 * 60

export default function useTimer(onFocusCompleted) {
  const [isRunning, setIsRunning] = useState(false)
  const [mode, setMode] = useState('focus')
  const [remainingSeconds, setRemainingSeconds] = useState(FOCUS_SECONDS)
  const intervalRef = useRef(null)

  const reset = useCallback(() => {
    setIsRunning(false)
    setMode('focus')
    setRemainingSeconds(FOCUS_SECONDS)
  }, [])

  const toggle = useCallback(() => {
    setIsRunning((prev) => !prev)
  }, [])

  useEffect(() => {
    if (!isRunning) return
    intervalRef.current = setInterval(() => {
      setRemainingSeconds((prev) => prev - 1)
    }, 1000)
    return () => clearInterval(intervalRef.current)
  }, [isRunning])

  useEffect(() => {
    if (remainingSeconds > 0) return
    if (mode === 'focus') {
      onFocusCompleted?.()
      setMode('break')
      setRemainingSeconds(BREAK_SECONDS)
    } else {
      setMode('focus')
      setRemainingSeconds(FOCUS_SECONDS)
      setIsRunning(false)
    }
  }, [mode, onFocusCompleted, remainingSeconds])

  useEffect(() => {
    return () => {
      clearInterval(intervalRef.current)
    }
  }, [])

  return {
    isRunning,
    mode,
    remainingSeconds,
    setRemainingSeconds,
    toggle,
    reset,
    constants: { FOCUS_SECONDS, BREAK_SECONDS },
  }
}
