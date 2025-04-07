import axios, { AxiosError, InternalAxiosRequestConfig } from 'axios'
import { keycloak } from './keycloak'

let keycloakInstance: typeof keycloak | null = null

export const setKeycloakInstance = (keycloak: any) => {
    keycloakInstance = keycloak
}

export const axiosInstance = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL,
})

axiosInstance.interceptors.request.use(
    (config: InternalAxiosRequestConfig) => {
        if (keycloakInstance?.token) {
            config.headers.Authorization = `Bearer ${keycloakInstance.token}`
        }
        return config
    },
    error => Promise.reject(error),
)

axiosInstance.interceptors.response.use(
    response => response,
    async (error: AxiosError) => {
        const originalRequest = error.config as InternalAxiosRequestConfig & {
            _retry?: boolean
        }

        // Если ошибка 401 и это не повторный запрос
        if (error.response?.status === 401 && !originalRequest._retry) {
            originalRequest._retry = true

            try {
                if (!keycloakInstance) {
                    throw new Error('Keycloak instance not initialized')
                }

                await keycloakInstance.updateToken()

                if (keycloakInstance.token) {
                    originalRequest.headers.Authorization = `Bearer ${keycloakInstance.token}`
                    return axiosInstance(originalRequest)
                } else {
                    throw new Error('Token refresh failed')
                }
            } catch (refreshError) {
                console.error('Failed to refresh token:', refreshError)
                await keycloakInstance?.logout()
                return Promise.reject(error)
            }
        }

        return Promise.reject(error)
    },
)

export type PaginationResponse<T> = {
    data: T[]
    total: number
    page: number
    pagesSize: number
}
