import { Link } from '@tanstack/react-router'
import { AuthLayout } from '../auth-layout'
import { OtpForm } from './components/otp-form'

export function Otp() {
  return (
    <AuthLayout>
      <div className='flex flex-col gap-6'>
        <div className='space-y-2'>
          <h1 className='text-2xl font-bold tracking-tight'>
            Two-factor Authentication
          </h1>
          <p className='text-sm text-muted-foreground'>
            Please enter the 6-digit authentication code we sent to your email.
          </p>
        </div>

        <OtpForm />

        <p className='text-center text-xs text-muted-foreground'>
          Haven't received it?{' '}
          <Link
            to='/sign-in'
            className='font-medium text-foreground underline underline-offset-4 hover:text-primary'
          >
            Resend a new code.
          </Link>
        </p>
      </div>
    </AuthLayout>
  )
}
