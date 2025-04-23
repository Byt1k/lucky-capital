import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { PaginationResponse } from '@/kernel/axios-instance'
import l from 'lodash'

export const pageSizesList = [10, 25, 100, 200, 500] as const
export type PageSize = (typeof pageSizesList)[number]

type BaseParams = { page: number; pageSize: number }
type PaginationRequest<T, P extends BaseParams> = (
    params: P,
) => Promise<PaginationResponse<T>>

type PaginationRequestOptions<P> = {
    params?: Omit<Omit<P, 'page'>, 'pageSize'>
    skip?: boolean
    deps?: unknown[]
    initialPage?: number
    initialPageSize?: PageSize
}

export const usePaginationRequest = <T, P extends BaseParams>(
    req: PaginationRequest<T, P>,
    options?: PaginationRequestOptions<P>,
) => {
    const [list, setList] = useState<T[]>([])
    const [page, setPage] = useState(options?.initialPage || 1)
    const [pageSize, setPageSize] = useState<PageSize>(options?.initialPageSize || pageSizesList[0])
    const [total, setTotal] = useState(0)
    const [isPending, setIsPending] = useState(true)

    const [optionParams, setOptionParams] = useState(options?.params)
    const optionDeps = useMemo(() => options?.deps ?? [], [options?.deps])

    const request = useCallback(
        (params: P) => {
            if (options?.skip) {
                setIsPending(false)
                return
            }

            setIsPending(true)

            req(params)
                .then(res => {
                    setList(res.data)
                    setTotal(res.total)
                })
                .catch(() => {
                    setList([])
                })
                .finally(() => setIsPending(false))
        },
        [req, options],
    )

    const isFirstRenderRef = useRef(true)

    useEffect(() => {
        if (!l.isEqual(optionParams, options?.params)) {
            setOptionParams(options?.params)
        }
    }, [options?.params])

    useEffect(() => {
        if (isFirstRenderRef.current) {
            isFirstRenderRef.current = false
            return
        }

        request({ page, pageSize, ...optionParams } as P)
    }, [page, options?.skip, ...optionDeps])

    useEffect(() => {
        request({ page: 1, pageSize, ...optionParams } as P)
    }, [pageSize, optionParams])

    return {
        currentPage: page,
        setCurrentPage: setPage,
        list,
        setList,
        total,
        pageSize,
        setPageSize,
        updateList: () => request({ page, pageSize, ...optionParams } as P),
        isPending,
    }
}

export type PaginationRequestData<
    T,
    P extends BaseParams = { page: 1; pageSize: 10 },
> = ReturnType<typeof usePaginationRequest<T, P>>
