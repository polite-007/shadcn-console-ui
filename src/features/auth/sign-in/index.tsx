import { Link, useSearch } from '@tanstack/react-router'
import { useT } from '@/context/language-provider'
import { AuthLayout } from '../auth-layout'
import { UserAuthForm } from './components/user-auth-form'

export function SignIn() {
  const { redirect } = useSearch({ from: '/(auth)/sign-in' })
  const t = useT()

  return (
    <AuthLayout>
      <div className='flex flex-col gap-6'>
        <div className='space-y-2'>
          <h1 className='text-2xl font-bold tracking-tight'>{t.auth.signIn}</h1>
          <p className='text-sm text-muted-foreground'>
            {t.auth.signInDesc}{' '}
            <Link
              to='/sign-up'
              className='font-medium text-foreground underline underline-offset-4 hover:text-primary'
            >
              {t.auth.signUp}
            </Link>
          </p>
        </div>

        <UserAuthForm redirectTo={redirect} />

        <p className='text-center text-xs text-muted-foreground'>
          {t.auth.agreeSignIn}{' '}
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
