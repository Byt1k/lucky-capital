import s from '../index.module.scss'
import Table from '@/shared/ui/table'
import {
    ReferralPercentsItem,
    LevelsIncomeItem,
    usePartnerEcosystemSimpleColumns,
} from './tables-config'

const referralPercentsData: ReferralPercentsItem[] = [
    {
        level: 'Nivel 1',
        percentage: '7%',
        amount: '1 000 USD',
        income: '70 USD',
    },
    {
        level: 'Nivel 2',
        percentage: '5%',
        amount: '2 000 USD',
        income: '100 USD',
    },
    {
        level: 'Nivel 3',
        percentage: '3%',
        amount: '5 000 USD',
        income: '150 USD',
    },
    {
        level: 'Nivel 4',
        percentage: '2%',
        amount: '10 000 USD',
        income: '200 USD',
    },
    {
        level: 'Nivel 5',
        percentage: '1.5%',
        amount: '20 000 USD',
        income: '300 USD',
    },
    {
        level: 'Nivel 6',
        percentage: '1%',
        amount: '50 000 USD',
        income: '500 USD',
    },
    {
        level: 'Nivel 7',
        percentage: '0.5%',
        amount: '100 000 USD',
        income: '500 USD',
    },
    {
        level: 'Nivel 8',
        percentage: '0.5%',
        amount: '200 000 USD',
        income: '1 000 USD',
    },
    {
        level: 'Nivel 9',
        percentage: '0%',
        amount: '-',
        income: '-',
    },
    {
        level: 'Nivel 10',
        percentage: '0%',
        amount: '-',
        income: '-',
    },
]

const levelsIncomeData: LevelsIncomeItem[] = [
    {
        level: 'LC 1',
        amount: '500 USD',
        attracted: '0 USD',
        income: '0 USD',
    },
    {
        level: 'LC 2',
        amount: '500 USD',
        attracted: '1 000 USD',
        income: '100 USD',
    },
    {
        level: 'LC 3',
        amount: '500 USD',
        attracted: '5 000 USD',
        income: '350 USD',
    },
    {
        level: 'LC 4',
        amount: '500 USD',
        attracted: '25 000 USD',
        income: '1 000 USD',
    },
    {
        level: 'LC 5',
        amount: '1 000 USD',
        attracted: '100 000 USD',
        income: '6 000 USD',
    },
    {
        level: 'LC 6',
        amount: '5 000 USD',
        attracted: '500 000 USD',
        income: '30 000 USD',
    },
    {
        level: 'LC 7',
        amount: '10 000 USD',
        attracted: '1 000 000 USD',
        income: '60 000 USD',
    },
    {
        level: 'LC 8',
        amount: '20 000 USD',
        attracted: '3 000 000 USD',
        income: '180 000 USD',
    },
    {
        level: 'LC 9',
        amount: '40 000 USD',
        attracted: '10 000 000 USD',
        income: '360 000 USD',
    },
    {
        level: 'LC 10',
        amount: '60 000 USD',
        attracted: '30 000 000 USD',
        income: '720 000 USD',
    },
]

export const PartnerEcosystemSimpleContentEs = () => {
    const { referralPercentsColumns, levelsIncomeColumns } =
        usePartnerEcosystemSimpleColumns()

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

            <p>¿Por qué es beneficioso?</p>

            <ol>
                <li>
                    Transparencia: Puedes ver todas las ganancias en tu cuenta
                    personal.
                </li>
                <li>
                    Rentabilidad: Cuantos más participantes haya en tu equipo,
                    mayores serán tus ingresos.
                </li>
                <li>
                    Soporte: Proporcionamos todas las herramientas necesarias
                    para el desarrollo de tu red.
                </li>
            </ol>
        </>
    )
}
