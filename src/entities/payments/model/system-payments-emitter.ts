import { useEffect } from 'react'
import emitter from '@/kernel/event-emitter'
import { SystemBalanceType } from '@/entities/balance'

export const useSystemPaymentsEmitter = (
    handler?: (data: SystemBalanceType | null) => void,
) => {
    const emit = (balance: SystemBalanceType) => {
        emitter.emit('systemPayments', balance)
    }

    useEffect(() => {
        if (!handler) return

        emitter.on('systemPayments', handler)

        return () => {
            emitter.off('systemPayments', handler)
        }
    }, [])

    return { emit }
}
