import { AuthLayout, EmailExistsInfo, SuccessInfo } from '@/features/auth'
import { useAppSelector } from '@/store/hooks'
import Steps from '@/shared/ui/steps'
import { SignUpStep1 } from './ui/steps/step-1'
import { SignUpStep2 } from './ui/steps/step-2'
import { SignUpStep3 } from './ui/steps/step-3'
import { SignUpStep4 } from './ui/steps/step-4'
import { SignUpStep5 } from './ui/steps/step-5'
import { SignUpStep6 } from './ui/steps/step-6'

export const SignUpPage = () => {
    const { registrationStatus, step } = useAppSelector(state => state.auth)

    return (
        <AuthLayout>
            {registrationStatus === 'pending' && (
                <Steps
                    current={step}
                    items={[
                        <SignUpStep1 />,
                        <SignUpStep2 />,
                        <SignUpStep3 />,
                        <SignUpStep4 />,
                        <SignUpStep5 />,
                        <SignUpStep6 />,
                    ]}
                />
            )}

            {registrationStatus === 'success' && <SuccessInfo />}

            {registrationStatus === 'error-email-exists' && <EmailExistsInfo />}
        </AuthLayout>
    )
}

export default SignUpPage
