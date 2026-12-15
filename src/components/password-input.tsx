import * as React from 'react'
import { Eye, EyeOff } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useT } from '@/context/language-provider'
import { Button } from './ui/button'

type PasswordInputProps = Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  'type'
> & {
  ref?: React.Ref<HTMLInputElement>
}

export function PasswordInput({
  className,
  disabled,
  ref,
  ...props
}: PasswordInputProps) {
  const [showPassword, setShowPassword] = React.useState(false)
  const t = useT()

  return (
    <div className={cn('relative rounded-control', className)}>
      <input
        type={showPassword ? 'text' : 'password'}
        className='flex h-9 w-full rounded-control border border-input bg-transparent py-1 ps-3.5 pe-10 text-sm transition-[color,box-shadow,border-color] file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/35 focus-visible:outline-hidden disabled:cursor-not-allowed disabled:opacity-50 dark:bg-white/[0.045]'
        ref={ref}
        disabled={disabled}
        {...props}
      />
      <Button
        type='button'
        size='icon'
        variant='ghost'
        disabled={disabled}
        className='absolute inset-e-1.5 top-1/2 size-7 -translate-y-1/2 rounded-full text-muted-foreground hover:text-foreground'
        onClick={() => setShowPassword((prev) => !prev)}
      >
        {showPassword ? (
          <Eye className='size-4' />
        ) : (
          <EyeOff className='size-4' />
        )}
        <span className='sr-only'>
          {showPassword ? t.common.hidePassword : t.common.showPassword}
        </span>
      </Button>
    </div>
  )
}
