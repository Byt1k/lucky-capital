import { CharityTicket } from './domain'
import { useEffect, useState, useTransition } from 'react'
import { getCharityTicket } from '../api/get-charity-ticket'

export const useCharityTicket = (id: string | undefined) => {
    const [ticket, setTicket] = useState<CharityTicket | null>(null)
    const [isPending, startTransition] = useTransition()

    const [needRefresh, setNeedRefresh] = useState(true)

    useEffect(() => {
        if (!id) return

        startTransition(async () => {
            try {
                const res = await getCharityTicket(id)
                setTicket(res)
            } catch {
                setTicket(null)
            } finally {
                setNeedRefresh(false)
            }
        })
    }, [id, needRefresh])

    return {
        ticket,
        isPending,
        needRefresh: () => setNeedRefresh(true),
    }
}
