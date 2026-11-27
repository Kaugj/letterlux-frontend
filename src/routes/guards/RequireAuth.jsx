import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

function RequireAuth() {
    const { autenticado, carregando } = useAuth()

    // Enquanto a sessão está sendo restaurada, não decide nada.
    if (carregando) {
        return null
    }

    if (!autenticado) {
        return <Navigate to="/login" replace />
    }

    return <Outlet />
}
export { RequireAuth }
