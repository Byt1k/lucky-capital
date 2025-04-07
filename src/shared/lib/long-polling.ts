import { useEffect } from 'react'

function useLongPolling(
    callback: (() => void) | (() => Promise<void>),
    pollingInterval = 5000,
    stopCondition?: boolean,
) {
    useEffect(() => {
        callback()

        let timerId: NodeJS.Timeout

        if (!stopCondition) {
            timerId = setInterval(callback, pollingInterval)
        }

        return () => clearInterval(timerId)
    }, [callback, pollingInterval, stopCondition])
}

export default useLongPolling
