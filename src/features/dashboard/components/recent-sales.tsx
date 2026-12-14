import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'

const sales = [
  {
    name: 'Olivia Martin',
    email: 'olivia.martin@email.com',
    avatar: '/avatars/01.png',
    fallback: 'OM',
    amount: '+$1,999.00',
  },
  {
    name: 'Jackson Lee',
    email: 'jackson.lee@email.com',
    avatar: '/avatars/02.png',
    fallback: 'JL',
    amount: '+$39.00',
  },
  {
    name: 'Isabella Nguyen',
    email: 'isabella.nguyen@email.com',
    avatar: '/avatars/03.png',
    fallback: 'IN',
    amount: '+$299.00',
  },
  {
    name: 'William Kim',
    email: 'will@email.com',
    avatar: '/avatars/04.png',
    fallback: 'WK',
    amount: '+$99.00',
  },
  {
    name: 'Sofia Davis',
    email: 'sofia.davis@email.com',
    avatar: '/avatars/05.png',
    fallback: 'SD',
    amount: '+$39.00',
  },
]

export function RecentSales() {
  return (
    <div className='divide-y divide-border/60'>
      {sales.map((item) => (
        <div
          key={item.email}
          className='flex items-center gap-3.5 py-3.5 first:pt-1 last:pb-0'
        >
          <Avatar className='size-9 ring-1 ring-border/70'>
            <AvatarImage src={item.avatar} alt={item.name} />
            <AvatarFallback className='bg-primary/15 text-xs font-semibold text-primary'>
              {item.fallback}
            </AvatarFallback>
          </Avatar>
          <div className='flex min-w-0 flex-1 items-center justify-between gap-2'>
            <div className='min-w-0 space-y-0.5'>
              <p className='truncate text-sm leading-none font-medium'>
                {item.name}
              </p>
              <p className='truncate text-xs text-muted-foreground'>
                {item.email}
              </p>
            </div>
            <div className='font-mono text-sm font-semibold text-emerald-500 tabular-nums dark:text-emerald-400'>
              {item.amount}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
