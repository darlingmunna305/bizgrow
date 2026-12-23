import { Navigate } from 'react-router-dom'
import { useAuthStore } from '../../store'

export function ProtectedRoute({ children, allowedRoles }) {
  const { user, isAuthenticated, authLoading } = useAuthStore()

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-navy-950">
        <div className="w-9 h-9 rounded-full border-4 border-electric-200 border-t-electric-600 animate-spin" />
      </div>
    )
  }

  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace />
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    const fallback =
      user.role === 'admin' ? '/admin' : user.role === 'owner' ? '/owner' : '/customer'
    return <Navigate to={fallback} replace />
  }

  return children
}
