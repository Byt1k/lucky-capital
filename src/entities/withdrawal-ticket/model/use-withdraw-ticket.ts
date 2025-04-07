import { WithdrawTicket, WithdrawTicketComment } from './domain'
import { useEffect, useState, useTransition } from 'react'
import { getWithdrawTicket } from '../api/get-withdraw-ticket'

export const useWithdrawTicket = (id: string | undefined) => {
    const [ticket, setTicket] = useState<WithdrawTicket | null>(null)
    const [isPending, startTransition] = useTransition()

    const [needRefresh, setNeedRefresh] = useState(true)

    useEffect(() => {
        if (!id) return

        startTransition(async () => {
            try {
                const res = await getWithdrawTicket(id)
                setTicket(res)
            } catch {
                setTicket(null)
            } finally {
                setNeedRefresh(false)
            }
        })
    }, [id, needRefresh])

    const addComment = (comment: WithdrawTicketComment) => {
        if (!ticket) return

        setTicket(prev => ({
            ...prev!,
            comments: [...prev!.comments, comment],
        }))
    }

    return {
        ticket,
        isPending,
        addComment,
        needRefresh: () => setNeedRefresh(true),
    }
}
