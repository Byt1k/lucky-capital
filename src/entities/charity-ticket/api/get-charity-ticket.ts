import { axiosInstance } from '@/kernel/axios-instance'
import { CharityTicket } from '../model/domain'

export const getCharityTicket = (id: string): Promise<CharityTicket> =>
    axiosInstance
        .get<CharityTicket>(`/charity-requests/${id}`)
        .then(res => res.data)
