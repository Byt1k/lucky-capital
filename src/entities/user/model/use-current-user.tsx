import React, { createContext, SetStateAction, useContext, useEffect, useState } from 'react'
import { UserEntity } from './domain'
import { getMe } from '../api/get-me'

export const CurrentUserContext = createContext<CurrentUserContextType>({
    currentUser: null,
    setCurrentUser: () => {},
})

interface CurrentUserContextType {
    currentUser: UserEntity | null
    setCurrentUser: React.Dispatch<SetStateAction<UserEntity | null>>
}

export const useCurrentUser = () => {
    const { currentUser, setCurrentUser } = useContext(CurrentUserContext)
    const [needRefresh, setNeedRefresh] = useState(false)

    useEffect(() => {
        if (needRefresh) {
            getMe()
                .then(res => setCurrentUser(res))
                .catch(() => setCurrentUser(null))
        }
    }, [needRefresh])

    return {
        user: currentUser as UserEntity,
        setUser: setCurrentUser,
        reFetchUser: () => setNeedRefresh(true)
    }
}
