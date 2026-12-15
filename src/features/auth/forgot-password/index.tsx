import { Link } from '@tanstack/react-router'
import { useT } from '@/context/language-provider'
import { AuthLayout } from '../auth-layout'
import { ForgotPasswordForm } from './components/forgot-password-form'

export function ForgotPassword() {
  const t = useT()
  return (
    <AuthLayout>
      <div className='flex flex-col gap-6'>
        <div className='space-y-2'>
          <h1 className='text-2xl font-bold tracking-tight'>
            {t.auth.forgotPassword}
          </h1>
          <p className='text-sm text-muted-foreground'>{t.auth.forgotDesc}</p>
        </div>

        <ForgotPasswordForm />

        <p className='text-center text-xs text-muted-foreground'>
          {t.auth.noAccount}{' '}
          <Link
            to='/sign-up'
            className='font-medium text-foreground underline underline-offset-4 hover:text-primary'
          >
            {t.auth.signUp}
          </Link>
          .
        </p>
      </div>
    </AuthLayout>
  )
}
