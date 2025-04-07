import { useEffect, useState, useTransition } from 'react'
import { UserEntity } from './domain'
import { getAccountsItem } from '../api/get-accounts-item'

export const useUser = (id?: string) => {
    const [user, setUser] = useState<UserEntity | null>(null)
    const [isPending, startTransition] = useTransition()
    const [needRefresh, setNeedRefresh] = useState(true)

    useEffect(() => {
        if (!needRefresh || !id) return

        startTransition(async () => {
            try {
                const res = await getAccountsItem(id)
                setUser(res)
            } catch {
                setUser(null)
            } finally {
                setNeedRefresh(false)
            }
        })
    }, [needRefresh])

    useEffect(() => {
        setNeedRefresh(true)
    }, [id])

    return { user, isPending, refresh: () => setNeedRefresh(true) }
}
