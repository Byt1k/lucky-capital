import s from '../index.module.scss'
import Table from '@/shared/ui/table'
import {
    ReferralPercentsItem,
    LevelsIncomeItem,
    usePartnerEcosystemDetailedColumns,
} from './tables-config'

const referralPercentsData: ReferralPercentsItem[] = [
    {
        level: 'Referido de Nivel 1',
        percentage: '7%',
        adjustment: '100%',
        amount: '1 000 USD',
        income: '70 USD',
    },
    {
        level: 'Referido de Nivel 2',
        percentage: '5%',
        adjustment: '75%',
        amount: '2 000 USD',
        income: '100 USD',
    },
    {
        level: 'Referido de Nivel 3',
        percentage: '3%',
        adjustment: '60%',
        amount: '5 000 USD',
        income: '150 USD',
    },
    {
        level: 'Referido de Nivel 4',
        percentage: '2%',
        adjustment: '50%',
        amount: '10 000 USD',
        income: '200 USD',
    },
    {
        level: 'Referido de Nivel 5',
        percentage: '1.5%',
        adjustment: '40%',
        amount: '20 000 USD',
        income: '300 USD',
    },
    {
        level: 'Referido de Nivel 6',
        percentage: '1%',
        adjustment: '30%',
        amount: '50 000 USD',
        income: '500 USD',
    },
    {
        level: 'Referido de Nivel 7',
        percentage: '0.5%',
        adjustment: '20%',
        amount: '100 000 USD',
        income: '500 USD',
    },
    {
        level: 'Referido de Nivel 8',
        percentage: '0.5%',
        adjustment: '10%',
        amount: '200 000 USD',
        income: '1 000 USD',
    },
    {
        level: 'Referido de Nivel 9',
        percentage: '0%',
        adjustment: '10%',
        amount: '',
        income: '',
    },
    {
        level: 'Referido de Nivel 10',
        percentage: '0%',
        adjustment: '0%',
        amount: '',
        income: '',
    },
]

const levelsIncomeData: LevelsIncomeItem[] = [
    {
        level: 'LC 1',
        percentage: '500 USD',
        amount: '0 USD',
        income: '0 USD',
    },
    {
        level: 'LC 2',
        percentage: '500 USD',
        amount: '1 000 USD',
        income: '100 USD',
    },
    {
        level: 'LC 3',
        percentage: '500 USD',
        amount: '5 000 USD',
        income: '350 USD',
    },
    {
        level: 'LC 4',
        percentage: '500 USD',
        amount: '25 000 USD',
        income: '1 000 USD',
    },
    {
        level: 'LC 5',
        percentage: '1 000 USD',
        amount: '100 000 USD',
        income: '6 000 USD',
    },
    {
        level: 'LC 6',
        percentage: '5 000 USD',
        amount: '500 000 USD',
        income: '30 000 USD',
    },
    {
        level: 'LC 7',
        percentage: '10 000 USD',
        amount: '1 000 000 USD',
        income: '60 000 USD',
    },
    {
        level: 'LC 8',
        percentage: '20 000 USD',
        amount: '3 000 000 USD',
        income: '180 000 USD',
    },
    {
        level: 'LC 9',
        percentage: '40 000 USD',
        amount: '10 000 000 USD',
        income: '360 000 USD',
    },
    {
        level: 'LC 10',
        percentage: '60 000 USD',
        amount: '30 000 000 USD',
        income: '720 000 USD',
    },
]

export const PartnerEcosystemDetailedContentEs = () => {
    const { referralPercentsColumns, levelsIncomeColumns } =
        usePartnerEcosystemDetailedColumns()

    return (
        <>
            <p>¿Cómo funciona el programa?</p>

            <ol>
                <li>
                    Invitas a participantes al proyecto y ganas un porcentaje de
                    sus inversiones.
                </li>
                <li>
                    Tus referidos también invitan a otros participantes, y
                    obtienes ingresos hasta 10 niveles de profundidad.
                </li>
                <li>
                    Los ingresos aumentan a medida que crece el volumen de tu
                    equipo.
                </li>
            </ol>

            <p className={s.title}>Porcentajes de referidos por niveles</p>

            <Table<ReferralPercentsItem>
                className={s.table}
                columns={referralPercentsColumns}
                data={referralPercentsData}
            />

            <p className={s.title}>Niveles LC y sus recompensas</p>

            <Table<LevelsIncomeItem>
                className={s.table}
                columns={levelsIncomeColumns}
                data={levelsIncomeData}
            />
        </>
    )
}
