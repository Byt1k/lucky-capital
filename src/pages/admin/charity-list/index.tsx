import React from 'react'
import Breadcrumbs from '@/shared/ui/breadcrumbs'
import { useTranslation } from '@/shared/lib/translations'
import { usePaginationRequest } from '@/shared/lib/pagination-request'
import {
    getAllCharityTickets,
    CharityListTable,
} from '@/entities/charity-ticket'
import s from './index.module.scss'

const AdminCharityPage = () => {
    const { t } = useTranslation()
    const data = usePaginationRequest(getAllCharityTickets)

    return (
        <>
            <Breadcrumbs items={[<span>{t('navigation.charity')}</span>]} />
            <h1 className={s.title}>{t('charity.charity')}</h1>
            <CharityListTable data={data} />
        </>
    )
}

export default AdminCharityPage
