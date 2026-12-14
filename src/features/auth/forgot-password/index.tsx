import { Link } from '@tanstack/react-router'
import { AuthLayout } from '../auth-layout'
import { ForgotPasswordForm } from './components/forgot-password-form'

export function ForgotPassword() {
  return (
    <AuthLayout>
      <div className='flex flex-col gap-6'>
        <div className='space-y-2'>
          <h1 className='text-2xl font-bold tracking-tight'>Forgot Password</h1>
          <p className='text-sm text-muted-foreground'>
            Enter your registered email and we will send you a link to reset
            your password.
          </p>
        </div>

        <ForgotPasswordForm />

        <p className='text-center text-xs text-muted-foreground'>
          Don't have an account?{' '}
          <Link
            to='/sign-up'
            className='font-medium text-foreground underline underline-offset-4 hover:text-primary'
          >
            Sign up
          </Link>
          .
        </p>
      </div>
    </AuthLayout>
  )
}
