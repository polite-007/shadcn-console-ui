import { Link, useSearch } from '@tanstack/react-router'
import { AuthLayout } from '../auth-layout'
import { UserAuthForm } from './components/user-auth-form'

export function SignIn() {
  const { redirect } = useSearch({ from: '/(auth)/sign-in' })

  return (
    <AuthLayout>
      <div className='flex flex-col gap-6'>
        <div className='space-y-2'>
          <h1 className='text-2xl font-bold tracking-tight'>Sign in</h1>
          <p className='text-sm text-muted-foreground'>
            Enter your email and password below to log into your account. Don't
            have an account?{' '}
            <Link
              to='/sign-up'
              className='font-medium text-foreground underline underline-offset-4 hover:text-primary'
            >
              Sign Up
            </Link>
          </p>
        </div>

        <UserAuthForm redirectTo={redirect} />

        <p className='text-center text-xs text-muted-foreground'>
          By clicking sign in, you agree to our{' '}
          <a
            href='/terms'
            className='underline underline-offset-4 hover:text-primary'
          >
            Terms of Service
          </a>{' '}
          and{' '}
          <a
            href='/privacy'
            className='underline underline-offset-4 hover:text-primary'
          >
            Privacy Policy
          </a>
          .
        </p>
      </div>
    </AuthLayout>
  )
}
