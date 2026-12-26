import { Bell } from 'lucide-react'
import { useT } from '@/context/language-provider'
import { Button } from '@/components/ui/button'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'

export function NotificationBell() {
  const t = useT()

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant='ghost'
          size='icon'
          aria-label={t.notifications.title}
          className='relative rounded-full text-muted-foreground hover:text-foreground'
        >
          <Bell className='size-4' />
          <span className='absolute end-1.5 top-1.5 size-1.5 rounded-full bg-primary' />
        </Button>
      </PopoverTrigger>
      <PopoverContent align='end' className='w-64 rounded-xl p-0'>
        <div className='border-b border-border px-4 py-3 text-sm font-semibold'>
          {t.notifications.title}
        </div>
        <div className='px-4 py-8 text-center text-xs text-muted-foreground'>
          {t.notifications.empty}
        </div>
      </PopoverContent>
    </Popover>
  )
}
