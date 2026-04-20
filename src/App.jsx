import { Suspense, lazy, useMemo, useState } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import Sidebar from './components/Sidebar.jsx'
import Spinner from './components/Spinner.jsx'
import Dashboard from './pages/Dashboard.jsx'
import FocusTimer from './pages/FocusTimer.jsx'
import Login from './pages/Login.jsx'
import Signup from './pages/Signup.jsx'
import TodayPlan from './pages/TodayPlan.jsx'

const Insights = lazy(() => import('./pages/Insights.jsx'))

function AppLayout({ children }) {
  return (
    <div className="min-h-screen bg-violet-50 text-slate-800">
      <div className="mx-auto flex max-w-7xl flex-col md:flex-row">
        <Sidebar />
        <main className="w-full p-4 md:p-8">{children}</main>
      </div>
    </div>
  )
}

function App() {
  const [liveTimer, setLiveTimer] = useState({
    mode: 'focus',
    isRunning: false,
    remainingSeconds: 25 * 60,
    selectedTaskId: '',
  })
  const location = useLocation()

  const onLoginScreen = useMemo(
    () => ['/login', '/signup'].includes(location.pathname),
    [location.pathname],
  )

  return (
    <div className={onLoginScreen ? 'min-h-screen bg-violet-100' : ''}>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        <Route
          path="/"
          element={
            <ProtectedRoute>
              <AppLayout>
                <Dashboard liveTimer={liveTimer} />
              </AppLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/today"
          element={
            <ProtectedRoute>
              <AppLayout>
                <TodayPlan />
              </AppLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/focus"
          element={
            <ProtectedRoute>
              <AppLayout>
                <FocusTimer onTimerStateChange={setLiveTimer} />
              </AppLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/insights"
          element={
            <ProtectedRoute>
              <AppLayout>
                <Suspense fallback={<Spinner label="Loading insights..." />}>
                  <Insights />
                </Suspense>
              </AppLayout>
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  )
}

export default App
