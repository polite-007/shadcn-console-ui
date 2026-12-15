import { Link } from '@tanstack/react-router'
import { useT } from '@/context/language-provider'
import { AuthLayout } from '../auth-layout'
import { OtpForm } from './components/otp-form'

export function Otp() {
  const t = useT()
  return (
    <AuthLayout>
      <div className='flex flex-col gap-6'>
        <div className='space-y-2'>
          <h1 className='text-2xl font-bold tracking-tight'>
            {t.auth.twoFactor}
          </h1>
          <p className='text-sm text-muted-foreground'>{t.auth.otpDesc}</p>
        </div>

        <OtpForm />

        <p className='text-center text-xs text-muted-foreground'>
          {t.auth.resendPrefix}{' '}
          <Link
            to='/sign-in'
            className='font-medium text-foreground underline underline-offset-4 hover:text-primary'
          >
            {t.auth.resendLink}
          </Link>
        </p>
      </div>
    </AuthLayout>
  )
}
