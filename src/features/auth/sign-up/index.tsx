import { Link } from '@tanstack/react-router'
import { useT } from '@/context/language-provider'
import { AuthLayout } from '../auth-layout'
import { SignUpForm } from './components/sign-up-form'

export function SignUp() {
  const t = useT()
  return (
    <AuthLayout>
      <div className='flex flex-col gap-6'>
        <div className='space-y-2'>
          <h1 className='text-2xl font-bold tracking-tight'>
            {t.auth.createAccount}
          </h1>
          <p className='text-sm text-muted-foreground'>
            {t.auth.signUpDesc}{' '}
            <Link
              to='/sign-in'
              className='font-medium text-foreground underline underline-offset-4 hover:text-primary'
            >
              {t.auth.signIn}
            </Link>
          </p>
        </div>

        <SignUpForm />

        <p className='text-center text-xs text-muted-foreground'>
          {t.auth.agreeSignUp}{' '}
          <a
            href='/terms'
            className='underline underline-offset-4 hover:text-primary'
          >
            {t.auth.terms}
          </a>{' '}
          {t.auth.and}{' '}
          <a
            href='/privacy'
            className='underline underline-offset-4 hover:text-primary'
          >
            {t.auth.privacy}
          </a>
          .
        </p>
      </div>
    </AuthLayout>
  )
}
