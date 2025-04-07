import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'
import { BrowserRouter } from 'react-router-dom'
import { Provider } from 'react-redux'
import { store } from '@/store/store'
import { ReactKeycloakProvider } from '@react-keycloak/web'
import { keycloak } from '@/kernel/keycloak'
import { setKeycloakInstance } from '@/kernel/axios-instance'
import '@/shared/extention/string'
import '@/shared/extention/number'
import { ErrorBoundary } from 'react-error-boundary'
import ErrorBoundaryFallback from '@/shared/ui/error-boundary-fallback'

createRoot(document.getElementById('root')!).render(
    // @ts-ignore
    <ReactKeycloakProvider
        authClient={keycloak}
        initOptions={{
            onLoadStart: () => console.log('Keycloak initialization started'),
            onLoadSuccess: () => console.log('Keycloak initialization success'),
            onLoadError: (error: any) =>
                console.log('Keycloak initialization error', error),
        }}
        onEvent={event => {
            if (event === 'onAuthSuccess') {
                setKeycloakInstance(keycloak)
            }
        }}
    >
        <StrictMode>
            <BrowserRouter>
                <Provider store={store}>
                    <ErrorBoundary fallback={<ErrorBoundaryFallback />}>
                        <App />
                    </ErrorBoundary>
                </Provider>
            </BrowserRouter>
        </StrictMode>
    </ReactKeycloakProvider>,
)
