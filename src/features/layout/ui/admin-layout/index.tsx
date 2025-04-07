import React from 'react'
import { useCurrentUser } from '@/entities/user'
import { Navigate, Outlet } from 'react-router-dom'
import { routes } from '@/kernel/routes'

export const AdminLayout = () => {
    const { user } = useCurrentUser()

    if (user.role === 'lc-user') {
        return <Navigate to={routes.home()} replace />
    }

    return <Outlet />
}
