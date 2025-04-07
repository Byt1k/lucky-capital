import { axiosInstance } from '@/kernel/axios-instance'

export const canCreateCharityTicket = (): Promise<CanCreateCharityTicket> => {
    return axiosInstance
        .get<CanCreateCharityTicket>('/charity-requests/can-create')
        .then(res => res.data)
}

interface CanCreateCharityTicket {
    canCreate: boolean
    canCreateAmount: number
}
