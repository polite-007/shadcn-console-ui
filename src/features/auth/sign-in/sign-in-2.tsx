import { Link } from '@tanstack/react-router'
import { Logo } from '@/assets/logo'
import { cn } from '@/lib/utils'
import dashboardDark from './assets/dashboard-dark.png'
import dashboardLight from './assets/dashboard-light.png'
import { UserAuthForm } from './components/user-auth-form'

export function SignIn2() {
  return (
    <div className='relative grid min-h-svh bg-background lg:grid-cols-2'>
      <div className='relative flex flex-col justify-center p-6 sm:p-10'>
        <Link
          to='/'
          className='absolute inset-s-6 top-6 inline-flex items-center gap-2.5 text-foreground sm:inset-s-8'
        >
          <Logo className='size-6' />
          <span className='text-base font-semibold tracking-tight'>
            Shadcn Console
          </span>
        </Link>
        <div className='mx-auto flex w-full max-w-[390px] flex-col justify-center gap-6'>
          <div className='flex flex-col space-y-2 text-start'>
            <h1 className='text-2xl font-bold tracking-tight'>Sign in</h1>
            <p className='text-sm text-muted-foreground'>
              Enter your email and password below to log into{' '}
              <br className='max-sm:hidden' /> your account. Don't have an
              account?{' '}
              <Link
                to='/sign-up'
                className='font-medium text-nowrap text-foreground underline underline-offset-4 hover:text-primary'
              >
                Sign Up
              </Link>
            </p>
          </div>
          <UserAuthForm />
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
      </div>

      <div
        className={cn(
          'relative h-full overflow-hidden border-s border-border/70 bg-card max-lg:hidden',
          '[&>img]:absolute [&>img]:top-[15%] [&>img]:left-20 [&>img]:h-full [&>img]:w-full [&>img]:object-cover [&>img]:object-top-left [&>img]:select-none'
        )}
      >
        <img
          src={dashboardLight}
          className='dark:hidden'
          width={1024}
          height={1151}
          alt='Shadcn-Admin'
        />
        <img
          src={dashboardDark}
          className='hidden dark:block'
          width={1024}
          height={1138}
          alt='Shadcn-Admin'
        />
      </div>
    </div>
  )
}
