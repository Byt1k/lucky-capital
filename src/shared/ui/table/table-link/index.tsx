import React from 'react'
import s from './index.module.scss'
import { Link } from 'react-router-dom'
import Button from '../../button'
import { svgIcons } from '../../../lib/svgIcons'
import { useTranslation } from '../../../lib/translations'

const TableLink: React.FC<Props> = ({ to }) => {
    const { t } = useTranslation()

    return (
        <Link to={to} className={s.link}>
            <Button variant="action" asChild>
                {svgIcons.dropdownArrow}
                <span>{t('common.open')}</span>
            </Button>
        </Link>
    )
}

export default TableLink

interface Props {
    to: string
}
