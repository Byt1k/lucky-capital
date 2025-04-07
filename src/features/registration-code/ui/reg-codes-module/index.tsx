import React, { startTransition, useOptimistic } from 'react'
import s from './index.module.scss'
import { useTranslation } from '@/shared/lib/translations'
import {
    CreateCodeModule,
    CodeList,
    getRegCodesList,
    deleteRegisterCode,
} from '@/entities/registration-code'
import { usePaginationRequest } from '@/shared/lib/pagination-request'
import { toast } from 'react-toastify'
import { useCurrentUser } from '@/entities/user'

export const RegistrationCodesModule = () => {
    const { t } = useTranslation()
    const { user } = useCurrentUser()

    const {
        list,
        setList,
        updateList,
        currentPage,
        setCurrentPage,
        total,
        pageSize,
        isPending,
    } = usePaginationRequest(getRegCodesList)

    const [optimisticList, dispatchOptimisticDelete] = useOptimistic(
        list,
        (currentList, idToDelete: string) =>
            currentList.filter(code => code.id !== idToDelete),
    )

    const handleDelete = (id: string) => {
        startTransition(async () => {
            dispatchOptimisticDelete(id)

            try {
                await deleteRegisterCode(id)
                toast.success(t('common.deleted'))
                setList(prev => prev.filter(code => code.id !== id))
            } catch {
                toast.error(t('errors.something-went-wrong'))
            }
        })
    }

    return (
        <section className={s.codes}>
            <h1>{t('register-codes.title')}</h1>
            <div className={s.grid}>
                {user.role !== 'lc-accountant' && (
                    <CreateCodeModule updateList={updateList} />
                )}

                <CodeList
                    list={optimisticList}
                    page={currentPage}
                    setPage={setCurrentPage}
                    total={total}
                    pageSize={pageSize}
                    handleDelete={handleDelete}
                    isPending={isPending}
                />
            </div>
        </section>
    )
}
