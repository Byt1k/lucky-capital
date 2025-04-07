import React, { useEffect, useState } from 'react'
import Breadcrumbs from '@/shared/ui/breadcrumbs'
import { useTranslation } from '@/shared/lib/translations'
import { Link } from 'react-router-dom'
import { routes } from '@/kernel/routes'
import Button from '@/shared/ui/button'
import s from './index.module.scss'
import { svgIcons } from '@/shared/lib/svgIcons'
import { usePaginationRequest } from '@/shared/lib/pagination-request'
import {
    canCreateCharityTicket,
    getMyCharityTickets,
    CharityListTable,
} from '@/entities/charity-ticket'

const UserCharityPage = () => {
    const { t } = useTranslation()
    const data = usePaginationRequest(getMyCharityTickets)
    const [canCreate, setCanCreate] = useState(false)

    useEffect(() => {
        canCreateCharityTicket().then(res => setCanCreate(res.canCreate))
    }, [])

    return (
        <>
            <Breadcrumbs items={[<span>{t('navigation.charity')}</span>]} />
            <div className={s.head}>
                <h1>{t('charity.charity')}</h1>

                {canCreate && (
                    <Link to={routes.user.createCharityTicket()}>
                        <Button asChild>
                            {svgIcons.plus}
                            {t('common.create-ticket')}
                        </Button>
                    </Link>
                )}
            </div>
            <CharityListTable data={data} />
        </>
    )
}

export default UserCharityPage
