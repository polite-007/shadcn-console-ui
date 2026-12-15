import { SearchIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useT } from '@/context/language-provider'
import { useSearch } from '@/context/search-provider'
import { Button } from './ui/button'

export function Search({
  className = '',
  placeholder,
  ...props
}: React.ComponentProps<'button'> & { placeholder?: string }) {
  const { setOpen } = useSearch()
  const t = useT()
  return (
    <Button
      {...props}
      variant='outline'
      className={cn(
        'group relative h-8 w-full flex-1 justify-start rounded-control border-input bg-muted/45 px-3 text-sm font-normal text-muted-foreground shadow-none hover:border-foreground/25 hover:bg-muted/70 hover:text-foreground sm:w-44 sm:pe-12 md:flex-none lg:w-56 xl:w-64 dark:bg-white/[0.045] dark:hover:bg-white/[0.08]',
        className
      )}
      aria-keyshortcuts='Meta+K Control+K'
      onClick={() => setOpen(true)}
    >
      <SearchIcon
        aria-hidden='true'
        className='absolute inset-s-2.5 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground'
      />
      <span className='ms-4.5'>{placeholder ?? t.common.search}</span>
      <kbd className='pointer-events-none absolute inset-e-1.5 top-1/2 hidden h-5 -translate-y-1/2 items-center gap-0.5 rounded-full border border-border/80 bg-background/70 px-1.5 font-mono text-[10px] font-medium text-muted-foreground opacity-100 select-none sm:flex'>
        <span className='text-xs'>⌘</span>K
      </kbd>
    </Button>
  )
}
