import { Link } from '@tanstack/react-router'
import { Logo } from '@/assets/logo'
import { LanguageSwitch } from '@/components/language-switch'

type AuthLayoutProps = {
  children: React.ReactNode
}

export function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className='relative flex min-h-svh w-full flex-col bg-background'>
      <header className='flex h-16 items-center px-6 sm:px-8'>
        <Link
          to='/'
          className='inline-flex items-center gap-2.5 text-foreground transition-opacity hover:opacity-85'
        >
          <Logo className='size-6' />
          <span className='text-base font-semibold tracking-tight'>
            Shadcn Console
          </span>
        </Link>
        <div className='ms-auto'>
          <LanguageSwitch />
        </div>
      </header>
      <div className='flex flex-1 items-center justify-center px-6 pb-16'>
        <div className='w-full max-w-[390px]'>{children}</div>
      </div>
    </div>
  )
}
