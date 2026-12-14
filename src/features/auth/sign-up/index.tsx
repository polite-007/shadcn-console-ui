import { Link } from '@tanstack/react-router'
import { AuthLayout } from '../auth-layout'
import { SignUpForm } from './components/sign-up-form'

export function SignUp() {
  return (
    <AuthLayout>
      <div className='flex flex-col gap-6'>
        <div className='space-y-2'>
          <h1 className='text-2xl font-bold tracking-tight'>
            Create an account
          </h1>
          <p className='text-sm text-muted-foreground'>
            Enter your email and password to create an account. Already have an
            account?{' '}
            <Link
              to='/sign-in'
              className='font-medium text-foreground underline underline-offset-4 hover:text-primary'
            >
              Sign In
            </Link>
          </p>
        </div>

        <SignUpForm />

        <p className='text-center text-xs text-muted-foreground'>
          By creating an account, you agree to our{' '}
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
